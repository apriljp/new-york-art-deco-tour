var NYC3D=(()=>{var jf=Object.defineProperty;var c2=Object.getOwnPropertyDescriptor;var h2=Object.getOwnPropertyNames;var f2=Object.prototype.hasOwnProperty;var u2=(i,e)=>{for(var t in e)jf(i,t,{get:e[t],enumerable:!0})},d2=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of h2(e))!f2.call(i,s)&&s!==t&&jf(i,s,{get:()=>e[s],enumerable:!(n=c2(e,s))||n.enumerable});return i};var p2=i=>d2(jf({},"__esModule",{value:!0}),i);var T8={};u2(T8,{cinema:()=>x8,cinemaMove:()=>A8,closeView:()=>g8,init:()=>a8,loaded:()=>l8,openView:()=>m8,pose:()=>y1,preload:()=>v1,prime:()=>h8,probeNow:()=>hc,resize:()=>d1,setLight:()=>v8,setMotion:()=>y8,setSpin:()=>e2,setUrban:()=>_8,setWalk:()=>Na,shot:()=>Kf,stick:()=>M1,stops:()=>nc,toggleSpin:()=>d8,toggleWet:()=>p8,useGeography:()=>o8,zoom:()=>t2});var Mr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},a0=0,ku=1,l0=2;var Hu=1,ch=2,Ss=3,rs=0,Xn=1,fn=2,Mn=0,Hr=1,Il=2,Wu=3,zu=4,hh=5,Di=100,c0=101,h0=102,f0=103,u0=104,eo=200,d0=201,p0=202,m0=203,Nc=204,Oc=205,Bl=206,g0=207,Fl=208,x0=209,v0=210,_0=211,y0=212,M0=213,S0=214,fh=0,uh=1,dh=2,Wr=3,ph=4,mh=5,gh=6,xh=7,Yu=0,b0=1,A0=2,Zs=0,vh=1,_h=2,yh=3,ha=4,Mh=5,Sh=6,bh=7,wu="attached",T0="detached",to=300,no=301,io=302,fa=303,Ah=304,Pl=306,Vn=1e3,xs=1001,Vc=1002,yn=1003,w0=1004;var Ul=1005;var Dt=1006,Th=1007;var An=1008;var Vi=1009,Xu=1010,Zu=1011,ua=1012,wh=1013,br=1014,kn=1015,Ct=1016,Ch=1017,Eh=1018,Ar=1020,Ku=35902,Ju=35899,ju=1021,Qu=1022,Tn=1023,Xo=1026,Tr=1027,Rh=1028,Ih=1029,$u=1030,Bh=1031;var Fh=1033,Dl=33776,ql=33777,Ll=33778,Nl=33779,Ph=35840,Uh=35841,Dh=35842,qh=35843,Lh=36196,Nh=37492,Oh=37496,Vh=37808,Gh=37809,kh=37810,Hh=37811,Wh=37812,zh=37813,Yh=37814,Xh=37815,Zh=37816,Kh=37817,Jh=37818,jh=37819,Qh=37820,$h=37821,ef=36492,tf=36494,nf=36495,sf=36283,rf=36284,of=36285,af=36286;var Qa=2300,Gc=2301,Lc=2302,Cu=2400,Eu=2401,Ru=2402;var C0=3200,E0=3201;var lf=0,R0=1,Ks="",fi="srgb",os="srgb-linear",$a="linear",Ft="srgb";var kr=7680;var Iu=519,I0=512,B0=513,F0=514,ed=515,P0=516,U0=517,D0=518,q0=519,Bu=35044,so=35048;var td="300 es",ss=2e3,el=2001;var _s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],A1=1234567,Za=Math.PI/180,Zo=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function nd(i,e){return(i%e+e)%e}function m2(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function g2(i,e,t){return i!==e?(t-i)/(e-i):0}function Ka(i,e,t){return(1-t)*i+t*e}function x2(i,e,t,n){return Ka(i,e,1-Math.exp(-t*n))}function v2(i,e=1){return e-Math.abs(nd(i,e*2)-e)}function _2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function y2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function M2(i,e){return i+Math.floor(Math.random()*(e-i+1))}function S2(i,e){return i+Math.random()*(e-i)}function b2(i){return i*(.5-Math.random())}function A2(i){i!==void 0&&(A1=i);let e=A1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T2(i){return i*Za}function w2(i){return i*Zo}function C2(i){return(i&i-1)===0&&i!==0}function E2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function R2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I2(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t={DEG2RAD:Za,RAD2DEG:Zo,generateUUID:wr,clamp:at,euclideanModulo:nd,mapLinear:m2,inverseLerp:g2,lerp:Ka,damp:x2,pingpong:v2,smoothstep:_2,smootherstep:y2,randInt:M2,randFloat:S2,randFloatSpread:b2,seededRandom:A2,degToRad:T2,radToDeg:w2,isPowerOfTwo:C2,ceilPowerOfTwo:E2,floorPowerOfTwo:R2,setQuaternionFromProperEuler:I2,normalize:hi,denormalize:Wo},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*x,A=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,p*A);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let _=a*A;if(c=c*m+u*_,l=l*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*d-l*u,e[t+1]=c*g+h*u+l*f-a*d,e[t+2]=l*g+h*d+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(T1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(T1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qf.copy(this).projectOnVector(e),this.sub(Qf)}reflect(e){return this.sub(Qf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qf=new z,T1=new Yn,st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],A=s[1],v=s[4],_=s[7],w=s[2],T=s[5],C=s[8];return r[0]=o*x+a*A+c*w,r[3]=o*m+a*v+c*T,r[6]=o*p+a*_+c*C,r[1]=l*x+h*A+f*w,r[4]=l*m+h*v+f*T,r[7]=l*p+h*_+f*C,r[2]=u*x+d*A+g*w,r[5]=u*m+d*v+g*T,r[8]=u*p+d*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($f.makeScale(e,t)),this}rotate(e){return this.premultiply($f.makeRotation(-e)),this}translate(e,t){return this.premultiply($f.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$f=new st;function id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L0(){let i=Ko("canvas");return i.style.display="block",i}var w1={};function Jo(i){i in w1||(w1[i]=!0,console.warn(i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var C1=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E1=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B2(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ks?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:e,whitePoint:n,transfer:$a,toXYZ:C1,fromXYZ:E1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:C1,fromXYZ:E1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),i}var yt=B2();function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Io,kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Io===void 0&&(Io=Ko("canvas")),Io.width=e.width,Io.height=e.height;let s=Io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gs(t[n]/255)*255):t[n]=Gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},F2=0,jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eu(s[o].image)):r.push(eu(s[o]))}else r=eu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var P2=0,tu=new z,ti=class i extends _s{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xs,s=xs,r=Dt,o=An,a=Tn,c=Vi,l=i.DEFAULT_ANISOTROPY,h=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=wr(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==to)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=to;ti.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,w=(p+1)/2,T=(h+u)/4,C=(f+x)/4,E=(g+m)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=C/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=E/r),this.set(n,s,r,t),this}let A=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(f-x)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends _s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ti(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tl=class extends ti{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends ti{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ts.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ts.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ts.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ts):ts.fromBufferAttribute(r,o),ts.applyMatrix4(e.matrixWorld),this.expandByPoint(ts);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ts),ts.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Va),dc.subVectors(this.max,Va),Bo.subVectors(e.a,Va),Fo.subVectors(e.b,Va),Po.subVectors(e.c,Va),cr.subVectors(Fo,Bo),hr.subVectors(Po,Fo),Nr.subVectors(Bo,Po);let t=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-Nr.z,Nr.y,cr.z,0,-cr.x,hr.z,0,-hr.x,Nr.z,0,-Nr.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-Nr.y,Nr.x,0];return!nu(t,Bo,Fo,Po,dc)||(t=[1,0,0,0,1,0,0,0,1],!nu(t,Bo,Fo,Po,dc))?!1:(pc.crossVectors(cr,hr),t=[pc.x,pc.y,pc.z],nu(t,Bo,Fo,Po,dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Us=[new z,new z,new z,new z,new z,new z,new z,new z],ts=new z,uc=new qi,Bo=new z,Fo=new z,Po=new z,cr=new z,hr=new z,Nr=new z,Va=new z,dc=new z,pc=new z,Or=new z;function nu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Or.fromArray(i,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),c=e.dot(Or),l=t.dot(Or),h=n.dot(Or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var U2=new qi,Ga=new z,iu=new z,as=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ga,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(iu)),this.expandByPoint(Ga.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ds=new z,su=new z,mc=new z,fr=new z,ru=new z,gc=new z,ou=new z,Hs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ds.copy(this.origin).addScaledVector(this.direction,t),Ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){su.copy(e).add(t).multiplyScalar(.5),mc.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mc),a=fr.dot(this.direction),c=-fr.dot(mc),l=fr.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(su).addScaledVector(mc,u),d}intersectSphere(e,t){Ds.subVectors(e.center,this.origin);let n=Ds.dot(this.direction),s=Ds.dot(Ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ds)!==null}intersectTriangle(e,t,n,s,r){ru.subVectors(t,e),gc.subVectors(n,e),ou.crossVectors(ru,gc);let o=this.direction.dot(ou),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fr.subVectors(this.origin,e);let c=a*this.direction.dot(gc.crossVectors(fr,gc));if(c<0)return null;let l=a*this.direction.dot(ru.cross(fr));if(l<0||c+l>o)return null;let h=-a*fr.dot(ou);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Uo.setFromMatrixColumn(e,0).length(),r=1/Uo.setFromMatrixColumn(e,1).length(),o=1/Uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;t[0]=u+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D2,e,q2)}lookAt(e,t,n){let s=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),ur.crossVectors(n,Pi),ur.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),ur.crossVectors(n,Pi)),ur.normalize(),xc.crossVectors(Pi,ur),s[0]=ur.x,s[4]=xc.x,s[8]=Pi.x,s[1]=ur.y,s[5]=xc.y,s[9]=Pi.y,s[2]=ur.z,s[6]=xc.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],A=n[3],v=n[7],_=n[11],w=n[15],T=s[0],C=s[4],E=s[8],b=s[12],S=s[1],B=s[5],N=s[9],R=s[13],V=s[2],W=s[6],L=s[10],P=s[14],q=s[3],F=s[7],M=s[11],I=s[15];return r[0]=o*T+a*S+c*V+l*q,r[4]=o*C+a*B+c*W+l*F,r[8]=o*E+a*N+c*L+l*M,r[12]=o*b+a*R+c*P+l*I,r[1]=h*T+f*S+u*V+d*q,r[5]=h*C+f*B+u*W+d*F,r[9]=h*E+f*N+u*L+d*M,r[13]=h*b+f*R+u*P+d*I,r[2]=g*T+x*S+m*V+p*q,r[6]=g*C+x*B+m*W+p*F,r[10]=g*E+x*N+m*L+p*M,r[14]=g*b+x*R+m*P+p*I,r[3]=A*T+v*S+_*V+w*q,r[7]=A*C+v*B+_*W+w*F,r[11]=A*E+v*N+_*L+w*M,r[15]=A*b+v*R+_*P+w*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+x*(+t*c*d-t*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*f+t*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],A=f*m*l-x*u*l+x*c*d-a*m*d-f*c*p+a*u*p,v=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,_=h*x*l-g*f*l+g*a*d-o*x*d-h*a*p+o*f*p,w=g*f*c-h*x*c-g*a*u+o*x*u+h*a*m-o*f*m,T=t*A+n*v+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=A*C,e[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*C,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*C,e[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*C,e[4]=v*C,e[5]=(h*m*r-g*u*r+g*s*d-t*m*d-h*s*p+t*u*p)*C,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*d+t*c*d)*C,e[8]=_*C,e[9]=(g*f*r-h*x*r-g*n*d+t*x*d+h*n*p-t*f*p)*C,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*d-t*a*d)*C,e[12]=w*C,e[13]=(h*x*s-g*f*s+g*n*u-t*x*u-h*n*m+t*f*m)*C,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*C,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*u+t*a*u)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,A=c*l,v=c*h,_=c*f,w=n.x,T=n.y,C=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(u+p))*T,s[6]=(m+A)*T,s[7]=0,s[8]=(g+v)*C,s[9]=(m-A)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Uo.set(s[0],s[1],s[2]).length(),o=Uo.set(s[4],s[5],s[6]).length(),a=Uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ns.copy(this);let l=1/r,h=1/o,f=1/a;return ns.elements[0]*=l,ns.elements[1]*=l,ns.elements[2]*=l,ns.elements[4]*=h,ns.elements[5]*=h,ns.elements[6]*=h,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,t.setFromRotationMatrix(ns),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ss,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ss)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===el)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ss,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ss)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===el)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Uo=new z,ns=new Le,D2=new z(0,0,0),q2=new z(1,1,1),ur=new z,xc=new z,Pi=new z,R1=new Le,I1=new Yn,Li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return R1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return I1.setFromEuler(this),this.setFromQuaternion(I1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L2=0,B1=new z,Do=new Yn,qs=new Le,vc=new z,ka=new z,N2=new z,O2=new Yn,F1=new z(1,0,0),P1=new z(0,1,0),U1=new z(0,0,1),D1={type:"added"},V2={type:"removed"},qo={type:"childadded",child:null},au={type:"childremoved",child:null},Gn=class i extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Li,n=new Yn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new st}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(F1,e)}rotateY(e){return this.rotateOnAxis(P1,e)}rotateZ(e){return this.rotateOnAxis(U1,e)}translateOnAxis(e,t){return B1.copy(e).applyQuaternion(this.quaternion),this.position.add(B1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F1,e)}translateY(e){return this.translateOnAxis(P1,e)}translateZ(e){return this.translateOnAxis(U1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vc.copy(e):vc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(ka,vc,this.up):qs.lookAt(vc,ka,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(qs),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D1),qo.child=e,this.dispatchEvent(qo),qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V2),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D1),qo.child=e,this.dispatchEvent(qo),qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,N2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,O2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new z(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var is=new z,Ls=new z,lu=new z,Ns=new z,Lo=new z,No=new z,q1=new z,cu=new z,hu=new z,fu=new z,uu=new ht,du=new ht,pu=new ht,mr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),is.subVectors(e,t),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){is.subVectors(s,t),Ls.subVectors(n,t),lu.subVectors(e,t);let o=is.dot(is),a=is.dot(Ls),c=is.dot(lu),l=Ls.dot(Ls),h=Ls.dot(lu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ns.x),c.addScaledVector(o,Ns.y),c.addScaledVector(a,Ns.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return uu.setScalar(0),du.setScalar(0),pu.setScalar(0),uu.fromBufferAttribute(e,t),du.fromBufferAttribute(e,n),pu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(pu,r.z),o}static isFrontFacing(e,t,n,s){return is.subVectors(n,t),Ls.subVectors(e,t),is.cross(Ls).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return is.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),is.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Lo.subVectors(s,n),No.subVectors(r,n),cu.subVectors(e,n);let c=Lo.dot(cu),l=No.dot(cu);if(c<=0&&l<=0)return t.copy(n);hu.subVectors(e,s);let h=Lo.dot(hu),f=No.dot(hu);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Lo,o);fu.subVectors(e,r);let d=Lo.dot(fu),g=No.dot(fu);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(No,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return q1.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(q1,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(Lo,o).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},_c={h:0,s:0,l:0};function mu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=nd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mu(o,r,e+1/3),this.g=mu(o,r,e),this.b=mu(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=fi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let n=O0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return yt.workingToColorSpace($n.copy(this),e),Math.round(at($n.r*255,0,255))*65536+Math.round(at($n.g*255,0,255))*256+Math.round(at($n.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace($n.copy(this),t);let n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=fi){yt.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,s=$n.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(_c);let n=Ka(dr.h,_c.h,t),s=Ka(dr.s,_c.s,t),r=Ka(dr.l,_c.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Pe;Pe.NAMES=O0;var G2=0,ys=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Hr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Oc,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vs=k2();function k2(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function H2(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Vs.floatView[0]=i;let e=Vs.uint32View[0],t=e>>23&511;return Vs.baseTable[t]+((e&8388607)>>Vs.shiftTable[t])}function W2(i){let e=i>>10;return Vs.uint32View[0]=Vs.mantissaTable[Vs.offsetTable[e]+(i&1023)]+Vs.exponentTable[e],Vs.floatView[0]}var cs=class{static toHalfFloat(e){return H2(e)}static fromHalfFloat(e){return W2(e)}},_n=new z,yc=new ue,z2=0,Yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wo(t,this.array)),t}setX(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wo(t,this.array)),t}setY(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wo(t,this.array)),t}setW(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hi(t,this.array),n=hi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=hi(t,this.array),n=hi(n,this.array),s=hi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=hi(t,this.array),n=hi(n,this.array),s=hi(s,this.array),r=hi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bu&&(e.usage=this.usage),e}};var nl=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var il=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y2=0,Zi=new Le,gu=new Gn,Oo=new z,Ui=new qi,Ha=new qi,Nn=new z,Mt=class i extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?il:nl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,n){return Zi.makeTranslation(e,t,n),this.applyMatrix4(Zi),this}scale(e,t,n){return Zi.makeScale(e,t,n),this.applyMatrix4(Zi),this}lookAt(e){return gu.lookAt(e),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(Ui.min,Ha.min),Ui.expandByPoint(Nn),Nn.addVectors(Ui.max,Ha.max),Ui.expandByPoint(Nn)):(Ui.expandByPoint(Ha.min),Ui.expandByPoint(Ha.max))}Ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Nn.fromBufferAttribute(a,l),c&&(Oo.fromBufferAttribute(e,l),Nn.add(Oo)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;let l=new z,h=new z,f=new z,u=new ue,d=new ue,g=new ue,x=new z,m=new z;function p(E,b,S){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let B=1/(d.x*g.y-g.x*d.y);isFinite(B)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(B),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(B),a[E].add(x),a[b].add(x),a[S].add(x),c[E].add(m),c[b].add(m),c[S].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,b=A.length;E<b;++E){let S=A[E],B=S.start,N=S.count;for(let R=B,V=B+N;R<V;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new z,_=new z,w=new z,T=new z;function C(E){w.fromBufferAttribute(s,E),T.copy(w);let b=a[E];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(T,b);let B=_.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,B)}for(let E=0,b=A.length;E<b;++E){let S=A[E],B=S.start,N=S.count;for(let R=B,V=B+N;R<V;R+=3)C(e.getX(R+0)),C(e.getX(R+1)),C(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Yt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},L1=new Le,Vr=new Hs,Mc=new as,N1=new z,Sc=new z,bc=new z,Ac=new z,xu=new z,Tc=new z,O1=new z,wc=new z,Xt=class extends Gn{constructor(e=new Mt,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(xu.fromBufferAttribute(f,e),o?Tc.addScaledVector(xu,h):Tc.addScaledVector(xu.sub(t),h))}t.add(Tc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(r),Vr.copy(e.ray).recast(e.near),!(Mc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Mc,N1)===null||Vr.origin.distanceToSquared(N1)>(e.far-e.near)**2))&&(L1.copy(r).invert(),Vr.copy(e.ray).applyMatrix4(L1),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=A,w=v;_<w;_+=3){let T=a.getX(_),C=a.getX(_+1),E=a.getX(_+2);s=Cc(this,p,e,n,l,h,f,T,C,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let A=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Cc(this,o,e,n,l,h,f,A,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=A,w=v;_<w;_+=3){let T=_,C=_+1,E=_+2;s=Cc(this,p,e,n,l,h,f,T,C,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let A=m,v=m+1,_=m+2;s=Cc(this,o,e,n,l,h,f,A,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function X2(i,e,t,n,s,r,o,a){let c;if(e.side===Xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===rs,a),c===null)return null;wc.copy(a),wc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wc);return l<t.near||l>t.far?null:{distance:l,point:wc.clone(),object:i}}function Cc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Sc),i.getVertexPosition(c,bc),i.getVertexPosition(l,Ac);let h=X2(i,e,t,n,Sc,bc,Ac,O1);if(h){let f=new z;mr.getBarycoord(O1,Sc,bc,Ac,f),s&&(h.uv=mr.getInterpolatedAttribute(s,a,c,l,f,new ue)),r&&(h.uv1=mr.getInterpolatedAttribute(r,a,c,l,f,new ue)),o&&(h.normal=mr.getInterpolatedAttribute(o,a,c,l,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};mr.getNormal(Sc,bc,Ac,u.normal),h.face=u,h.barycoord=f}return h}var Ms=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function g(x,m,p,A,v,_,w,T,C,E,b){let S=_/C,B=w/E,N=_/2,R=w/2,V=T/2,W=C+1,L=E+1,P=0,q=0,F=new z;for(let M=0;M<L;M++){let I=M*B-R;for(let y=0;y<W;y++){let D=y*S-N;F[x]=D*A,F[m]=I*v,F[p]=V,l.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=T>0?1:-1,h.push(F.x,F.y,F.z),f.push(y/C),f.push(1-M/E),P+=1}}for(let M=0;M<E;M++)for(let I=0;I<C;I++){let y=u+I+W*M,D=u+I+W*(M+1),k=u+(I+1)+W*(M+1),X=u+(I+1)+W*M;c.push(y,D,X),c.push(D,k,X),q+=6}a.addGroup(d,q,b),d+=q,u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ro(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function si(i){let e={};for(let t=0;t<i.length;t++){let n=ro(i[t]);for(let s in n)e[s]=n[s]}return e}function Z2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var ui={clone:ro,merge:si},K2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K2,this.fragmentShader=J2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=Z2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sl=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pr=new z,V1=new ue,G1=new ue,xn=class extends sl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,t){return this.getViewBounds(e,V1,G1),t.subVectors(G1,V1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vo=-90,Go=1,gr=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Vo,Go,e,t);s.layers=this.layers,this.add(s);let r=new xn(Vo,Go,e,t);r.layers=this.layers,this.add(r);let o=new xn(Vo,Go,e,t);o.layers=this.layers,this.add(o);let a=new xn(Vo,Go,e,t);a.layers=this.layers,this.add(a);let c=new xn(Vo,Go,e,t);c.layers=this.layers,this.add(c);let l=new xn(Vo,Go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rl=class extends ti{constructor(e=[],t=no,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xr=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Mn});r.uniforms.tEquirect.value=t;let o=new Xt(s,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Dt),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},On=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j2={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zr=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var k1=new z,H1=new ht,W1=new ht,Q2=new z,z1=new Le,Ec=new z,vu=new as,Y1=new Le,_u=new Hs,Yr=class extends Xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ec),this.boundingBox.expandByPoint(Ec)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new as),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ec),this.boundingSphere.expandByPoint(Ec)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(s),e.ray.intersectsSphere(vu)!==!1&&(Y1.copy(s).invert(),_u.copy(e.ray).applyMatrix4(Y1),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===T0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;H1.fromBufferAttribute(s.attributes.skinIndex,e),W1.fromBufferAttribute(s.attributes.skinWeight,e),k1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=W1.getComponent(r);if(o!==0){let a=H1.getComponent(r);z1.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Q2.copy(k1).applyMatrix4(z1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ta=class extends Gn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ni=class extends ti{constructor(e=null,t=1,n=1,s,r,o,a,c,l=yn,h=yn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},X1=new Le,$2=new Le,ol=class i{constructor(e=[],t=[]){this.uuid=wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$2;X1.multiplyMatrices(a,t[r]),X1.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ni(t,e,e,Tn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ta),this.bones.push(o),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ws=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ko=new Le,Z1=new Le,Rc=[],K1=new qi,eg=new Le,Wa=new Xt,za=new as,zs=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ko),K1.copy(e.boundingBox).applyMatrix4(ko),this.boundingBox.union(K1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ko),za.copy(e.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),e.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ko),Z1.multiplyMatrices(n,ko),Wa.matrixWorld=Z1,Wa.raycast(e,Rc);for(let o=0,a=Rc.length;o<a;o++){let c=Rc[o];c.instanceId=r,c.object=this,t.push(c)}Rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,Rh,kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yu=new z,tg=new z,ng=new st,ei=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yu.subVectors(n,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ng.getNormalMatrix(e),s=this.coplanarPoint(yu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new as,ig=new ue(.5,.5),Ic=new z,vr=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ss,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],A=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,p-g,w-A).normalize(),s[1].setComponents(l+o,d+h,p+g,w+A).normalize(),s[2].setComponents(l+a,d+f,p+x,w+v).normalize(),s[3].setComponents(l-a,d-f,p-x,w-v).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,d-u,p-m,w-_).normalize();else if(s[4].setComponents(l-c,d-u,p-m,w-_).normalize(),t===ss)s[5].setComponents(l+c,d+u,p+m,w+_).normalize();else if(t===el)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=ig.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ic.x=s.normal.x>0?e.max.x:e.min.x,Ic.y=s.normal.y>0?e.max.y:e.min.y,Ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var na=class extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},J1=new Le,Fu=new Hs,Bc=new as,Fc=new z,al=class extends Gn{constructor(e=new Mt,t=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;J1.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(J1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=l.getX(g);Fc.fromBufferAttribute(f,m),j1(Fc,m,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)Fc.fromBufferAttribute(f,g),j1(Fc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function j1(i,e,t,n,s,r,o){let a=Fu.distanceSqToPoint(i);if(a<t){let c=new z;Fu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xr=class extends ti{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends ti{constructor(e,t,n=br,s,r,o,a=yn,c=yn,l,h=Xo,f=1){if(h!==Xo&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ll=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var cl=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;A(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function A(){let _=new z,w=new z,T=0,C=(t-e)/n;for(let E=0;E<=r;E++){let b=[],S=E/r,B=S*(t-e)+e;for(let N=0;N<=s;N++){let R=N/s,V=R*c+a,W=Math.sin(V),L=Math.cos(V);w.x=B*W,w.y=-S*n+m,w.z=B*L,f.push(w.x,w.y,w.z),_.set(W,C,L).normalize(),u.push(_.x,_.y,_.z),d.push(R,1-S),b.push(g++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let S=x[b][E],B=x[b+1][E],N=x[b+1][E+1],R=x[b][E+1];(e>0||b!==0)&&(h.push(S,B,R),T+=3),(t>0||b!==r-1)&&(h.push(B,N,R),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){let w=g,T=new ue,C=new z,E=0,b=_===!0?e:t,S=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),g++;let B=g;for(let N=0;N<=s;N++){let V=N/s*c+a,W=Math.cos(V),L=Math.sin(V);C.x=b*L,C.y=m*S,C.z=b*W,f.push(C.x,C.y,C.z),u.push(0,S,0),T.x=W*.5+.5,T.y=L*.5*S+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){let R=w+N,V=B+N;_===!0?h.push(V,V+1,R):h.push(V+1,V,R),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new Le;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ia=class extends Ni{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends ia{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pc=new z,Mu=new rd,Su=new rd,bu=new rd,sa=class extends Ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Pc.subVectors(s[0],s[1]).add(s[0]),l=Pc);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Mu.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),Su.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),bu.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Su.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),bu.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Mu.calc(c),Su.calc(c),bu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Q1(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function sg(i,e){let t=1-i;return t*t*e}function rg(i,e){return 2*(1-i)*i*e}function og(i,e){return i*i*e}function Ja(i,e,t,n){return sg(i,e)+rg(i,t)+og(i,n)}function ag(i,e){let t=1-i;return t*t*t*e}function lg(i,e){let t=1-i;return 3*t*t*i*e}function cg(i,e){return 3*(1-i)*i*i*e}function hg(i,e){return i*i*i*e}function ja(i,e,t,n,s){return ag(i,e)+lg(i,t)+cg(i,n)+hg(i,s)}var hl=class extends Ni{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ja(e,s.x,r.x,o.x,a.x),ja(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Ni{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ja(e,s.x,r.x,o.x,a.x),ja(e,s.y,r.y,o.y,a.y),ja(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Ni{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends Ni{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Ni{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ja(e,s.x,r.x,o.x),Ja(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends Ni{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ja(e,s.x,r.x,o.x),Ja(e,s.y,r.y,o.y),Ja(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Q1(a,c.x,l.x,h.x,f.x),Q1(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:sa,CubicBezierCurve:hl,CubicBezierCurve3:Yc,EllipseCurve:ia,LineCurve:fl,LineCurve3:Xc,QuadraticBezierCurve:ul,QuadraticBezierCurve3:Zc,SplineCurve:dl}),Kc=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pu[s.type]().fromJSON(s))}return this}},ra=class extends Kc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fl(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ul(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new hl(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new dl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ia(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class extends ra{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ra().fromJSON(s))}return this}};function fg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=V0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=gg(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return pl(r,o,t,a,c,l,0),o}function V0(i,e,t,n,s){let r;if(s===Cg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=$1(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$1(o/n|0,i[o],i[o+1],r);return r&&oa(r,r.next)&&(gl(r),r=r.next),r}function Kr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||on(t.prev,t,t.next)===0)){if(gl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Mg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?dg(i,n,s,r):ug(i)){e.push(c.i,i.i,l.i),gl(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=pg(Kr(i),e),pl(i,e,t,n,s,r,2)):o===2&&mg(i,e,t,n,s,r):pl(Kr(i),e,t,n,s,r,1);break}}}function ug(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Xa(s,a,r,c,o,l,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),g=Math.min(h,f,u),x=Math.max(a,c,l),m=Math.max(h,f,u),p=Uu(d,g,e,t,n),A=Uu(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=A;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xa(a,h,c,f,l,u,v.x,v.y)&&on(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xa(a,h,c,f,l,u,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xa(a,h,c,f,l,u,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=A;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xa(a,h,c,f,l,u,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oa(n,s)&&k0(n,t,t.next,s)&&ml(n,s)&&ml(s,n)&&(e.push(n.i,t.i,s.i),gl(t),gl(t.next),t=i=s),t=t.next}while(t!==i);return Kr(t)}function mg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ag(o,a)){let c=H0(o,a);o=Kr(o,o.next),c=Kr(c,c.next),pl(o,e,t,n,s,r,0),pl(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=V0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(bg(l))}s.sort(xg);for(let r=0;r<s.length;r++)t=vg(s[r],t);return t}function xg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vg(i,e){let t=_g(i,e);if(!t)return e;let n=H0(t,i);return Kr(n,n.next),Kr(t,t.next)}function _g(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(oa(i,t))return t;do{if(oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&G0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ml(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&yg(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function yg(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function Mg(i,e,t,n){let s=i;do s.z===0&&(s.z=Uu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sg(s)}function Sg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Uu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function G0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Xa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&G0(i,e,t,n,s,r,o,a)}function Ag(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tg(i,e)&&(ml(i,e)&&ml(e,i)&&wg(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||oa(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oa(i,e){return i.x===e.x&&i.y===e.y}function k0(i,e,t,n){let s=Dc(on(i,e,t)),r=Dc(on(i,e,n)),o=Dc(on(t,n,i)),a=Dc(on(t,n,e));return!!(s!==r&&o!==a||s===0&&Uc(i,t,e)||r===0&&Uc(i,n,e)||o===0&&Uc(t,i,n)||a===0&&Uc(t,e,n))}function Uc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dc(i){return i>0?1:i<0?-1:0}function Tg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&k0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ml(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function wg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function H0(i,e){let t=Du(i.i,i.x,i.y),n=Du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $1(i,e,t,n){let s=Du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qu=class{static triangulate(e,t,n=2){return fg(e,t,n)}},vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];e0(e),t0(n,e);let o=e.length;t.forEach(e0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,t0(n,t[c]);let a=qu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function e0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function t0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jr=class i extends Mt{constructor(e=new ks([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Eg,v,_=!1,w,T,C,E;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,w=p.computeFrenetFrames(h,!1),T=new z,C=new z,E=new z),u||(m=0,d=0,g=0,x=0);let b=a.extractPoints(l),S=b.shape,B=b.holes;if(!vs.isClockWise(S)){S=S.reverse();for(let $=0,te=B.length;$<te;$++){let ee=B[$];vs.isClockWise(ee)&&(B[$]=ee.reverse())}}function R($){let ee=10000000000000001e-36,se=$[0];for(let me=1;me<=$.length;me++){let ge=me%$.length,ve=$[ge],Ue=ve.x-se.x,ke=ve.y-se.y,H=Ue*Ue+ke*ke,U=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(se.x),Math.abs(se.y)),J=ee*U*U;if(H<=J){$.splice(ge,1),me--;continue}se=ve}}R(S),B.forEach(R);let V=B.length,W=S;for(let $=0;$<V;$++){let te=B[$];S=S.concat(te)}function L($,te,ee){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(te,ee)}let P=S.length;function q($,te,ee){let se,me,ge,ve=$.x-te.x,Ue=$.y-te.y,ke=ee.x-$.x,H=ee.y-$.y,U=ve*ve+Ue*Ue,J=ve*H-Ue*ke;if(Math.abs(J)>Number.EPSILON){let le=Math.sqrt(U),de=Math.sqrt(ke*ke+H*H),ne=te.x-Ue/le,Re=te.y+ve/le,xe=ee.x-H/de,Te=ee.y+ke/de,Fe=((xe-ne)*H-(Te-Re)*ke)/(ve*H-Ue*ke);se=ne+ve*Fe-$.x,me=Re+Ue*Fe-$.y;let _e=se*se+me*me;if(_e<=2)return new ue(se,me);ge=Math.sqrt(_e/2)}else{let le=!1;ve>Number.EPSILON?ke>Number.EPSILON&&(le=!0):ve<-Number.EPSILON?ke<-Number.EPSILON&&(le=!0):Math.sign(Ue)===Math.sign(H)&&(le=!0),le?(se=-Ue,me=ve,ge=Math.sqrt(U)):(se=ve,me=Ue,ge=Math.sqrt(U/2))}return new ue(se/ge,me/ge)}let F=[];for(let $=0,te=W.length,ee=te-1,se=$+1;$<te;$++,ee++,se++)ee===te&&(ee=0),se===te&&(se=0),F[$]=q(W[$],W[ee],W[se]);let M=[],I,y=F.concat();for(let $=0,te=V;$<te;$++){let ee=B[$];I=[];for(let se=0,me=ee.length,ge=me-1,ve=se+1;se<me;se++,ge++,ve++)ge===me&&(ge=0),ve===me&&(ve=0),I[se]=q(ee[se],ee[ge],ee[ve]);M.push(I),y=y.concat(I)}let D;if(m===0)D=vs.triangulateShape(W,B);else{let $=[],te=[];for(let ee=0;ee<m;ee++){let se=ee/m,me=d*Math.cos(se*Math.PI/2),ge=g*Math.sin(se*Math.PI/2)+x;for(let ve=0,Ue=W.length;ve<Ue;ve++){let ke=L(W[ve],F[ve],ge);re(ke.x,ke.y,-me),se===0&&$.push(ke)}for(let ve=0,Ue=V;ve<Ue;ve++){let ke=B[ve];I=M[ve];let H=[];for(let U=0,J=ke.length;U<J;U++){let le=L(ke[U],I[U],ge);re(le.x,le.y,-me),se===0&&H.push(le)}se===0&&te.push(H)}}D=vs.triangulateShape($,te)}let k=D.length,X=g+x;for(let $=0;$<P;$++){let te=u?L(S[$],y[$],X):S[$];_?(C.copy(w.normals[0]).multiplyScalar(te.x),T.copy(w.binormals[0]).multiplyScalar(te.y),E.copy(v[0]).add(C).add(T),re(E.x,E.y,E.z)):re(te.x,te.y,0)}for(let $=1;$<=h;$++)for(let te=0;te<P;te++){let ee=u?L(S[te],y[te],X):S[te];_?(C.copy(w.normals[$]).multiplyScalar(ee.x),T.copy(w.binormals[$]).multiplyScalar(ee.y),E.copy(v[$]).add(C).add(T),re(E.x,E.y,E.z)):re(ee.x,ee.y,f/h*$)}for(let $=m-1;$>=0;$--){let te=$/m,ee=d*Math.cos(te*Math.PI/2),se=g*Math.sin(te*Math.PI/2)+x;for(let me=0,ge=W.length;me<ge;me++){let ve=L(W[me],F[me],se);re(ve.x,ve.y,f+ee)}for(let me=0,ge=B.length;me<ge;me++){let ve=B[me];I=M[me];for(let Ue=0,ke=ve.length;Ue<ke;Ue++){let H=L(ve[Ue],I[Ue],se);_?re(H.x,H.y+v[h-1].y,v[h-1].x+ee):re(H.x,H.y,f+ee)}}}Y(),K();function Y(){let $=s.length/3;if(u){let te=0,ee=P*te;for(let se=0;se<k;se++){let me=D[se];oe(me[2]+ee,me[1]+ee,me[0]+ee)}te=h+m*2,ee=P*te;for(let se=0;se<k;se++){let me=D[se];oe(me[0]+ee,me[1]+ee,me[2]+ee)}}else{for(let te=0;te<k;te++){let ee=D[te];oe(ee[2],ee[1],ee[0])}for(let te=0;te<k;te++){let ee=D[te];oe(ee[0]+P*h,ee[1]+P*h,ee[2]+P*h)}}n.addGroup($,s.length/3-$,0)}function K(){let $=s.length/3,te=0;he(W,te),te+=W.length;for(let ee=0,se=B.length;ee<se;ee++){let me=B[ee];he(me,te),te+=me.length}n.addGroup($,s.length/3-$,1)}function he($,te){let ee=$.length;for(;--ee>=0;){let se=ee,me=ee-1;me<0&&(me=$.length-1);for(let ge=0,ve=h+m*2;ge<ve;ge++){let Ue=P*ge,ke=P*(ge+1),H=te+se+Ue,U=te+me+Ue,J=te+me+ke,le=te+se+ke;ie(H,U,J,le)}}}function re($,te,ee){c.push($),c.push(te),c.push(ee)}function oe($,te,ee){fe($),fe(te),fe(ee);let se=s.length/3,me=A.generateTopUV(n,s,se-3,se-2,se-1);G(me[0]),G(me[1]),G(me[2])}function ie($,te,ee,se){fe($),fe(te),fe(se),fe(te),fe(ee),fe(se);let me=s.length/3,ge=A.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);G(ge[0]),G(ge[1]),G(ge[3]),G(ge[1]),G(ge[2]),G(ge[3])}function fe($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function G($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,e.options)}},Eg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-f),new ue(u,1-g),new ue(x,1-p)]:[new ue(a,1-c),new ue(h,1-f),new ue(d,1-g),new ue(m,1-p)]}};function Rg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let A=p*u-o;for(let v=0;v<l;v++){let _=v*f-r;g.push(_,-A,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let v=A+l*p,_=A+l*(p+1),w=A+1+l*(p+1),T=A+1+l*p;d.push(v,_,T),d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var jr=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new z,u=new z,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let A=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let T=w/t;f.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(T+_,1-v),A.push(l++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){let v=h[p][A+1],_=h[p][A],w=h[p+1][A],T=h[p+1][A+1];(p!==0||o>0)&&d.push(v,_,T),(p!==n-1||c<Math.PI)&&d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xl=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ii=class extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vl=class extends ii{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _l=class extends ys{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Jc=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=e,a=2*t-n;break;case Ru:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eu:o=e,c=2*n-t;break;case Ru:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,A=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+A*o[l+w]+v*o[c+w]+_*o[f+w];return r}},$c=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},eh=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qc(t,this.TimeBufferType),this.values=qc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qc(e.times,Array),values:qc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case Gc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ig(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Gc;var _r=class extends Oi{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Qa;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}};th.prototype.ValueTypeName="color";var nh=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}};nh.prototype.ValueTypeName="number";var ih=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},yl=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Oi{constructor(e,t,n){super(e,t,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Qa;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}};sh.prototype.ValueTypeName="vector";var Yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},rh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ol=new rh,Xs=class{constructor(e){this.manager=e!==void 0?e:Ol,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os={},Lu=class extends Error{constructor(e,t){super(e),this.response=t}},Ml=class extends Xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yo.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Os[e]!==void 0){Os[e].push({onLoad:t,onProgress:n,onError:s});return}Os[e]=[],Os[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Os[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,x=0,m=new ReadableStream({start(p){A();function A(){f.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,C=h.length;T<C;T++){let E=h[T];E.onProgress&&E.onProgress(w)}p.enqueue(_),A()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Lu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Yo.add(`file:${e}`,l);let h=Os[e];delete Os[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Os[e];if(h===void 0)throw this.manager.itemError(e),l;delete Os[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=new WeakMap,oh=class extends Xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Ho.get(o);f===void 0&&(f=[],Ho.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Ko("img");function c(){h(),t&&t(this);let f=Ho.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ho.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),Yo.remove(`image:${e}`);let u=Ho.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Ho.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Sl=class extends Xs{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new ni,a=new Ml(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:xs,o.wrapT=l.wrapT!==void 0?l.wrapT:xs,o.magFilter=l.magFilter!==void 0?l.magFilter:Dt,o.minFilter=l.minFilter!==void 0?l.minFilter:Dt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=An),l.mipmapCount===1&&(o.minFilter=Dt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},bl=class extends Xs{constructor(e){super(e)}load(e,t,n,s){let r=new ti,o=new oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},aa=class extends Gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Al=class extends aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Au=new Le,n0=new z,i0=new z,ah=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var s0=new Le,Ya=new z,Tu=new z,Nu=class extends ah{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ya.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ya),Tu.copy(n.position),Tu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tu),n.updateMatrixWorld(),s.makeTranslation(-Ya.x,-Ya.y,-Ya.z),s0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(s0,n.coordinateSystem,n.reversedDepth)}},la=class extends aa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$r=class extends sl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends ah{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tl=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lh=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},wl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var od="\\[\\]\\.:\\/",Bg=new RegExp("["+od+"]","g"),ad="[^"+od+"]",Fg="[^"+od.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",ad),Ug=/(WCOD+)?/.source.replace("WCOD",Fg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),Lg=new RegExp("^"+Pg+Ug+Dg+qg+"$"),Ng=["material","materials","bones","map"],Vu=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(e){let t=Lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Vu;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C8=new Float32Array(1);var r0=new Le,Cl=class{constructor(e,t,n=0,s=1/0){this.ray=new Hs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return r0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(r0),this}intersectObject(e,t=!0,n=[]){return Gu(e,this,n,t),n.sort(o0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gu(e[s],this,n,t);return n.sort(o0),n}};function o0(i,e){return i.distance-e.distance}function Gu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gu(r[o],e,t,!0)}}var ca=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var El=class{constructor(){this.type="ShapePath",this.color=new Pe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ra,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let A=[];for(let v=0,_=p.length;v<_;v++){let w=p[v],T=new ks;T.curves=w.curves,A.push(T)}return A}function n(p,A){let v=A.length,_=!1;for(let w=v-1,T=0;T<v;w=T++){let C=A[w],E=A[T],b=E.x-C.x,S=E.y-C.y;if(Math.abs(S)>Number.EPSILON){if(S<0&&(C=A[T],b=-b,E=A[w],S=-S),p.y<C.y||p.y>E.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{let B=S*(p.x-C.x)-b*(p.y-C.y);if(B===0)return!0;if(B<0)continue;_=!_}}else{if(p.y!==C.y)continue;if(E.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=E.x)return!0}}return _}let s=vs.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new ks,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=e?!h:h;let f=[],u=[],d=[],g=0,x;u[g]=void 0,d[g]=[];for(let p=0,A=r.length;p<A;p++)a=r[p],x=a.getPoints(),o=s(x),o=e?!o:o,o?(!h&&u[g]&&g++,u[g]={s:new ks,p:x},u[g].s.curves=a.curves,h&&g++,d[g]=[]):d[g].push({h:a,p:x[0]});if(!u[0])return t(r);if(u.length>1){let p=!1,A=0;for(let v=0,_=u.length;v<_;v++)f[v]=[];for(let v=0,_=u.length;v<_;v++){let w=d[v];for(let T=0;T<w.length;T++){let C=w[T],E=!0;for(let b=0;b<u.length;b++)n(C.p,u[b].p)&&(v!==b&&A++,E?(E=!1,f[b].push(C)):p=!0);E&&f[v].push(C)}}A>0&&p===!1&&(d=f)}let m;for(let p=0,A=u.length;p<A;p++){c=u[p].s,l.push(c),m=d[p];for(let v=0,_=m.length;v<_;v++)c.holes.push(m[v].h)}return l}},Rl=class extends _s{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ld(i,e,t,n){let s=Og(n);switch(t){case ju:return i*e;case Rh:return i*e/s.components*s.byteLength;case Ih:return i*e/s.components*s.byteLength;case $u:return i*e*2/s.components*s.byteLength;case Bh:return i*e*2/s.components*s.byteLength;case Qu:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Fh:return i*e*4/s.components*s.byteLength;case Dl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uh:case qh:return Math.max(i,16)*Math.max(e,8)/4;case Ph:case Dh:return Math.max(i,8)*Math.max(e,8)/2;case Lh:case Nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ef:case tf:case nf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sf:case rf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case of:case af:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(i){switch(i){case Vi:case Xu:return{byteLength:1,components:1};case ua:case Zu:case Ct:return{byteLength:2,components:1};case Ch:case Eh:return{byteLength:2,components:4};case br:case wh:case kn:return{byteLength:4,components:1};case Ku:case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t3=`#ifdef USE_IRIDESCENCE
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
#endif`,n3=`#ifdef USE_BUMPMAP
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
#endif`,i3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f3=`#define PI 3.141592653589793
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
} // validated`,u3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d3=`vec3 transformedNormal = objectNormal;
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
#endif`,p3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v3="gl_FragColor = linearToOutputTexel( gl_FragColor );",_3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y3=`#ifdef USE_ENVMAP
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
#endif`,M3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S3=`#ifdef USE_ENVMAP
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
#endif`,b3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A3=`#ifdef USE_ENVMAP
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
#endif`,T3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R3=`#ifdef USE_GRADIENTMAP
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
}`,I3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P3=`uniform bool receiveShadow;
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
#endif`,U3=`#ifdef USE_ENVMAP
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
#endif`,D3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O3=`PhysicalMaterial material;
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
#endif`,V3=`struct PhysicalMaterial {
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
}`,G3=`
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
#endif`,k3=`#if defined( RE_IndirectDiffuse )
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
#endif`,H3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j3=`#if defined( USE_POINTS_UV )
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
#endif`,Q3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t4=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i4=`#ifdef USE_MORPHTARGETS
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
#endif`,s4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h4=`#ifdef USE_NORMALMAP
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
#endif`,f4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w4=`float getShadowMask() {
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
}`,C4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E4=`#ifdef USE_SKINNING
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
#endif`,R4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I4=`#ifdef USE_SKINNING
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
#endif`,B4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D4=`#ifdef USE_TRANSMISSION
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
#endif`,q4=`#ifdef USE_TRANSMISSION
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
#endif`,L4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k4=`uniform sampler2D t2D;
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
}`,H4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X4=`#include <common>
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
}`,Z4=`#if DEPTH_PACKING == 3200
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
}`,K4=`#define DISTANCE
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
}`,J4=`#define DISTANCE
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
}`,j4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$4=`uniform float scale;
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
}`,e5=`uniform vec3 diffuse;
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
}`,t5=`#include <common>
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
}`,n5=`uniform vec3 diffuse;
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
}`,i5=`#define LAMBERT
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
}`,s5=`#define LAMBERT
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
}`,r5=`#define MATCAP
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
}`,o5=`#define MATCAP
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
}`,a5=`#define NORMAL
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
}`,l5=`#define NORMAL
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
}`,c5=`#define PHONG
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
}`,h5=`#define PHONG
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
}`,f5=`#define STANDARD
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
}`,u5=`#define STANDARD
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
}`,d5=`#define TOON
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
}`,p5=`#define TOON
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
}`,m5=`uniform float size;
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
}`,g5=`uniform vec3 diffuse;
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
}`,x5=`#include <common>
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
}`,v5=`uniform vec3 color;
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
}`,_5=`uniform float rotation;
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
}`,y5=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:kg,alphahash_pars_fragment:Hg,alphamap_fragment:Wg,alphamap_pars_fragment:zg,alphatest_fragment:Yg,alphatest_pars_fragment:Xg,aomap_fragment:Zg,aomap_pars_fragment:Kg,batching_pars_vertex:Jg,batching_vertex:jg,begin_vertex:Qg,beginnormal_vertex:$g,bsdfs:e3,iridescence_fragment:t3,bumpmap_pars_fragment:n3,clipping_planes_fragment:i3,clipping_planes_pars_fragment:s3,clipping_planes_pars_vertex:r3,clipping_planes_vertex:o3,color_fragment:a3,color_pars_fragment:l3,color_pars_vertex:c3,color_vertex:h3,common:f3,cube_uv_reflection_fragment:u3,defaultnormal_vertex:d3,displacementmap_pars_vertex:p3,displacementmap_vertex:m3,emissivemap_fragment:g3,emissivemap_pars_fragment:x3,colorspace_fragment:v3,colorspace_pars_fragment:_3,envmap_fragment:y3,envmap_common_pars_fragment:M3,envmap_pars_fragment:S3,envmap_pars_vertex:b3,envmap_physical_pars_fragment:U3,envmap_vertex:A3,fog_vertex:T3,fog_pars_vertex:w3,fog_fragment:C3,fog_pars_fragment:E3,gradientmap_pars_fragment:R3,lightmap_pars_fragment:I3,lights_lambert_fragment:B3,lights_lambert_pars_fragment:F3,lights_pars_begin:P3,lights_toon_fragment:D3,lights_toon_pars_fragment:q3,lights_phong_fragment:L3,lights_phong_pars_fragment:N3,lights_physical_fragment:O3,lights_physical_pars_fragment:V3,lights_fragment_begin:G3,lights_fragment_maps:k3,lights_fragment_end:H3,logdepthbuf_fragment:W3,logdepthbuf_pars_fragment:z3,logdepthbuf_pars_vertex:Y3,logdepthbuf_vertex:X3,map_fragment:Z3,map_pars_fragment:K3,map_particle_fragment:J3,map_particle_pars_fragment:j3,metalnessmap_fragment:Q3,metalnessmap_pars_fragment:$3,morphinstance_vertex:e4,morphcolor_vertex:t4,morphnormal_vertex:n4,morphtarget_pars_vertex:i4,morphtarget_vertex:s4,normal_fragment_begin:r4,normal_fragment_maps:o4,normal_pars_fragment:a4,normal_pars_vertex:l4,normal_vertex:c4,normalmap_pars_fragment:h4,clearcoat_normal_fragment_begin:f4,clearcoat_normal_fragment_maps:u4,clearcoat_pars_fragment:d4,iridescence_pars_fragment:p4,opaque_fragment:m4,packing:g4,premultiplied_alpha_fragment:x4,project_vertex:v4,dithering_fragment:_4,dithering_pars_fragment:y4,roughnessmap_fragment:M4,roughnessmap_pars_fragment:S4,shadowmap_pars_fragment:b4,shadowmap_pars_vertex:A4,shadowmap_vertex:T4,shadowmask_pars_fragment:w4,skinbase_vertex:C4,skinning_pars_vertex:E4,skinning_vertex:R4,skinnormal_vertex:I4,specularmap_fragment:B4,specularmap_pars_fragment:F4,tonemapping_fragment:P4,tonemapping_pars_fragment:U4,transmission_fragment:D4,transmission_pars_fragment:q4,uv_pars_fragment:L4,uv_pars_vertex:N4,uv_vertex:O4,worldpos_vertex:V4,background_vert:G4,background_frag:k4,backgroundCube_vert:H4,backgroundCube_frag:W4,cube_vert:z4,cube_frag:Y4,depth_vert:X4,depth_frag:Z4,distanceRGBA_vert:K4,distanceRGBA_frag:J4,equirect_vert:j4,equirect_frag:Q4,linedashed_vert:$4,linedashed_frag:e5,meshbasic_vert:t5,meshbasic_frag:n5,meshlambert_vert:i5,meshlambert_frag:s5,meshmatcap_vert:r5,meshmatcap_frag:o5,meshnormal_vert:a5,meshnormal_frag:l5,meshphong_vert:c5,meshphong_frag:h5,meshphysical_vert:f5,meshphysical_frag:u5,meshtoon_vert:d5,meshtoon_frag:p5,points_vert:m5,points_frag:g5,shadow_vert:x5,shadow_frag:v5,sprite_vert:_5,sprite_frag:y5},Ee={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},bs={basic:{uniforms:si([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:si([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:si([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:si([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:si([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:si([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:si([Ee.points,Ee.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:si([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:si([Ee.common,Ee.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:si([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:si([Ee.sprite,Ee.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:si([Ee.common,Ee.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:si([Ee.lights,Ee.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};bs.physical={uniforms:si([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var cf={r:0,b:0,g:0},oo=new Li,M5=new Le;function S5(i,e,t,n,s,r,o){let a=new Pe(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,w=g(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===Pl)?(h===void 0&&(h=new Xt(new Ms(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:ro(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oo.copy(_.backgroundRotation),oo.x*=-1,oo.y*=-1,oo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M5.makeRotationFromEuler(oo)),h.material.toneMapped=yt.getTransfer(w.colorSpace)!==Ft,(f!==w||u!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Xt(new Ys(2,2),new At({name:"BackgroundMaterial",uniforms:ro(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=yt.getTransfer(w.colorSpace)!==Ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,u=w.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(cf,sd(i)),n.buffers.color.setClear(cf.r,cf.g,cf.b,_,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:A}}function b5(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(S,B,N,R,V){let W=!1,L=f(R,N,B);r!==L&&(r=L,l(r.object)),W=d(S,R,N,V),W&&g(S,R,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(S,B,N,R),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,B,N){let R=N.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let W=V[B.id];W===void 0&&(W={},V[B.id]=W);let L=W[R];return L===void 0&&(L=u(c()),W[R]=L),L}function u(S){let B=[],N=[],R=[];for(let V=0;V<t;V++)B[V]=0,N[V]=0,R[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:R,object:S,attributes:{},index:null}}function d(S,B,N,R){let V=r.attributes,W=B.attributes,L=0,P=N.getAttributes();for(let q in P)if(P[q].location>=0){let M=V[q],I=W[q];if(I===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(I=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(I=S.instanceColor)),M===void 0||M.attribute!==I||I&&M.data!==I.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function g(S,B,N,R){let V={},W=B.attributes,L=0,P=N.getAttributes();for(let q in P)if(P[q].location>=0){let M=W[q];M===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(M=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(M=S.instanceColor));let I={};I.attribute=M,M&&M.data&&(I.data=M.data),V[q]=I,L++}r.attributes=V,r.attributesNum=L,r.index=R}function x(){let S=r.newAttributes;for(let B=0,N=S.length;B<N;B++)S[B]=0}function m(S){p(S,0)}function p(S,B){let N=r.newAttributes,R=r.enabledAttributes,V=r.attributeDivisors;N[S]=1,R[S]===0&&(i.enableVertexAttribArray(S),R[S]=1),V[S]!==B&&(i.vertexAttribDivisor(S,B),V[S]=B)}function A(){let S=r.newAttributes,B=r.enabledAttributes;for(let N=0,R=B.length;N<R;N++)B[N]!==S[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function v(S,B,N,R,V,W,L){L===!0?i.vertexAttribIPointer(S,B,N,V,W):i.vertexAttribPointer(S,B,N,R,V,W)}function _(S,B,N,R){x();let V=R.attributes,W=N.getAttributes(),L=B.defaultAttributeValues;for(let P in W){let q=W[P];if(q.location>=0){let F=V[P];if(F===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(F=S.instanceColor)),F!==void 0){let M=F.normalized,I=F.itemSize,y=e.get(F);if(y===void 0)continue;let D=y.buffer,k=y.type,X=y.bytesPerElement,Y=k===i.INT||k===i.UNSIGNED_INT||F.gpuType===wh;if(F.isInterleavedBufferAttribute){let K=F.data,he=K.stride,re=F.offset;if(K.isInstancedInterleavedBuffer){for(let oe=0;oe<q.locationSize;oe++)p(q.location+oe,K.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe);i.bindBuffer(i.ARRAY_BUFFER,D);for(let oe=0;oe<q.locationSize;oe++)v(q.location+oe,I/q.locationSize,k,M,he*X,(re+I/q.locationSize*oe)*X,Y)}else{if(F.isInstancedBufferAttribute){for(let K=0;K<q.locationSize;K++)p(q.location+K,F.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let K=0;K<q.locationSize;K++)m(q.location+K);i.bindBuffer(i.ARRAY_BUFFER,D);for(let K=0;K<q.locationSize;K++)v(q.location+K,I/q.locationSize,k,M,I*X,I/q.locationSize*K*X,Y)}}else if(L!==void 0){let M=L[P];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(q.location,M);break;case 3:i.vertexAttrib3fv(q.location,M);break;case 4:i.vertexAttrib4fv(q.location,M);break;default:i.vertexAttrib1fv(q.location,M)}}}}A()}function w(){E();for(let S in n){let B=n[S];for(let N in B){let R=B[N];for(let V in R)h(R[V].object),delete R[V];delete B[N]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let B=n[S.id];for(let N in B){let R=B[N];for(let V in R)h(R[V].object),delete R[V];delete B[N]}delete n[S.id]}function C(S){for(let B in n){let N=n[B];if(N[S.id]===void 0)continue;let R=N[S.id];for(let V in R)h(R[V].object),delete R[V];delete N[S.id]}}function E(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function A5(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function T5(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let E=C===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Vi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==kn&&!E)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function w5(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ei,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let A=r?0:n,v=A*4,_=p.clippingState||null;c.value=_,_=h(g,u,v,d);for(let w=0;w!==v;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(A,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function C5(i){let e=new WeakMap;function t(o,a){return a===fa?o.mapping=no:a===Ah&&(o.mapping=io),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fa||a===Ah)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xr(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var pa=4,W0=[.125,.215,.35,.446,.526,.582],co=20,cd=new $r,z0=new Pe,hd=null,fd=0,ud=0,dd=!1,lo=(1+Math.sqrt(5))/2,da=1/lo,Y0=[new z(-lo,da,0),new z(lo,da,0),new z(-da,0,lo),new z(da,0,lo),new z(0,lo,-da),new z(0,lo,da),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],E5=new z,ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=E5}=r;hd=this._renderer.getRenderTarget(),fd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hd,fd,ud),this._renderer.xr.enabled=dd,e.scissorTest=!1,hf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hd=this._renderer.getRenderTarget(),fd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:Ct,format:Tn,colorSpace:os,depthBuffer:!1},s=X0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R5(r)),this._blurMaterial=I5(r,e,t)}return s}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,cd)}_sceneToCubeUV(e,t,n,s,r){let c=new xn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(z0),f.toneMapping=Zs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ls({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),m=new Xt(new Ms,x),p=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,p=!0):(x.color.copy(z0),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;hf(s,_*w,v>2?w:0,w,w),f.setRenderTarget(s),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===no||e.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;hf(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,cd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Y0[(s-r-1)%Y0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*co-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):co;m>co&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${co}`);let p=[],A=0;for(let C=0;C<co;++C){let E=C/x,b=Math.exp(-E*E/2);p.push(b),C===0?A+=b:C<m&&(A+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/A;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let _=this._sizeLods[s],w=3*_*(s>v-pa?s-v+pa:0),T=4*(this._cubeSize-_);hf(t,w,T,3*_,2*_),c.setRenderTarget(t),c.render(f,cd)}};function R5(i){let e=[],t=[],n=[],s=i,r=i-pa+1+W0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-pa?c=W0[o-i+pa-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,E=T>2?0:-1,b=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];A.set(b,x*g*T),v.set(u,m*g*T);let S=[T,T,T,T,T,T];_.set(S,p*g*T)}let w=new Mt;w.setAttribute("position",new Yt(A,x)),w.setAttribute("uv",new Yt(v,m)),w.setAttribute("faceIndex",new Yt(_,p)),e.push(w),s>pa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function X0(i,e,t){let n=new Qt(i,e,t);return n.texture.mapping=Pl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hf(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I5(i,e,t){let n=new Float32Array(co),s=new z(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:co,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bd(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Z0(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bd(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function K0(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function bd(){return`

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
	`}function B5(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fa||c===Ah,h=c===no||c===io;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ga(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ga(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function F5(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P5(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let v=0,_=A.length;v<_;v+=3){let w=A[v+0],T=A[v+1],C=A[v+2];u.push(w,T,T,C,C,w)}}else if(g!==void 0){let A=g.array;x=g.version;for(let v=0,_=A.length/3-1;v<_;v+=3){let w=v+0,T=v+1,C=v+2;u.push(w,T,T,C,C,w)}}else return;let m=new(id(u)?il:nl)(u,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function U5(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*x[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function D5(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q5(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*w*4*f),C=new tl(T,_,w,f);C.type=kn,C.needsUpdate=!0;let E=v*4;for(let S=0;S<f;S++){let B=m[S],N=p[S],R=A[S],V=_*w*4*S;for(let W=0;W<B.count;W++){let L=W*E;d===!0&&(s.fromBufferAttribute(B,W),T[V+L+0]=s.x,T[V+L+1]=s.y,T[V+L+2]=s.z,T[V+L+3]=0),g===!0&&(s.fromBufferAttribute(N,W),T[V+L+4]=s.x,T[V+L+5]=s.y,T[V+L+6]=s.z,T[V+L+7]=0),x===!0&&(s.fromBufferAttribute(R,W),T[V+L+8]=s.x,T[V+L+9]=s.y,T[V+L+10]=s.z,T[V+L+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ue(_,w)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function L5(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var pp=new ti,J0=new Zr(1,1),mp=new tl,gp=new Wc,xp=new rl,j0=[],Q0=[],$0=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function xa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=j0[s];if(r===void 0&&(r=new Float32Array(s),j0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function df(i,e){let t=Q0[e];t===void 0&&(t=new Int32Array(e),Q0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function V5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function G5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function k5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(wn(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),Cn(t,n)}}function H5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(wn(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),Cn(t,n)}}function W5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(wn(t,n))return;$0.set(n),i.uniformMatrix4fv(this.addr,!1,$0),Cn(t,n)}}function z5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function X5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function Z5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function K5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function j5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function Q5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function $5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(J0.compareFunction=ed,r=J0):r=pp,t.setTexture2D(e||r,s)}function e6(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gp,s)}function t6(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xp,s)}function n6(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mp,s)}function i6(i){switch(i){case 5126:return N5;case 35664:return O5;case 35665:return V5;case 35666:return G5;case 35674:return k5;case 35675:return H5;case 35676:return W5;case 5124:case 35670:return z5;case 35667:case 35671:return Y5;case 35668:case 35672:return X5;case 35669:case 35673:return Z5;case 5125:return K5;case 36294:return J5;case 36295:return j5;case 36296:return Q5;case 35678:case 36198:case 36298:case 36306:case 35682:return $5;case 35679:case 36299:case 36307:return e6;case 35680:case 36300:case 36308:case 36293:return t6;case 36289:case 36303:case 36311:case 36292:return n6}}function s6(i,e){i.uniform1fv(this.addr,e)}function r6(i,e){let t=xa(e,this.size,2);i.uniform2fv(this.addr,t)}function o6(i,e){let t=xa(e,this.size,3);i.uniform3fv(this.addr,t)}function a6(i,e){let t=xa(e,this.size,4);i.uniform4fv(this.addr,t)}function l6(i,e){let t=xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c6(i,e){let t=xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h6(i,e){let t=xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f6(i,e){i.uniform1iv(this.addr,e)}function u6(i,e){i.uniform2iv(this.addr,e)}function d6(i,e){i.uniform3iv(this.addr,e)}function p6(i,e){i.uniform4iv(this.addr,e)}function m6(i,e){i.uniform1uiv(this.addr,e)}function g6(i,e){i.uniform2uiv(this.addr,e)}function x6(i,e){i.uniform3uiv(this.addr,e)}function v6(i,e){i.uniform4uiv(this.addr,e)}function _6(i,e,t){let n=this.cache,s=e.length,r=df(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pp,r[o])}function y6(i,e,t){let n=this.cache,s=e.length,r=df(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gp,r[o])}function M6(i,e,t){let n=this.cache,s=e.length,r=df(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xp,r[o])}function S6(i,e,t){let n=this.cache,s=e.length,r=df(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mp,r[o])}function b6(i){switch(i){case 5126:return s6;case 35664:return r6;case 35665:return o6;case 35666:return a6;case 35674:return l6;case 35675:return c6;case 35676:return h6;case 5124:case 35670:return f6;case 35667:case 35671:return u6;case 35668:case 35672:return d6;case 35669:case 35673:return p6;case 5125:return m6;case 36294:return g6;case 36295:return x6;case 36296:return v6;case 35678:case 36198:case 36298:case 36306:case 35682:return _6;case 35679:case 36299:case 36307:return y6;case 35680:case 36300:case 36308:case 36293:return M6;case 36289:case 36303:case 36311:case 36292:return S6}}var md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i6(t.type)}},gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b6(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function np(i,e){i.seq.push(e),i.map[e.id]=e}function A6(i,e,t){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),o=pd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){np(t,l===void 0?new md(a,i,e):new gd(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new xd(a),np(t,f)),t=f}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);A6(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T6=37297,w6=0;function C6(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sp=new st;function E6(i){yt._getMatrix(sp,yt.workingColorSpace,i);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case $a:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+C6(i.getShaderSource(e),a)}else return r}function R6(i,e){let t=E6(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I6(i,e){let t;switch(e){case vh:t="Linear";break;case _h:t="Reinhard";break;case yh:t="Cineon";break;case ha:t="ACESFilmic";break;case Sh:t="AgX";break;case bh:t="Neutral";break;case Mh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ff=new z;function B6(){yt.getLuminanceCoefficients(ff);let i=ff.x.toFixed(4),e=ff.y.toFixed(4),t=ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F6(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vl).join(`
`)}function P6(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U6(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vl(i){return i!==""}function op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D6=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(D6,L6)}var q6=new Map;function L6(i,e){let t=lt[e];if(t===void 0){let n=q6.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vd(t)}var N6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(i){return i.replace(N6,O6)}function O6(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function V6(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ss&&(e="SHADOWMAP_TYPE_VSM"),e}function G6(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case Pl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k6(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case io:e="ENVMAP_MODE_REFRACTION";break}return e}function H6(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yu:e="ENVMAP_BLENDING_MULTIPLY";break;case b0:e="ENVMAP_BLENDING_MIX";break;case A0:e="ENVMAP_BLENDING_ADD";break}return e}function W6(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z6(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=V6(t),l=G6(t),h=k6(t),f=H6(t),u=W6(t),d=F6(t),g=P6(r),x=s.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vl).join(`
`),p.length>0&&(p+=`
`)):(m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vl).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zs?"#define TONE_MAPPING":"",t.toneMapping!==Zs?lt.tonemapping_pars_fragment:"",t.toneMapping!==Zs?I6("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,R6("linearToOutputTexel",t.outputColorSpace),B6(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vl).join(`
`)),o=vd(o),o=op(o,t),o=ap(o,t),a=vd(a),a=op(a,t),a=ap(a,t),o=lp(o),a=lp(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=A+m+o,_=A+p+a,w=ip(s,s.VERTEX_SHADER,v),T=ip(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(B){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(T)||"",W=N.trim(),L=R.trim(),P=V.trim(),q=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let M=rp(s,w,"vertex"),I=rp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+M+`
`+I)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(L===""||P==="")&&(F=!1);F&&(B.diagnostics={runnable:q,programLog:W,vertexShader:{log:L,prefix:m},fragmentShader:{log:P,prefix:p}})}s.deleteShader(w),s.deleteShader(T),E=new ma(s,x),b=U6(s,x)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,T6)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w6++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var Y6=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yd(e),t.set(e,n)),n}},yd=class{constructor(e){this.id=Y6++,this.code=e,this.usedTimes=0}};function X6(i,e,t,n,s,r,o){let a=new Qo,c=new _d,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,B,N,R){let V=N.fog,W=R.geometry,L=b.isMeshStandardMaterial?N.environment:null,P=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),q=P&&P.mapping===Pl?P.image.height:null,F=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let M=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,I=M!==void 0?M.length:0,y=0;W.morphAttributes.position!==void 0&&(y=1),W.morphAttributes.normal!==void 0&&(y=2),W.morphAttributes.color!==void 0&&(y=3);let D,k,X,Y;if(F){let bt=bs[F];D=bt.vertexShader,k=bt.fragmentShader}else D=b.vertexShader,k=b.fragmentShader,c.update(b),X=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let K=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),re=R.isInstancedMesh===!0,oe=R.isBatchedMesh===!0,ie=!!b.map,fe=!!b.matcap,G=!!P,$=!!b.aoMap,te=!!b.lightMap,ee=!!b.bumpMap,se=!!b.normalMap,me=!!b.displacementMap,ge=!!b.emissiveMap,ve=!!b.metalnessMap,Ue=!!b.roughnessMap,ke=b.anisotropy>0,H=b.clearcoat>0,U=b.dispersion>0,J=b.iridescence>0,le=b.sheen>0,de=b.transmission>0,ne=ke&&!!b.anisotropyMap,Re=H&&!!b.clearcoatMap,xe=H&&!!b.clearcoatNormalMap,Te=H&&!!b.clearcoatRoughnessMap,Fe=J&&!!b.iridescenceMap,_e=J&&!!b.iridescenceThicknessMap,we=le&&!!b.sheenColorMap,ze=le&&!!b.sheenRoughnessMap,Oe=!!b.specularMap,Ae=!!b.specularColorMap,Xe=!!b.specularIntensityMap,Z=de&&!!b.transmissionMap,ye=de&&!!b.thicknessMap,be=!!b.gradientMap,De=!!b.alphaMap,Me=b.alphaTest>0,pe=!!b.alphaHash,Ne=!!b.extensions,it=Zs;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(it=i.toneMapping);let Nt={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:D,fragmentShader:k,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:oe,batchingColor:oe&&R._colorsTexture!==null,instancing:re,instancingColor:re&&R.instanceColor!==null,instancingMorph:re&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:os,alphaToCoverage:!!b.alphaToCoverage,map:ie,matcap:fe,envMap:G,envMapMode:G&&P.mapping,envMapCubeUVHeight:q,aoMap:$,lightMap:te,bumpMap:ee,normalMap:se,displacementMap:u&&me,emissiveMap:ge,normalMapObjectSpace:se&&b.normalMapType===R0,normalMapTangentSpace:se&&b.normalMapType===lf,metalnessMap:ve,roughnessMap:Ue,anisotropy:ke,anisotropyMap:ne,clearcoat:H,clearcoatMap:Re,clearcoatNormalMap:xe,clearcoatRoughnessMap:Te,dispersion:U,iridescence:J,iridescenceMap:Fe,iridescenceThicknessMap:_e,sheen:le,sheenColorMap:we,sheenRoughnessMap:ze,specularMap:Oe,specularColorMap:Ae,specularIntensityMap:Xe,transmission:de,transmissionMap:Z,thicknessMap:ye,gradientMap:be,opaque:b.transparent===!1&&b.blending===Hr&&b.alphaToCoverage===!1,alphaMap:De,alphaTest:Me,alphaHash:pe,combine:b.combine,mapUv:ie&&x(b.map.channel),aoMapUv:$&&x(b.aoMap.channel),lightMapUv:te&&x(b.lightMap.channel),bumpMapUv:ee&&x(b.bumpMap.channel),normalMapUv:se&&x(b.normalMap.channel),displacementMapUv:me&&x(b.displacementMap.channel),emissiveMapUv:ge&&x(b.emissiveMap.channel),metalnessMapUv:ve&&x(b.metalnessMap.channel),roughnessMapUv:Ue&&x(b.roughnessMap.channel),anisotropyMapUv:ne&&x(b.anisotropyMap.channel),clearcoatMapUv:Re&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(b.sheenRoughnessMap.channel),specularMapUv:Oe&&x(b.specularMap.channel),specularColorMapUv:Ae&&x(b.specularColorMap.channel),specularIntensityMapUv:Xe&&x(b.specularIntensityMap.channel),transmissionMapUv:Z&&x(b.transmissionMap.channel),thicknessMapUv:ye&&x(b.thicknessMap.channel),alphaMapUv:De&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(se||ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!W.attributes.uv&&(ie||De),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:ie&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:ge&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)S.push(B),S.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(A(S,b),v(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function A(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=g[b.type],B;if(S){let N=bs[S];B=ui.clone(N.uniforms)}else B=b.uniforms;return B}function w(b,S){let B;for(let N=0,R=h.length;N<R;N++){let V=h[N];if(V.cacheKey===S){B=V,++B.usedTimes;break}}return B===void 0&&(B=new z6(i,S,b,r),h.push(B)),B}function T(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:E}}function Z6(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K6(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,g,x,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||K6),n.length>1&&n.sort(u||hp),s.length>1&&s.sort(u||hp)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function J6(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fp,i.set(n,[o])):s>=r.length?(o=new fp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function j6(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Pe};break;case"SpotLight":t={position:new z,direction:new z,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Q6(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $6=0;function ex(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tx(i){let e=new j6,t=Q6(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new Le,o=new Le;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,A=0,v=0,_=0,w=0,T=0,C=0;l.sort(ex);for(let b=0,S=l.length;b<S;b++){let B=l[b],N=B.color,R=B.intensity,V=B.distance,W=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=N.r*R,f+=N.g*R,u+=N.b*R;else if(B.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(B.sh.coefficients[L],R);C++}else if(B.isDirectionalLight){let L=e.get(B);if(L.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let P=B.shadow,q=t.get(B);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize=P.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=B.shadow.matrix,A++}n.directional[d]=L,d++}else if(B.isSpotLight){let L=e.get(B);L.position.setFromMatrixPosition(B.matrixWorld),L.color.copy(N).multiplyScalar(R),L.distance=V,L.coneCos=Math.cos(B.angle),L.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),L.decay=B.decay,n.spot[x]=L;let P=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,P.updateMatrices(B),B.castShadow&&T++),n.spotLightMatrix[x]=P.matrix,B.castShadow){let q=t.get(B);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize=P.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=W,_++}x++}else if(B.isRectAreaLight){let L=e.get(B);L.color.copy(N).multiplyScalar(R),L.halfWidth.set(B.width*.5,0,0),L.halfHeight.set(0,B.height*.5,0),n.rectArea[m]=L,m++}else if(B.isPointLight){let L=e.get(B);if(L.color.copy(B.color).multiplyScalar(B.intensity),L.distance=B.distance,L.decay=B.decay,B.castShadow){let P=B.shadow,q=t.get(B);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize=P.mapSize,q.shadowCameraNear=P.camera.near,q.shadowCameraFar=P.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=B.shadow.matrix,v++}n.point[g]=L,g++}else if(B.isHemisphereLight){let L=e.get(B);L.skyColor.copy(B.color).multiplyScalar(R),L.groundColor.copy(B.groundColor).multiplyScalar(R),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==A||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==w||E.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=A,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=w,E.numLightProbes=C,n.version=$6++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function up(i){let e=new tx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function nx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new up(i),e.set(s,[a])):r>=o.length?(a=new up(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`;function rx(i,e,t){let n=new vr,s=new ue,r=new ue,o=new ht,a=new Jc({depthPacking:E0}),c=new jc,l={},h=t.maxTextureSize,f={[rs]:Xn,[Xn]:rs,[fn]:fn},u=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let p=this.type;this.render=function(T,C,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Mn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let R=p!==Ss&&this.type===Ss,V=p===Ss&&this.type!==Ss;for(let W=0,L=T.length;W<L;W++){let P=T[W],q=P.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let F=q.getFrameExtents();if(s.multiply(F),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,q.mapSize.y=r.y)),q.map===null||R===!0||V===!0){let I=this.type!==Ss?{minFilter:yn,magFilter:yn}:{};q.map!==null&&q.map.dispose(),q.map=new Qt(s.x,s.y,I),q.map.texture.name=P.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let M=q.getViewportCount();for(let I=0;I<M;I++){let y=q.getViewport(I);o.set(r.x*y.x,r.y*y.y,r.x*y.z,r.y*y.w),N.viewport(o),q.updateMatrices(P,I),n=q.getFrustum(),_(C,E,q.camera,P,this.type)}q.isPointLightShadow!==!0&&this.type===Ss&&A(q,E),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,B)};function A(T,C){let E=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qt(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,E,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,E,d,x,null)}function v(T,C,E,b){let S=null,B=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)S=B;else if(S=E.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=S.uuid,R=C.uuid,V=l[N];V===void 0&&(V={},l[N]=V);let W=V[R];W===void 0&&(W=S.clone(),V[R]=W,C.addEventListener("dispose",w)),S=W}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Ss?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=E}return S}function _(T,C,E,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ss)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let R=e.update(T),V=T.material;if(Array.isArray(V)){let W=R.groups;for(let L=0,P=W.length;L<P;L++){let q=W[L],F=V[q.materialIndex];if(F&&F.visible){let M=v(T,F,b,S);T.onBeforeShadow(i,T,C,E,R,M,q),i.renderBufferDirect(E,null,R,M,T,q),T.onAfterShadow(i,T,C,E,R,M,q)}}}else if(V.visible){let W=v(T,V,b,S);T.onBeforeShadow(i,T,C,E,R,W,null),i.renderBufferDirect(E,null,R,W,T,null),T.onAfterShadow(i,T,C,E,R,W,null)}}let N=T.children;for(let R=0,V=N.length;R<V;R++)_(N[R],C,E,b,S)}function w(T){T.target.removeEventListener("dispose",w);for(let E in l){let b=l[E],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var ox={[fh]:uh,[dh]:gh,[ph]:xh,[Wr]:mh,[uh]:fh,[gh]:dh,[xh]:ph,[mh]:Wr};function ax(i,e){function t(){let Z=!1,ye=new ht,be=null,De=new ht(0,0,0,0);return{setMask:function(Me){be!==Me&&!Z&&(i.colorMask(Me,Me,Me,Me),be=Me)},setLocked:function(Me){Z=Me},setClear:function(Me,pe,Ne,it,Nt){Nt===!0&&(Me*=it,pe*=it,Ne*=it),ye.set(Me,pe,Ne,it),De.equals(ye)===!1&&(i.clearColor(Me,pe,Ne,it),De.copy(ye))},reset:function(){Z=!1,be=null,De.set(-1,0,0,0)}}}function n(){let Z=!1,ye=!1,be=null,De=null,Me=null;return{setReversed:function(pe){if(ye!==pe){let Ne=e.get("EXT_clip_control");pe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ye=pe;let it=Me;Me=null,this.setClear(it)}},getReversed:function(){return ye},setTest:function(pe){pe?K(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(pe){be!==pe&&!Z&&(i.depthMask(pe),be=pe)},setFunc:function(pe){if(ye&&(pe=ox[pe]),De!==pe){switch(pe){case fh:i.depthFunc(i.NEVER);break;case uh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case gh:i.depthFunc(i.GREATER);break;case xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=pe}},setLocked:function(pe){Z=pe},setClear:function(pe){Me!==pe&&(ye&&(pe=1-pe),i.clearDepth(pe),Me=pe)},reset:function(){Z=!1,be=null,De=null,Me=null,ye=!1}}}function s(){let Z=!1,ye=null,be=null,De=null,Me=null,pe=null,Ne=null,it=null,Nt=null;return{setTest:function(bt){Z||(bt?K(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(bt){ye!==bt&&!Z&&(i.stencilMask(bt),ye=bt)},setFunc:function(bt,Ii,vi){(be!==bt||De!==Ii||Me!==vi)&&(i.stencilFunc(bt,Ii,vi),be=bt,De=Ii,Me=vi)},setOp:function(bt,Ii,vi){(pe!==bt||Ne!==Ii||it!==vi)&&(i.stencilOp(bt,Ii,vi),pe=bt,Ne=Ii,it=vi)},setLocked:function(bt){Z=bt},setClear:function(bt){Nt!==bt&&(i.clearStencil(bt),Nt=bt)},reset:function(){Z=!1,ye=null,be=null,De=null,Me=null,pe=null,Ne=null,it=null,Nt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,A=null,v=null,_=null,w=null,T=null,C=new Pe(0,0,0),E=0,b=!1,S=null,B=null,N=null,R=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,P=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(q)[1]),L=P>=1):q.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),L=P>=2);let F=null,M={},I=i.getParameter(i.SCISSOR_BOX),y=i.getParameter(i.VIEWPORT),D=new ht().fromArray(I),k=new ht().fromArray(y);function X(Z,ye,be,De){let Me=new Uint8Array(4),pe=i.createTexture();i.bindTexture(Z,pe),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<be;Ne++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ye+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return pe}let Y={};Y[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Wr),ee(!1),se(ku),K(i.CULL_FACE),$(Mn);function K(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function he(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function re(Z,ye){return f[Z]!==ye?(i.bindFramebuffer(Z,ye),f[Z]=ye,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function oe(Z,ye){let be=d,De=!1;if(Z){be=u.get(ye),be===void 0&&(be=[],u.set(ye,be));let Me=Z.textures;if(be.length!==Me.length||be[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ne=Me.length;pe<Ne;pe++)be[pe]=i.COLOR_ATTACHMENT0+pe;be.length=Me.length,De=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,De=!0);De&&i.drawBuffers(be)}function ie(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let fe={[Di]:i.FUNC_ADD,[c0]:i.FUNC_SUBTRACT,[h0]:i.FUNC_REVERSE_SUBTRACT};fe[f0]=i.MIN,fe[u0]=i.MAX;let G={[eo]:i.ZERO,[d0]:i.ONE,[p0]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[Fl]:i.DST_COLOR,[Bl]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[g0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function $(Z,ye,be,De,Me,pe,Ne,it,Nt,bt){if(Z===Mn){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),Z!==hh){if(Z!==m||bt!==b){if((p!==Di||_!==Di)&&(i.blendEquation(i.FUNC_ADD),p=Di,_=Di),bt)switch(Z){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}A=null,v=null,w=null,T=null,C.set(0,0,0),E=0,m=Z,b=bt}return}Me=Me||ye,pe=pe||be,Ne=Ne||De,(ye!==p||Me!==_)&&(i.blendEquationSeparate(fe[ye],fe[Me]),p=ye,_=Me),(be!==A||De!==v||pe!==w||Ne!==T)&&(i.blendFuncSeparate(G[be],G[De],G[pe],G[Ne]),A=be,v=De,w=pe,T=Ne),(it.equals(C)===!1||Nt!==E)&&(i.blendColor(it.r,it.g,it.b,Nt),C.copy(it),E=Nt),m=Z,b=!1}function te(Z,ye){Z.side===fn?he(i.CULL_FACE):K(i.CULL_FACE);let be=Z.side===Xn;ye&&(be=!be),ee(be),Z.blending===Hr&&Z.transparent===!1?$(Mn):$(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let De=Z.stencilWrite;a.setTest(De),De&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ge(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(Z){S!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),S=Z)}function se(Z){Z!==a0?(K(i.CULL_FACE),Z!==B&&(Z===ku?i.cullFace(i.BACK):Z===l0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),B=Z}function me(Z){Z!==N&&(L&&i.lineWidth(Z),N=Z)}function ge(Z,ye,be){Z?(K(i.POLYGON_OFFSET_FILL),(R!==ye||V!==be)&&(i.polygonOffset(ye,be),R=ye,V=be)):he(i.POLYGON_OFFSET_FILL)}function ve(Z){Z?K(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Ue(Z){Z===void 0&&(Z=i.TEXTURE0+W-1),F!==Z&&(i.activeTexture(Z),F=Z)}function ke(Z,ye,be){be===void 0&&(F===null?be=i.TEXTURE0+W-1:be=F);let De=M[be];De===void 0&&(De={type:void 0,texture:void 0},M[be]=De),(De.type!==Z||De.texture!==ye)&&(F!==be&&(i.activeTexture(be),F=be),i.bindTexture(Z,ye||Y[Z]),De.type=Z,De.texture=ye)}function H(){let Z=M[F];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function de(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xe(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Te(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Fe(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _e(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function we(Z){D.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),D.copy(Z))}function ze(Z){k.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),k.copy(Z))}function Oe(Z,ye){let be=l.get(ye);be===void 0&&(be=new WeakMap,l.set(ye,be));let De=be.get(Z);De===void 0&&(De=i.getUniformBlockIndex(ye,Z.name),be.set(Z,De))}function Ae(Z,ye){let De=l.get(ye).get(Z);c.get(ye)!==De&&(i.uniformBlockBinding(ye,De,Z.__bindingPointIndex),c.set(ye,De))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,M={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,A=null,v=null,_=null,w=null,T=null,C=new Pe(0,0,0),E=0,b=!1,S=null,B=null,N=null,R=null,V=null,D.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:he,bindFramebuffer:re,drawBuffers:oe,useProgram:ie,setBlending:$,setMaterial:te,setFlipSided:ee,setCullFace:se,setLineWidth:me,setPolygonOffset:ge,setScissorTest:ve,activeTexture:Ue,bindTexture:ke,unbindTexture:H,compressedTexImage2D:U,compressedTexImage3D:J,texImage2D:Fe,texImage3D:_e,updateUBOMapping:Oe,uniformBlockBinding:Ae,texStorage2D:xe,texStorage3D:Te,texSubImage2D:le,texSubImage3D:de,compressedTexSubImage2D:ne,compressedTexSubImage3D:Re,scissor:we,viewport:ze,reset:Xe}}function lx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,U){return d?new OffscreenCanvas(H,U):Ko("canvas")}function x(H,U,J){let le=1,de=ke(H);if((de.width>J||de.height>J)&&(le=J/Math.max(de.width,de.height)),le<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ne=Math.floor(le*de.width),Re=Math.floor(le*de.height);f===void 0&&(f=g(ne,Re));let xe=U?g(ne,Re):f;return xe.width=ne,xe.height=Re,xe.getContext("2d").drawImage(H,0,0,ne,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ne+"x"+Re+")."),xe}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),H;return H}function m(H){return H.generateMipmaps}function p(H){i.generateMipmap(H)}function A(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(H,U,J,le,de=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ne=U;if(U===i.RED&&(J===i.FLOAT&&(ne=i.R32F),J===i.HALF_FLOAT&&(ne=i.R16F),J===i.UNSIGNED_BYTE&&(ne=i.R8)),U===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.R8UI),J===i.UNSIGNED_SHORT&&(ne=i.R16UI),J===i.UNSIGNED_INT&&(ne=i.R32UI),J===i.BYTE&&(ne=i.R8I),J===i.SHORT&&(ne=i.R16I),J===i.INT&&(ne=i.R32I)),U===i.RG&&(J===i.FLOAT&&(ne=i.RG32F),J===i.HALF_FLOAT&&(ne=i.RG16F),J===i.UNSIGNED_BYTE&&(ne=i.RG8)),U===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RG8UI),J===i.UNSIGNED_SHORT&&(ne=i.RG16UI),J===i.UNSIGNED_INT&&(ne=i.RG32UI),J===i.BYTE&&(ne=i.RG8I),J===i.SHORT&&(ne=i.RG16I),J===i.INT&&(ne=i.RG32I)),U===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),J===i.UNSIGNED_INT&&(ne=i.RGB32UI),J===i.BYTE&&(ne=i.RGB8I),J===i.SHORT&&(ne=i.RGB16I),J===i.INT&&(ne=i.RGB32I)),U===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),J===i.UNSIGNED_INT&&(ne=i.RGBA32UI),J===i.BYTE&&(ne=i.RGBA8I),J===i.SHORT&&(ne=i.RGBA16I),J===i.INT&&(ne=i.RGBA32I)),U===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),U===i.RGBA){let Re=de?$a:yt.getTransfer(le);J===i.FLOAT&&(ne=i.RGBA32F),J===i.HALF_FLOAT&&(ne=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ne=Re===Ft?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(H,U){let J;return H?U===null||U===br||U===Ar?J=i.DEPTH24_STENCIL8:U===kn?J=i.DEPTH32F_STENCIL8:U===ua&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===br||U===Ar?J=i.DEPTH_COMPONENT24:U===kn?J=i.DEPTH_COMPONENT32F:U===ua&&(J=i.DEPTH_COMPONENT16),J}function w(H,U){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==yn&&H.minFilter!==Dt?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function T(H){let U=H.target;U.removeEventListener("dispose",T),E(U),U.isVideoTexture&&h.delete(U)}function C(H){let U=H.target;U.removeEventListener("dispose",C),S(U)}function E(H){let U=n.get(H);if(U.__webglInit===void 0)return;let J=H.source,le=u.get(J);if(le){let de=le[U.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(H),Object.keys(le).length===0&&u.delete(J)}n.remove(H)}function b(H){let U=n.get(H);i.deleteTexture(U.__webglTexture);let J=H.source,le=u.get(J);delete le[U.__cacheKey],o.memory.textures--}function S(H){let U=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(U.__webglFramebuffer[le]))for(let de=0;de<U.__webglFramebuffer[le].length;de++)i.deleteFramebuffer(U.__webglFramebuffer[le][de]);else i.deleteFramebuffer(U.__webglFramebuffer[le]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[le])}else{if(Array.isArray(U.__webglFramebuffer))for(let le=0;le<U.__webglFramebuffer.length;le++)i.deleteFramebuffer(U.__webglFramebuffer[le]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let le=0;le<U.__webglColorRenderbuffer.length;le++)U.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[le]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let J=H.textures;for(let le=0,de=J.length;le<de;le++){let ne=n.get(J[le]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(J[le])}n.remove(H)}let B=0;function N(){B=0}function R(){let H=B;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),B+=1,H}function V(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function W(H,U){let J=n.get(H);if(H.isVideoTexture&&ve(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&J.__version!==H.version){let le=H.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(J,H,U);return}}else H.isExternalTexture&&(J.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+U)}function L(H,U){let J=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&J.__version!==H.version){Y(J,H,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+U)}function P(H,U){let J=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&J.__version!==H.version){Y(J,H,U);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+U)}function q(H,U){let J=n.get(H);if(H.version>0&&J.__version!==H.version){K(J,H,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+U)}let F={[Vn]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},M={[yn]:i.NEAREST,[w0]:i.NEAREST_MIPMAP_NEAREST,[Ul]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Th]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},I={[I0]:i.NEVER,[q0]:i.ALWAYS,[B0]:i.LESS,[ed]:i.LEQUAL,[F0]:i.EQUAL,[D0]:i.GEQUAL,[P0]:i.GREATER,[U0]:i.NOTEQUAL};function y(H,U){if(U.type===kn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Dt||U.magFilter===Th||U.magFilter===Ul||U.magFilter===An||U.minFilter===Dt||U.minFilter===Th||U.minFilter===Ul||U.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,F[U.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,F[U.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,F[U.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,M[U.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,M[U.minFilter]),U.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,I[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===yn||U.minFilter!==Ul&&U.minFilter!==An||U.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function D(H,U){let J=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",T));let le=U.source,de=u.get(le);de===void 0&&(de={},u.set(le,de));let ne=V(U);if(ne!==H.__cacheKey){de[ne]===void 0&&(de[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),de[ne].usedTimes++;let Re=de[H.__cacheKey];Re!==void 0&&(de[H.__cacheKey].usedTimes--,Re.usedTimes===0&&b(U)),H.__cacheKey=ne,H.__webglTexture=de[ne].texture}return J}function k(H,U,J){return Math.floor(Math.floor(H/J)/U)}function X(H,U,J,le){let ne=H.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,J,le,U.data);else{ne.sort((_e,we)=>_e.start-we.start);let Re=0;for(let _e=1;_e<ne.length;_e++){let we=ne[Re],ze=ne[_e],Oe=we.start+we.count,Ae=k(ze.start,U.width,4),Xe=k(we.start,U.width,4);ze.start<=Oe+1&&Ae===Xe&&k(ze.start+ze.count-1,U.width,4)===Ae?we.count=Math.max(we.count,ze.start+ze.count-we.start):(++Re,ne[Re]=ze)}ne.length=Re+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let _e=0,we=ne.length;_e<we;_e++){let ze=ne[_e],Oe=Math.floor(ze.start/4),Ae=Math.ceil(ze.count/4),Xe=Oe%U.width,Z=Math.floor(Oe/U.width),ye=Ae,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,Xe,Z,ye,be,J,le,U.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function Y(H,U,J){let le=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(le=i.TEXTURE_3D);let de=D(H,U),ne=U.source;t.bindTexture(le,H.__webglTexture,i.TEXTURE0+J);let Re=n.get(ne);if(ne.version!==Re.__version||de===!0){t.activeTexture(i.TEXTURE0+J);let xe=yt.getPrimaries(yt.workingColorSpace),Te=U.colorSpace===Ks?null:yt.getPrimaries(U.colorSpace),Fe=U.colorSpace===Ks||xe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let _e=x(U.image,!1,s.maxTextureSize);_e=Ue(U,_e);let we=r.convert(U.format,U.colorSpace),ze=r.convert(U.type),Oe=v(U.internalFormat,we,ze,U.colorSpace,U.isVideoTexture);y(le,U);let Ae,Xe=U.mipmaps,Z=U.isVideoTexture!==!0,ye=Re.__version===void 0||de===!0,be=ne.dataReady,De=w(U,_e);if(U.isDepthTexture)Oe=_(U.format===Tr,U.type),ye&&(Z?t.texStorage2D(i.TEXTURE_2D,1,Oe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Oe,_e.width,_e.height,0,we,ze,null));else if(U.isDataTexture)if(Xe.length>0){Z&&ye&&t.texStorage2D(i.TEXTURE_2D,De,Oe,Xe[0].width,Xe[0].height);for(let Me=0,pe=Xe.length;Me<pe;Me++)Ae=Xe[Me],Z?be&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ae.width,Ae.height,we,ze,Ae.data):t.texImage2D(i.TEXTURE_2D,Me,Oe,Ae.width,Ae.height,0,we,ze,Ae.data);U.generateMipmaps=!1}else Z?(ye&&t.texStorage2D(i.TEXTURE_2D,De,Oe,_e.width,_e.height),be&&X(U,_e,we,ze)):t.texImage2D(i.TEXTURE_2D,0,Oe,_e.width,_e.height,0,we,ze,_e.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Z&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Oe,Xe[0].width,Xe[0].height,_e.depth);for(let Me=0,pe=Xe.length;Me<pe;Me++)if(Ae=Xe[Me],U.format!==Tn)if(we!==null)if(Z){if(be)if(U.layerUpdates.size>0){let Ne=ld(Ae.width,Ae.height,U.format,U.type);for(let it of U.layerUpdates){let Nt=Ae.data.subarray(it*Ne/Ae.data.BYTES_PER_ELEMENT,(it+1)*Ne/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,it,Ae.width,Ae.height,1,we,Nt)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ae.width,Ae.height,_e.depth,we,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Oe,Ae.width,Ae.height,_e.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ae.width,Ae.height,_e.depth,we,ze,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Oe,Ae.width,Ae.height,_e.depth,0,we,ze,Ae.data)}else{Z&&ye&&t.texStorage2D(i.TEXTURE_2D,De,Oe,Xe[0].width,Xe[0].height);for(let Me=0,pe=Xe.length;Me<pe;Me++)Ae=Xe[Me],U.format!==Tn?we!==null?Z?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Oe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?be&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ae.width,Ae.height,we,ze,Ae.data):t.texImage2D(i.TEXTURE_2D,Me,Oe,Ae.width,Ae.height,0,we,ze,Ae.data)}else if(U.isDataArrayTexture)if(Z){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Oe,_e.width,_e.height,_e.depth),be)if(U.layerUpdates.size>0){let Me=ld(_e.width,_e.height,U.format,U.type);for(let pe of U.layerUpdates){let Ne=_e.data.subarray(pe*Me/_e.data.BYTES_PER_ELEMENT,(pe+1)*Me/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,_e.width,_e.height,1,we,ze,Ne)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,we,ze,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,_e.width,_e.height,_e.depth,0,we,ze,_e.data);else if(U.isData3DTexture)Z?(ye&&t.texStorage3D(i.TEXTURE_3D,De,Oe,_e.width,_e.height,_e.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,we,ze,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,_e.width,_e.height,_e.depth,0,we,ze,_e.data);else if(U.isFramebufferTexture){if(ye)if(Z)t.texStorage2D(i.TEXTURE_2D,De,Oe,_e.width,_e.height);else{let Me=_e.width,pe=_e.height;for(let Ne=0;Ne<De;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Oe,Me,pe,0,we,ze,null),Me>>=1,pe>>=1}}else if(Xe.length>0){if(Z&&ye){let Me=ke(Xe[0]);t.texStorage2D(i.TEXTURE_2D,De,Oe,Me.width,Me.height)}for(let Me=0,pe=Xe.length;Me<pe;Me++)Ae=Xe[Me],Z?be&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,we,ze,Ae):t.texImage2D(i.TEXTURE_2D,Me,Oe,we,ze,Ae);U.generateMipmaps=!1}else if(Z){if(ye){let Me=ke(_e);t.texStorage2D(i.TEXTURE_2D,De,Oe,Me.width,Me.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ze,_e)}else t.texImage2D(i.TEXTURE_2D,0,Oe,we,ze,_e);m(U)&&p(le),Re.__version=ne.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function K(H,U,J){if(U.image.length!==6)return;let le=D(H,U),de=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+J);let ne=n.get(de);if(de.version!==ne.__version||le===!0){t.activeTexture(i.TEXTURE0+J);let Re=yt.getPrimaries(yt.workingColorSpace),xe=U.colorSpace===Ks?null:yt.getPrimaries(U.colorSpace),Te=U.colorSpace===Ks||Re===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Fe=U.isCompressedTexture||U.image[0].isCompressedTexture,_e=U.image[0]&&U.image[0].isDataTexture,we=[];for(let pe=0;pe<6;pe++)!Fe&&!_e?we[pe]=x(U.image[pe],!0,s.maxCubemapSize):we[pe]=_e?U.image[pe].image:U.image[pe],we[pe]=Ue(U,we[pe]);let ze=we[0],Oe=r.convert(U.format,U.colorSpace),Ae=r.convert(U.type),Xe=v(U.internalFormat,Oe,Ae,U.colorSpace),Z=U.isVideoTexture!==!0,ye=ne.__version===void 0||le===!0,be=de.dataReady,De=w(U,ze);y(i.TEXTURE_CUBE_MAP,U);let Me;if(Fe){Z&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Xe,ze.width,ze.height);for(let pe=0;pe<6;pe++){Me=we[pe].mipmaps;for(let Ne=0;Ne<Me.length;Ne++){let it=Me[Ne];U.format!==Tn?Oe!==null?Z?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,it.width,it.height,Oe,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,Xe,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,it.width,it.height,Oe,Ae,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,Xe,it.width,it.height,0,Oe,Ae,it.data)}}}else{if(Me=U.mipmaps,Z&&ye){Me.length>0&&De++;let pe=ke(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Xe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(_e){Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,we[pe].width,we[pe].height,Oe,Ae,we[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Xe,we[pe].width,we[pe].height,0,Oe,Ae,we[pe].data);for(let Ne=0;Ne<Me.length;Ne++){let Nt=Me[Ne].image[pe].image;Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,Nt.width,Nt.height,Oe,Ae,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,Xe,Nt.width,Nt.height,0,Oe,Ae,Nt.data)}}else{Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Oe,Ae,we[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Xe,Oe,Ae,we[pe]);for(let Ne=0;Ne<Me.length;Ne++){let it=Me[Ne];Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,Oe,Ae,it.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,Xe,Oe,Ae,it.image[pe])}}}m(U)&&p(i.TEXTURE_CUBE_MAP),ne.__version=de.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function he(H,U,J,le,de,ne){let Re=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),Te=v(J.internalFormat,Re,xe,J.colorSpace),Fe=n.get(U),_e=n.get(J);if(_e.__renderTarget=U,!Fe.__hasExternalTextures){let we=Math.max(1,U.width>>ne),ze=Math.max(1,U.height>>ne);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ne,Te,we,ze,U.depth,0,Re,xe,null):t.texImage2D(de,ne,Te,we,ze,0,Re,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),ge(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,de,_e.__webglTexture,0,me(U)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,de,_e.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(H,U,J){if(i.bindRenderbuffer(i.RENDERBUFFER,H),U.depthBuffer){let le=U.depthTexture,de=le&&le.isDepthTexture?le.type:null,ne=_(U.stencilBuffer,de),Re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=me(U);ge(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ne,U.width,U.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ne,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ne,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,H)}else{let le=U.textures;for(let de=0;de<le.length;de++){let ne=le[de],Re=r.convert(ne.format,ne.colorSpace),xe=r.convert(ne.type),Te=v(ne.internalFormat,Re,xe,ne.colorSpace),Fe=me(U);J&&ge(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Te,U.width,U.height):ge(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Te,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Te,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(U.depthTexture);le.__renderTarget=U,(!le.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),W(U.depthTexture,0);let de=le.__webglTexture,ne=me(U);if(U.depthTexture.format===Xo)ge(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(U.depthTexture.format===Tr)ge(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ie(H){let U=n.get(H),J=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let le=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),le){let de=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,le.removeEventListener("dispose",de)};le.addEventListener("dispose",de),U.__depthDisposeCallback=de}U.__boundDepthTexture=le}if(H.depthTexture&&!U.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let le=H.texture.mipmaps;le&&le.length>0?oe(U.__webglFramebuffer[0],H):oe(U.__webglFramebuffer,H)}else if(J){U.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[le]),U.__webglDepthbuffer[le]===void 0)U.__webglDepthbuffer[le]=i.createRenderbuffer(),re(U.__webglDepthbuffer[le],H,!1);else{let de=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=U.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ne)}}else{let le=H.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),re(U.__webglDepthbuffer,H,!1);else{let de=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(H,U,J){let le=n.get(H);U!==void 0&&he(le.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ie(H)}function G(H){let U=H.texture,J=n.get(H),le=n.get(U);H.addEventListener("dispose",C);let de=H.textures,ne=H.isWebGLCubeRenderTarget===!0,Re=de.length>1;if(Re||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=U.version,o.memory.textures++),ne){J.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(U.mipmaps&&U.mipmaps.length>0){J.__webglFramebuffer[xe]=[];for(let Te=0;Te<U.mipmaps.length;Te++)J.__webglFramebuffer[xe][Te]=i.createFramebuffer()}else J.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){J.__webglFramebuffer=[];for(let xe=0;xe<U.mipmaps.length;xe++)J.__webglFramebuffer[xe]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Re)for(let xe=0,Te=de.length;xe<Te;xe++){let Fe=n.get(de[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&ge(H)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let xe=0;xe<de.length;xe++){let Te=de[xe];J.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[xe]);let Fe=r.convert(Te.format,Te.colorSpace),_e=r.convert(Te.type),we=v(Te.internalFormat,Fe,_e,Te.colorSpace,H.isXRRenderTarget===!0),ze=me(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,we,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,J.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),re(J.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),y(i.TEXTURE_CUBE_MAP,U);for(let xe=0;xe<6;xe++)if(U.mipmaps&&U.mipmaps.length>0)for(let Te=0;Te<U.mipmaps.length;Te++)he(J.__webglFramebuffer[xe][Te],H,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Te);else he(J.__webglFramebuffer[xe],H,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(U)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let xe=0,Te=de.length;xe<Te;xe++){let Fe=de[xe],_e=n.get(Fe),we=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(we=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,_e.__webglTexture),y(we,Fe),he(J.__webglFramebuffer,H,Fe,i.COLOR_ATTACHMENT0+xe,we,0),m(Fe)&&p(we)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(xe=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,le.__webglTexture),y(xe,U),U.mipmaps&&U.mipmaps.length>0)for(let Te=0;Te<U.mipmaps.length;Te++)he(J.__webglFramebuffer[Te],H,U,i.COLOR_ATTACHMENT0,xe,Te);else he(J.__webglFramebuffer,H,U,i.COLOR_ATTACHMENT0,xe,0);m(U)&&p(xe),t.unbindTexture()}H.depthBuffer&&ie(H)}function $(H){let U=H.textures;for(let J=0,le=U.length;J<le;J++){let de=U[J];if(m(de)){let ne=A(H),Re=n.get(de).__webglTexture;t.bindTexture(ne,Re),p(ne),t.unbindTexture()}}}let te=[],ee=[];function se(H){if(H.samples>0){if(ge(H)===!1){let U=H.textures,J=H.width,le=H.height,de=i.COLOR_BUFFER_BIT,ne=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(H),xe=U.length>1;if(xe)for(let Fe=0;Fe<U.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Te=H.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Fe=0;Fe<U.length;Fe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Fe]);let _e=n.get(U[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,J,le,0,0,J,le,de,i.NEAREST),c===!0&&(te.length=0,ee.length=0,te.push(i.COLOR_ATTACHMENT0+Fe),H.depthBuffer&&H.resolveDepthBuffer===!1&&(te.push(ne),ee.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Fe=0;Fe<U.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Fe]);let _e=n.get(U[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let U=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function me(H){return Math.min(s.maxSamples,H.samples)}function ge(H){let U=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ve(H){let U=o.render.frame;h.get(H)!==U&&(h.set(H,U),H.update())}function Ue(H,U){let J=H.colorSpace,le=H.format,de=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||J!==os&&J!==Ks&&(yt.getTransfer(J)===Ft?(le!==Tn||de!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),U}function ke(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=P,this.setTextureCube=q,this.rebindTextures=fe,this.setupRenderTarget=G,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ge}function cx(i,e){function t(n,s=Ks){let r,o=yt.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===wh)return i.INT;if(n===br)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ct)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===Tn)return i.RGBA;if(n===Xo)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ih)return i.RED_INTEGER;if(n===$u)return i.RG;if(n===Bh)return i.RG_INTEGER;if(n===Fh)return i.RGBA_INTEGER;if(n===Dl||n===ql||n===Ll||n===Nl)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ph||n===Uh||n===Dh||n===qh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===Nh||n===Oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lh||n===Nh)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vh||n===Gh||n===kh||n===Hh||n===Wh||n===zh||n===Yh||n===Xh||n===Zh||n===Kh||n===Jh||n===jh||n===Qh||n===$h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$h)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ef||n===tf||n===nf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ef)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sf||n===rf||n===of||n===af)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===of)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===af)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:hx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends _s{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Md,p={},A=t.getContextAttributes(),v=null,_=null,w=[],T=[],C=new ue,E=null,b=new xn;b.viewport=new ht;let S=new xn;S.viewport=new ht;let B=[b,S],N=new lh,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=w[Y];return K===void 0&&(K=new $o,w[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=w[Y];return K===void 0&&(K=new $o,w[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=w[Y];return K===void 0&&(K=new $o,w[Y]=K),K.getHandSpace()};function W(Y){let K=T.indexOf(Y.inputSource);if(K===-1)return;let he=w[K];he!==void 0&&(he.update(Y.inputSource,Y.frame,l||o),he.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",P);for(let Y=0;Y<w.length;Y++){let K=T[Y];K!==null&&(T[Y]=null,w[Y].disconnect(K))}R=null,V=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),d=null,u=null,f=null,s=null,_=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",L),s.addEventListener("inputsourceschange",P),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,re=null,oe=null;A.depth&&(oe=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=A.stencil?Tr:Xo,re=A.stencil?Ar:br);let ie={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Qt(u.textureWidth,u.textureHeight,{format:Tn,type:Vi,depthTexture:new Zr(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let he={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Qt(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function P(Y){for(let K=0;K<Y.removed.length;K++){let he=Y.removed[K],re=T.indexOf(he);re>=0&&(T[re]=null,w[re].disconnect(he))}for(let K=0;K<Y.added.length;K++){let he=Y.added[K],re=T.indexOf(he);if(re===-1){for(let ie=0;ie<w.length;ie++)if(ie>=T.length){T.push(he),re=ie;break}else if(T[ie]===null){T[ie]=he,re=ie;break}if(re===-1)break}let oe=w[re];oe&&oe.connect(he)}}let q=new z,F=new z;function M(Y,K,he){q.setFromMatrixPosition(K.matrixWorld),F.setFromMatrixPosition(he.matrixWorld);let re=q.distanceTo(F),oe=K.projectionMatrix.elements,ie=he.projectionMatrix.elements,fe=oe[14]/(oe[10]-1),G=oe[14]/(oe[10]+1),$=(oe[9]+1)/oe[5],te=(oe[9]-1)/oe[5],ee=(oe[8]-1)/oe[0],se=(ie[8]+1)/ie[0],me=fe*ee,ge=fe*se,ve=re/(-ee+se),Ue=ve*-ee;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ue),Y.translateZ(ve),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),oe[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ke=fe+ve,H=G+ve,U=me-Ue,J=ge+(re-Ue),le=$*G/H*ke,de=te*G/H*ke;Y.projectionMatrix.makePerspective(U,J,le,de,ke,H),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function I(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,he=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(he=m.depthFar)),N.near=S.near=b.near=K,N.far=S.far=b.far=he,(R!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let re=Y.parent,oe=N.cameras;I(N,re);for(let ie=0;ie<oe.length;ie++)I(oe[ie],re);oe.length===2?M(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),y(Y,N,re)};function y(Y,K,he){he===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(he.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let D=null;function k(Y,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let re=!1;he.length!==N.cameras.length&&(N.cameras.length=0,re=!0);for(let G=0;G<he.length;G++){let $=he[G],te=null;if(d!==null)te=d.getViewport($);else{let se=f.getViewSubImage(u,$);te=se.viewport,G===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let ee=B[G];ee===void 0&&(ee=new xn,ee.layers.enable(G),ee.viewport=new ht,B[G]=ee),ee.matrix.fromArray($.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray($.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(te.x,te.y,te.width,te.height),G===0&&(N.matrix.copy(ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),re===!0&&N.cameras.push(ee)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let G=f.getDepthInformation(he[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let G=0;G<he.length;G++){let $=he[G].camera;if($){let te=p[$];te||(te=new ll,p[$]=te);let ee=f.getCameraImage($);te.sourceTexture=ee}}}}for(let he=0;he<w.length;he++){let re=T[he],oe=w[he];re!==null&&oe!==void 0&&oe.update(re,K,l||o)}D&&D(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let X=new dp;X.setAnimationLoop(k),this.setAnimationLoop=function(Y){D=Y},this.dispose=function(){}}},ao=new Li,ux=new Le;function dx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),v=A.envMap,_=A.envMapRotation;v&&(m.envMap.value=v,ao.copy(_),ao.x*=-1,ao.y*=-1,ao.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(ao)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,v){let _=v.program;n.uniformBlockBinding(A,_)}function l(A,v){let _=s[A.id];_===void 0&&(g(A),_=h(A),s[A.id]=_,A.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(A,w);let T=e.render.frame;r[A.id]!==T&&(u(A),r[A.id]=T)}function h(A){let v=f();A.__bindingPointIndex=v;let _=i.createBuffer(),w=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let v=s[A.id],_=A.uniforms,w=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,C=_.length;T<C;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=E.length;b<S;b++){let B=E[b];if(d(B,T,b,w)===!0){let N=B.__offset,R=Array.isArray(B.value)?B.value:[B.value],V=0;for(let W=0;W<R.length;W++){let L=R[W],P=x(L);typeof L=="number"||typeof L=="boolean"?(B.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+V,B.__data)):L.isMatrix3?(B.__data[0]=L.elements[0],B.__data[1]=L.elements[1],B.__data[2]=L.elements[2],B.__data[3]=0,B.__data[4]=L.elements[3],B.__data[5]=L.elements[4],B.__data[6]=L.elements[5],B.__data[7]=0,B.__data[8]=L.elements[6],B.__data[9]=L.elements[7],B.__data[10]=L.elements[8],B.__data[11]=0):(L.toArray(B.__data,V),V+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,v,_,w){let T=A.value,C=v+"_"+_;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let E=w[C];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return w[C]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(A){let v=A.uniforms,_=0,w=16;for(let C=0,E=v.length;C<E;C++){let b=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,B=b.length;S<B;S++){let N=b[S],R=Array.isArray(N.value)?N.value:[N.value];for(let V=0,W=R.length;V<W;V++){let L=R[V],P=x(L),q=_%w,F=q%P.boundary,M=q+F;_+=F,M!==0&&w-M<P.storage&&(_+=w-M),N.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=P.storage}}}let T=_%w;return T>0&&(_+=w-T),A.__size=_,A.__cache={},this}function x(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var uf=class{constructor(e={}){let{canvas:t=L0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,A=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=fi;let T=0,C=0,E=null,b=-1,S=null,B=new ht,N=new ht,R=null,V=new Pe(0),W=0,L=t.width,P=t.height,q=1,F=null,M=null,I=new ht(0,0,L,P),y=new ht(0,0,L,P),D=!1,k=new vr,X=!1,Y=!1,K=new Le,he=new z,re=new ht,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function fe(){return E===null?q:1}let G=n;function $(O,j){return t.getContext(O,j)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Me,!1),G===null){let j="webgl2";if(G=$(j,O),G===null)throw $(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let te,ee,se,me,ge,ve,Ue,ke,H,U,J,le,de,ne,Re,xe,Te,Fe,_e,we,ze,Oe,Ae,Xe;function Z(){te=new F5(G),te.init(),Oe=new cx(G,te),ee=new T5(G,te,e,Oe),se=new ax(G,te),ee.reversedDepthBuffer&&u&&se.buffers.depth.setReversed(!0),me=new D5(G),ge=new Z6,ve=new lx(G,te,se,ge,ee,Oe,me),Ue=new C5(_),ke=new B5(_),H=new Gg(G),Ae=new b5(G,H),U=new P5(G,H,me,Ae),J=new L5(G,U,H,me),_e=new q5(G,ee,ve),xe=new w5(ge),le=new X6(_,Ue,ke,te,ee,Ae,xe),de=new dx(_,ge),ne=new J6,Re=new nx(te),Fe=new S5(_,Ue,ke,se,J,d,c),Te=new rx(_,J,ee),Xe=new px(G,me,ee,se),we=new A5(G,te,me),ze=new U5(G,te,me),me.programs=le.programs,_.capabilities=ee,_.extensions=te,_.properties=ge,_.renderLists=ne,_.shadowMap=Te,_.state=se,_.info=me}Z();let ye=new Sd(_,G);this.xr=ye,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let O=te.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=te.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(O){O!==void 0&&(q=O,this.setSize(L,P,!1))},this.getSize=function(O){return O.set(L,P)},this.setSize=function(O,j,ae=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=O,P=j,t.width=Math.floor(O*q),t.height=Math.floor(j*q),ae===!0&&(t.style.width=O+"px",t.style.height=j+"px"),this.setViewport(0,0,O,j)},this.getDrawingBufferSize=function(O){return O.set(L*q,P*q).floor()},this.setDrawingBufferSize=function(O,j,ae){L=O,P=j,q=ae,t.width=Math.floor(O*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,O,j)},this.getCurrentViewport=function(O){return O.copy(B)},this.getViewport=function(O){return O.copy(I)},this.setViewport=function(O,j,ae,ce){O.isVector4?I.set(O.x,O.y,O.z,O.w):I.set(O,j,ae,ce),se.viewport(B.copy(I).multiplyScalar(q).round())},this.getScissor=function(O){return O.copy(y)},this.setScissor=function(O,j,ae,ce){O.isVector4?y.set(O.x,O.y,O.z,O.w):y.set(O,j,ae,ce),se.scissor(N.copy(y).multiplyScalar(q).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(O){se.setScissorTest(D=O)},this.setOpaqueSort=function(O){F=O},this.setTransparentSort=function(O){M=O},this.getClearColor=function(O){return O.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(O=!0,j=!0,ae=!0){let ce=0;if(O){let Q=!1;if(E!==null){let Se=E.texture.format;Q=Se===Fh||Se===Bh||Se===Ih}if(Q){let Se=E.texture.type,Ie=Se===Vi||Se===br||Se===ua||Se===Ar||Se===Ch||Se===Eh,Ve=Fe.getClearColor(),qe=Fe.getClearAlpha(),et=Ve.r,nt=Ve.g,Ze=Ve.b;Ie?(g[0]=et,g[1]=nt,g[2]=Ze,g[3]=qe,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=et,x[1]=nt,x[2]=Ze,x[3]=qe,G.clearBufferiv(G.COLOR,0,x))}else ce|=G.COLOR_BUFFER_BIT}j&&(ce|=G.DEPTH_BUFFER_BIT),ae&&(ce|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Fe.dispose(),ne.dispose(),Re.dispose(),ge.dispose(),Ue.dispose(),ke.dispose(),J.dispose(),Ae.dispose(),Xe.dispose(),le.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",vi),ye.removeEventListener("sessionend",zi),gs.stop()};function be(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let O=me.autoReset,j=Te.enabled,ae=Te.autoUpdate,ce=Te.needsUpdate,Q=Te.type;Z(),me.autoReset=O,Te.enabled=j,Te.autoUpdate=ae,Te.needsUpdate=ce,Te.type=Q}function Me(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function pe(O){let j=O.target;j.removeEventListener("dispose",pe),Ne(j)}function Ne(O){it(O),ge.remove(O)}function it(O){let j=ge.get(O).programs;j!==void 0&&(j.forEach(function(ae){le.releaseProgram(ae)}),O.isShaderMaterial&&le.releaseShaderCache(O))}this.renderBufferDirect=function(O,j,ae,ce,Q,Se){j===null&&(j=oe);let Ie=Q.isMesh&&Q.matrixWorld.determinant()<0,Ve=i2(O,j,ae,ce,Q);se.setMaterial(ce,Ie);let qe=ae.index,et=1;if(ce.wireframe===!0){if(qe=U.getWireframeAttribute(ae),qe===void 0)return;et=2}let nt=ae.drawRange,Ze=ae.attributes.position,_t=nt.start*et,Vt=(nt.start+nt.count)*et;Se!==null&&(_t=Math.max(_t,Se.start*et),Vt=Math.min(Vt,(Se.start+Se.count)*et)),qe!==null?(_t=Math.max(_t,0),Vt=Math.min(Vt,qe.count)):Ze!=null&&(_t=Math.max(_t,0),Vt=Math.min(Vt,Ze.count));let hn=Vt-_t;if(hn<0||hn===1/0)return;Ae.setup(Q,ce,Ve,ae,qe);let Jt,Wt=we;if(qe!==null&&(Jt=H.get(qe),Wt=ze,Wt.setIndex(Jt)),Q.isMesh)ce.wireframe===!0?(se.setLineWidth(ce.wireframeLinewidth*fe()),Wt.setMode(G.LINES)):Wt.setMode(G.TRIANGLES);else if(Q.isLine){let Je=ce.linewidth;Je===void 0&&(Je=1),se.setLineWidth(Je*fe()),Q.isLineSegments?Wt.setMode(G.LINES):Q.isLineLoop?Wt.setMode(G.LINE_LOOP):Wt.setMode(G.LINE_STRIP)}else Q.isPoints?Wt.setMode(G.POINTS):Q.isSprite&&Wt.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Wt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Wt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Je=Q._multiDrawStarts,sn=Q._multiDrawCounts,wt=Q._multiDrawCount,Bi=qe?H.get(qe).bytesPerElement:1,Ro=ge.get(ce).currentProgram.getUniforms();for(let Fi=0;Fi<wt;Fi++)Ro.setValue(G,"_gl_DrawID",Fi),Wt.render(Je[Fi]/Bi,sn[Fi])}else if(Q.isInstancedMesh)Wt.renderInstances(_t,hn,Q.count);else if(ae.isInstancedBufferGeometry){let Je=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,sn=Math.min(ae.instanceCount,Je);Wt.renderInstances(_t,hn,sn)}else Wt.render(_t,hn)};function Nt(O,j,ae){O.transparent===!0&&O.side===fn&&O.forceSinglePass===!1?(O.side=Xn,O.needsUpdate=!0,fc(O,j,ae),O.side=rs,O.needsUpdate=!0,fc(O,j,ae),O.side=fn):fc(O,j,ae)}this.compile=function(O,j,ae=null){ae===null&&(ae=O),p=Re.get(ae),p.init(j),v.push(p),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),O!==ae&&O.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let ce=new Set;return O.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Se=Q.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){let Ve=Se[Ie];Nt(Ve,ae,Q),ce.add(Ve)}else Nt(Se,ae,Q),ce.add(Se)}),p=v.pop(),ce},this.compileAsync=function(O,j,ae=null){let ce=this.compile(O,j,ae);return new Promise(Q=>{function Se(){if(ce.forEach(function(Ie){ge.get(Ie).currentProgram.isReady()&&ce.delete(Ie)}),ce.size===0){Q(O);return}setTimeout(Se,10)}te.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let bt=null;function Ii(O){bt&&bt(O)}function vi(){gs.stop()}function zi(){gs.start()}let gs=new dp;gs.setAnimationLoop(Ii),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(O){bt=O,ye.setAnimationLoop(O),O===null?gs.stop():gs.start()},ye.addEventListener("sessionstart",vi),ye.addEventListener("sessionend",zi),this.render=function(O,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(j),j=ye.getCamera()),O.isScene===!0&&O.onBeforeRender(_,O,j,E),p=Re.get(O,v.length),p.init(j),v.push(p),K.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k.setFromProjectionMatrix(K,ss,j.reversedDepth),Y=this.localClippingEnabled,X=xe.init(this.clippingPlanes,Y),m=ne.get(O,A.length),m.init(),A.push(m),ye.enabled===!0&&ye.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&Dr(Se,j,-1/0,_.sortObjects)}Dr(O,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(F,M),ie=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ie&&Fe.addToRenderList(m,O),this.info.render.frame++,X===!0&&xe.beginShadows();let ae=p.state.shadowsArray;Te.render(ae,O,j),X===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,Q=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Se=j.cameras;if(Q.length>0)for(let Ie=0,Ve=Se.length;Ie<Ve;Ie++){let qe=Se[Ie];lr(ce,Q,O,qe)}ie&&Fe.render(O);for(let Ie=0,Ve=Se.length;Ie<Ve;Ie++){let qe=Se[Ie];Eo(m,O,qe,qe.viewport)}}else Q.length>0&&lr(ce,Q,O,j),ie&&Fe.render(O),Eo(m,O,j);E!==null&&C===0&&(ve.updateMultisampleRenderTarget(E),ve.updateRenderTargetMipmap(E)),O.isScene===!0&&O.onAfterRender(_,O,j),Ae.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],X===!0&&xe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Dr(O,j,ae,ce){if(O.visible===!1)return;if(O.layers.test(j.layers)){if(O.isGroup)ae=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(j);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||k.intersectsSprite(O)){ce&&re.setFromMatrixPosition(O.matrixWorld).applyMatrix4(K);let Ie=J.update(O),Ve=O.material;Ve.visible&&m.push(O,Ie,Ve,ae,re.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||k.intersectsObject(O))){let Ie=J.update(O),Ve=O.material;if(ce&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),re.copy(O.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),re.copy(Ie.boundingSphere.center)),re.applyMatrix4(O.matrixWorld).applyMatrix4(K)),Array.isArray(Ve)){let qe=Ie.groups;for(let et=0,nt=qe.length;et<nt;et++){let Ze=qe[et],_t=Ve[Ze.materialIndex];_t&&_t.visible&&m.push(O,Ie,_t,ae,re.z,Ze)}}else Ve.visible&&m.push(O,Ie,Ve,ae,re.z,null)}}let Se=O.children;for(let Ie=0,Ve=Se.length;Ie<Ve;Ie++)Dr(Se[Ie],j,ae,ce)}function Eo(O,j,ae,ce){let Q=O.opaque,Se=O.transmissive,Ie=O.transparent;p.setupLightsView(ae),X===!0&&xe.setGlobalState(_.clippingPlanes,ae),ce&&se.viewport(B.copy(ce)),Q.length>0&&qr(Q,j,ae),Se.length>0&&qr(Se,j,ae),Ie.length>0&&qr(Ie,j,ae),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function lr(O,j,ae,ce){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new Qt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ct:Vi,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let Se=p.state.transmissionRenderTarget[ce.id],Ie=ce.viewport||B;Se.setSize(Ie.z*_.transmissionResolutionScale,Ie.w*_.transmissionResolutionScale);let Ve=_.getRenderTarget(),qe=_.getActiveCubeFace(),et=_.getActiveMipmapLevel();_.setRenderTarget(Se),_.getClearColor(V),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),ie&&Fe.render(ae);let nt=_.toneMapping;_.toneMapping=Zs;let Ze=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),X===!0&&xe.setGlobalState(_.clippingPlanes,ce),qr(O,ae,ce),ve.updateMultisampleRenderTarget(Se),ve.updateRenderTargetMipmap(Se),te.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let Vt=0,hn=j.length;Vt<hn;Vt++){let Jt=j[Vt],Wt=Jt.object,Je=Jt.geometry,sn=Jt.material,wt=Jt.group;if(sn.side===fn&&Wt.layers.test(ce.layers)){let Bi=sn.side;sn.side=Xn,sn.needsUpdate=!0,Ps(Wt,ae,ce,Je,sn,wt),sn.side=Bi,sn.needsUpdate=!0,_t=!0}}_t===!0&&(ve.updateMultisampleRenderTarget(Se),ve.updateRenderTargetMipmap(Se))}_.setRenderTarget(Ve,qe,et),_.setClearColor(V,W),Ze!==void 0&&(ce.viewport=Ze),_.toneMapping=nt}function qr(O,j,ae){let ce=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,Se=O.length;Q<Se;Q++){let Ie=O[Q],Ve=Ie.object,qe=Ie.geometry,et=Ie.group,nt=Ie.material;nt.allowOverride===!0&&ce!==null&&(nt=ce),Ve.layers.test(ae.layers)&&Ps(Ve,j,ae,qe,nt,et)}}function Ps(O,j,ae,ce,Q,Se){O.onBeforeRender(_,j,ae,ce,Q,Se),O.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),Q.onBeforeRender(_,j,ae,ce,O,Se),Q.transparent===!0&&Q.side===fn&&Q.forceSinglePass===!1?(Q.side=Xn,Q.needsUpdate=!0,_.renderBufferDirect(ae,j,ce,Q,O,Se),Q.side=rs,Q.needsUpdate=!0,_.renderBufferDirect(ae,j,ce,Q,O,Se),Q.side=fn):_.renderBufferDirect(ae,j,ce,Q,O,Se),O.onAfterRender(_,j,ae,ce,Q,Se)}function fc(O,j,ae){j.isScene!==!0&&(j=oe);let ce=ge.get(O),Q=p.state.lights,Se=p.state.shadowsArray,Ie=Q.state.version,Ve=le.getParameters(O,Q.state,Se,j,ae),qe=le.getProgramCacheKey(Ve),et=ce.programs;ce.environment=O.isMeshStandardMaterial?j.environment:null,ce.fog=j.fog,ce.envMap=(O.isMeshStandardMaterial?ke:Ue).get(O.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&O.envMap===null?j.environmentRotation:O.envMapRotation,et===void 0&&(O.addEventListener("dispose",pe),et=new Map,ce.programs=et);let nt=et.get(qe);if(nt!==void 0){if(ce.currentProgram===nt&&ce.lightsStateVersion===Ie)return b1(O,Ve),nt}else Ve.uniforms=le.getUniforms(O),O.onBeforeCompile(Ve,_),nt=le.acquireProgram(Ve,qe),et.set(qe,nt),ce.uniforms=Ve.uniforms;let Ze=ce.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ze.clippingPlanes=xe.uniform),b1(O,Ve),ce.needsLights=r2(O),ce.lightsStateVersion=Ie,ce.needsLights&&(Ze.ambientLightColor.value=Q.state.ambient,Ze.lightProbe.value=Q.state.probe,Ze.directionalLights.value=Q.state.directional,Ze.directionalLightShadows.value=Q.state.directionalShadow,Ze.spotLights.value=Q.state.spot,Ze.spotLightShadows.value=Q.state.spotShadow,Ze.rectAreaLights.value=Q.state.rectArea,Ze.ltc_1.value=Q.state.rectAreaLTC1,Ze.ltc_2.value=Q.state.rectAreaLTC2,Ze.pointLights.value=Q.state.point,Ze.pointLightShadows.value=Q.state.pointShadow,Ze.hemisphereLights.value=Q.state.hemi,Ze.directionalShadowMap.value=Q.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ze.spotShadowMap.value=Q.state.spotShadowMap,Ze.spotLightMatrix.value=Q.state.spotLightMatrix,Ze.spotLightMap.value=Q.state.spotLightMap,Ze.pointShadowMap.value=Q.state.pointShadowMap,Ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),ce.currentProgram=nt,ce.uniformsList=null,nt}function S1(O){if(O.uniformsList===null){let j=O.currentProgram.getUniforms();O.uniformsList=ma.seqWithValue(j.seq,O.uniforms)}return O.uniformsList}function b1(O,j){let ae=ge.get(O);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function i2(O,j,ae,ce,Q){j.isScene!==!0&&(j=oe),ve.resetTextureUnits();let Se=j.fog,Ie=ce.isMeshStandardMaterial?j.environment:null,Ve=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:os,qe=(ce.isMeshStandardMaterial?ke:Ue).get(ce.envMap||Ie),et=ce.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,nt=!!ae.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ze=!!ae.morphAttributes.position,_t=!!ae.morphAttributes.normal,Vt=!!ae.morphAttributes.color,hn=Zs;ce.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(hn=_.toneMapping);let Jt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Wt=Jt!==void 0?Jt.length:0,Je=ge.get(ce),sn=p.state.lights;if(X===!0&&(Y===!0||O!==S)){let ci=O===S&&ce.id===b;xe.setState(ce,O,ci)}let wt=!1;ce.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==sn.state.version||Je.outputColorSpace!==Ve||Q.isBatchedMesh&&Je.batching===!1||!Q.isBatchedMesh&&Je.batching===!0||Q.isBatchedMesh&&Je.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Je.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Je.instancing===!1||!Q.isInstancedMesh&&Je.instancing===!0||Q.isSkinnedMesh&&Je.skinning===!1||!Q.isSkinnedMesh&&Je.skinning===!0||Q.isInstancedMesh&&Je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Je.instancingMorph===!1&&Q.morphTexture!==null||Je.envMap!==qe||ce.fog===!0&&Je.fog!==Se||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==xe.numPlanes||Je.numIntersection!==xe.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==nt||Je.morphTargets!==Ze||Je.morphNormals!==_t||Je.morphColors!==Vt||Je.toneMapping!==hn||Je.morphTargetsCount!==Wt)&&(wt=!0):(wt=!0,Je.__version=ce.version);let Bi=Je.currentProgram;wt===!0&&(Bi=fc(ce,j,Q));let Ro=!1,Fi=!1,Oa=!1,rn=Bi.getUniforms(),Yi=Je.uniforms;if(se.useProgram(Bi.program)&&(Ro=!0,Fi=!0,Oa=!0),ce.id!==b&&(b=ce.id,Fi=!0),Ro||S!==O){se.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),rn.setValue(G,"projectionMatrix",O.projectionMatrix),rn.setValue(G,"viewMatrix",O.matrixWorldInverse);let _i=rn.map.cameraPosition;_i!==void 0&&_i.setValue(G,he.setFromMatrixPosition(O.matrixWorld)),ee.logarithmicDepthBuffer&&rn.setValue(G,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&rn.setValue(G,"isOrthographic",O.isOrthographicCamera===!0),S!==O&&(S=O,Fi=!0,Oa=!0)}if(Q.isSkinnedMesh){rn.setOptional(G,Q,"bindMatrix"),rn.setOptional(G,Q,"bindMatrixInverse");let ci=Q.skeleton;ci&&(ci.boneTexture===null&&ci.computeBoneTexture(),rn.setValue(G,"boneTexture",ci.boneTexture,ve))}Q.isBatchedMesh&&(rn.setOptional(G,Q,"batchingTexture"),rn.setValue(G,"batchingTexture",Q._matricesTexture,ve),rn.setOptional(G,Q,"batchingIdTexture"),rn.setValue(G,"batchingIdTexture",Q._indirectTexture,ve),rn.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&rn.setValue(G,"batchingColorTexture",Q._colorsTexture,ve));let Xi=ae.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&_e.update(Q,ae,Bi),(Fi||Je.receiveShadow!==Q.receiveShadow)&&(Je.receiveShadow=Q.receiveShadow,rn.setValue(G,"receiveShadow",Q.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Yi.envMap.value=qe,Yi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&j.environment!==null&&(Yi.envMapIntensity.value=j.environmentIntensity),Fi&&(rn.setValue(G,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&s2(Yi,Oa),Se&&ce.fog===!0&&de.refreshFogUniforms(Yi,Se),de.refreshMaterialUniforms(Yi,ce,q,P,p.state.transmissionRenderTarget[O.id]),ma.upload(G,S1(Je),Yi,ve)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(ma.upload(G,S1(Je),Yi,ve),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&rn.setValue(G,"center",Q.center),rn.setValue(G,"modelViewMatrix",Q.modelViewMatrix),rn.setValue(G,"normalMatrix",Q.normalMatrix),rn.setValue(G,"modelMatrix",Q.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let ci=ce.uniformsGroups;for(let _i=0,Jf=ci.length;_i<Jf;_i++){let Lr=ci[_i];Xe.update(Lr,Bi),Xe.bind(Lr,Bi)}}return Bi}function s2(O,j){O.ambientLightColor.needsUpdate=j,O.lightProbe.needsUpdate=j,O.directionalLights.needsUpdate=j,O.directionalLightShadows.needsUpdate=j,O.pointLights.needsUpdate=j,O.pointLightShadows.needsUpdate=j,O.spotLights.needsUpdate=j,O.spotLightShadows.needsUpdate=j,O.rectAreaLights.needsUpdate=j,O.hemisphereLights.needsUpdate=j}function r2(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(O,j,ae){let ce=ge.get(O);ce.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),ge.get(O.texture).__webglTexture=j,ge.get(O.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ae,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,j){let ae=ge.get(O);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0};let o2=G.createFramebuffer();this.setRenderTarget=function(O,j=0,ae=0){E=O,T=j,C=ae;let ce=!0,Q=null,Se=!1,Ie=!1;if(O){let qe=ge.get(O);if(qe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(G.FRAMEBUFFER,null),ce=!1;else if(qe.__webglFramebuffer===void 0)ve.setupRenderTarget(O);else if(qe.__hasExternalTextures)ve.rebindTextures(O,ge.get(O.texture).__webglTexture,ge.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ze=O.depthTexture;if(qe.__boundDepthTexture!==Ze){if(Ze!==null&&ge.has(Ze)&&(O.width!==Ze.image.width||O.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(O)}}let et=O.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);let nt=ge.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(nt[j])?Q=nt[j][ae]:Q=nt[j],Se=!0):O.samples>0&&ve.useMultisampledRTT(O)===!1?Q=ge.get(O).__webglMultisampledFramebuffer:Array.isArray(nt)?Q=nt[ae]:Q=nt,B.copy(O.viewport),N.copy(O.scissor),R=O.scissorTest}else B.copy(I).multiplyScalar(q).floor(),N.copy(y).multiplyScalar(q).floor(),R=D;if(ae!==0&&(Q=o2),se.bindFramebuffer(G.FRAMEBUFFER,Q)&&ce&&se.drawBuffers(O,Q),se.viewport(B),se.scissor(N),se.setScissorTest(R),Se){let qe=ge.get(O.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+j,qe.__webglTexture,ae)}else if(Ie){let qe=j;for(let et=0;et<O.textures.length;et++){let nt=ge.get(O.textures[et]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+et,nt.__webglTexture,ae,qe)}}else if(O!==null&&ae!==0){let qe=ge.get(O.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qe.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(O,j,ae,ce,Q,Se,Ie,Ve=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ge.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ie!==void 0&&(qe=qe[Ie]),qe){se.bindFramebuffer(G.FRAMEBUFFER,qe);try{let et=O.textures[Ve],nt=et.format,Ze=et.type;if(!ee.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=O.width-ce&&ae>=0&&ae<=O.height-Q&&(O.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ve),G.readPixels(j,ae,ce,Q,Oe.convert(nt),Oe.convert(Ze),Se))}finally{let et=E!==null?ge.get(E).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(O,j,ae,ce,Q,Se,Ie,Ve=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ge.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ie!==void 0&&(qe=qe[Ie]),qe)if(j>=0&&j<=O.width-ce&&ae>=0&&ae<=O.height-Q){se.bindFramebuffer(G.FRAMEBUFFER,qe);let et=O.textures[Ve],nt=et.format,Ze=et.type;if(!ee.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,_t),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),O.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ve),G.readPixels(j,ae,ce,Q,Oe.convert(nt),Oe.convert(Ze),0);let Vt=E!==null?ge.get(E).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Vt);let hn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await N0(G,hn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,_t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.deleteBuffer(_t),G.deleteSync(hn),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,j=null,ae=0){let ce=Math.pow(2,-ae),Q=Math.floor(O.image.width*ce),Se=Math.floor(O.image.height*ce),Ie=j!==null?j.x:0,Ve=j!==null?j.y:0;ve.setTexture2D(O,0),G.copyTexSubImage2D(G.TEXTURE_2D,ae,0,0,Ie,Ve,Q,Se),se.unbindTexture()};let a2=G.createFramebuffer(),l2=G.createFramebuffer();this.copyTextureToTexture=function(O,j,ae=null,ce=null,Q=0,Se=null){Se===null&&(Q!==0?(Jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=Q,Q=0):Se=0);let Ie,Ve,qe,et,nt,Ze,_t,Vt,hn,Jt=O.isCompressedTexture?O.mipmaps[Se]:O.image;if(ae!==null)Ie=ae.max.x-ae.min.x,Ve=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,et=ae.min.x,nt=ae.min.y,Ze=ae.isBox3?ae.min.z:0;else{let Xi=Math.pow(2,-Q);Ie=Math.floor(Jt.width*Xi),Ve=Math.floor(Jt.height*Xi),O.isDataArrayTexture?qe=Jt.depth:O.isData3DTexture?qe=Math.floor(Jt.depth*Xi):qe=1,et=0,nt=0,Ze=0}ce!==null?(_t=ce.x,Vt=ce.y,hn=ce.z):(_t=0,Vt=0,hn=0);let Wt=Oe.convert(j.format),Je=Oe.convert(j.type),sn;j.isData3DTexture?(ve.setTexture3D(j,0),sn=G.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ve.setTexture2DArray(j,0),sn=G.TEXTURE_2D_ARRAY):(ve.setTexture2D(j,0),sn=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);let wt=G.getParameter(G.UNPACK_ROW_LENGTH),Bi=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ro=G.getParameter(G.UNPACK_SKIP_PIXELS),Fi=G.getParameter(G.UNPACK_SKIP_ROWS),Oa=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Jt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,et),G.pixelStorei(G.UNPACK_SKIP_ROWS,nt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ze);let rn=O.isDataArrayTexture||O.isData3DTexture,Yi=j.isDataArrayTexture||j.isData3DTexture;if(O.isDepthTexture){let Xi=ge.get(O),ci=ge.get(j),_i=ge.get(Xi.__renderTarget),Jf=ge.get(ci.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,_i.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,Jf.__webglFramebuffer);for(let Lr=0;Lr<qe;Lr++)rn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ge.get(O).__webglTexture,Q,Ze+Lr),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ge.get(j).__webglTexture,Se,hn+Lr)),G.blitFramebuffer(et,nt,Ie,Ve,_t,Vt,Ie,Ve,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||O.isRenderTargetTexture||ge.has(O)){let Xi=ge.get(O),ci=ge.get(j);se.bindFramebuffer(G.READ_FRAMEBUFFER,a2),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,l2);for(let _i=0;_i<qe;_i++)rn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xi.__webglTexture,Q,Ze+_i):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xi.__webglTexture,Q),Yi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ci.__webglTexture,Se,hn+_i):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ci.__webglTexture,Se),Q!==0?G.blitFramebuffer(et,nt,Ie,Ve,_t,Vt,Ie,Ve,G.COLOR_BUFFER_BIT,G.NEAREST):Yi?G.copyTexSubImage3D(sn,Se,_t,Vt,hn+_i,et,nt,Ie,Ve):G.copyTexSubImage2D(sn,Se,_t,Vt,et,nt,Ie,Ve);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Yi?O.isDataTexture||O.isData3DTexture?G.texSubImage3D(sn,Se,_t,Vt,hn,Ie,Ve,qe,Wt,Je,Jt.data):j.isCompressedArrayTexture?G.compressedTexSubImage3D(sn,Se,_t,Vt,hn,Ie,Ve,qe,Wt,Jt.data):G.texSubImage3D(sn,Se,_t,Vt,hn,Ie,Ve,qe,Wt,Je,Jt):O.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,_t,Vt,Ie,Ve,Wt,Je,Jt.data):O.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,_t,Vt,Jt.width,Jt.height,Wt,Jt.data):G.texSubImage2D(G.TEXTURE_2D,Se,_t,Vt,Ie,Ve,Wt,Je,Jt);G.pixelStorei(G.UNPACK_ROW_LENGTH,wt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bi),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ro),G.pixelStorei(G.UNPACK_SKIP_ROWS,Fi),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Oa),Se===0&&j.generateMipmaps&&G.generateMipmap(sn),se.unbindTexture()},this.initRenderTarget=function(O){ge.get(O).__webglFramebuffer===void 0&&ve.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ve.setTextureCube(O,0):O.isData3DTexture?ve.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ve.setTexture2DArray(O,0):ve.setTexture2D(O,0),se.unbindTexture()},this.resetState=function(){T=0,C=0,E=null,se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var vp={type:"change"},Td={type:"start"},yp={type:"end"},pf=new Hs,_p=new ei,mx=Math.cos(70*$t.DEG2RAD),En=new z,yi=2*Math.PI,Gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ad=1e-6,mf=class extends Rl{constructor(e,t=null){super(e,t),this.state=Gt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mr.ROTATE,MIDDLE:Mr.DOLLY,RIGHT:Mr.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Yn,this._lastTargetPosition=new z,this._quat=new Yn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new z,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new z,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xx.bind(this),this._onPointerDown=gx.bind(this),this._onPointerUp=vx.bind(this),this._onContextMenu=Tx.bind(this),this._onMouseWheel=Mx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=Ax.bind(this),this._onMouseDown=_x.bind(this),this._onMouseMove=yx.bind(this),this._interceptControlDown=wx.bind(this),this._interceptControlUp=Cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vp),this.update(),this.state=Gt.NONE}update(e=null){let t=this.object.position;En.copy(t).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===Gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yi:n>Math.PI&&(n-=yi),s<-Math.PI?s+=yi:s>Math.PI&&(s-=yi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),t.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=En.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pf.origin.copy(this.object.position),pf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pf.direction))<mx?this.object.lookAt(this.target):(_p.setFromNormalAndCoplanarPoint(this.object.up,this.target),pf.intersectPlane(_p,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ad||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ad||this._lastTargetPosition.distanceToSquared(this.target)>Ad?(this.dispatchEvent(vp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yi/60*this.autoRotateSpeed*e:yi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){En.setFromMatrixColumn(t,0),En.multiplyScalar(-e),this._panOffset.add(En)}_panUp(e,t){this.screenSpacePanning===!0?En.setFromMatrixColumn(t,1):(En.setFromMatrixColumn(t,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(e),this._panOffset.add(En)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/t.clientHeight),this._rotateUp(yi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/t.clientHeight),this._rotateUp(yi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function xx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function vx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yp),this.state=Gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function _x(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Mr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Gt.DOLLY;break;case Mr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Gt.ROTATE}break;case Mr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Gt.PAN}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Td)}function yx(i){switch(this.state){case Gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Mx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Gt.NONE||(i.preventDefault(),this.dispatchEvent(Td),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yp))}function Sx(i){this.enabled!==!1&&this._handleKeyDown(i)}function bx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Sr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Gt.TOUCH_ROTATE;break;case Sr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Gt.TOUCH_PAN;break;default:this.state=Gt.NONE}break;case 2:switch(this.touches.TWO){case Sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Gt.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Gt.TOUCH_DOLLY_ROTATE;break;default:this.state=Gt.NONE}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Td)}function Ax(i){switch(this._trackPointer(i),this.state){case Gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Gt.NONE}}function Tx(i){this.enabled!==!1&&i.preventDefault()}function wx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Js,gf,Gi=new xn,wd={value:new Le},Gl={value:null},kl={value:new ue};function Mp(i,e){let t=new Map;Js=null,kl.value.y=0,Gl.value=null,i.traverse(n=>{if(!n.material?.name.includes("glass"))return;let{position:s,normal:r,edgeData:o}=n.geometry.attributes;for(let a=0;a<s.count;a++)if(s.getY(a)>0&&s.getY(a)<5.7&&r.getZ(a)>.998&&s.getZ(a)>0){let c=Math.round(s.getZ(a)*10),l=o.getZ(a)*o.getW(a);l>.42&&t.set(c,(t.get(c)||0)+l)}}),t.size&&(Js=[...t].sort((n,s)=>s[1]-n[1])[0][0]*.1)}function Cd(i,e,t,n){let s=t.position;if(kl.value.y=0,!Js||!n.visible||s.y>16||s.z<Js+.1||s.z-Js>56||!i.extensions.has("EXT_color_buffer_float"))return;let r=t.getWorldDirection(new z);if(r.z>.25)return;let o=typeof __STUDIO__<"u",a=o?2100:innerWidth<750?528:1056;gf||(gf=new Qt(a,o?1024:578,{type:Ct,minFilter:Dt}));let c=new z(0,0,1);Gi.position.copy(s),Gi.position.z=2*Js-s.z,Gi.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(c),Gi.lookAt(r.reflect(c).add(Gi.position)),Gi.far=t.far,Gi.near=t.near,Gi.updateMatrixWorld();let l=Gi.projectionMatrix.copy(t.projectionMatrix),h=l.elements;h[0]*=.9,h[5]*=.87,wd.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l).multiply(Gi.matrixWorldInverse);let f=new ei(c,-Js-.049).applyMatrix4(Gi.matrixWorldInverse),u=new ht(...f.normal.toArray(),f.constant);u.multiplyScalar(2/u.dot(new ht((Math.sign(u.x)+h[8])/h[0],(Math.sign(u.y)+h[9])/h[5],-1,(1+h[10])/h[14]))),h[2]=u.x,h[6]=u.y,h[10]=u.z+1,h[14]=u.w,Gi.projectionMatrixInverse.copy(l).invert();let d=i.getRenderTarget();Gl.value=null;try{i.setRenderTarget(gf),i.render(e,Gi)}finally{i.setRenderTarget(d)}kl.value.set(Js,(1-$t.smoothstep(s.z-Js,36,56))*(1-$t.smoothstep(s.y,8,16))),Gl.value=gf.texture}var Rd={value:new Le},Id={value:null},Bd={value:0},Cr={matrix:Rd,roadView:Id,wet:Bd},Ed=new z(0,1,0),Zn=new xn,xf;function Fd(i,e,t,n,s,r){if(Bd.value=0,!s||!r||!t.visible||n.position.y>120||!i.extensions.has("EXT_color_buffer_float"))return;n.updateMatrixWorld();let o=n.getWorldDirection(new z),a=n.position;if(o.y>Math.sin($t.degToRad(n.fov*.5)))return;if(!xf){let g=typeof __STUDIO__<"u";xf=new Qt(g?1836:innerWidth<780?624:1096,g?848:610,{type:Ct,minFilter:An,magFilter:Dt,generateMipmaps:!0})}let c=[];e.traverseVisible(g=>{(g.userData.streetFinish||g.name==="Pavement markings"||g.name==="Lamp spill"||g.name==="Tire shadows and driving lights")&&c.push(g)});for(let g of c)g.visible=!1;Id.value=null,Zn.position.set(a.x,-a.y-.505,a.z),Zn.up.set(0,1,0).applyQuaternion(n.quaternion).reflect(Ed),Zn.lookAt(o.reflect(Ed).add(Zn.position)),Zn.far=n.far,Zn.near=n.near,Zn.updateMatrixWorld(),Zn.projectionMatrix.copy(n.projectionMatrix),Zn.projectionMatrix.elements[0]*=.88,Zn.projectionMatrix.elements[5]*=.78,Rd.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Rd.value.multiply(Zn.projectionMatrix).multiply(Zn.matrixWorldInverse);let l=new ei(Ed.clone(),.246).applyMatrix4(Zn.matrixWorldInverse),h=new ht(...l.normal.toArray(),l.constant),f=Zn.projectionMatrix.elements,u=new ht((Math.sign(h.x)+f[8])/f[0],(Math.sign(h.y)+f[9])/f[5],-1,(1+f[10])/f[14]);h.multiplyScalar(2/h.dot(u)),f[2]=h.x,f[6]=h.y,f[10]=h.z+1,f[14]=h.w,Zn.projectionMatrixInverse.copy(Zn.projectionMatrix).invert();let d=i.getRenderTarget();try{i.setRenderTarget(xf),i.render(e,Zn)}finally{i.setRenderTarget(d);for(let g of c)g.visible=!0}Id.value=xf.texture,Bd.value=s*(1-$t.smoothstep(a.y,60,120))}var Sp=`
uniform mat4 mirrorPlane;
uniform sampler2D roadView;
uniform float water;
float asphaltHash(vec2 v){
 vec3 a=fract(v.xyx*.1031);a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float asphaltNoise(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 m=floor(p);
 return mix(mix(asphaltHash(m),asphaltHash(m+vec2(1.,0.)),f.x),
   mix(asphaltHash(m+vec2(0.,1.)),asphaltHash(m+1.),f.x),f.y);
}
`,bp=`
 if(water>.001&&streetP.y>-.28){
  vec3 Vw=normalize(cameraPosition-streetP);
  float grazing=1.-abs(Vw.y);
  vec2 positionM=streetP.xz;
  float asphalt=plotSize.w;
  float heightV=asphaltNoise(positionM*.48+vec2(.61,1.22))*.63
      +asphaltNoise(positionM*1.75)*.245+asphaltNoise(positionM*6.56)*.12;
  vec2 smear=texture2D(normalMap,vNormalMapUv*.139+vec2(.149,0.)).xy-.5;
  vec2 rough=texture2D(normalMap,vNormalMapUv).xy-.5;
  float gutter=exp(-pow(abs(meters-6.51)*1.15,2.));
  float puddle=smoothstep(.44,.645,heightV+.166*gutter-.055*rubbed);
  vec4 wp=mirrorPlane*vec4(positionM.x,-.2525,positionM.y,1.);
  vec2 waterUV=wp.xy/wp.w;
  float distanceM=length(cameraPosition-streetP);
  float falloff=1.-.78*smoothstep(24.,210.,distanceM);
  float ripple=falloff*mix(.21,.045,puddle);
  vec2 shift=ripple*(rough*.78+smear*.41);
  float lod=mix(2.04,.58,puddle)+smoothstep(45.,150.,distanceM)*.65;
  vec2 matUV=clamp(waterUV+shift,vec2(.003),vec2(.997));
  vec3 reflected=textureLod(roadView,matUV,lod).rgb*.44;
  reflected+=.28*(textureLod(roadView,matUV+vec2(.0006,.011)*falloff,lod+.65).rgb+textureLod(roadView,matUV-vec2(.0006,.011)*falloff,lod+.65).rgb);
  float spec=.063+.81*pow(grazing,2.3);
  float coverage=water*mix(.24,1.,asphalt)*(.39+.61*puddle)*falloff;
  coverage*=1.-smoothstep(.448,.51,max(abs(waterUV.x-.5),abs(waterUV.y-.5)));
  outgoingLight=outgoingLight*(1.-.34*coverage)+min(reflected,vec3(4.8))*spec*coverage;
 }
`;var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ex=new $r(-1,1,1,-1,0,1),Pd=class extends Mt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},Rx=new Pd,Ki=class{constructor(e){this._mesh=new Xt(Rx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ex)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Er=class extends Kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ui.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ki(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ix=`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,Tp=`
 varying vec2 st;
 uniform sampler2D ranges,motion;
 uniform mat4 toPrevious;
 uniform vec2 inverseRange,pixel,jitterDelta;
 uniform bool hasMotion;
 float distanceAt(vec2 uv){
   return 1./mix(inverseRange.x,inverseRange.y,texture2D(ranges,uv).x);
 }
 // xy = offset to previous frame, z = expected previous distance.
 // The homogeneous divide is done per fragment, including on moving vehicles.
 vec3 flowAt(float z){
   if(hasMotion){
     vec4 v=texture2D(motion,st);
     if(abs(v.w-z)<.002*z+.001) return v.xyz;
   }
   float depth=texture2D(ranges,st).x;
   vec4 p=toPrevious*vec4(st*2.-1.,depth*2.-1.,1.);
   return vec3(p.xy/max(p.w,1.e-6)*.5+.5-st,p.w*z);
 }`,Bx=Tp+`
 uniform sampler2D current,history;
 uniform bool valid;
 vec3 opponent(vec3 x){
   return vec3(dot(x,vec3(.25,.5,.25)),x.r-x.b,x.g-(x.r+x.b)*.5);
 }
 vec3 rgb(vec3 y){
   float rb=y.x-.5*y.z;
   return vec3(rb+.5*y.y,y.x+.5*y.z,rb-.5*y.y);
 }
 // Only creases count. Equal and opposite depth gradients on flat roads cancel.
 float crease(float left,float right,float z){
   vec2 d=(z-vec2(left,right))/max(.08,.004*z);
   d*=1.-smoothstep(vec2(.55),vec2(1.55),abs(d));
   return smoothstep(.045,.8,d.x+d.y);
 }
 void main(){
   float z=distanceAt(st);
   vec3 c=texture2D(current,st).rgb;
   vec2 x=vec2(pixel.x,0.),y=vec2(0.,pixel.y);
   float micro=0.;
   if(z<85.){
     micro=crease(distanceAt(st+x),distanceAt(st-x),z)+crease(distanceAt(st+y),distanceAt(st-y),z);
     micro*=.075*(1.-smoothstep(35.,85.,z));
   }
   c*=1.-micro;
   gl_FragColor=vec4(c,z);
   if(!valid||z*inverseRange.y>.999)return;
   vec3 v=flowAt(z);
   // History is resolved onto pixel centres. Preserve real motion while
   // cancelling the delta between the two subpixel camera offsets.
   vec2 uv=st+v.xy-jitterDelta;
   if(v.z<=0.||any(lessThan(uv,pixel*.5))||any(greaterThan(uv,1.-pixel*.5)))return;
   vec4 old=texture2D(history,uv);
   float error=abs(old.w-v.z)/max(.1,v.z);
   if(error>.045)return;
   // Clip to the current pixel's neighbourhood along the colour vector. This
   // avoids the hue shifts from clamping neon colours channel by channel.
   vec3 a=opponent(texture2D(current,st+x).rgb);
   vec3 b=opponent(texture2D(current,st-x).rgb);
   vec3 d=opponent(texture2D(current,st+y).rgb);
   vec3 e=opponent(texture2D(current,st-y).rgb);
   vec3 now=opponent(c),prior=opponent(old.rgb);
   vec3 lo=min(now,min(min(a,b),min(d,e)));
   vec3 hi=max(now,max(max(a,b),max(d,e)));
   vec3 center=.5*(hi+lo),extent=.51*(hi-lo)+.0006;
   vec3 delta=prior-center,ratio=abs(delta)/extent;
   vec3 clipped=center+delta/max(1.,max(max(ratio.x,ratio.y),ratio.z));
   float speed=length((v.xy-jitterDelta)/pixel);
   float reactive=abs(prior.x-now.x)/(.055+abs(prior.x)+abs(now.x));
   float trust=mix(.87,.53,smoothstep(.15,8.,speed))*(1.-smoothstep(.003,.045,error));
   trust*=1.-.91*smoothstep(.17,.8,reactive);
   // Luminance-weighted blending limits high-energy outliers.
   trust*=min(1.,(1.+now.x)/(1.+max(0.,clipped.x)));
   gl_FragColor.rgb=max(vec3(0.),mix(c,rgb(clipped),trust));
 }`,Fx=Tp+`
 uniform sampler2D resolved;
 uniform float exposure;
 void main(){
   vec4 c=texture2D(resolved,st);
   gl_FragColor=vec4(c.rgb,1.);
   if(exposure<=0.||c.w*inverseRange.y>.999)return;
   vec3 v=flowAt(c.w);
   vec2 velocity=(v.xy-jitterDelta)/pixel;
   float speed=length(velocity);
   // Suppress parked-camera shimmer and teleports at the ends of traffic lanes.
   if(v.z<=0.||speed*exposure<.73||speed>180.)return;
   vec2 reach=pixel*velocity*min(exposure,11./speed);
   vec3 sum=c.rgb;
   float weights=1.;
   for(int i=-3;i<=3;i++){
     if(i==0)continue;
     vec4 tap=texture2D(resolved,st+reach*(float(i)/6.));
     float w=1.-smoothstep(.006,.048,abs(tap.w-c.w)/max(.2,c.w));
     sum+=w*tap.rgb;
     weights+=w;
   }
   gl_FragColor.rgb=sum/weights;
 }`,Px=`
 #include <common>
 #include <skinning_pars_vertex>
 uniform mat4 previousWorld;
 uniform highp sampler2D previousPose;
 varying vec4 priorClip;
 mat4 oldMatrix(int id){
   return mat4(texelFetch(previousPose,ivec2(0,id),0),texelFetch(previousPose,ivec2(1,id),0),
               texelFetch(previousPose,ivec2(2,id),0),texelFetch(previousPose,ivec2(3,id),0));
 }
 void main(){
   #include <skinbase_vertex>
   #include <begin_vertex>
   #include <skinning_vertex>
   vec4 p=vec4(transformed,1.);
   #ifdef USE_SKINNING
     mat4 oldSkin=oldMatrix(int(skinIndex.x))*skinWeight.x;
     if(skinWeight.y>0.)oldSkin+=oldMatrix(int(skinIndex.y))*skinWeight.y;
     if(skinWeight.z>0.)oldSkin+=oldMatrix(int(skinIndex.z))*skinWeight.z;
     if(skinWeight.w>0.)oldSkin+=oldMatrix(int(skinIndex.w))*skinWeight.w;
     priorClip=previousWorld*(oldSkin*skinVertex);
   #else
     priorClip=previousWorld*(oldMatrix(gl_InstanceID)*p);
     p=instanceMatrix*p;
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,wp=`
 varying vec4 priorClip;
 uniform vec2 pixel;
 void main(){
   vec2 oldUV=priorClip.xy/max(priorClip.w,1.e-5)*.5+.5;
   vec2 delta=oldUV-gl_FragCoord.xy*pixel;
   gl_FragColor=vec4(clamp(delta,-2.,2.),priorClip.w,1./gl_FragCoord.w);
 }`;function Ux(i,e){let t=i.geometry.getAttribute("position"),n=new Mt;n.setIndex(i.geometry.index.clone());let s=t.clone(),r=t.clone();n.setAttribute("position",s),n.setAttribute("earlier",r);let o=new Le,a=new At({uniforms:{previousWorld:{value:o},pixel:e},side:fn,vertexShader:`uniform mat4 previousWorld;attribute vec3 earlier;varying vec4 priorClip;
  void main(){
   priorClip=previousWorld*vec4(earlier,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:wp}),c=new Xt(n,a);return c.matrixAutoUpdate=c.matrixWorldAutoUpdate=c.frustumCulled=!1,{proxy:c,prepare(){c.matrixWorld.copy(i.matrixWorld),s.array.set(t.array),s.needsUpdate=!0},remember(l){o.multiplyMatrices(l,i.matrixWorld),r.array.set(t.array),r.needsUpdate=!0},dispose(){a.dispose(),n.dispose()}}}function Dx(i,e){if(i.userData.textile)return Ux(i,e);let t=i.isSkinnedMesh,n=t?i.skeleton.bones.length:i.instanceMatrix.count,s=new ni(new Float32Array(n*16),4,n,Tn,kn),r=new Le,o=new At({vertexShader:Px,fragmentShader:wp,side:i.material.side,uniforms:{previousWorld:{value:r},previousPose:{value:s},pixel:e}}),a=t?new Yr(i.geometry,o):new zs(i.geometry,o,n);return t?a.skeleton=i.skeleton:a.instanceMatrix.setUsage(so),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=a.frustumCulled=!1,{proxy:a,prepare(){a.matrixWorld.copy(i.matrixWorld),t?(a.bindMatrix.copy(i.bindMatrix),a.bindMatrixInverse.copy(i.bindMatrixInverse)):(a.count=i.count,a.instanceMatrix.array.set(i.instanceMatrix.array),a.instanceMatrix.needsUpdate=!0)},remember(c){r.multiplyMatrices(c,i.matrixWorld),t&&r.multiply(i.bindMatrixInverse);let l=t?i.skeleton.boneMatrices:i.instanceMatrix.array;s.image.data.set(l.subarray(0,n*16)),s.needsUpdate=!0},dispose(){s.dispose(),o.dispose(),t||a.dispose()}}}var Ap=[[0,-1/6],[-1/4,1/6],[1/4,-7/18],[-3/8,-1/18],[1/8,5/18],[-1/8,-5/18],[3/8,1/18],[0,7/18]],Ud=(i=!1)=>new Qt(1,1,{type:Ct,depthBuffer:i,minFilter:i?yn:Dt,magFilter:i?yn:Dt});function Dd(i,e,t,n){let s=new Kn,r=new Ki,o=Ud(!0),a=[Ud(),Ud()],c=new zr,l=new Map;c.matrixWorldAutoUpdate=!1;let h=new Pe,f=new Le,u=new Le,d=new Le,g=new z,x=new Yn,m=new ue,p=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),A={ranges:{value:n.depthTexture},motion:{value:null},hasMotion:{value:!1},inverseRange:{value:new ue},pixel:{value:new ue},valid:{value:!1},toPrevious:{value:new Le},jitterDelta:{value:new ue},current:{value:null},history:{value:null},resolved:{value:null},exposure:{value:0}},v=N=>new At({uniforms:A,vertexShader:Ix,fragmentShader:N,depthTest:!1,depthWrite:!1}),_=v(Bx),w=v(Fx),T=0,C=0,E=0,b,S,B=0;return s.invalidate=()=>{T=0},s.setSize=(N,R)=>{if(!(o.width===N&&o.height===R&&A.pixel.value.x>0)){o.setSize(N,R);for(let V of a)V.setSize(N,R);A.pixel.value.set(1/N,1/R),T=0}},s.draw=(N,R,V,W,L)=>{t.updateMatrixWorld();let P=performance.now(),q=P-B,F=W?2:+V;(b!==R||F!==S||q>480||g.distanceToSquared(t.position)>625||Math.abs(x.dot(t.quaternion))<.966)&&(T=0);let M=T>0,[I,y]=M&&!p?.matches&&L?Ap[T%Ap.length]:[0,0],D=I*A.pixel.value.x,k=y*A.pixel.value.y;f.copy(t.projectionMatrix),t.projectionMatrix.elements[8]-=2*D,t.projectionMatrix.elements[9]-=2*k,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),A.toPrevious.value.copy(u).invert().premultiply(M?d:u),A.jitterDelta.value.set(m.x-D,m.y-k),A.inverseRange.value.set(1/t.near,1/t.far),A.valid.value=M,A.exposure.value=M&&!p?.matches?Math.min(.43,12/Math.max(1,q)):0;try{N.render()}finally{t.projectionMatrix.copy(f),t.projectionMatrixInverse.copy(f).invert()}d.copy(u),g.copy(t.position),x.copy(t.quaternion),m.set(D,k),b=R,S=F,B=P,T++},s.render=(N,R,V)=>{C++;let W=!1;e.traverseVisible(L=>{if(!(L.userData.textile||L.isSkinnedMesh||L.isInstancedMesh&&L.instanceMatrix.usage===so)||L.userData.skipAO||L.material.transparent||!L.layers.test(t.layers))return;let P=l.get(L);P||(P=Dx(L,A.pixel),c.add(P.proxy),l.set(L,P)),P.proxy.visible=A.valid.value&&P.frame===C-1,P.frame=C,P.proxy.visible&&(W=!0,P.prepare())});for(let[L,P]of l)P.frame!==C&&(c.remove(P.proxy),P.dispose(),l.delete(L));if(W){let L=N.getClearAlpha();N.getClearColor(h),N.setRenderTarget(o);try{N.setClearColor(0,0),N.autoClear||N.clear(),N.render(c,t)}finally{N.setClearColor(h,L)}}for(let L of l.values())L.remember(u);A.hasMotion.value=W,A.motion.value=W?o.texture:null,A.current.value=V.texture,A.history.value=T?a[1-E].texture:null,r.material=_,N.setRenderTarget(a[E]),r.render(N),A.resolved.value=a[E].texture,r.material=w,N.setRenderTarget(R),r.render(N),E=1-E},s.dispose=()=>{for(let N of l.values())N.dispose();l.clear(),c.clear(),o.dispose(),a.forEach(N=>N.dispose()),_.dispose(),w.dispose(),r.dispose()},s}function Cp(i){return new Er({uniforms:{tDiffuse:{value:null},rangeBuffer:{value:i},lens:{value:new ht},pixel:{value:new ue}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 st;
 uniform sampler2D tDiffuse,rangeBuffer;
 uniform vec4 lens;
 uniform vec2 pixel;
 float inverseZ(vec2 p){
  float d=texture2D(rangeBuffer,p).r;
  return mix(lens.x,lens.y,d);
 }
 void main(){
  vec3 original=texture2D(tDiffuse,st).rgb;
  float viewZ=inverseZ(st);
  float blur=clamp(abs(viewZ-lens.z)*lens.w-.14,0.,7.8);
  vec3 c=original;
  if(blur>.28){
   vec2 vec=vec2(.91,.417);
   vec3 color=original;
   float amount=1.;
   mat2 rot=mat2(-.737369,.67549,-.67549,-.737369);
   for(int j=0;j<16;++j){
    vec=rot*vec;
    vec2 p=st+sqrt((float(j)+.4)/16.)*vec*pixel*blur;
    float z=inverseZ(p);
    float co=abs(z-lens.z)*lens.w;
    float k=mix(.067,1.,smoothstep(.04,.49,co))*smoothstep(-.05,-.002,viewZ-z);
    color+=min(texture2D(tDiffuse,p).rgb,vec3(18.))*k;
    amount+=k;
   }
   c=mix(original,color/amount,smoothstep(.28,.85,blur));
  }
  gl_FragColor=vec4(c,1.);
 }`})}function Ep(i){let e=i.material;e.fragmentShader=`uniform float nightMix; uniform float filmFrame;
`+e.fragmentShader.replace("gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );",`
  vec3 a=ApplyFXAA(tDiffuse,resolution.xy,vUv).rgb;
  vec2 centered=vUv-.5;
  float radius=dot(centered,centered);
  vec3 b=(texture2D(tDiffuse,vUv+resolution*vec2(1.,0.)).rgb+
          texture2D(tDiffuse,vUv-resolution*vec2(1.,0.)).rgb+
          texture2D(tDiffuse,vUv+resolution*vec2(0.,1.)).rgb+
          texture2D(tDiffuse,vUv-resolution*vec2(0.,1.)).rgb)*.25;
  // Keep edges crisp after a temporal resolve without ringing around lit signs.
  vec3 detail=a-b;
  float contrast=dot(abs(detail),vec3(.2126,.7152,.0722));
  a+=detail*(.22-.175*smoothstep(.036,.202,contrast));
  float y=dot(a,vec3(.2126,.7152,.0722));
  // Cool sky fill, warm practical lighting and a restrained print shoulder.
  a=mix(vec3(y),a,.981);
  float low=1.-smoothstep(.02,.58,y);
  a+=mix(vec3(.004,.012,.02),vec3(.005,.014,.024),nightMix)*low;
  a+=vec3(.012,.001,-.012)*smoothstep(.49,1.,y);
  // Roll off in the toe and shoulder instead of hard clipping dark masonry.
  a+=.085*(a-.39)*a*(1.-a);
  a=clamp(a,0.,1.);
  a*=1.-(.23+.158*nightMix)*radius-.29*radius*radius;
  float d=fract(52.982*fract(dot(gl_FragCoord.xy+vec2(filmFrame*1.549,filmFrame*.917),vec2(.06711056,.00583715))));
  a+=(d-.5)*(.008+.005*nightMix)*(.34+2.64*y*(1.-y));
  gl_FragColor=vec4(a,1.);
 `),e.uniforms.nightMix={value:0},e.uniforms.filmFrame={value:0}}var Rp=[.58,.79,1],Hl=[1,.63,.31],va=[1,.87,.67],vf=[1,.53,.16],qx=[null,Rp,va,[1,.22,.09],va,vf,Rp,Hl,vf,Hl,[1,.14,.095],va,[.38,.91,.68],Hl,va,vf,Hl,vf,Hl,va,va];function Ip(i,e,t,n){let s=i.material,r=s.metalness>.45,o=s.name==="roof",a=e===19&&["Finish_111519","Finish_181d23","Finish_242930"].includes(s.name),c=!r&&!o&&[1,3,9,14].includes(e)&&s.color.g>s.color.r*.95;if(s.name.includes("neon")){let l=s.name.slice(-6),h=e===3?/e6d0ac|e6bc90/.test(l)?.745:/ff3111|0061ff|ffb02c/.test(l)?3.93:2.07:e===10?l==="f30d0a"?2.06:6.87:e===1?/8b8074|afa284|b3a587|746751|a49c89/.test(l)?4:3.22:e===2?2.29:e===5?2.35:e===19?2.24:2.69;s.emissiveIntensity=t?h:.13;return}r&&(s.roughness=e===1?.245:.32,s.metalness=e===1?.86:.71,s.envMapIntensity=1.1),a&&(s.roughness=.26,s.metalness=.086,s.envMapIntensity=1.42),c&&(s.roughness=.49,s.envMapIntensity=.72),s.customProgramCacheKey=()=>"wall2026",s.onBeforeCompile=l=>{let h=`varying vec3 pointM,dirM;varying vec4 faceData;
`;l.vertexShader=h+`attribute vec4 edgeData;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   pointM=position;dirM=normal;faceData=edgeData;`),Object.assign(l.uniforms,{materialInfo:{value:[+(c||a),+r,+t,+o]},sizeInfo:{value:[n.x/2,n.y,n.z/2,e===3?16:0]},isBank:{value:+(e===19)},tint:{value:qx[e]},lampSpec:{value:[e,+(s.name==="gold"),0,0]}}),l.fragmentShader=h+`
  uniform vec3 tint; uniform vec4 materialInfo,sizeInfo,lampSpec;uniform float isBank;
  float cutNoise(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float field(vec2 v) {
    vec2 k=floor(v),q=fract(v);q=q*q*(3.-2.*q);
    return mix(mix(cutNoise(k),cutNoise(k+vec2(1,0)),q.x),mix(cutNoise(k+vec2(0,1)),cutNoise(k+vec2(1,1)),q.x),q.y);
  }
  `+l.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float tile=materialInfo.x,brass=materialInfo.y,sunset=materialInfo.z,roof=materialInfo.w;
    vec3 axis=normalize(dirM);
    bool top=abs(axis.y)>.75;
    vec2 meters=top?pointM.xz:vec2(pointM.x*axis.z-pointM.z*axis.x,pointM.y);
    vec2 panel=meters/mix(vec2(1.17,.69),vec2(.454,.36),tile);
    vec2 scaleP=max(vec2(.0001),fwidth(panel));
    float sharp=1.-smoothstep(.08,.7,max(scaleP.x,scaleP.y));
    vec2 d=fract(panel+.5)-.5;
    vec2 groove=smoothstep(vec2(.003),vec2(.009)+scaleP*.95,abs(d));
    float mortar=.48*sharp*(1.-min(groove.x,groove.y))*(1.-brass)*(1.-roof);
    mortar*=1.-.99*lampSpec.w;if(isBank>.5)mortar*=tile*.86;
    bool marble=lampSpec.z>.5&&pointM.y<3.68&&pointM.z>19.8&&abs(pointM.x+1.092)<4.6&&tile<.5&&brass<.5;
    if(marble)mortar*=.09;
    float k=cutNoise(floor(panel)+floor(dot(pointM,axis)));
    float streak=field(meters*vec2(6.5,.31))*.58+field(meters*vec2(17.8,.74))*.42;
    float bloomM=field(meters*.48);
    float oxidation=(.5-streak)*.12+(.5-bloomM)*.19;
    float splash=(1.-smoothstep(.01,1.15,pointM.y))*(.26+.22*streak);
    diffuseColor.rgb*=(1.+(k-.5)*(.045+.10*tile)*sharp*(1.-brass)-oxidation-splash)*(1.-.39*mortar);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.92,1.,1.28),tile*.67);
    if(marble){
     vec2 m=meters*3.9;
     float stone=field(m*8.1);
     float thread=field(m*.72+field(m*1.76)*1.22+.14*field(m*7.));
     diffuseColor.rgb*=.61+stone*.67+1.6*exp(-84.*abs(thread-.67));
    }
    if(brass>.5)diffuseColor.rgb*=mix(vec3(.55,.55,.49),vec3(1.18,1.12,1.05),smoothstep(.26,.71,streak));
    vec2 edgeDistance=.5*faceData.zw-abs(faceData.xy);
    vec2 fw=max(fwidth(faceData.xy),vec2(.00001));
    vec2 roundOver=sign(faceData.xy)*(1.-smoothstep(vec2(.0),fw*.75+mix(.012,.004,brass),edgeDistance));
    roundOver*=1.-smoothstep(.022,.115,fw);
    if(faceData.z<=.001)roundOver=vec2(0.);
    diffuseColor.rgb*=1.+.06*max(abs(roundOver.x),abs(roundOver.y));
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.08*streak+.18*mortar+.06*(k-.5)*sharp,.17,.98);
  `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 bevel=roundOver*.55-sign(d)*(1.-groove)*mortar*.38;
    vec3 eRight=normalize(abs(axis.y)>.998?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),axis));
    vec3 eUp=cross(axis,eRight);
    normal=normalize(normal+mat3(viewMatrix)*(eRight*bevel.x+eUp*bevel.y));
  `).replace("#include <opaque_fragment>",`
    if(sunset>.5){
     float v=pointM.y;
     float front=smoothstep(sizeInfo.z-2.4,sizeInfo.z+.2,pointM.z);
     // Architectural floodlighting. Project from the base of each stone pier,
     // with a tight core at the foot and a widening cone as the beam travels.
     float place=lampSpec.x,x=meters.x;
     float faceSign=dot(axis,vec3(-.57,.28,.63));
     float yaw=.28+.72*clamp(faceSign,0.,1.);
     float pitch=place==19.?6.57:place==4.?4.03:place==3.?3.54:place==20.?5.05:3.67;
     float distX=abs(fract((x+.5*pitch)/pitch)-.5)*pitch;
     float beam=max(.0,v-.54);
     float spread=.28+.139*beam;
     float pier=exp(-distX*distX/(spread*spread))*exp(-beam*.153);
     float band=exp(-abs(v-4.14)*1.51);
     float ascent=exp(-max(0.,v-3.1)*.181)*smoothstep(.2,2.8,v);
     float fraction=v/sizeInfo.y;
     float crown=smoothstep(.585,.936,fraction);
     float wash=.176+.824*pow(.5+.5*cos((meters.x-.65)*1.46),2.);
     float sill=smoothstep(.6,1.,max(0.,axis.y))*.065;
     float sidelight=1.-smoothstep(.42,.83,abs(axis.y));
     float stoneAO=mix(.44,1.,smoothstep(.0,.26,min(edgeDistance.x,edgeDistance.y)+.155));
     vec3 under=vec3(.068,.11,.196)*(.29+.4*front+.55*yaw);
     vec3 shaft=mix(tint,vec3(1.,.72,.394),.41);
     under+=vec3(1.,.53,.28)*(.071+.6*pier)*exp(-abs(v-2.)*.53);
     under+=front*(shaft*(.175*ascent+.58*band)+pier*vec3(1.42,.889,.412));
     float panelCorner=smoothstep(.36,.96,abs(pointM.x)/sizeInfo.x);
     float lower=exp(-max(0.,v-6.)*.057);
     under+=vec3(.58,.347,.148)*lower*(.091+.156*panelCorner);
     float stage=mix(.55,1.32,panelCorner)*yaw;
     under+=tint*(.285+.987*wash)*crown*stage*(1.05+.44*brass);
     if(place==1.){
       // Grazing lights on the stainless steel shell. Keep recesses cool.
       float steel=smoothstep(221.,233.,v);
       float roller=pow(max(0.,dot(axis,normalize(vec3(-.71,.08,.64)))),3.);
       float flange=pow(.5+.5*cos(x*1.7+axis.x),4.);
       vec3 alloy=vec3(.46,.69,1.0)*(.125+.226*roller+.113*flange+.22*max(axis.y,.0));
       under=mix(under,alloy,steel);
       under+=vec3(.34,.51,.68)*exp(-abs(v-219.)*.156)*wash;
     }else if(place==2.){
       float balcony=exp(-abs(v-319.)*.178)+.5*exp(-abs(v-299.)*.231);
       under+=vec3(.76,.829,1.)*(balcony+.31*crown*wash);
       // Floodlit crown and illuminated Fifth Avenue inscription.
       under+=vec3(1.,.764,.403)*exp(-abs(v-21.)*.676)*front*exp(-abs(x)*.076);
       float aerial=smoothstep(376.,394.,v);
       under+=vec3(1.,.746,.402)*aerial*(.81+.72*brass);
       under+=vec3(1.,.88,.603)*exp(-abs(v-311.)*.039)*(.7+wash);
       outgoingLight+=vec3(.41,.248,.133)*aerial*brass;
     }else if(place==3.){
       float blade=min(abs(pointM.x+7.716),abs(pointM.x-27.259));
       float blue=exp(-abs(v-8.17)*.49)*1.12;
       float neon=exp(-blade*.92)*smoothstep(7.,10.,v)*(1.-smoothstep(27.,35.,v));
       under*=.39;
       under+=front*(vec3(.04,.173,1.57)*blue+vec3(.79,.107,.047)*neon);
       under+=vec3(1.,.524,.195)*(1.-smoothstep(4.97,5.9,v))*(.49+.44*wash)*smoothstep(.35,3.,v);
       under+=vec3(.21,.29,.498)*exp(-abs(v-22.)*.062)*(.15+.71*wash);
     }else if(place==5.){
       under+=vec3(1.45,.647,.077)*crown*(.15+.42*wash);
     }else if(place==10.){
       under*=1.-.76*crown;
       under+=vec3(.818,.026,.015)*exp(-abs(v-133.)*.238);
     }else if(place==19.||place==20.||place==4.){
       float edgeX=abs(pointM.x);
       float flank=place==4.?8.4:place==19.?8.64:13.;
       float splay=pow(abs(edgeX-flank)/(.7+v*.188),2.);
       float lantern=exp(-abs(v-10.)*.264)*exp(-abs(edgeX-flank)*.38);
       under+=front*vec3(.644,.353,.164)*(lantern+exp(-splay)*exp(-v*.083));
       under+=vec3(.465,.595,.882)*exp(-abs(v-19.)*.193)*wash*.29;
     }
     under+=vec3(.29,.36,.57)*sill;
     outgoingLight+=diffuseColor.rgb*under*(1.-roof)*(.5+.5*stoneAO)*(.71+.29*sidelight);
    }
    #include <opaque_fragment>`)}}var _f=class extends Sl{constructor(e){super(e),this.type=Ct}parse(e){let o=function(E,b){switch(E){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(b||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(b||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(b||""))}},f=function(E,b,S){b=b||1024;let N=E.pos,R=-1,V=0,W="",L=String.fromCharCode.apply(null,new Uint16Array(E.subarray(N,N+128)));for(;0>(R=L.indexOf(`
`))&&V<b&&N<E.byteLength;)W+=L,V+=L.length,N+=128,L+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(N,N+128)));return-1<R?(S!==!1&&(E.pos+=V+R+1),W+L.slice(0,R)):!1},u=function(E){let b=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,V={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},W,L;for((E.pos>=E.byteLength||!(W=f(E)))&&o(1,"no header found"),(L=W.match(b))||o(3,"bad initial token"),V.valid|=1,V.programtype=L[1],V.string+=W+`
`;W=f(E),W!==!1;){if(V.string+=W+`
`,W.charAt(0)==="#"){V.comments+=W+`
`;continue}if((L=W.match(S))&&(V.gamma=parseFloat(L[1])),(L=W.match(B))&&(V.exposure=parseFloat(L[1])),(L=W.match(N))&&(V.valid|=2,V.format=L[1]),(L=W.match(R))&&(V.valid|=4,V.height=parseInt(L[1],10),V.width=parseInt(L[2],10)),V.valid&2&&V.valid&4)break}return V.valid&2||o(3,"missing format specifier"),V.valid&4||o(3,"missing image size specifier"),V},d=function(E,b,S){let B=b;if(B<8||B>32767||E[0]!==2||E[1]!==2||E[2]&128)return new Uint8Array(E);B!==(E[2]<<8|E[3])&&o(3,"wrong scanline width");let N=new Uint8Array(4*b*S);N.length||o(4,"unable to allocate buffer space");let R=0,V=0,W=4*B,L=new Uint8Array(4),P=new Uint8Array(W),q=S;for(;q>0&&V<E.byteLength;){V+4>E.byteLength&&o(1),L[0]=E[V++],L[1]=E[V++],L[2]=E[V++],L[3]=E[V++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=B)&&o(3,"bad rgbe scanline format");let F=0,M;for(;F<W&&V<E.byteLength;){M=E[V++];let y=M>128;if(y&&(M-=128),(M===0||F+M>W)&&o(3,"bad scanline data"),y){let D=E[V++];for(let k=0;k<M;k++)P[F++]=D}else P.set(E.subarray(V,V+M),F),F+=M,V+=M}let I=B;for(let y=0;y<I;y++){let D=0;N[R]=P[y+D],D+=B,N[R+1]=P[y+D],D+=B,N[R+2]=P[y+D],D+=B,N[R+3]=P[y+D],R+=4}q--}return N},g=function(E,b,S,B){let N=E[b+3],R=Math.pow(2,N-128)/255;S[B+0]=E[b+0]*R,S[B+1]=E[b+1]*R,S[B+2]=E[b+2]*R,S[B+3]=1},x=function(E,b,S,B){let N=E[b+3],R=Math.pow(2,N-128)/255;S[B+0]=cs.toHalfFloat(Math.min(E[b+0]*R,65504)),S[B+1]=cs.toHalfFloat(Math.min(E[b+1]*R,65504)),S[B+2]=cs.toHalfFloat(Math.min(E[b+2]*R,65504)),S[B+3]=cs.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=u(m),A=p.width,v=p.height,_=d(m.subarray(m.pos),A,v),w,T,C;switch(this.type){case kn:C=_.length/4;let E=new Float32Array(C*4);for(let S=0;S<C;S++)g(_,S*4,E,S*4);w=E,T=kn;break;case Ct:C=_.length/4;let b=new Uint16Array(C*4);for(let S=0;S<C;S++)x(_,S*4,b,S*4);w=b,T=Ct;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:A,height:v,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case kn:case Ct:o.colorSpace=os,o.minFilter=Dt,o.magFilter=Dt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};function qd(i,e){return Bp(i,new _f().parse(e))}function Bp(i,{data:e,width:t,height:n}){if(![2,3,4,6].includes(i)){let{toHalfFloat:s,fromHalfFloat:r}=cs,o=s(68),a=i===1?Float32Array.from({length:32768},(c,l)=>r(l)):null;for(let c=0;c<e.length;c+=4){let l=Math.max(e[c],e[c+1],e[c+2]);if(l>o){let h=r(l),f=(68+100*(1-Math.exp((68-h)/100)))/h;for(let u=c;u<c+3;u++)e[u]=s(r(e[u])*f)}if(a){let h=a[e[c]],f=a[e[c+1]],u=a[e[c+2]],d=h*.21+f*.72+u*.07;e[c]=s((h*.51+d*.11)*.86),e[c+1]=s(f*.57+d*.175),e[c+2]=s(u*.78+d*.57)}}}return{data:e,width:t,height:n}}var _a;function Lx(i){let e=new DataView(i);if(e.getUint32(0)!==1380401713)throw Error("Invalid light map");let t=e.getUint16(4,!0),n=e.getUint16(6,!0),s=t*n;if(!s||s>2048*1024||i.byteLength!==8+s*4)throw Error("Invalid lighting dimensions");if(!_a){_a=new Uint16Array(65536);for(let a=0;a<256;a++){let c=Math.pow(2,a-128)/255;for(let l=0;l<256;l++)_a[256*a+l]=cs.toHalfFloat(Math.min(l*c,65504))}}let r=new Uint8Array(i,8),o=new Uint16Array(s*4);for(let a=0,c=0;a<n;a++){let l=0,h=0,f=0,u=0;for(let d=0;d<t;d++,c++)l=l+r[c]&255,h=h+r[c+s]&255,f=f+r[c+2*s]&255,u=u+r[c+3*s]&255,o[4*c]=_a[(u<<8)+(l+h&255)],o[4*c+1]=_a[(u<<8)+h],o[4*c+2]=_a[(u<<8)+(f+h&255)],o[4*c+3]=15360}return{width:t,height:n,data:o}}async function Fp(i,e,t){if(!t)return qd(i,e);let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(n).arrayBuffer();return Bp(i,Lx(s))}var Pp=["Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgqxttWAp63NgKuy04Czut2AuMDjgK222YCzu96AsLjagIWQtYCAjbOAp7PcgMLM9YC2weqAeom0gIOk/H9ykul/VHTLf4qo/n9caZOAlaDHgJ2nzIB7hquAa3abgGhzl4BSXYCAV2+2fzdQl381TZR/OFCWfz5WnH9iaouAr7PTgJen43+fr+p/tMP7f6a1739eZIGAZ2+NgFtkhIBWYYKAXWmMgK2434CCh52Ba3GIgXeJu4A8U4uARV6agEBbnIBkfsGAo6vJgYyUsIGMkqqBh4yjgXJ3jYFscYeBdYKugH6JsoB9l+d/QFmlfzxUnX86UJV/QFWYf1tigoCtvfx/rLv+f19niYB4hsR/nqjnf6Kt639uc5OAWGCDgHZ+pICTnMOATVmBgFVyyH9Ze9d/W4LqfzJKh4A5VqCARWjCgFaB7oBJYJuBrrztgYCKrYFiaoeBb3WSgYKHooGstd2AfIOjgG92lIBpcI+Ak5m9gHuBooBeb7B/TnHvfk5w7H5SYqR/Vmepf217u39WZaZ/S1qbf4mY3X+hsfp/kpjAgLW75IBXYYqAPFaof0VivH9Rddx/L0aFgDlWpIBXfuWAL0eJgT9aqIHLy9iDr7ChiLfC8YFMWIOBZYLUgGRukIGKms2Ago26gHN9pYBud5qAnqvmf4eW1n9BYd1+RGTifkJk6X4/YeV+PF3ffj1e4n5DZu5+P1Oaf2V4wX+Ro+1/fZPif2h/0H85U6Z/RGK9fz9QhIBXhf5/NE+agEBivoBPeeyAMkuPgZii4oFcZYiCQlymgU947IA/X7eANU+VgC9FgYBKbtV/NlKrfytBkH8mOIB/PF/kfjha3H49X+F+JjuJfyQ6h38lOoh/JTuKfyY8i39FWqV/WmCAgHF2loCPou1/OlOqf0Bbs3+BnPJ/hpK6gISVzoBGYayAQ2bBgFB554Bab66BMkyUgVNrroFcapyBZYv0gEVpxIA7VqCAMUiFgG6T/n9+mfN/kKLufz1TpH8lO4l/KD2If1Nipn9+kNF/cYbMf1ZuwH9TbsR/ZX3Nf2yC0X9ogM9/XXjNf6++/n9kf9d/Tm7Mf2qM6385ToWATGShgE5rs4CatfmAaZT5gFttnYFDX5+BXXOogX6g9IBlid+AaInYgEZlroBSaKKAaXaggFlmjoCKpfV/aYTVf09rv3+Ck9V/VG27f4WSxH99j8Z/hZPIf42Zz3+mrNV/pqvQf7+/43/Gxul/pLDjf5Ol4H+fruV/k63wf2Zwj4BwfqSAdYi0gI2n3ICkwv6AYnCMgWp6moFkdJKBZHCIgbXF64Cbr9iAfpK8gHaDp4BmcI+Ao7v2f7bC8H+ut99/rbHSf5mgxn+KlL5/bHadf2dznn9sdqB/cXqlf3+FqH+Ch6d/kJKyf5WXtn+EjrZ/doSyf36Jtn95jcF/orPlf1plhIBgb5GAdIixgIadzYCdsuCApcD1gKG564CesdmAjJu7gHyMrYBmdZeAX2qGgKS05X+Hmcd/jZe9f4ePsX+EiaV/fYKgf292l3+BmOZ+eJDjfmR/2X5ffd1+eZLpfoed8X5MVoB/S1eCf2BpkH93lvl+ZIfwfj5RiH9VaqV/Zn/Ef11/0H9JWoWAQFiRgGR7tYBYdryAbYfEgFZpmYBEV4eAfKH6f1d5y39feLp/a3yvf15unn9UYpB/gZz2fmmE3X6Noet+bIbbfjdKjn40R4x+MUSLfjNHjn44S5J+TWCmfoCQ0X6cq+1+ipvhflJpuH5LZLZ+bYjbflhnk39bbqV/RV6if1Rywn9fg+Z/T2GYgFJoo4BmebGAU2KRgGiJ5H9Ma7t/QFmcfztPh399nfp+fpfnfniL035LXqZ+NEiOfjhKjX5EVZV+Y4DsfWWC7n1mg/B9aob0fTxKgn5SYJl+dIK7foyZ1X6CkdB+Y3W3fk5jqH5Xb7l+cY3ffnKV9n45T4p/RF+lf1t6zX9JWoiAhpLDgJ+o1oBmc52Ado/af1Nqqn9HWpB/f5/6fnOM235ne8F+WmuqfklYkn5yj/59Yn/pfWF+6H2Enfx9RlKCfklVhH5MWIh+Ul6PfmFtn350gbV+hJHHfoWTy35xgr1+XnGwflpwtH5gesZ+aIjffjtOgn9KYJt/Zn/Df1FdgoCGjrOAmJ2/gG10k4COntd/a3qsf1tplH9QW4F/jJ/hfn6OyX5wf7V+YG2gfk5bjH6Cm/p9fJTzfVRfjH5XY5B+W2aTfl5pl35kb51+a3alfnN/sH56h7p+fIq/fneHv35xg75+boPDfnGJz355lOJ+iKf9flFikn9md6t/hJTKf6Sy5n+uuut/nKfVf4KNt39ueZ9/X2mMf6a3936So9x+hJLIfneEt35qd6d+XWqZflRhjn5SXot+aXWifmp2o35seKV+b3uofnJ+rH52grF+eoe3fn2LvX6AjsJ+gZHHfoOUzX6El9N+iJzcfo6k536XrvV+Ul6Df1pmjH9jb5V/anWbf2x3nH9qdJd/ZW6Qf11mhn+svfl+nq3nfpGg1n6FlMh+fIq8fnSBsn5ue6p+anelfmh1on6Bj8B+gY/AfoKPwX6DkMJ+hJHDfoWTxX6Glcd+iJbKfomYzX6Lms9+jJzTfo6e1X6Qodl+k6TdfpWm4H6YqeR+mqznfp2u6X6er+p+n6/qfp6v6H6creZ+mqnifpam3X6Soth+j57Ufoyaz36Jl8t+hpTHfoSSxH6CkMJ+gY/Bfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSA2NCArWCAxMjgKRFCQgURQkIFEUJCBRFCPgURQkIFEUZCBRFCQgUVQkIFEUJCBQ1CQgUNQj4FDUJCBRFCQgUNQkIFEUJCBRFCQgURQj4FEUI+BRFCOgURRj4FEUZCBRFCPgURRj4FEUZCBRFGQgUNRj4FEUJCBRFCQgURQkIFEUJCBRFCQgURQkIFEUJCBRFCQgURQkYFEUZCBRFGQgURRkIFEUZCBRFGRgURRkIFEUZCBRFGRgURRkIFEUJGBRFGQgUVRkIFEUZGBRFGRgURRkoFFUZGBRVGRgUVRkYFFUZGBRVGRgUVSkYFFUpGBRVGRgUVRkoFFUZKBRVGSgUZRkoFGUpGBRVKSgUVRkoFFUZKBRlGSgUZSkoFGUZKBRlGSgUZSkoFFUpKBRVGSgUVSkYFFUpKBRlKSgUVSkoFFUpGBRVKSgUZSkoFFUpKBRVKSgUZRkoFGUZKBRlGSgUVRkoFGUpGBRlKSgUVRkoFFUpKBRVKRgUVRkoFFUZKBRVGSgUVRkYFGUZGBRVKRgUVRkoFFUZGBRVGRgUVRkoFFUZGBRVGSgUVRkYFFUZGBRFGRgURRkYFFUZKBRFGRgURRkYFFUZGBRFGRgURRkYFEUZGBRFGRgURRkYFEUZGBRFGQgURRkIFEUJGBRFGRgURQkIFEUZCBRFGQgURRkIFEUY+BRFCQgURQkYFDT46BQ0+OgUNPjYFDT46BQk+OgUNPjYFDT46BQk+OgUNPjoFCT46BQk+NgUNPjoFDT42BQ0+OgUJPjoFDT46BQ0+OgUNPjoFDT46BQ0+OgUNPjoFDUI6BQ1COgURQjoFEUI6BRFCPgUNPj4FDUI+BQ1CPgUNQkIFDUI+BRFCPgURQkIFEUJCBRFCPgURQkIFEUJCBRFGQgURRkIFEUZGBRFGQgURRkYFEUZGBRVGRgURRkYFFUZGBRVGRgUVRkoFGUZGBRVKSgUVSkoFGUpKBRlKSgUZSkoFGUpKBRlKSgUZSk4FHUpOBRlKTgUdSk4FHU5OBR1OUgUdTk4FHU5OBSFOUgUdTlIFHU5SBSFOUgUhTlIFIU5SBSFOVgUdUlIFIVJSBSFSUgUhUlIFIVJWBSFSVgUhUlYFIVJWBSFSVgUhUlYFIVJWBSFSVgUhUlYFHVJWBSFSVgUhUlYFIVJWBR1SVgUdUlYFHVJWBR1OUgUdTlYFGU5SBR1OUgUZTlIFGU5SBRlOUgUZTlIFGU5OBRlKTgUZSk4FGUpOBRlKTgUZSkoFGUpKBRVKSgUVSkoFFUpKBRVGSgUVRkoFFUZGBRFGRgURRkYFEUZCBRFGQgURRkIFEUJCBRFCPgURQj4FDUI+BQ1CPgURQj4FDT4+BQ1COgUNPjoFDT46BQ0+OgUNOjIFCTouBQk6LgUJOi4FCTouBQk6LgUJOi4FCTouBQU6LgUJOi4FCTouBQk6LgUFOi4FCToyBQk6MgUJOjIFCToyBQk6NgUJOjYFCT42BQk+OgUJPjoFCT42BQ0+OgUJPjoFDT46BQ0+OgUNQjoFCUI6BQ1CPgUNQj4FDUI+BQ1CPgUNQj4FDUI+BQ1CQgURQkIFEUJCBRFGQgURRkIFEUZGBRVGQgURRkYFEUZGBRVGRgUVRkYFFUZKBRVKSgUVSkoFGUpKBRlKTgUZSk4FGU5OBRlOUgUdTlIFHU5SBSFOUgUhUlIFIVJWBSVSVgUlUlYFJVJWBSVWVgUpVlYFKVZaBSlWWgUpVloFLVZaBS1aXgUtWl4FLVpeBS1aXgUtWmIFMVpiBTFaYgUxXmIFMV5mBTFeZgUxXmYFMV5mBTFeZgUxXmYFLV5mBS1eZgUtXmYFLV5mBS1eagUpXmoFKVpmBSlaZgUpWmIFKVpiBSlWYgUlVl4FJVZeBSVWXgUhVl4FJVZeBSFSVgUhUloFHVJWBR1SVgUdTlIFHU5OBR1OTgUdTk4FHUpOBRlKSgUZSkoFGUpKBRlKRgUVRkYFFUZGBRVGQgURRkIFEUY+BRFCPgURQjoFEUI6BRFCOgURPjYFET42BRE+NgUNPjYFDT4yBQ0+MgUNPjIFDToyBQ06LgUNOioFCToqBQk6KgUJOioFCToqBQk6KgUFOioFCTYqBQU2KgUFNioFBTYqBQU2KgUFNioFBTYqBQU2KgUFNi4FBTouBQU6MgUFOjIFBTo2BQk6NgUJOjoFBT46BQU+OgUJPjoFCT46BQk+OgUJPjoFCT46BQlCOgUNQj4FDUI+BQ1CPgUNQj4FDUJCBQ1CQgURRkIFEUZCBRFGRgURRkYFEUZGBRVGRgUVRkoFFUZKBRVKSgUZSkoFGUpOBR1KTgUdTk4FHU5SBR1OUgUhUlYFIVJWBSVSVgUlVloFKVZaBS1WWgUtVloFLVpaBTFaXgUxWl4FNV5iBTVeYgU5XmIFOWJmBTliZgU9YmoFPWZqBT1magVBZmoFQWZuBUFmcgVBam4FQWpyBUFqcgVBanIFQWpyBUFqcgVBanYFQWp2BUFqdgVBanYFQWp2BUFqdgU9anYFPWpyBTlqcgU5ZnIFOWZuBTlmbgU5YmoFNWJqBTViZgUxXmYFMV5iBTFaYgUtWl4FLVpaBSlWWgUpVlYFKVZWBSVSVgUlUlIFJVJOBSFOTgUhTkoFHU5KBR1KSgUdSkYFGUpGBRlKRgUZRkIFFUZCBRVCPgUVRj4FFUI6BRFCNgURQjYFEUI2BRE+NgURPjYFET4yBRE+MgUNPjIFDT4uBQ06LgUNOi4FDTouBQ06LgUNOioFDToqBQ06KgUJOioFCToqBQk6KgUJOiYFCTYqBQk2JgUFNiYFCTYmBQU2JgUFNioFBToqBQU2LgUFOi4FBToyBQk6MgUJOjIFCT4yBQk+MgUJPjIFCT42BQk+NgUJPjYFCT42BQk+NgUJPjYFDT42BQ0+OgUNPjoFDUI6BQ1CPgUNQj4FDUI+BRFCQgURRkIFEUZGBRFGRgUVRkoFFUpKBRVKSgUZSk4FGUpOBR1OUgUdTlIFHU5WBR1SVgUhUlYFJVJaBSlWWgUpVloFLVpeBTFaXgU1XmIFNV5iBTliZgU9YmoFQWZqBUFmbgVFanIFRWpyBUludgVNbnYFTXJ6BVFyfgVRcn4FUXaCBVV2ggVVdoYFWXqGBVl6hgVZeoYFWXqGBVl6hgVZeooFWXqKBVV6igVZeooFVXqKBVV6igVVeooFUXqKBVF6igVNdoYFTXaCBU12ggVJcn4FSXJ6BUluegVFbnYFQWpyBUFqcgU9Zm4FPWZuBT1magU5YmYFNV5mBTVeXgUxXl4FMVpaBS1aWgUtVlYFKVZSBSlSTgUlUk4FIU5KBSFOSgUdSkYFHUpGBRlKQgUZRkIFGUZCBRlGPgUVRjoFFUI2BRVCNgUVQjYFFUI2BRVCNgUVPjIFET4yBRE+MgURPi4FET4uBQ0+LgURPjIFET4uBRE+LgURPi4FDT4uBQ0+LgUNPi4FDToqBQ06KgUJOioFCToqBQk6KgUJOioFCToqBQk6KgUJOi4FCTouBQk6MgUJOjIFCT4yBQk+NgUJPjYFCT4yBQk+MgUJPjIFDT42BQ0+NgUNPjYFDT42BQ0+NgUNPjYFDT46BQ1COgUNQjoFEUI6BRFCPgURQj4FEUZCBRFGRgUVSkYFFUpKBRlKTgUZSk4FGU5OBR1OUgUdTlIFIVJWBSFSWgUhUloFJVZeBSlWXgUtWl4FMV5iBTFeYgU5YmYFPWJqBUFmbgVBanIFSWp2BU1uegVRcn4FVXaCBVl2hgVdeoYFXX6KBWF+jgVlgpIFaYKWBWmGlgVphpoFbYqaBXGKngVxip4FcY6iBXWOogVxjqYFcY6mBXGOogVxjqYFcY6iBXGOogVtjqIFbY6iBW2OogVpiqIFaYqiBWWKngVlhpoFYYaWBWGCkgVdfpIFWX6OBVl6igVVeoYFUXaCBU1yfgVNcnoFSW52BUVqdgVFanIFQWZuBT1mZgU5YmYFOV5iBTVeXgUxWloFMVpaBS1WUgUpUk4FJVJOBSVSSgUhTkoFIU5GBR1KRgUZSkIFGUZCBRlGQgUZRj4FGUY6BRlGNgUVRjYFFUI2BRVCNgUVQjYFFUIyBRVCMgURQjIFEUIuBRVCNgUVQjYFFUI2BRVCMgUVQjYFEUIyBRFCMgURPjIFET4yBQ0+LgUNPi4FDT4uBQ0+MgUNPjIFDT4yBQ0+MgUJPjIFDT42BQ1CNgUNQjoFDUI6BRFCOgUNQjYFDUI2BQ1CNgURQjYFEUI2BRFCNgURQjYFEUI6BRFCOgURQjoFFUI6BRFCPgUVRj4FFUY+BRVGQgUVRkIFFUpGBRlKRgUdTk4FHU5SBR1OUgUhUlYFIVJWBSFWWgUlVloFJVpeBSlaYgUtXmYFMV5mBTViagU5Ym4FPWZyBUVqdgVJbnoFTXJ+BVV2ggVZeoYFYX6KBWGCkgVpgpYFbYqaBXGKngV1jqIFeZKqBX2WrgWBmq4FhZq2BYmetgWJoroFjaK+BY2mvgWRpsIFjabCBZGmwgWRpsIFkabGBY2mxgWNpsIFjabCBYmmwgWJosIFhaK+BYWivgWBnr4FgZ66BX2atgV5lrIFdZauBXWSqgVxjqYFbYqeBWmKmgVlhpYFYYKSBV1+igVZfoYFVXqCBVF2fgVNcnoFSW52BUVqcgVBamoFQWZqBT1iZgU5YmIFNV5eBTFaWgUtVlIFKVZSBSlSTgUlUkoFJU5KBSFOSgUhTkYFHUpGBR1KRgUdSkIFHUo+BR1KPgUZSjoFGUY6BRlGOgUZRjYFGUY2BRVGNgUVQjYFHUo6BR1KOgUZRj4FGUY6BRlGOgUZRjoFFUY2BRVGNgUVRjYFFUI2BRVCNgURQjYFEUI2BRFCNgURQjoFEUI6BRFGOgUVRjoFFUY+BRVGPgUVRj4FFUY+BRVGPgUVRj4FFUY+BRVGPgUVRjoFFUY6BRVGOgUVRj4FFUY+BRVGPgUVRj4FGUY+BRlGPgUZSkIFGUpCBRlKRgUdSkYFHU5KBR1OUgUhUlYFJVZaBSVWXgUpWmIFLVpmBS1eagUxXm4FMWJuBTVmcgU9anYFQWp2BUVuegVNcn4FUXaGBVl6igVhfo4FZYKWBW2KmgVxjqIFeZKqBX2WrgWFmrYFiaK6BZGmwgWVqsYFma7OBZ2y0gWhttYFpbbaBam63gWtvuIFsb7mBbG+5gWxwuYFscLmBbHC6gWxwuoFscLqBa3C6gWtvuoFqb7mBam+4gWluuIFobreBZ222gWdstYFma7SBZWuzgWRqsoFjabGBYmiwgWFnroFfZqyBXmWrgV1kqoFcY6iBW2KngVlhpYFYYKSBV1+igVZeoYFVXZ+BVFyegVJcnYFSWpyBUVqagVBZmYFOWJiBTVeXgUxXloFMVpWBS1WUgUpVlIFKVJOBSVSTgUlUkoFJU5KBSFSRgUlTkYFIU5GBSFORgUhTkIFIU5CBSFKPgUdSj4FHUo+BR1KPgUhTkIFIU5CBSFOQgUhTkIFIU5CBR1OPgUdSkIFHUo+BR1KPgUZSj4FGUo+BRlKPgUZSkIFGUpCBRlKQgUZSkIFGU5CBRlOQgUZTkYFHU5GBR1ORgUdTkYFHU5GBR1ORgUdSkYFGUpCBRlKQgUZSkIFHUpCBR1KQgUdSkIFHUpCBR1KQgUdSkIFHUpGBR1KRgUhTkYFIU5KBSFOSgUhUk4FJVJSBSVWWgUpWl4FLVpmBTFebgU1YnIFNWZ2BTlqegU9bn4FRW6CBUlyhgVRdoYFVXqOBV1+kgVhgpYFaYqeBXGOogV5kqoFgZqyBYmiugWRpsIFmarOBaGy0gWpttoFrb7mBbXC6gW5xvIFwc76BcXS/gXN1wIFzdsKBdHbCgXV3w4F1d8SBdnjEgXZ4xYF2eMSBdXjEgXV4xIF1d8SBdHfEgXR2w4FzdsKBcXXBgXF1wIFwc7+Bb3K+gW5yvYFscbuBa3C6gWpvuIFpbreBZ221gWZstIFkarKBY2mwgWForoFgZ62BXmWrgV1kqYFbY6eBWmGlgVhgo4FXX6KBVV6ggVRdn4FTXJ2BUlucgVFam4FQWZmBT1iZgU5Yl4FNV5eBTFaWgUxWlYFLVpWBS1WUgUtVlIFKVZSBSlWTgUpVk4FKVZOBSlWSgUpUkoFJVJKBSVSSgUlUkYFIVJGBSlWTgUpVk4FKVZKBSlWSgUlUkoFJVJKBSVSSgUhUkYFIVJGBSFSRgUhUkoFIVJGBSFSSgUhUkoFIVJOBSFSTgUhUk4FIVJOBSVSTgUlUk4FJVJOBSVSTgUlUk4FJVJOBSFSSgUhUkoFIVJKBSFOSgUhTkYFIU5GBSFORgUhTkYFIU5GBSFORgUlTkoFJU5KBSVSTgUlUk4FKVJSBSlWVgUpVloFLVpeBTFeYgUxYmoFOWZyBT1qfgVBboIFRXKGBUl2igVRepIFVYKWBV2GmgVliqIFbY6mBXWSrgV9mrYFhaK+BZGmxgWZrs4FobbaBa2+4gW1wu4Fvcr2BcnS/gXR2woF2d8SBd3nGgXl7yIF7fMqBfX3MgX5+zYF/f86BgH/PgYCA0IGBgNGBgYDRgYGB0YGAgdCBgIDQgYCAz4F/f8+Bfn/OgX1+zYF8fcyBenzLgXl7yYF4esiBdnnGgXV4xIFzdsOBcnXBgXB0v4Fuc72BbHG8gWpwuYFpbreBZ221gWVrs4FjarGBYmivgWBnrYFeZaqBXGSogVtipoFZYaSBV2CigVZeoYFVXZ+BU1yegVJbnIFRWpuBUFqagU9ZmYFOWJiBTliXgU1YmIFNV5eBTFeXgUxXloFMV5aBTFeWgUxXlYFLVpWBS1aVgUtWlYFLVpSBS1aUgUtVlIFMV5aBTFeWgUxXlYFLVpWBS1aUgUtWlIFLVpSBSlaUgUpWlIFKVpSBSlaUgUpWlIFKVpWBSlaVgUpWlYFLVpWBSlaVgUpWlYFLVpWBS1aVgUpWlYFKVpWBSlaVgUpWlYFKVZSBSlWUgUpVlIFJVZOBSVWTgUpUk4FKVJKBSVSTgUlUk4FKVJOBSlWUgUpVlIFLVZSBS1WVgUtWloFMVpeBTFeYgU1YmYFOWZuBT1qdgVBbn4FRXaKBU16kgVRfpYFWYKeBWGKpgVpjq4FbZayBXWatgWBnr4FiabGBZWuzgWdstYFqbriBbXC7gXBzvoFydcGBdXfDgXh5x4F6e8mBfX3MgYB/z4GCgdGBhYPUgYaF1oGIhtiBiojagYuI24GMidyBjYrdgY2K3oGOi96BjoregY2K3oGNit2BjIrdgYuJ3IGKiNuBiIfZgYeG2IGFhdaBg4PUgYGC04GAgdGBfn/PgXx+zYF6fcuBeHvJgXd5x4F0eMSBcnbCgXB0v4Ftcr2Ba3C6gWlvuIFnbbWBZWuygWNpsIFgaK6BXmargV1kqYFbY6eBWWGkgVhgo4FWX6GBVV2ggVRdnoFTXJ2BUVubgVBam4FQWpqBUFqagU9amoFPWZmBT1mZgU5ZmIFOWZiBTliYgU1YmIFNWJeBTViXgU1Yl4FNWJaBTVeWgU5ZmIFOWZiBTlmXgU1Yl4FNWJeBTFiXgUxXl4FMV5eBTFeXgUxXl4FMWJeBTFiYgU1Yl4FMWJeBTViXgU1YmIFMWJiBTFiXgU1Yl4FNWJeBTFiXgUxXl4FMV5eBTFeWgUtXloFLV5aBS1eVgUtWlYFLVpWBS1aVgUtWlYFLVpWBS1aVgUtWlYFMVpaBTFaWgUxXl4FNV5eBTViYgU5ZmYFPWZuBUFqcgVBbnoFSXKGBU16kgVVgpoFWYamBWGOrgVpkroFcZrCBXmexgWBosoFiarOBZWy1gWhtt4FrcLqBbnK9gXF0wIF0d8OBd3nGgXp8yoF+fs2BgYHRgYWD1IGHhteBi4jbgY6L3oGQjeCBko/jgZWR5YGXkuiBmZPpgZqU64GbleyBnJXsgZyW7YGclu2Bm5XtgZuV7IGaleuBmZTqgZiT6YGVkeeBk5DlgZGO44GPjOGBjYvfgYuK3YGIiNqBhobYgYSE1YGCg9OBf4HQgXx/zYF6fcuBd3rIgXR4xIFxdsKBb3S+gWxyu4Fpb7iBZ262gWVrs4FiabCBYGiugV5mq4FcZKiBWmOmgVlhpIFXYKKBVl+hgVVeoIFUXZ+BU12egVJcnYFSXJ2BUlycgVFbnIFRW5uBUFubgVBbmoFQWpqBUFqagU9amoFPWpmBT1qZgU9ZmIFOWZiBUFubgVBbmoFPWpqBT1qZgU5amYFOWpmBTlmZgU5ZmYFOWpmBTlqZgU5amYFOWpqBTlqagU5amoFOWpqBTlqagU9amoFPWpqBT1qagU9amoFOWpmBTlqZgU5amYFOWZiBTVmYgU1YmIFNWJeBTViXgUxXl4FMV5eBTFeXgUxXl4FNWJeBTViYgU5YmIFOWZmBTlmagU9am4FQWpyBUVudgVFcn4FSXaGBU16jgVVfpYFXYqmBWGOsgVplroFcZrGBXmizgWBqtoFibLeBZW24gWhvuoFqcbyBbnO/gXF1woF0eMWBeHrIgXx9zIGAgNCBhIPUgYiG2IGMidyBkIzhgZOP5IGXkuiBm5XrgZ6X7oGhmfGBpJv0gaad9oGon/iBqqD6gauh+4GsovyBrKL8gayi/IGsovyBq6H8gaqh+4GpoPmBp5/4gaWd9oGim/OBn5nxgZyX7oGZleyBlpPqgZSR54GRj+SBjo3hgYyL3oGJiduBhYbYgYOE1IF/gdGBfH/NgXl8yYF1ecaBcnfCgW90v4FscryBaXC4gWdttYFka7KBYWmvgWBnrYFdZaqBW2SngVpipoFYYaSBV2CjgVZgooFVX6GBVF+ggVRen4FTXp+BU12egVNdnoFSXZ2BUlydgVJcnYFSXJyBUlycgVFcnIFRXJyBUVubgVBbm4FSXZ2BUl2dgVFcnIFRXJyBUFubgVBbm4FQW5uBUFubgVBbm4FQXJuBUVybgVBcm4FQXJyBUVycgVFcnIFRXJyBUVycgVFcnIFRXJyBUVycgVFcnIFRXJuBUFubgVBbm4FPWpqBT1qagU9amoFOWZmBTlmYgU1YmIFNWZiBTlmYgU5ZmYFOWZmBT1qagU9am4FQW5yBUVyegVJdn4FTXqGBVF+igVVgpYFXYaiBWGOrgVplroFcZ7GBXmm0gWBrt4FjbbmBZW+7gWdxvYFqcr+BbXTBgXB2w4F0eMaBeHvJgXx+zYGAgdGBhYXWgYmI2oGOi9+Bko/kgZeT6IGclu2BoZrxgaSd9oGooPqBraL9gVhTgIJaVIKCXFWDgl1WhYJeV4WCX1eGgl9Yh4JgWIeCYFiHgmBYh4JfWIeCXleGgl1WhYJcVoSCWlWDgllUgYJXU4CCqqL8gaeg+oGknveBoZz0gZ6Z8YGal+2Bl5TqgZOR5oGPjuKBjIzegYiJ2oGEhtaBgIPSgX1/zoF5fMqBdnrGgXJ3woFvdL+BbHK7gWlvuIFlbbSBY2qxgWBoroFdZquBW2WpgVpkp4FZY6aBWGKlgVdhpIFXYaOBVmCigVVgoYFVX6GBVV+ggVRfoIFUX5+BVF6fgVRen4FUXp+BVF6fgVNenoFTXZ6BU12dgVVfn4FUX5+BVF6fgVNenoFSXZ2BUl2dgVJdnIFSXZyBUl2dgVJdnYFTXZ2BUl6dgVNenYFTXp6BU16egVNenoFTXp6BU16egVNenoFTXp6BU16egVNdnYFTXZ6BUl2dgVJdnYFSXJyBUVycgVBbm4FPWpqBT1qagU9amoFPWpqBT1qagVBbm4FQW5yBUVydgVJdnoFTXqCBVF+igVVgpIFWYaaBWGKogVpkq4FcZq6BXmixgWBqtYFjbLiBZW+7gWhxvoFqc8GBbXXEgXB3xoFzesmBdnzLgXp+z4F/gdKBhIXXgYmJ24GOjeCBk5DlgZiU6oGemPCBo531gamh+4FXUoCCWlSCglxWhYJfWIeCYVmJgmNbi4JlXIyCZ12Ogmhej4JqX5CCal+QgmtgkYJrYJGCamCQgmpfkIJpX4+CaF6OgmZdjYJkXIyCYlqKgmBZiIJdV4aCW1aFglpVg4JYVIGCrKT/gaih+oGjnvaBn5rygZqX7YGWlOmBkpDlgY2N4IGJituBhYbXgYCD0oF8gM6BeXzJgXR6xYFxd8GBbnS9gWpxuYFmbrWBYmuxgWBpr4FeaKyBXWaqgVxlqYFbZKeBWmSmgVljpoFZYqWBWGKkgVdio4FXYaOBV2GigVdhooFWYKKBVmChgVZgoYFWYKGBVmCggVVgoIFVX6CBV2GhgVZhoIFWYKCBVWCggVRfn4FUX56BVF+egVRfnoFUX56BVV+egVVfnoFVX5+BVV+fgVVgn4FVYJ+BVWCfgVVfn4FVYJ+BVV+ggVVfoIFVX6CBVV+ggVVfn4FUX5+BVF+fgVRen4FTXp6BUl2dgVFcnIFQXJyBUFucgVFbm4FRXJuBUlycgVJdnYFTXp+BVF6ggVVfooFWYaSBWGKmgVljqYFbZauBXWeugV9psYFia7WBZG24gWdwu4Fqcr+BbXTCgW93xoFzesqBdn3NgXqA0YF9gtSBgoXYgYeJ3IGMjeGBkpHlgZiV6oGemfCBpJ72gaui/IFYU4GCXFaEgl9YiIJiWoqCZl2Ngmlfj4JrYZKCbmKUgnFkloJzZpiCdGeZgnZomoJ2aJuCd2ibgndpm4J3aJqCdmiagnVnmYJzZpiCcWWWgm9klYJsYpOCaWCRgmdejoJkXY2CYluLgmBaiYJeWIeCW1aEgllUgoKspP6BpqH5gaGd9YGcme+Bl5XqgZKR5YGNjeCBiInbgYOG1oF/gtGBe3/MgXd7x4FyeMKBbnS+gWlxuYFmbraBZGyygWJqsIFgaa6BX2isgV5nqoFdZqmBXGWogVtlqIFaZKeBWmSmgVljpYFZY6WBWWKkgVhipIFYYqSBWGKjgVhio4FYYqOBWGGigVdhooFZY6OBWWKigVhiooFYYqGBV2GggVdhoIFWYJ+BVmCfgVZgn4FXYJ+BV2GfgVdhoIFXYaCBV2GggVdhoIFXYaCBV2GggVdhoIFYYaGBWGGhgVdhoYFXYaGBV2GhgVdhoYFWYKCBVmCggVZgoIFVX6CBVF+fgVNenoFSXZ2BU12dgVNdnoFUXp6BVV6fgVZfoIFXYKKBWGKkgVljpoFbZKiBXGargV5orYFgarCBY2yzgWVut4FocLuBa3O+gW52woFyeceBdXzLgXl/0IF9g9SBgYbZgYaJ3YGLjeKBkJHngZaV7IGcmfGBop72gami/IFYVIGCXFaFgmBZiYJkXIyCaF+Qgmxik4JwZJaCdGaYgndpm4J6a56CfW2ggoBvooKCcKOChHGlgoVypYKFcqaChnKmgoVypYKEcaSCg3GkgoFvooJ+bqGCe2yegnhqnIJ1aJqCcWaXgm5klYJsYpOCaWCRgmdejoJjXIuCYFqIgl1YhYJaVoOCV1OAgqei+YGhnfSBm5nugZaV6IGQkeOBi4zdgYaI2IGBhNOBfIDNgXd8yIFzecSBb3W/gWtyu4FocLeBZW60gWNssYFiaq+BYWmugWBprIFeaKuBXmeqgV1mqYFcZqiBXGWngVtlpoFbZKaBW2SlgVtkpYFbZKWBWmSkgVpjpYFaY6SBWmOjgVtkpIFbZKOBW2OjgVpjooFaY6KBWWKhgVhioIFYYaCBWGKggVlioIFZYqCBWmKggVlioIFZYqGBWWKhgVljoYFaYqGBWmKhgVlioYFaYqKBWmKigVliooFZYqGBWWKigVliooFYYqGBWGGhgVhhoYFXYaGBVmChgVZgoIFWYKCBVl+ggVdgoIFXYKGBWGGigVpipIFbZKaBXGWogV1mqoFgaK2BYmqwgWRss4FmbraBaXG6gWxzvoFvdsKBc3nGgXd8yoF7gM+BgITUgYWI2oGJi9+BjpDkgZSU6oGamPCBoJ32gaai/IFXU4GCWlaEgl9ZiIJkXYyCaWCQgm5jlIJzZ5iCd2qcgnxtn4KAb6OChHKmgol0qYKMd6uCj3mtgpJ6r4KUe7CClXyxgpZ9sYKWfbGClnyxgpV8sIKSe6+CkHmtgox4q4KJdqmChXOmgoFxpIJ+b6GCe22fgndrnIJ0aJmCcGaWgmxjk4JpYY+CZV6MgmFbiYJeWYaCWlaCgqym/oGmofiBn5zygZmX64GTk+WBjY7fgYeK2YGChtOBfYHOgXh9yYF0esSBcHfAgWx0u4FpcbiBZ2+1gWVts4FkbLGBY2uvgWFqrYFgaayBX2irgV9oqoFeZ6mBXWeogV1mp4FdZqeBXWangV1mpoFcZaaBXGWlgVxlpYFcZaWBXmakgV1lpIFdZaOBXGSjgVxkooFbY6GBW2OggVpjoIFaY6CBW2OggVtjoIFbY6CBW2OggVtjoIFbY6CBW2OhgVtjoYFbY6GBW2OhgVxjoYFcY6GBW2OhgVtjooFbY6KBW2OigVtjooFaY6KBWmOigVpiooFZYqKBWWKigVliooFZYqKBWWKigVpiooFbY6SBXGSmgV1mp4FfZ6mBYWmsgWNrr4FlbbKBZ2+1gWpxuIFsc7yBcHbAgXR5xIF4fMmBfIDOgYGE04GGiNiBi4zegZGR5IGXluuBnpvygaSg+YGrpf+BWVWDgl1Yh4JhW4uCZ1+Pgm1jlIJzZ5iCeGucgn5voYKEcqWCiXapgo55rYKTfLCCmH+0gp2BtoKhhLmCpIa7gqeHvIKpiL2CqYm9gqmJvYKoiL2Cp4e8gqWGuoKhhLmCnYK3gpmAtIKUfrGCkHuvgot5q4KIdqmChHOmgoBwooJ7bp6Cd2qagnJnl4JtZJOCaWGPgmRejIJgW4iCXFiEglhVgYKppPqBoZ/zgZuZ7YGUlOaBj5DggYmL2YGDh9OBfoLOgXl+yYF0esSBcHe/gWx0u4FqcriBaHC2gWdvs4FlbbGBZGyvgWNrroFhaqyBYWmrgWBpqoFgaKmBX2iogV9oqIFfZ6eBX2engV9npoFeZqaBXmalgV5mpYFfZqSBX2ajgV5looFeZaKBXWShgV1koIFdZJ+BXGOfgVxkn4FdZKCBXWSfgV1kn4FdZJ+BXWSfgV1kn4FdZJ+BXWSfgV1koIFdZJ+BXWSggV1koIFdZKCBXWSggV1koYFdZKGBXGShgVxjoYFcY6GBXGOigVxjooFcY6KBXGOjgVxjo4FcY6OBXGSjgV1lpYFeZqeBYGepgWJpq4Fjaq2BZWywgWhus4FqcbeBbXO6gXB2voF0ecKBeHzHgXyAy4GBg9CBhYfWgYuM3IGRkOKBl5bpgZ+c8YGnovmBWFSAgltXhIJgWomCZF6NgmpikoJwZpaCd2qcgn5voYKEc6WCi3eqgpF8r4KYf7SCn4O4gqWHu4Krir+CsI3CgrWQxYK6ksaCvZTIgr6VyYLAlsqCwJbKgr+VyYK8lMiCuZLGgrWRxYKxjsKCrIzAgqaJvYKghrmCm4O2gpaAs4KRfa+CjHmrgod2p4KBcqKCe26egnZqmoJxZ5aCbGORgmdgjYJiXImCXlmFgllWgYKrpvuBpKD0gZ2b7YGVleWBkJHfgYqM2YGDh9KBfoLMgXl+x4F1e8OBcXi/gW11u4Fsc7mBanK2gWhws4FnbrGBZW2vgWRsrYFja6yBYmqqgWJqqYFhaamBYWmogWFop4FhaKeBYGimgWBnpoFgZ6WBYGelgWFnooFgZqGBX2WggV9kn4FeZJ6BXmSdgV1knYFdY52BXmSdgV5knoFeZJ2BXmSdgV5jnIFeY5yBXmOcgV5jnIFeY5yBXmOcgV5jnYFfZJ6BXmSegV5knoFeZJ6BXmOegV5jn4FeY5+BXWOfgV1jn4FdY6CBXWSggV5koYFeZKKBXmSjgV5lo4FeZaOBX2algWFnp4FiaamBZGqrgWVsrYFobrCBanCzgW1yt4FwdbuBdHi/gXh7xIF9f8mBgYPOgYaH04GKi9iBkI/fgZaU5YGdmuyBpaD1ga+n/oFdV4SCYluJgmdgjoJtZJOCc2iYgnptnoKCcqOCi3epgpN8roKagbSCooa5gqqKvoKyj8KCupPGgsGXyoLHms6CzZ3QgtOg04LWotWC2KPWgtqk1oLapNaC2KPVgtWi1ILRoNKCzJ3QgsebzoLBmMuCu5XIgrSSxYKtj8GCp4u9gqCGuIKZgrSCkn6vgox5qoKFdaWCf3GggnptnIJ0aZeCb2WTgmlhjoJkXomCX1qFglpXgYKtp/qBpaHygZ6b64GXleOBj5DcgYmL1YGDhs+BfYHKgXl+xYF1e8GBcni9gXB2u4FudLeBa3K0gWpwsYFob6+BZm2tgWVsq4Fka6mBZGqogWNpp4FjaaeBYmmmgWJppoFiaKWBYmikgWJopIFhZ6OBYmafgWFlnoFhZZ2BYGSbgV5jmYFeY5qBXmOagV5jmoFfZJqBX2SbgV9kmoFeY5mBXmKYgV5il4FeYpeBXmKXgV9imIFfYpiBX2KZgV9jmYFfY5qBX2OagV9jmoFeY5uBXmObgV5jnIFeYpyBXmKcgV5jnYFeY56BXmSfgV9koIFfZaKBYGajgV9mo4FhaKWBYmmmgWRqqIFma6qBZ22sgWpvr4FtcbKBcHO2gXN2uoF4er+BfH7EgYKCyoGHhtCBi4rVgZCO24GVk+CBm5jngaOe7oGspPeBW1aBgmFbh4JoYIyCb2WSgnVqmIJ8b5+ChXWkgo97q4KZgbCCooa2gqyLvIK1kcKCvpbIgsmbzILRoNCC2qTVguKp2YLprNyC76/fgvOx4YL2s+KC97Pjgvez44L0suGC8bDfguyu3YLnrNqC4KnXgtml1YLRotKCyZ/PgsGby4K4lseCsJHBgqeLvIKfhraCl4GwgpB8q4KJeKaCg3Ohgn1vnIJ2apeCcGaSgmpijYJlXomCYFqEgltXgIKtp/eBpaHvgZ6a5oGWlN6Bj4/XgYiJ0IGChMqBfYDFgXp9wYF3e72BdHi7gXF2t4FvdLOBbXGwgWpvroFobquBZmypgWVrp4FlaqWBZGmkgWRppIFkaaSBZGijgWRoooFjaKGBY2ehgWJnoIFjZZqBYmSZgWFjmIFgYpeBX2KVgV9ilYFfYpWBX2KWgV9iloFgY5aBX2KVgV5hlIFdYJKBXV+RgV5gkYFeYJKBX2CSgV9hk4FfYZOBX2GUgWBhlYFfYZWBXmGVgV5hlIFeYZaBXmGXgV5hl4FdYJaBXmGYgV5imYFfY5uBYGSdgWFmoIFiZ6KBYmijgWNppIFlaaWBZWqmgWdrqIFpbaqBbG+tgW9ysYFydLSBdne4gXt7voGAf8SBhoTKgYuJ0YGRjtaBlpLbgZuW4YGjnOiBq6PwgbSq+oFhWoOCZ1+Kgm9kkIJ3apeCf3Cegod3pYKTfauCnoOxgqmKt4K0kL6CwJbEgsucyoLXo9CC4qjVguyt2oL2st+C/7fjgoRec4OIYHWDi2F2g4xid4OMYneDjGJ3g4thdoOIYHWDhl90g4JdcoP8t+GC8rPeguqw24LirdmC2KjWgs2i0ILCm8mCt5XDgq6PvIKkiLaCm4OwgpR+q4KMeaWChnWggn5wm4J3a5aCcWeRgmtijIJkXoaCX1qCgrat+oGspfGBpJ7ogZyY34GVkdiBjYvQgYiHyoGDg8SBf3+/gXx8u4F3ebiBdHe1gXF0sYFucq6BbHCrgWltqIFobKWBZmqjgWVpooFlaaGBZWiggWVooIFlaJ+BZGeegWRnnYFjZpyBY2acgWNjlIFiYpOBYWGSgWFhkYFgYZGBYGCQgWBgkIFgYI+BYGCPgV9gj4FeX46BXV6NgV1djIFdXYuBXl2LgV5djIFeXoyBX16NgV9fjoFfX46BX1+OgV9fj4FeXo6BXl6OgV1ejoFeX5CBXl+QgV5fkYFeYJOBX2GVgWBil4FiZJqBY2acgWRnnoFlaKCBZWmhgWZpooFnaqOBaGukgWtsp4Ftb6qBcXGtgXV0sYF5eLaBfny8gYSBwoGKhsmBkYvPgZeQ1oGeltyBpZzkga6i64G3qvSBwbH+gWZdhIJuY4uCdmmSgn9vmYKJdqGCk36qgqCFsYKtjLeCupO9gsiaxILVocuC46jRgvCv2IL9tt6ChV5xg4thc4ORY3WDl2Z3g5xoeYOganqDoWt7g6Fre4Oha3uDoGp7g51peYOYZ3iDk2V2g41jdYOIYHODg15xg/u54YLxtN2C5K7Xgtamz4LJnsiCvJfAgrGPuYKoirSCoIWvgpiAqYKQeqOCh3Wegn9wmIJ4a5OCcWaNgmphiIJkXYKCvrH6gbSp8IGroeeBo5vggZqU14GUjs+BjorJgYmFw4GDgb6Bf366gXp6toF3d7GBc3SugXByqoFtb6eBa2yjgWlroYFoaZ+BZ2iegWZonYFmaJyBZWebgWVmmoFkZpmBZGWYgWNkloFjZJaBYmCOgWJfjYFiX4yBYV+MgWFei4FgXoqBYF2JgV9diYFfXIiBXlyIgV1bh4FdW4aBXVqFgV5bhoFdW4WBXluGgV5bhoFeXIeBXlyIgV5ciIFfXImBXlyJgV5biIFdW4eBXFqHgV1cioFeXYuBX16NgWBfj4FhYZGBYmKUgWNkloFkZZiBZmaagWdnnIFnaJ2BaWmegWlqn4Fra6GBbW2jgXBvpoF0caqBeHWugX15tIGDfrqBiYPAgZCIx4GXjs6Bn5XWgaib3YGwoeWBuqjtgcSw9oFoXICCbmGFgnVmi4J+bJGCiHOZgpN7ooKfhayCro20gryVvILLnMKC2qTIguusz4L7tNWChl5ug49icoOXZnSDn2l3g6ZseYOtb3uDtHF8g7hzfYO6dH6Du3V/g7p1f4O5dH6DtXJ9g69weoOobXmDoGt4g5podoOTZXWDjWNyg4ZgcIP9uNqC7a/SgtynyoLOn8OCwpi9greRt4Kui7GCpIargpuApYKRep+CiHSZgoBvk4J4aY2CcGSHgmpfgYLHtPiBu6zugbKk5oGpnt+BoZfXgZqRz4GTjMmBjYfCgYeDvYGCf7iBfXuzgXl3roF1dKmBcXGmgW9uooFtbJ+Ba2qdgWppm4FpaJqBaGeYgWdml4FmZZWBZWSUgWRjk4FjYpGBYmGPgWJhjoFiXYeBYVyGgWBchYFhW4WBYVuDgV9ag4FeWoOBXlqCgV1ZgYFcWYGBXFiAgVxYgIG4r/6AubD+gLqw/4BdWICBXViAgV1YgIFcWICBXFiAgV1YgYFcWYGBXFiBgVxYgYFcWIGBXVmDgV5ahYFfXIeBYV2KgWJfjIFkYY6BZWKRgWZjk4FnZJSBaGaWgWlnmIFqZ5mBbGmagW1qnIFwbJ+Bc2+igXdxpoF8daqBgnqxgYh/t4GPhb6BlorEgZ6Qy4Gnl9SBsJ7cgbql5IHErOuB0LT0gd29/IF1Y4OCfGiIgoVujoKPdJSCnH6fgquJq4K7k7aCzJu8gt2kw4LvrMqCgltog4xfbIOXZG+Domlzg6xtdoO2cXiDwHV6g8l4fIPQe32D1X1/g9l+gIPbf4GD23+Bg9h+gIPSe36Dynh7g8J2eoO6dHqDsXB4g6htdoOfaXSDlmVxg41hbYODXGmD86/KguOmxILVn7yCyJi2gryRsYKxi6uCpoSlgpt9noKRd5iCiHGRgn9rioJ3ZYSC3sD9gdC39IHEr+yBuqfjgbCg24GomtSBoJPNgZiOxoGRiL+Bi4O5gYZ/tIGAe6+Be3aqgXdzpYFzb6CBcW2dgW9rmoFtaZiBa2eWgWpmlIFoZZKBZ2SQgWVij4FkYY2BY2CLgWJfioFiXomBYl6IgWBagIG/sv2AvrD7gLyu+YC6rPaAuKv1gLaq84C2qvSAtqv0gLWp8oCypu+As6fvgLSo8IC1qPCAtqjwgLao8IC0p/CAs6bvgLGl7YCwpe2AsabvgLOo8oC0qfOAs6jzgLSp9IC3q/iAuq78gF9ZgIFhWoOBY1yFgWVeiIFmYIqBZ2GMgWhijoFpY4+BamSRgWtlkoFtZ5SBb2iWgXJqmIF2bZyBe3GhgYB1poGHeqyBjX+ygZSFuIGcir+BpJDFga2XzIG3ntSBwaXbgcys4oHYtOqB573zgfXH/YGCaYSCi26JgpR0joKhfpiCsomjgsWUrYLan7aC7qe8goJYYoOOXWWDmmNpg6dobYO2bnGDwnN0g853doPae3iD5X55g+2BeoP2hHyD+4Z9g/6HfoP+h36D+4Z+g/SEfIPnfniD3nx3g9Z6d4PMeHeDwHN0g7RucYOpam6DnWVqg5BfZoOFWmKD+Ku/guijt4LZm7GCzJSrgr6NpYKxhp6CpH2Wgpl3kIKPcoyChWyGgnxmgILnwfSB2bjsgc2v44HCp9uBt6HUga6azYGkk8WBnI2+gZWHuIGOgrKBiH2tgYJ4p4F9daKBeHCdgXRtmYFxapWBbmiSgW1mkIFrZI6BaWOMgWdhioFlYIiBZF6GgWJdhYFhXIOBYFuCgWBagYFgWoCBuqrugLuq7oC6qe2AuansgLen64C1pumAtKTngLKi5oCxoeSAr6DigK2e4ICtnd6Arp3egK6d3oCtnd2ArZ3egK6e34Ctnt6Aq5zdgKub3ICsnd6Arp/ggKye4ICsneCArZ/igK6f5IC0oeeAvajvgMCt9YDIsvyAZVuAgWdcgYFnXYOBaF6FgWlfhoFpYIeBa2GIgWxiiYFuZIuBcmaPgXdqk4F9bpmBg3OdgYl3o4GPfKiBl4GtgZ+Hs4GnjLmBsJK/gbqYxYHEn8uBzqXRgduu2oHruOOB+8LsgYVme4KObICClnGFgqF4i4Kzg5WCyI6eguCZpoL2oqyCh1ZZg5VbXIOkYWGDtGdlg8ZuaYPXdGyD5Xhtg/J9b4P8f2+Dg0E4hIpDOYSQRTqEkkY6hJFGOoSQRjqEi0Q5hIRBOIT9gG+D835vg+Z6boPZdmyDynFqg7prZoOrZWODnmBgg5FbXIOGVlmD+aKrguWYo4LVkZ2Cx4uZgrmEk4KsfY6CoHeIgpRwg4KKan6C/cfugey95YHftN2B0qzVgcakzYG6nMaBr5S+gaaOuIGdiLGBlYKsgY59poGHeKGBgXOcgXtvl4F2a5KBcmiPgW9li4FsY4iBamGGgWhfhIFmXoKBZFyAgcW1/YDBsvmAvq/1gLus8oC5qvCAuanvgLmp7oCzntuAs57bgLOf24C0ntuAs57agLKd2ICwm9eArprVgK2Z1ICrl9KAqZXQgKmVzoCqlM2AqJLMgKOQyoCgjsiAn43IgKKQyoChj8mAm4rFgJmKxICZisSAlojDgJmKxYCejsqAno3LgKGMyoCvlNKAvJ7dgMil5YDPq+uAzqrsgMip7IDFrPCAxq3xgMSs8YDFrPGAxq70gM+0+oBqXICBa12BgXNhhYF6Z4yBgWuQgYtyl4GTeJyBm32igaKCp4GsiKyBto6ygcKVuYHLmr2B0p2/gdqiw4Htrs6B/bfWgYdhb4KMY3KCj2VzgpBldIKtdYCCyIKJgtSFi4LxkJGCklJOg55WUIOzXVWDxWNYg8xlWIPIY1eD1WdYg/FvW4OFOy+Ejj4vhJNAMISVQDCEmkIxhJ1DMYScQzKElkIxhJBAMYSIPjCEgDwwhPB0X4Pdbl2Dymhag7liV4OtXlWDn1lTg5BUUIOCTkyD75KSgt2LjYLNhIiCvn2Dgq92f4KicHqCk2hzgohib4L+u9aB7LHOgd2oxoHQoL+Bw5m5gbeRsoGqiauBoIOlgZh+oIGQeJuBiHOWgYFukYF7aoyBdmaIgXBihIFtYIGB1bz+gNG4+oDMtPaAx7LzgMOv74DAq+yAvanpgLun5oC4peOAtaLggLGf3YCxntuAsZ7bgKCLw4CfisKAnorCgJ6KwoCficGAnonBgJ6JwICeiL+Am4e+gJqFvICXhLmAmYS5gJuFuYCZg7iAlYG2gJF/tICTgLWAlYK2gJWBtoCUgbaAlYG2gJKAtYCOfrKAjH2zgIt7soCKe7KAh3mvgIh4roCVfrKAo4W6gKmJvYCmib6AporCgKqPyYCljMeAoYvGgKKNyoCfjcuApJHQgKeU1ICrltaAuJ3dgMKk5IDTru6A6b3+gH5lhYGMbYyBl3ORgZ13lYGnfJqBtISggb6JpIHEjKeBwIungcSOq4HTlbGB25q0gdOXs4G2iqyBnH+lga2IroG8j7OB15q7gYxaZYLzf3iC13d2guV8eYKSSEGDlUhBg995eYKwanOCg0I+g99cRoOJNSWEkTclhI43JoSFNCWEjjcmhJE4JoSQOCaEkjkmhIs3JoSDNSWE8mdKg99iSYPNXUiDv1lHg7BVRoOgUESDjklBg/uHfILlf3iC1Hl1gr9xcIKqaGqCkl1kgpNeZIKIWWGC/Kq7geigtIHXmK6BypGogb2Ko4Gxg52BpX2YgZt3lIGSco+BiW2LgYJph4F7ZIOBdWGAgd+7+IDTs/GAyq7qgMWp5oDBpuOAvqTfgLig3IC0ntmAsJrVgK2Y04CqltCAqJTOgKWRy4Cjj8iAoY7GgJ6LxICfi8OAiHiqgIl4q4CJeKuAi3mrgIt5q4CLeKqAiXeqgIh3qYCHdaiAhnWngId1poCIdaWAh3WlgIZ0pICEc6OAgnKigIBxoYB/cKGAfXCfgHlunoB3bJ2AdmycgHNqmoByaZmAdGqagHVqmoBuZZWAamGPgGthjoBuYY6Aa2CMgHBij4B1ZpWAdWiYgHZqm4B4bJ2AfXCigIBzpoCEdaqAhnesgIp5r4CSfrSAm4S6gKiMw4C2ls+AxKHbgNOs54DnuPKA8r/5gPXC/oB/ZIKBfWOCgXVggIHhvP6Az7T4gNG1+oDUt/2AzbT5gMux94DTuP6Abl+CgXxlh4GTcZGBuoOfgf+cr4GKUlqC8JuygYxTXIKZV16C9p20gYRRW4KzXmCC12hkgtlqZoKCOzWDiz02g4Y9NoOUQDeDpUQ4g79KOIPQTjmDz044g8tNOIO6SjeDp0U2g5hBNYOKPjWD+3VnguNuZYLIZmKCuGFfgrBeXoKjWluCl1ZZgoxSV4KBTlSC7pSjgdmMnoHGhJmBtn2Ugah3j4GecouBlm6IgY1qhIGGZoGB/8X8gPK+9YDnt++A3bLqgNOs5IDJpt6AwKHZgLeb04Cwl86ArJTLgKiRyICljsWAoIzCgJ2Jv4CYhruAlIO5gJGBtoCPfrSAjX2xgIp7r4CHea2AhnergIZ3qoB1aJWAdmiUgHZolYB2aZWAdWiUgHVolYB1Z5WAdmeWgHRnlYB1Z5WAeGmWgHpqloB5aZaAeGiUgHRlkYBzZZGAcmWQgHBijoBuYYyAa2CKgGdeiIBiW4WAX1iDgF1XgoBdV4CAXVeAgLqs/n+5q/1/va3+f19XgIBgV4CAwa7/f2FYgIBfV4CAX1eBgF9XgIBgWIGAZFuFgGZciIBoXYmAZ12JgGdciYBpXoyAcWORgHtrmoCIdaaAk3+ygJmFuoCbiL6Am4nBgJqJwYCVhr+AkoS9gI6BuoCOgLqAjoG5gI+BuoCRgrqAk4S7gJaHwICbicKAqZDIgMSf1oDmseiA/r7zgI9ngIGbbISBpXKKgbh8koHBfpSB0ISXgeyPnYGITVKCnFNVgqZXWIKvWlmCs1tagrRcW4K1XFuCslxbgq1bWoKpWlqCp1pagqVZWYKfV1eCmFRVgpFRVIKHTlKCgUxQgveTnoHrj5yB3oqZgdSGlYHJgpKBwH2PgbV4i4GrdIeBn26DgZVpgIGLZXuBg2F4gfu87IDwtuaA4q/hgNeq3IDMpNeAw5/SgL+cz4C4mMqArpPGgKiOwYCfibyAmIW4gJWCtYCTf7KAkH2vgIx6rICIeKqAhnangIR0o4CBcaGAfW+fgHttnIB5bJqAdmqXgHVolYB1aJSAdWiUgHBjjoBwZI6AcGSPgHBkjoBwY42AcGOOgHBjjoBwYo+Ab2KOgHBjjoBzZI+AdGWPgHRlj4ByY42AbmGKgG5hioBsYIqAal6HgGlchYBmXISAYlqCgF5XgIC1qfp/sqb4f7Km9n+zpvV/sqXzf7Gk8n+0pfN/taX0f7am83+3pvN/uKf0f7an9X+2p/Z/taf2f7mp+H9gV4CAYlmCgGNahIBjWYOAY1mEgGZbhoBsX4uAdmeUgINwn4CNeaqAk3+ygJWCtoCVg7mAlIO5gJCBt4CNf7WAiXyygIl8soCJfLKAin2zgIx9s4CNf7SAkIK4gJWEuoCki8CAvpnOgOCr34D8ueuAjmR7gZdof4GhboWBs3iMgbl5joHHfpGB4omXgYJKToKTT1KCn1NUgqhWVoKsWFaCrlhXgrBZV4KwWVeCrFlWgqlYVoKnWFaCpFdVgp1UU4KVUlKCjU9QgoRMToL6kpqB7o6XgeOJlYHXhZKBzYGPgcJ9jIG5eImBrnOFgaRvgYGZan6Bj2V6gYVgdoH6uuWA8bThgOWu3IDYqNeAzaLSgMOczYC6mMiAtpXFgLCRwYCmjL2AoIi5gJiDs4CRf6+AjnytgIx6qoCJd6eAhXSkgIJzo4CAcZ+Afm+cgHtsmYB3apiAdWiVgHNnk4BxZZCAcGSOgG9jjoBvY46AdmiUgHdolIB3aJWAeGmUgHhplIB4aJSAd2iUgHZnk4B1ZpKAdGaRgHVmkIB2ZpCAdWaPgHRljoByZI2AcWONgHBjjIBvYoyAbWGLgGpgioBpX4mAZ16IgGVdhoBkW4WAZVyGgGZchoBhWYKAva3+f8Ku/X9kWICAyK/+f2ZZgYBpXIWAaV2IgGleiYBrX4qAbmKOgHBkkoBzZ5SAdmiXgHhqmYB/bp2Ah3SjgJJ7q4Ceg7WAq4y/gLqXyoDJoNOA0qbZgNaq3oDfr+OA3q/kgNWr4oDOqOCAw6TdgMmo4IDMquOAxqfggL6j3YDBpuKAzazogOa48oCGZoGBqXWNge+PnIH2kp+B4Y6fgYVNU4KPUFSC6ZChge6SoYGhVVWCzGFagttmXIL6b2CCgjkxg/xwYYKJOzGDlT4yg6ZCMoOxRTODr0Uyg6pEMoOdQTGDjj0xg4I6MIPubV6C2WhcgsZiWoKvW1eCoFZUgphTU4KNT1GCgkxOgvCQmIHdiJOBzYKPgbx7i4GsdIaBn26CgZNpfYGLZXqBg2F3gfe66IDqs+KA3q3cgNOm1oDJoNGAwJvMgLeWx4CukcKApoy9gJ6HuICZg7SAlYGwgJJ+roCPfKuAi3mpgIh3poCEdaOAgXKhgH5wnoB9bpyAem2agHhrmIB2apaAdWiVgHVolIB9bpqAfG2ZgHxtmYB8bZmAfG2ZgHxsmIB7bJeAe2uXgHlqloB4aZSAdmiTgHhokoB4aJKAd2eRgHRmkIByZY+AcmWPgHRmkIBzZY+AcWSOgHFkjoBwZI2AbWKMgGxijIBtYo2AbWKNgGtgi4BtYIuAdWSOgH1plICBa5aAgWyXgIBtmoCCcJ6AgG+egH5vnoCAcaCAf3GigIN0poCGd6mAiHirgJJ9sICag7eApou+gLaWyYDDn9OA1ardgOWz5YDwuuyA/cHzgIdmfoGNaYCBkWuCgZBrg4GTbYaBnXOLgaR3joGid46BlnKMgY1uioGed5KBsICZgcOInoHxmqqBtWNhgq1hYYK4ZWSC3nJpguZ0aoK/aGaCsmNkgux0aYKmSDmDwFA7g8xTPIPLUzyDw1E8g81UPYPRVj2D01Y9g9RXPYPLVD2DwFI8g7JOO4OkSjqDlkY5g4tDOIOAQDeD6nlrgtBwZ4K6Z2KCq2Jfgp5dXIKQV1mCg1JVguqXo4HhlKCBz4yagb+ElIGxfY+BpHaKgZpxhYGQbIGBh2d9gf7E8oDuu+qA4LPjgNWs3IDJpdaAv5/QgLaZyoCuk8SApY2+gJ6JuYCZhbaAloOzgJOBsICPfq6AjHyrgIl6qICGd6aAhHakgIN0ooCBcqCAf3GegH1vnIB7bpqAfG6agHxvnIB8b5uAfG+bgHxvm4B7bpqAem6ZgHltmIB4bJeAd2uWgHZqlYB1aZSAdWmTgHVokoB1aJKAcmaRgHFlkIBxZpCAcmaRgHFmkIBvZI+Ab2SPgG5kj4BtY46AbWSPgG9lkYBvZZKAcWWSgHdolYB+bZuAhXKggIh1o4CIdaSAh3amgId3qYCHeKqAhniqgId5q4CIeq2AjX2xgJCAtICTgreAnIi9gKWPxYCvlcuAu57UgMem3YDTruWA37XsgOu99ID4xfyAhGeCgYprhYGPboiBlXKMgZ94koGqfpeBtIWdgbqJoYG9i6SBwY6ogd6etIH7rL6BiFpigpthZoK/b26CzHRyguF8doL8hXuChEQ+g4BDPoOCRD6Dk0g/g6tPQoO7VEODw1dEg8VYRIPFWEWDyVlFg8hZRYPBV0SDvFZEg7NUQ4OpUUODnk5Cg5JKQIOGRj+D+IZ6guaAd4LTeXSCv3Fvgq5qaoKgZGaClF9jgolaYIL8qriB5p+wgdmZq4HIkKOBuYidgayBl4GgepGBlnSMgY1vh4GEaYKB+cn8gOq/84Dct+uA0a/jgMao3IC8odWAs5vPgKuVyICjkMKAnIu9gJeHuICUhLWAkYGygI1/r4CKfa2AiHuqgIV5qICDd6aAgXWkgH90oYB9cp+AfHCdgHtvnIB7b5yAdm2agHZtmoB2bJmAdWyZgHRrmIBzapeAcmmWgHJplYBxaJSAcGeTgG9mkoBvZpGAb2aRgG9mkYBuZZCAbmWQgG5lkYBuZZGAbWWQgGxkj4BsZJCAbWWRgGxkkIBsZJGAbWWSgG5mlIBwZ5WAdGqYgHhtnIB8cKCAf3OkgIB0pYCAdaeAgXapgIF3q4CCeKyAg3mtgIV7r4CIfbKAjIC2gJGDuoCYiMCAn47GgKeUzYCwmtSAuqHcgMSo5IDOr+uA2bfzgOW/+4B5Y4GBf2eFgYZriYGNcY6Bl3eUgaF9moGrhKCBtImmgb6RrYHNmraB56nDgYFbZoKMX2mCnGZugrBuc4K/dHeC0Xt8guaDgYL1iIOC/YuEgoVHQ4OOSkSDmU1Fg6FQRoOnUkeDqVNHg6pTSIOqU0iDplJHg59PRYOaTkWDk0xFg4xKRIODSEOD9YqDguKDgILRfHyCwnZ4grNwdIKkanCCl2RrgoxeZ4KDWmSC9KzBgeOjuoHSmrKBxJKsgbaLpYGpg56BnXyXgZJ1kYGJcIyBgWuHgXpmgoHmw/yA2brzgM6y6oDDq+OAuaTbgLCe1YCol86AoZLIgJqNwoCUiLyAj4S4gIyBtICJfrCAhnyugIN6q4CBeKmAf3amgH10pIB7c6KAeXGggHdvnoB2bpyAdm2bgHZtm4BwaZiAb2mXgG9oloBuaJWAbmeUgG1mk4BsZpOAa2WSgGtlkoBqZJGAaWOQgGljj4BpY4+AaWOPgGljj4BpY4+AaWOPgGljj4BoYo+AaGKPgGhij4BoY5CAaGOQgGhjkIBoY5GAaWSSgGtllIBtZ5eAcGmagHJsnYB0bqCAdm+igHZwpIB3caaAeHOngHl0qYB6daqAfHasgH54roCCerGAhn21gIuBuoCRhsCAmIzGgKCRzYComNWAsZ7cgLqk44DErOuAz7P0gNq7+4BzYYKBeWWGgYBqi4GIcJGBkXaWgZp8nYGkgqOBsIusgcCVtoHUocGB6qzKgf+10YGLYGyCmmZxgqdrdYK1cXmCxHd9gtF8gILbgIKC5oSEgvOIhoKARkSDhkhFg4lJRYOLSkWDi0pGg4pKRYOHSEWDgkZDg/qKhYLwiIWC5ISEgteAgYLKe3+CvXZ7grBweIKja3OCl2Vvgoxga4KCW2iC867IgeSmwoHVnruBx5e0gbmPrYGtiKaBoYGggZd6moGMdJOBg26NgXtoiIF0ZIOB3L/9gNC39IDFr+yAu6jkgLKh3ICqm9WAopXPgJuQyYCVi8OAj4a9gIqCuICFfrOAgnuwgH95rYB9d6qAe3WogHlzpoB3cqOAdXChgHRvn4BybZ6AcWycgHBrmoBwapmAcGqZgGlllYBpZZSAaGSTgGhkkoBnY5GAZmOQgGZikIBlYpCAZWGPgGRhjoBjYI2AY2CNgGNgjIBjYIyAZGCMgGRgjIBkYI2AZGCNgGNgjYBjYI2AY2COgGNgjoBjYI6AY2COgGNgj4BjYZCAZWKRgGZjk4BoZZaAaWaYgGtom4BsaZ2AbWqfgG5soYBvbaKAcG6kgHFvpYBycKaAdHGogHdzq4B7dq+Af3mzgIR9uICKgr6AkIfEgJiNy4CfktGAp5jYgLCf4IC5puiAwq3vgM2094BsXoCBcmKEgXlnioGBbI+BiXKWgZN5nIGegaWBrIqugbyUuIHOnb+B36XGgfOuzYGEXGqCjmBugpllcYKkanWCrm54grdxeoLAdXyCynh+gtN8f4LbfoGC4ICCguKBg4LigYOC4ICCgtt+gYLTe36CzHl9gsR3fIK7dHuCsXB5gqdsdoKeaHSClGRwgopfbIKAW2mC763Lgd+kxIHRnb2BxZa3gbmQsYGuiauBooKkgZh8noGOdpiBhXCSgX1rjIF1ZYaBbmCBgdC5+YDFsfGAu6npgLKi4YCpnNmAoZbSgJqRzICUjMaAjofBgIiDu4CEf7eAf3uygHt4roB4daqAdnOngHRxpYByb6OAcW6hgG9tn4Bua56AbWqcgGxpmoBqaJmAameXgGlmloBpZpaAY2KRgGJhkIBiYJCAYmCPgGFfjoBgX42AYF+NgF9ejYBfXoyAX16MgF5di4BeXYqAXlyKgF5cioBeXImAXlyKgF5cioBeXYqAXl2LgF5di4BeXYuAXl2MgF5djIBeXIuAXl2MgF5djYBfXo6AYF+QgGFgkYBiYZOAY2KVgGRkl4BlZZmAZmabgGZnnYBnaJ6AaGmfgGpqoIBra6KAbm2lgHFvqIB0cquAeXWwgH55tYCDfrqAiYPBgJCIx4CXjc2AnpPUgKaY24CunuGAtqXpgMCs8YDLtPqAbF6CgXNjh4F6aY2Bg2+UgY12m4GYfaOBpYWrgbONsoHClLiB0Zy+geKjxYHyq8yBgllpgopdbIKSYG6CmWNwgqBmcoKnaXSCrmx1grRud4K3b3iCuHB4grhweIK3b3iCs252gq1rdIKoaXOCoWdygpplcYKTYm+CjF9tgoVca4L6sdCB6qnJgduiw4HNmryBwJO2gbWNsIGrh6uBoYKlgZh8oIGPdpqBhnGVgX5sj4F2Z4qBb2KEgdG6/oDGsvWAu6rsgLGj5ICpnNyAoZbVgJmQzoCSi8iAjIbCgIeCvYCCfriAfXqzgHl3r4B1dKuAcnGogHBvpIBtbaKAbGuggGpqnoBpaJyAaGeagGdnmYBmZpiAZWWXgGRklYBkY5SAY2OTgGNikoBdXo6AXV2NgFxcjIBcXIuAW1yLgFtbioBaW4qAWluKgFpbiYBaWomAWVqJgFlaiIBZWYeAWVmHgFlZh4BZWYeAWVmHgFlZiIBZWoiAWVqIgFlaiYBZWomAWVqJgFlZiYBZWYmAWVqKgFlai4BaW4yAW1yNgFtdj4BcXZCAXV+SgF5flIBeYJWAX2GXgGBimIBhY5mAYmSagGRlnIBmZ5+AaWmhgGxrpYBvbqiAdHKtgHh2soB+ereAg369gImDwoCPiMiAlY3OgJyS1ICkmNuArZ7igLal64DBrfSAzbb+gG1ghIF1ZYqBfWuRgYZxl4GReJ6BnH6kgaiEqoG1i6+BwpG1gc+Xu4HcnsCB6aTFgfapyoGAV2eChlppgoxcaoKRXmuClWBsgpdhbYKYYW6CmGFugpdgbYKUX2yCkF5rgoxcaYKHWmiCglhngvisy4HtqMiB4aPEgdWdv4HJlrmBvZCzgbGKroGnhKiBnn+jgZZ6noGOdZmBhnCUgX5rj4F3Z4uBcGKGgWpegYHHs/mAvKvvgLKk54Cpnd+AoZfXgJmR0ICSi8mAi4bDgIaBvYCAfbiAfHm0gHd2r4B0c6yAcHCogG1tpIBqa6GAaGmfgGZnnIBkZpqAY2SYgGJjl4BhY5aAYWKVgGBhlIBfYJOAX2CSgF5fkYBeX5CAXV6PgFhaioBYWYmAV1mJgFdYiIBWWIeAVliHgFVXhoBVV4aAVVeGgFVXhoBVV4WAVVaFgFRWhIBUVoSAVVaEgFVWhIBVVoSAVVaFgFVWhYBVVoWAVVaGgFVWhoBVVoaAVFaGgFRWhoBUV4eAVVeIgFVXiIBVWImAVliKgFZZjIBXWo2AWFuOgFhbkIBZXJGAWl2SgFtek4BcX5WAXmCWgF9imIBiY5uAZWaegGhooYBra6WAb26qgHRyroB5drOAfnq4gIN+vYCIgsOAjofIgJWMzoCcktWApZjdgK6f5YC5p+6AxK/4gGhcgYFvYYaBd2aMgYBrkYGJcZeBk3acgZ17oYGogaaBsoargb2MsIHHkbSB0ZW4gdqavIHjnr+B7KHCgfOlxIH5p8aB/anHgf+px4H+qceB/anHgfmnxYHzpMOB7KLBgeSfv4HcnLyB05i6gcqUt4HBkLOBuIuvga6GqoGkgaWBm3yggZN3m4GLcpeBhG6SgX1qjoF3ZYqBcGGFgWpdgYHJs/qAvqzxgLSl6YCrnuGAopfZgJqR0oCTjMuAjIbFgIaBv4CAfbmAe3m0gHZ1r4BycquAb2+ogGtspIBoaqGAZmeegGNlm4BhZJmAYGKXgF5hlYBdYJOAXF+SgFxekYBbXZCAWl2PgFpcjoBZXI2AWVuNgFlbjIBYWouAU1aGgFNWhoBSVYWAUlWEgFJUhIBRVIOAUVSDgFFUg4BRVIOAUVSCgFBUgoBQU4KAUFOBgFBTgYBQU4GAUFOBgFBTgYBQU4KAUVOCgFFTgoBRU4KAUFODgFBTg4BQU4OAUFODgFBThIBQU4SAUFSFgFFUhYBRVIaAUVWHgFJViIBSVomAU1eKgFRXi4BUWIyAVVmOgFdaj4BYW5GAWl2TgFxelYBeYJiAYWObgGRlnoBoaKKAbGumgHBvq4B0cq+AeXa0gH16uYCDfr6AiILDgI+HyYCWjdCAn5PXgKiZ34CyoeiAvKjxgMiw+oBqXIGBcWGGgXlli4GBao+Bim+UgZJzmIGbeJ2Bo3yhgauApYGzhKiBu4irgcKLroHJjrCBzpGygdOTtIHWlLWB15W2gdeVtoHWlLWB05O0gc+RsoHJj7CBw4yugb2KrIG2h6qBr4OngaeApIGffKCBmHicgZBzmIGJb5SBgmuQgXtni4F1Y4iBcGCEgWpcgIHKsviAwKvxgLak6YCsnuKApJjbgJyS1ICUjM2AjYfGgIeCwICBfbqAe3m1gHZ1sIBycauAbW6ngGpro4BnaKCAZGadgGFkmoBfYpiAXWCVgFtfk4BaXZGAWVyQgFhbjoBXWo2AVlqMgFZZi4BVWYuAVViKgFVYiYBUV4iAVFeIgFRWh4BPU4KAT1KCgE5SgYBOUYGATVGAgE1RgIBNUYCAmqH/f5mh/n+Zof5/maH+f5mh/X+ZoP1/maD9f5mg/X+ZoP1/maD9f5mg/X+ZoP5/maD+f5mg/n+ZoP9/maD/f0xQgIBMUICATFCAgExQgIBMUIGATVCBgE1RgoBNUYOATVKDgE5ShIBOU4WAT1OGgFBUh4BRVYiAUlaKgFNXi4BVWI2AV1qPgFlckoBbXpWAXmCYgGFjm4BkZZ+AaGijgGxrp4Bwb6uAdHKvgHl2tIB+ermAhH6+gIqDxICRiMuAmY7SgKKU2YCrmuCAtKHogL+p8IDLsPiAbFyAgXJghIF5Y4iBgGeMgYdrkIGOb5OBlXKWgZt1mYGheJyBp3ufgax+oYGxgKOBtIKkgbeDpYG4g6WBuIOlgbeDpYG1gqSBsYCiga1/oYGofJ+Bo3qdgZ54m4GYdZmBknKWgYxvk4GFa4+Bf2iMgXlkiIF0YYWBbl6BgdO1/IDJr/WAwKnugLaj54CuneGApZfagJ2S1ICWjM2Aj4fHgIiCwYCCfruAfXm2gHd1sYBycayAbm2ngGpqo4BmZ5+AY2WcgGBimYBeYJaAXF+UgFpdkoBYW5CAVlqOgFVZjIBUWIuAU1eJgFJWiIBSVoiAUVWHgFFVhoBRVYWAUFSFgFBUhIBQU4SAT1ODgJef/X+Wnvx/lZ77f5Wd+n+UnPl/k5z5f5Oc+H+Tm/h/kpv3f5Kb93+Sm/d/kpv2f5Kb9n+SmvZ/kpr2f5Ka9n+SmvZ/kpr3f5Ka93+Smvd/kpr3f5Ka+H+Smvh/kpr4f5Ka+X+Smvl/kpv6f5Kb+n+Sm/t/kpv8f5Oc/X+TnP5/Sk+AgEpPgIBLT4GATFCCgE1Rg4BOUoWAT1OGgFBUiIBSVoqAVFeNgFZZj4BZW5KAW12VgF5gmIBiYpyAZWWfgGloo4Bta6eAcW+rgHVysIB6drSAgHq6gIZ/v4CNg8WAlInLgJyO0oCklNiArZrfgLeg5oDCp+2Aza70gNi0+4ByXYGBd2CEgX1jh4GCZoqBh2mMgYxsj4GRbpGBlXCTgZlylIGcc5aBnnSWgZ90l4GfdJeBnnSWgZxzlYGZcpSBlnGTgZNvkoGObZCBimuOgYVpjIGAZomBe2SHgXZhhIFxXoGB2bf8gNCx9oDHq/CAvqbqgLag5ICum96AppbYgJ6R0oCXjMyAkIfHgIqCwYCEfryAfnm2gHl1sYB0cayAb26ogGtqo4BnZ6CAY2ScgGBimIBdX5WAWl2TgFhbkIBWWo6AVViMgFNXioBSVomAUVWHgFBUhoBPU4WATlOEgE5Sg4BNUoKATVGCgE1RgYBMUYGATFCAgExQgICXn/5/kJn2f4+Y9X+PmPR/jpfzf42W8n+NlvF/jJbxf4yV8H+MlfB/jJXwf4yV8H+Mle9/jJXvf4yV73+Mle9/jJXvf4yV8H+MlfB/jJXwf4yV8H+MlfB/jJXxf4yV8X+LlfF/i5Xxf4uU8n+LlfJ/i5Xyf4uV83+LlfR/jJb0f4yW9X+Nl/d/jpj4f4+Z+n+Rmvx/kpv+f0pOgIBLT4KATVGDgE5ShYBQU4eAUlWKgFRXjIBWWY+AWVuSgFxdlYBfYJiAYmKcgGZln4BpaKOAbWungHJvq4B3crCAfHa0gIJ6uoCIf7+Aj4TEgJaIyoCejtCAppPWgK+Z3IC4nuKAwaTogMup7oDUrvOA3bT5gOa4/YB3XoGBe2GDgX9ihYGCZIaBhWaIgYdniYGJZ4mBimiKgYpoioGJaImBiGeJgYZmiIGDZYeBgGSGgX1ihIF5YIKBdl6AgeO5/YDbtPiA07D0gMur74DDpuqAvKLkgLSd34CtmNqApZPVgJ6Pz4CYisqAkYbFgIuBwICFfbuAf3m2gHp1sYB1cqyAcW6ogGxrpIBoZ6CAZGScgGFimIBdX5WAWl2SgFhbj4BWWY2AVFeLgFJWiYBQVIeAT1OFgE5ShIBNUYOATFGBgEtQgYBLT4CAlZ7+f5Sd/X+TnPx/k5z7f5Kb+n+Rm/l/kZr4f5CZ93+Jk+5/iZLtf4iS7H+Ikex/h5Hrf4eQ6n+GkOp/hpDpf4aQ6X+GkOl/hpDpf4aP6X+GkOl/ho/of4aP6X+Gj+l/ho/pf4aP6X+Gj+l/ho/pf4aP6X+Gj+p/ho/qf4WP6n+Fj+p/hY/qf4WP63+Fj+t/hY/rf4WP7H+GkO1/hpDtf4eR7n+IkvB/iZPxf4qU83+MlfV/jpf4f5CZ+3+Tm/5/S0+BgExQg4BOUYWAUFOHgFJViYBUV4yAV1mPgFpbkoBdXZWAYGCYgGNim4BnZZ+Aa2ijgG9rp4Bzb6uAeXKvgH52tICEeriAin69gJCDwoCXh8eAn4zNgKaR0oCuldeAtprcgL2f4YDFo+WAzKfqgNOr7oDarvGA4LL0gOW094Dqt/mA7bn7gPC6/IDxu/2A8bv9gPC6/IDvufuA67j6gOe2+IDjtPaA3bHzgNiu8IDRq+2Ay6jpgMSk5oC+oOKAt5zdgLCY2YCqlNSAo5DQgJ2My4CXiMeAkYTCgIuAvoCGfLmAgXm1gHt1sIB3cayAcm6ogG5rpIBpaKCAZWScgGJimIBeX5WAW1ySgFhaj4BWWIyAVFaKgFJVh4BQU4WATlKEgE1RgoBMUIGAlZ7/f5Sc/X+Sm/t/kZr5f5CZ93+PmPZ/jpf1f42W9H+MlvN/jJXyf4uV8X+LlPB/ipPvf4SN53+DjeZ/g4zlf4KM5X+CjOR/gYvkf4GL43+Bi+N/gIvif4CK4n+Ai+J/gIrif4CK4n+AiuJ/gIrif4CK4n+AiuJ/gIrif4CK4n+AiuN/gIrjf4CK43+AiuN/gIrjf4CK43+AiuN/gIrkf4CK5H+AiuR/gIrlf4CL5X+Bi+Z/goznf4OM6H+Ejep/hY7sf4eQ7n+IkfB/ipPzf42V9n+Pl/l/kpr8f0tOgIBMT4KATlGEgFBTh4BTVYmAVVeMgFhZj4BaW5GAXV2UgGFgmIBkYpuAaGWegGxoooBwa6aAdW+qgHpyroB/dbKAhXm2gIt9u4CRgb+Al4XDgJ6JyICkjcyAqpHQgLGU1IC3mNiAvJvbgMKe3oDHoeGAy6PjgM+l5YDRp+eA06jogNWo6IDVqOiA1KjogNKn54DQpuaAzaXkgMmj44DFoeCAwJ7egLub24C2mNiAsJXVgKuS0YCmj86AoIzKgJuIxoCVhcKAkIG+gIt+uoCGe7aAgXeygHx0roB3caqAc22ngG9qo4BrZ5+AZ2WbgGNimIBgX5WAXV2RgFpajoBXWIyAVFaJgFJUh4BQU4SATlGCgExQgYCWnf5/lJv8f5Ka+X+QmPd/jpf0f42V83+LlPF/ipPvf4mS7n+Ike1/h5Hsf4eQ63+GkOp/ho/pf4WP6H+Ejuh/f4ngf36I339+iN9/fYfef32H3X98h91/fIbdf3yG3H98htx/fIbcf3yG3H98htx/fIbcf3yG3H98htx/e4bcf3yG3H98htx/fIbcf3uG3H97hdx/e4Xcf3uF3H97hd1/e4Xdf3uF3X97hd1/e4Xdf3uF3n98ht5/fIbff3yH4H99h+B/fojif3+J43+AiuV/govmf4OM6X+Fjut/h5Duf4qS8X+MlPR/j5f4f5KZ/H9LToCATU+CgE9RhIBRU4aAU1WJgFZXi4BZWY6AW1uRgF9dk4BiYJaAZWKagGllnYBtaKCAcmukgHZuqIB7cauAgHSvgIV4s4CKe7eAkH66gJWCvoCahcKAn4jFgKSLyICpjcuArZDOgLGS0IC1lNKAt5bTgLqX1YC7mNaAvJjWgL2Z1oC8mNaAu5jVgLmX1IC3ltOAtJTRgLCS0ICskM2AqI7LgKSMyICgicaAm4bDgJeEwICSgbyAjX65gIl7toCEeLKAgHWvgHxyq4B3b6iAc2ylgG9qoYBsZ56AaGSbgGRil4BhX5SAXl2RgFtajoBYWIuAVVaJgFNUhoBRUoSAT1GCgE1PgICWnPx/k5r5f5GY9n+OlvN/jJTxf4qT73+Jke1/h5Drf4aP6n+Fjuh/hI3nf4OM5n+CjOV/govkf4GL43+AiuJ/gIrif3+J4X96hNp/eoTZf3mD2X95g9h/eILXf3iC1394gtd/eILWf3iC1n93gtZ/d4LWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HXf3eB1393gdd/d4HXf3eB1393gdd/d4HYf3iC2H94gtl/eYLaf3mD2n96hNx/e4Tdf3yF3n99h+B/f4jif4GJ5H+Di+d/hY3qf4eP7X+KkfB/jZTzf5CW93+Umft/l5z/f01PgYBPUYOAUlOGgFRUiIBXVoqAWViNgFxbkIBgXZKAY1+VgGZimIBqZJuAbmeegHJqoYB2bKWAe2+ogH9yq4CDda6AiHixgIx6tYCQfbeAlH+6gJiBvICchL+An4XBgKKHwoCkiMSAponFgKeKxoCoi8aAqIvGgKiLxoCnisWApYnFgKOIw4Chh8KAnobBgJuEv4CYgr2AlYC7gJF+uICNfLaAiXmzgIZ3sICCda6AfnKrgHpwqIB2baWAc2uigG9on4BsZpyAaGOZgGVhloBiX5OAX1yQgFxajYBZWIuAVlaIgFRUhoBRUoOAT1GBgJue/n+XnPt/lJn3f5GW9H+OlPF/jJLuf4mR7H+Hj+l/ho7of4SM5n+Di+R/gYrjf4CJ4X+AieB/f4jff36H3n99ht1/fYbdf3yF3H97hdt/e4Taf3aA1H92gNN/dX/Tf3V/0n91f9J/dH7Sf3R+0X90ftF/dH7Rf3R+0X90ftF/c37Qf3N90H9zfdB/c33Qf3N90H9zfdF/c33Rf3N90X9zfdF/c33Rf3N90X9zfdF/dH3Rf3N90X90fdJ/dH3Sf3R+0n90ftJ/dH7Tf3V+1H91f9R/dn/Vf3eA1n94gdd/eYLZf3qD2n97hNx/fYXef3+H4H+BieN/g4rlf4WM6H+Ijut/i5Hvf46T8n+RlvZ/lZn6f5mc/X9OT4GAUFGDgFNShYBVVIeAWFaJgFpYjIBdWo6AYFyRgGRek4BnYZaAamOZgG5lm4ByaJ6AdWqhgHlspIB9b6aAgHGpgINzq4CHda2AinewgI15sYCPerOAkny1gJN9toCVfreAln63gJZ/uICXf7iAln+4gJZ+t4CVfraAk322gJF8tICPe7OAjXmygIp4sICHdq6AhHSsgIFyqoB+caiAe2+mgHhto4B0aqGAcWiegG5mnIBrZJmAaGKWgGVglIBiXpGAX1yPgFxajIBaWIqAV1aHgFVUhYBSUoOAUFGBgJ2e/n+Zm/p/lZn2f5KW8n+PlO9/jJHsf4mP6n+Hjud/hYzlf4OK43+BieF/gIjff3+H3n9+htx/fYXbf3yE2n97hNl/eoPYf3mC1395gtd/eIHWf3eB1X93gNV/c3zPf3N8zn9yfM5/cnvNf3F7zX9xe81/cXvMf3F6zH9xesx/cHrMf3B6zH9wesx/cHrLf3B6zH9west/cHrMf3B6zH9wesx/cHrMf3B6zH9wesx/cHrMf3B6zH9wesx/cHrMf3B6zX9xes1/cXrNf3F7zn9xe85/cnvPf3N80H9zfNB/dH3Rf3V+0392ftR/d4DVf3iB1396gtl/e4Pbf32F3X9/ht9/gYjif4SK5H+GjOh/iY7rf4yQ7n+Pk/F/k5b0f5aY+H+am/x/T0+AgFFQgoBTUoOAVlSGgFhWiIBbV4qAXlmMgGFbjoBkXZGAZ1+TgGlhlYBtY5iAcGWagHJnnIB1aZ6AeGuggHtsooB9bqSAgG+mgIJxp4CEcqiAhXOpgIZzqoCHdKuAiHSrgIh0q4CIdKuAh3SrgIZzqoCFc6mAhHKogIJxp4CAcKaAfm+lgHxto4B5bKGAd2qggHRpnoBxZ5yAb2WagGxkmIBpYpaAZ2CTgGRekYBhXI+AX1uNgFxZi4BaV4iAWFWGgFVUhIBTUoKAUVCAgJ6e/H+am/l/l5j1f5OW8X+Qk+5/jZHrf4qP6H+HjeV/hYvjf4OJ4X+BiN9/f4bdf36F2399hNp/e4PYf3qC1395gdZ/eIHVf3eA1H93f9N/dn/Sf3V+0X91ftF/dH3Qf3N9z39wecp/cHnKf295yX9veMl/b3jIf254yH9ueMh/bnjIf253x39ud8d/bXfHf213x39td8d/bXfHf213x39td8d/bXfHf213x39td8d/bXfHf213x39td8h/bnfIf253yH9ud8h/bnfIf253yX9ueMl/b3jKf294yn9wect/cHnLf3F6zH9xes1/cnvOf3N8z390fdF/dn7Sf3d/1H95gNZ/eoHYf3yD2n9+hNx/gIbef4KI4X+FiuR/iIznf4uO6X+OkOx/kZPwf5SV83+YmPZ/nJv6f6Ce/X9SUICAVFKCgFZThIBZVYaAW1aIgF1YioBgWoyAYluOgGVdkIBnX5KAamCTgGxilYBuY5eAcWWYgHNmmoB1Z5uAdmicgHhpnYB5ap6AemqfgHtrn4B7a6CAe2uggHtroIB7a5+AemufgHlqnoB4aZ6Ad2mdgHVonIBzZ5uAcWaZgHBkmIBtY5aAa2KVgGlgk4BnX5GAZV2QgGJcjoBgWoyAXlmKgFxXiIBZVoaAV1SEgFVTg4BTUYGAo6D+f5+d+3+bm/d/mJj0f5SV8H+Rk+1/jpHqf4uO53+JjeR/horif4SJ33+Ch91/gIbbf36E2X98g9d/e4LWf3mB1X94gNN/d3/Sf3Z+0X91fdB/dH3Pf3R8zn9zfM1/cnvNf3J7zH9xest/cXrLf253xn9udsZ/bXbFf212xX9sdcR/bHXEf2x1xH9sdcR/a3XDf2t1w39rdcN/a3TDf2t0w39rdMN/a3TDf2t0w39rdMN/a3TDf2t0w39rdMR/a3TEf2t0xH9rdcR/a3XEf2x1xH9sdcV/bHXFf2x1xX9tdsZ/bXbGf252x39ud8h/b3fIf3B4yX9wecp/cXnLf3J6zX9ze85/dXzQf3Z90X94ftN/eYDVf3uB1399g9l/f4Tbf4GG3X+EiOB/horif4mM5X+Mjuh/j5Drf5KS7n+WlfF/mZf0f52a93+gnPp/pJ/9f1RRgIBWUoKAWFODgFpVhYBcVoeAXliIgGBZioBiWouAZFuNgGZdjoBoXpCAaV+RgGtgkoBsYZOAbWGUgG5ilIBvY5WAcGOVgHBjloBwY5aAcGOWgHBjloBvY5WAb2KVgG5ilIBtYZOAa2GSgGpgkoBpX5CAZ16PgGVdjoBkXI2AYlqLgGBZioBeWIiAXFeHgFpWhYBZVISAV1OCgFVSgYCmof5/o5/7f5+c+H+cmvV/mZfyf5WV73+Sk+x/j5Dpf4yO5n+KjON/h4rhf4WI3n+Dh9x/gIXaf3+E2H99gtZ/e4HUf3qA0394f9F/d37Qf3Z9z391fM5/dHvNf3N7zH9yest/cXnKf3F5yX9weMh/b3jIf293x39ud8d/bHXDf2x0wn9rdMJ/a3TCf2tzwX9qc8F/anPBf2pzwH9qc8B/anLAf2lywH9pcsB/aXLAf2lywH9pcsB/aXLAf2lywH9pcsB/aXLAf2lywH9pcsB/anLBf2pywX9qc8F/anPBf2pzwn9rc8J/a3PCf2t0w39sdMN/bHTEf211xX9tdcV/bnbGf293x39wd8h/cXjJf3J5y39zesx/dHvNf3Z8z393fdF/eX7Sf3qA1H98gdZ/foPYf4CE2n+Dhtx/hYjff4iK4X+Ki+R/jY3mf5CQ6X+Tkut/lpTuf5mW8X+dmPR/oJv2f6Od+X+nn/x/qqH/f1dSgYBYU4KAWlSDgFtVhIBdVoaAXleHgGBYiIBhWYmAYlqKgGNaioBkW4uAZVuMgGZcjIBmXI2AZlyNgGdcjYBnXI2AZlyNgGZcjYBlXIyAZVuMgGRbi4BjWoqAYlmKgGFZiYBgWIiAXleHgF1WhoBbVYWAWlSDgFhTgoBXUoGAVVGAgKih/X+lnvp/opz3f5+a9X+cmPJ/mZbvf5aU7H+Tkup/kJDnf42O5H+LjOJ/iIrff4aI3X+Ehtt/gYXZf4CD139+gtV/fIHTf3p/0n95ftB/d33Pf3Z8zX91e8x/dHvLf3N6yn9yecl/cXjIf3B4x39vd8Z/b3fGf252xX9tdsR/bXXEf2x1w39rc8B/anLAf2pyv39qcr9/aXK/f2lxvn9pcb5/aXG+f2hxvn9ocb5/aHG9f2hxvX9ocb1/aHC9f2hwvX9ocL1/aHC9f2hwvX9ocb5/aHG+f2hxvn9ocb5/aXG+f2lxvn9pcb9/aXG/f2lyv39qcsB/anLAf2tywX9rc8F/bHPCf2x0w39tdMR/bnXFf292xX9vdsZ/cXfIf3J4yX9zecp/dHrLf3V7zX93fM5/eH3Qf3p/0n98gNN/foHVf4CD13+ChNl/hIbbf4aH3X+Iid9/i4vif46N5H+Qj+Z/k5Dpf5aS63+YlO1/m5bwf56Y8n+hmvR/pJz3f6ae+X+pn/t/q6H9f66j/39YUoCAWVOBgFpTgoBbVIKAXFWDgF1VhIBdVYSAXlaFgF5WhYBeVoWAXlaFgF5WhYBeVoWAXlaFgF5WhIBdVYSAXFWEgFxVg4BbVIKAWlSCgFlTgYBYUoCArqP/f6yi/X+poPt/p5/5f6Sd93+im/V/n5nzf52Y8H+alu5/l5Tsf5WS6X+SkOd/kI7lf42N4n+Li+B/iYnef4eI3H+Ehtp/goXYf4CD1n9/gtR/fYHTf3t/0X96fs9/eH3Of3d8zX91e8t/dHrKf3N5yX9yeMh/cXjHf3B3xn9vdsV/b3bEf251w39tdcN/bXTCf2x0wn9rc8F/a3PAf2pxvn9pcb1/aXG9f2lxvX9ocLx/aHC8f2hwvH9ocLx/aHC8f2dvu39nb7t/Z2+7f2dvu39nb7t/Z2+7f2dvu39nb7t/Z2+7f2dvvH9nb7x/Z2+8f2hwvH9ocLx/aHC8f2hwvX9pcL1/aXC9f2lxvn9qcb5/anG/f2pyv39rcsB/bHPBf2xzwX9tdMJ/bnTDf291xH9wdsV/cHfGf3J3x39zeMh/dHnKf3V6y393e8x/eHzOf3p9z397f9F/fYDTf3+B1H+BgtZ/goTYf4WF2n+Hh9t/iYjdf4uK33+Ni+F/j43jf5KO5X+UkOd/lpLpf5mT63+ble1/nZbuf5+Y8H+hmfJ/o5r0f6Wc9X+nnfZ/qJ74f6qf+X+roPp/rKD7f62h+3+uovx/rqL8f6+i/X+vov1/r6L9f6+i/X+uovx/rqL8f62h+3+soft/q6D6f6qf+X+onvh/p533f6Wc9X+jm/R/opryf6CY8X+el+9/nJbtf5qU7H+Xk+p/lZHof5OQ5n+RjuR/j43if42L4H+Lit5/iYjcf4eH2n+Fhtl/g4TXf4GD1X9/gtN/foDSf3x/0H97fs9/eX3Nf3h8zH92e8t/dXrJf3R5yH9zeMd/cnjGf3F3xX9wdsR/b3bDf251w39udMJ/bXTBf2xzwX9sc8B/a3K/f2tyv39qcr5/aXC8f2lwvH9pcLx/aHC7f2hvu39ob7t/aG+6f2dvun9nb7p/Z2+6f2dvun9nbrp/Z266f2duun9nbrp/Z266f2duun9nbrp/Z2+6f2dvun9nb7p/Z2+7f2hvu39ob7t/aG+7f2hwvH9pcLx/aXC8f2lwvX9qcb1/anG+f2tyv39rcr9/bHLAf21zwX9tdMF/bnTCf291w39wdcR/cXbFf3J3xn9zeMd/dHnIf3V6yn93est/eHvMf3l8zX97fc9/fH/Qf36A0X9/gdN/gYLVf4OD1n+FhNh/hobZf4iH23+KiNx/i4nef42L33+PjOF/kY3if5OO5H+VkOV/lpHnf5iS6H+Zk+l/m5Tqf5yV7H+dlu1/n5buf6CX7n+gmO9/oZjwf6KZ8H+imfF/o5nxf6OZ8X+jmfF/o5nxf6KZ8X+imfB/oZjwf6GY73+gl+9/n5fuf56W7X+dlex/m5Trf5qT6n+Zkuh/l5Hnf5aQ5n+Uj+V/ko7jf5CN4n+PjOB/jYvff4uJ3X+JiNt/iIfaf4aG2H+Ehdd/g4PVf4GC1H+AgdJ/foDRf31/z397fs5/en3Nf3l8zH93e8p/dnrJf3V5yH90eMd/c3jGf3J3xX9xdsR/cHbDf291wn9udMF/bnTBf21zwH9sc79/bHK/f2tyvn9rcb5/anG9f2pxvX9pcLt/aXC7f2lvu39pb7p/aG+6f2hvun9ob7p/aG+6f2duuX9nbrl/Z265f2duuX9nbrl/Z265f2duuX9nbrl/Z265f2duuX9nbrl/Z266f2duun9nb7p/aG+6f2hvun9ob7t/aW+7f2lwu39pcLx/aXC8f2pwvX9qcb1/a3G+f2xyvn9scr9/bXK/f21zwH9uc8F/b3TCf291wn9wdcN/cXbEf3J3xX9zd8Z/dHjHf3V5yH92esl/eHrKf3l7y396fM1/e33Of31+z39+f9B/f4DRf4GB0n+CgtR/g4PVf4WE1n+Ghdd/iIbZf4mH2n+KiNt/jIncf42K3X+Oi95/kIvff5GM4H+SjeF/k47if5SO43+Vj+R/lY/kf5aQ5X+XkOV/l5Hmf5iR5n+YkeZ/mJHmf5iR5n+YkeZ/mJHmf5eR5n+XkeZ/lpDlf5aQ5X+Vj+R/lI/jf5OO4n+SjeJ/ko3hf5CM4H+Pi99/jovef42K3X+Lidx/iojaf4mH2X+Hhth/hoXXf4WE1n+Dg9R/goLTf4GB0n9/gNF/fn/Pf31+zn98fs1/e33Mf3l8y394e8p/d3rJf3Z5yH91ecd/dHjGf3N3xX9ydsR/cXbDf3B1wn9wdcJ/b3TBf25zwH9uc79/bXO/f2xyvn9scr5/a3G9f2txvX9qcbx/anC8f2pwu39qcLt/aXC7f2lvun9pb7p/aW+6f2hvun9ob7p/aG+5f2hvuX9obrl/aG65f2huuX9obrl/aG65f2huuX9obrl/aG65f2huuX9obrl/aG+6f2hvun9ob7p/aW+6f2lvu39pb7t/aXC7f2pwu39qcLx/a3C8f2txvX9rcb1/bHG+f2xyvn9tcr9/bnO/f25zwH9vdMF/cHTBf3B1wn9xdcN/cnbDf3N2xH9zd8V/dHjGf3V4x392ech/d3rJf3h6yn95e8p/enzLf3t9zH98fc1/fX7Of35/z39/gNB/gYDRf4KB0n+DgtN/hIPUf4WD1X+GhNZ/h4XWf4iF13+Jhth/iYfZf4qH2X+LiNp/i4jaf4yI23+Nidt/jYncf46K3H+Oitx/jordf46K3X+Pit1/j4rdf46K3X+Oit1/jordf46K3H+Oitx/jYncf42J23+MiNt/i4jaf4uI2n+Kh9l/iYfYf4iG2H+Ihdd/h4XWf4aE1X+Fg9R/hIPTf4OC0n+CgdJ/gYHRf4CA0H9+f89/fn7Of3x+zX97fcx/enzLf3l7yn95e8l/eHrIf3d5x392ecZ/dXjGf3R3xX9zd8R/cnbDf3J2w39xdcJ/cHXBf3B0wX9vdMB/bnO/f25zv39tcr5/bXK+f2xyvX9scb1/a3G8f2txvH9qcLt/a3C7f2twu39qcLt/anC7f2pwu39qcLp/am+6f2pvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/am+6f2pwu39qcLt/anC7f2pwu39rcLx/a3C8f2txvH9scb1/bHG9f2xxvX9tcr5/bXK+f25yv39uc79/b3PAf29zwH9wdMF/cHTBf3F1wn9ydcJ/cnbDf3N2xH90d8R/dHfFf3V4xn92eMZ/dnnHf3d5yH94esh/eXrJf3p7yn96fMp/e3zLf3x9zH99fc1/fX7Nf35+zn9/f89/gH/Pf4CA0H+BgNB/goHRf4KB0X+DgtJ/g4LTf4SC03+Fg9N/hYPUf4WD1H+GhNR/hoTVf4aE1X+GhNV/hoTVf4eE1X+HhNV/h4TVf4aE1X+GhNV/hoTVf4aE1H+GhNR/hYPUf4WD1H+Fg9N/hILTf4SC0n+DgtJ/g4HRf4KB0X+BgdB/gYDQf4CAz39/f85/fn7Of35+zX99fcx/fH3Mf3t8y397fMp/envJf3l7yX94esh/eHrHf3d5x392ecZ/dXjFf3V3xX90d8R/c3bDf3N2w39ydsJ/cXXCf3F1wX9wdMB/cHTAf29zv39vc79/bnO+f25yvn9tcr5/bXK9f21xvX9scbx/bHG8f2txvH9tcb1/bHG8f2xxvH9scbx/bHG8f2xxvH9rcbx/bHG7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twvH9scbx/bHG8f2xxvH9scbx/bHG8f2xxvX9tcb1/bXK9f21yvX9tcr5/bnK+f25yvn9uc79/b3O/f29zv39wc8B/cHTAf3B0wH9xdMF/cXXBf3J1wn9ydcJ/c3bDf3N2w390dsR/dHfEf3V3xH91eMV/dnjFf3Z4xn93ecZ/d3nHf3h6x394esh/eXrIf3l7yX96e8l/envKf3t8yn97fMt/fHzLf3x9y399fcx/fX3Mf319zH9+fs1/fn7Nf35+zX9/fs1/f37Of39/zn9/f85/f3/Of4B/zn+Af85/gH/Of4B/zn+Af85/gH/Of4B/zn+Af85/f3/Of39/zn9/f85/f37Nf39+zX9+fs1/fn7Nf35+zH99fcx/fX3Mf319y398fMt/fHzKf3t8yn97fMp/envJf3p7yX95esh/eXrIf3h6x394ecd/d3nGf3Z5xn92eMV/dXjFf3V3xH90d8R/dHfDf3N2w39zdsJ/cnbCf3J1wn9xdcF/cXXBf3F0wH9wdMB/cHTAf29zv39vc79/b3O+f25zvn9ucr5/bnK+f21yvX9tcr1/bXG9f29zvn9vc75/bnO+f25yvn9ucr5/bnK+f25yvn9ucr5/bnK9f25yvX9ucr1/bnK9f25yvX9ucr1/bnK9f25yvX9ucr1/bnK9f25yvn9ucr5/bnK+f25yvn9ucr5/bnK+f25yvn9vc75/b3O+f29zvn9vc79/b3O/f29zv39wc79/cHO/f3B0wH9wdMB/cHTAf3F0wH9xdMB/cXTBf3F1wX9ydcF/cnXBf3J1wn9zdcJ/c3bCf3N2w39zdsN/dHbDf3R2w390d8R/dXfEf3V3xH91d8V/dnjFf3Z4xX92eMV/dnjGf3d4xn93ecZ/d3nGf3h5x394ecd/eHnHf3h6x394esd/eXrIf3l6yH95esh/eXrIf3l6yH95esh/envIf3p7yX96e8l/envJf3p7yX96e8l/envJf3p7yX96e8l/envJf3p7yX96e8l/envIf3p7yH96esh/enrIf3l6yH95esh/eXrIf3l6x395esd/eHrHf3h5x394ecd/eHnGf3d5xn93ecZ/d3jGf3Z4xX92eMV/dnjFf3Z4xX91d8R/dXfEf3V3xH90d8N/dHbDf3R2w39zdsN/c3bCf3N2wn9ydcJ/cnXBf3J1wX9ydcF/cXXBf3F0wH9xdMB/cXTAf3B0wH9wdL9/cHO/f3Bzv39wc79/b3O/f29zv39vc75/cXXBf3F1wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F1wX9xdMF/cXXBf3F1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXCf3J1wn9ydcJ/c3XCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/dHbDf3R2w390dsN/dHbDf3R2w390dsN/dHfDf3R3w390d8N/dHfDf3R3w390d8N/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3w391d8N/dXfDf3R3w390d8N/dHbDf3R2w390dsN/dHbDf3R2w390dsJ/dHbCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/c3bCf3N1wn9zdcJ/c3XCf3J1wn9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3F1wX8=","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgq3mGCAuJpigLmbZIC5m2WAuJtkgLaZYoCyll+AsJNbgKyPVoCnik+AoIJCgJh5PoCQcTeAk3U4gJd5OoCRdDOAmXgsgJFyKoCPcCuAkW8pgI1sJYCXdSmAm3oxgJ18OYCPcjmAlnc6gJt6O4CbeDiApINGgKiFPoCxklaAtJVdgMasgIDFq4CAwql+gMGnfIDApnuAv6d8gL+nfIC/pnqAvaV3gL2iboCoi0qAmHpCgJuATYCki1qAqI5agKqMT4CdfkSAm3xGgJ1+R4CcfUaAnX5HgJ+ATICaekOArYhDgMSeY4DBnWiAu5ZggLSPV4Cuh0qAsYpJgL+fXoDGqn6As5pogKePWYCojk6Ap45NgKiOTYCki0uAm4VUgJ2JXYCznnWAsphegJd6P4CbgUuAnoRPgKOKV4CulmWArZFVgJZ4RYCcgFGAnoFQgJ+DT4Cig0+AoYNRgJ6CU4CcfEWA0KdkgNarcIDOo2OAyJtXgMeaVIDCk02Axp9YgMywg4C6nVOAwKNOgL2qa4C9rX6Ava2BgLqnb4Czm1GApo5LgJN+T4Cpj1KAo4VEgJt8PICZeTqAnoJHgKyTXYCpjE6Amn9KgK2PUYC4ml2Aw6VigMakYoDDo2aAtJVWgJ+DToDOpFuA4rNtgMycUIDDjz2AxpA/gMyXSIDUpVeAspZfgNi4YIC/s4uAuq+NgLOnf4C0p32AurCSgLuylYDCr22At59agIdtNYCceSyAg2QggOu1QX+EZiKAm345gJ+ERIC1ml6AtpxngMKnc4DOsXyA0bJ/gMmqeIC/o26AwKFngL+ZT4DRnUKAwYcpgLd/LYDAhCeA1ZQsgKmAOoDfvWmAtqZzgKyjeYCjmnOA+OGkf/nipn+flHGAp599gKSYbIDh0ZCAo4lSgMudN3+BYid/hmUkf5x5M3+IbCqApo1TgLyicIDBpHCAzJ9ngcuYVoLUoV6CuZFggbikeICsmW+Au5lagLKBLYDinDR/25Urf9mTL3+IXRuA4bJhgKmZaoGWhFGAybSCgKefhYGMiYyBhoKEgerbuYC/rX2AjHlHgH+GhoPMqlKBjXg/hNaeO37rrkB+4aM1fvLDWX+uk1KAx6x6gNm6gYCQazeC1qZTg7GNToSEZDWCw6+AgLWieIDar16Aqn0yg7F3In+0eyd/sXgkf41oMIOQbDCCjYRshKWWYYCOg2eB6enng4SHjoWIjZiFqayyg7qzhYD33IZ/uax7gJN7OYDFmTp/z5g5fsaTOX7MlDh+255If66VVIDHrn+A0riFgIuPmoSfoquEcHeChd6tgYHKtIaAuaV9gMKgXYCLWiGAyJJFfvefOH3uojB++Kszf7yRQYDXwImAm6F2gbbp8IKdoqSCn6Kpg7CxuYN5fYODYnmOgneGhIGGhUl/inksf7SGM37FkDl+yphDfolvOH+cdj1/nIVMgLSec4DGrX+A0NXng7m5uoPO0NODz8W6gsKthYC0on2AtplhgLN8PX/t16t/0oEyfdeRK36rcyF/jGoygKGQZ4CUdU+Auo1bf4xtSn+cbFF9lnRjffLHiH7RslR+wdDcgLueWH/GmEd/76dEfb1vJX3Mdih9qHk9fsikW3+Dbj+AmYFcgKmPZoCwnZuCh3Z9goh3f4KhgWuBrpl1gKaUc4CmjV2A26BIf5ZWGH6zSQx9/noafcJyH37us1V/gm9JgI5ZNX/miFB+kGRIf49oUn+Ub1t/nnVaf96LWH6RWi9+7Lhpfql8OX+QShJ+/HMSffxzEn36dhZ9tXIxfsCcXn+UgF6AootlgJ2BcYGpioWBqYiBgYJkTYGok3KAnY1xgPHDgX/kfi9+oT8HfqM7Bn6oPQZ+s04OfsGNRX+8lV5/+n4ufohMJn+bZkZ/sYRqf6+EbH+VYkN/84dBfpNIG36GPQ9+rE8QfqxNDH6oSgt+oEUJfplDCn6YRAt+3pJPfoRxVYCJc1SAlmA+gLR5WYCxcU6AoGtHgJSBZYCKfGaAg1Atf9BXEH7TVA1+1FIMftlTDH7cVw5+3l4XfuZqIX6LRBl/jEkff4tOJn+QVS5/iVEuf4tNJn+DRBt/83UmfvV1IX7zdh5+3WgXftJeEn7AUg5+vVAOfsRTD37OWRN+920dfqdOGn/fdDN//pFKf4RJIoDmeDR/qlAff/VsIH7+cBx+gDcMf4I2C3+BNQt/iTkMf4s9D3+NQRN/jkMXf5NIGn+HQxl/gkMZf4JEG3+DRBp//n8wfoRAFn+FQRR/hD4Uf4tCE3+GPxB//HAafvJnF370aBh+gzkOf409EH+WQhN/oEkWf7VYH3/DZCl/yGQof8ReI3+0Ux1/o0kYf51GFX+XQRF/jz0Pf5Q/D3+YQxF/mkQTf5lHFn+cSxp/hkAWf4I/Fn/1fC1+ikYYf/R6LH6EQBV/gT8Vf/N2J36KPxJ/hj0Sf4A5EX+QQBF/9Wsffog9EX+DOhF/jEAUf5JDFX+RQRZ/oUsaf5pJG3+yVBx/o0oaf6FKGH+pShd/lUUYf5RCFX+gRhR/hzwTf5dFFH+EPBN/kEMWf41DFn+IQRR/j0QVf5BDFX+IPhR/724lfvVzJX6APRJ/i0ATf4s/En+UQBF/lUERf44+EX+BOBF/hzsRf5A+En+MQBN/iD4Tf5ZDFH+QPxR/ij0Uf5pFFn+gSBZ/mEEUf51EFX+hSBV/jkATf4U7En+BORJ/lkQUf5JDE3+JQBN/iUIUfw==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgrkfyuA2HorgMx0K4DBcCqAuGwrgLJpK4CpZiqAo2MqgJ5hKoCaXyqAl14qgJVdKoCUXSuAk1wrgJFcKoCRWyqAklwqgJVdKoCYXiuAnWErgKJjK4CpZiuAsWkrgLptK4DEcSuAz3YrgNt7K4DkfyuA7YMrgPSGK4D1hyuA74QrgNZrGIGiVBaB/oosgNN4LIC0aiuAnmApgJFaKYCIVymAgVMpgPijUn/unlF/6JtRf+SaUX/imlJ/5JxUf+adVn/nnlZ/7aFWf/ilVn+FVyuAkFsrgJ5iLICyaiyAz3csgPuLLYCdUxeBwmQYgeRyGIGCQA2Cl0kNgpdJDYKFQQ2CjEUNgq5bGIHzhy2AvnArgJ5hKoCNWiqAgVQogPOgT3/lmEx/2ZFKf82KR3/DhEZ/wINGf76DR3+/hUl/wodLf8qNT3/PkFF/3ptWf+2jWX/8qlp/jFstgJ5jLYC5by2A8IcugK5cGIGDQg2CvVwPgv14EIKGPwiDiEAIg81iD4KWUBWBz3YngKZjJoCLViWA+Z9If+2ZRn/ql0Z/8p1If++ZRX/djj9/xoA6f65wM3+fZi5/n2Yvf5tjLX+gaDB/sXQ3f8GAP3/Jh0R/yolGf8+MR3/clEx/6ptNf4VVJ4CdXyaAz3YngJNOFIH3dg+ClkUGhIk9BYS4UweE53YXgZ9gJICJVSKA8phAf9iHOX/MfzR//Zo9f5daIICLURyA4oMsf71wJn+rZiN/yngqf7ZrJH+YWB1/rGQif79wJn/Odyh/3oErf/GOMX/9lzd/6o84f8N6M3+zcTF/v3s4f8+EOn/ojzp/hU8cgKlhH4DKciKA/ngOg99/J4C+cSaAqm4rgI1aJICCTxyAtmcff8dxIX+oYB9/hVQ0f1Nno4LieUd++4xIfspuNn6GTh1/zXgmf61gGX+8ah5/gUkZf5JOIn6YVyp+7Nh+f5teKX+ASBd/pl0bf6xiHn+rZSJ/z3wrf/WSL3+EThiAh1EZgIpWHoCXYSWAsXUvgPmoQoC/dySAj1UYgIFMF4CuYRt/i0sXf+p5Nn69yuyCZ3qZheDr9IObWjN/m182f4FLHH/Leyl/pVwZf7hnHX+GSh1/3YNQfmx8ooN5kIqEl6hqg83ha4HsfTp+zXQgf92EKn+JVByAlFocgJhbGYC7cB+AyH0kgLd0IoCzciWA1ZIxgdqIL3+RVRqA3YApf5lWGX+JRxN/p2Y3frSmioLpyIOD0cx/g8SZSITWh0l+7IIrftZ6LX6UURt+nVYXf8lyLX6RiUmD3uvchJacioTc77GCs8iigq2ocYDAbR9/65U5f6NrK4Dvmzh/glEXf714JIDMgyiAomMdgOyyaoKHWimB6JY8f4lYIoDplzp/klYdf8ZmHn6QdkyBnJt2go99ToPk6puC9cNehNSva4K5aCZ+rWgvfoROJn6iWx5+89FtgMqXRoSaiViExaqAg4mSfIKuo4uC/N+xgaVcHH6QWiV/uoQ9f8SQQH/TmDl/2JUwf6hvIn+WYB9/u5Vbg8eMR4BpjkB8wYNBf6x0NX+sayd+8pIofGuHSnzx6MeA1MmogePhtoDt7LJ/4N6nfohBFH3MaD986Z1vfLhxRnyoeECAqHk+g8S9e4LYwJKCqLOIfZa9cnuGplJ7gXE2fNSXZX2fpGt8nt1xe7fwcHuW4Wx7WYI+fJKCW33vknF+ia5XfHqVR3zAdTV+tWgmfrn7c3tmlEh8jolPfoNzYYC7pol/rrxmfI2nSXt7l0F7jHUyfNtsOnu0f158uWktfJFVJH7AeT5+6Z5XftSneX5025N9b9OCfHb0mnxXmld8iFIcfYhIF3/wv5l/gUETf4RePX20hFN8snhRfquZaX1dgT18hoRhfbJuN36sXRx+1pAqfLD2e3qAWzt/pYt6gK3Nqn5djE58k9Bte4m7YHtsrWV8kbpyfIRfQn6xelJ+w4Zaft6da37ws4F+5LGGfvr83n1Hg1N8doJHfMiDQn2iURZ/q3lVf8CNbH+sWR1/n0MPf6NYLn6MXzR+1sWRfLnRmXzmjll954hFfbVgJH2AQx19jVw1fr2IZn6MaFZ+oex3e4zrjHyJ9Zp8fdqIfG22b3zQ4458zJ5xfvW/kX6OcVp/oIJsf7CUgn+rkYN/nod8f8eqln6PWTt+mU8kfuaCOH/6ooN/95tof/KBN3/4fiJ/s2cwft2OSn7Xllx+5pxtfY9RNH6mYjx+wnhBftWBPX7YiEB+yoRIfp9pOX6GZCx9yalKfK6cRnzMt1h8kXxDffHFfX2ogV1+rotwfd+yjn2hfWh+vo1+fr2If36uamZ+jDo7foQzMX6XRTV+6YJQfvmxln6Iamt/hlxOf/GVSn67Xzl+iVUyf7d+S3+eaj1/vY5gffGsYn6RZzx/lWU1f49hMX+EWS1/6ZxNfsmHRX6qdD1+2JdVfbSBTX2jelB96rKAfLdwY3zhd3F8i1RJfcaTbH3RpH99lXNSfolZRn7qi3Z9gEY5fo5WQH74sIF9vppwfZh8YX2qimV96bN2fY9rRX/NlFB+yZJOfrODSH6mf0t+vJJifcudZX21i1l91aBgfdyjX33co1990JtbfcSTWH3ZpGN91KFkfemxan3wtm59+8F5fdecbn29gmd9y4ZofZZYQn6VU0B+nmxNfp9vUH6QZ0p+hWJJfoZfRX6EWEB+hVhAfo5lQ36kfk9+q4VTfquGU36aeEp+g2dCfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgq+Vx1+ulUdfrRSHH6yUBt+qEsafplDGX6pSxp+rU4bfqVKG36sTht+p0sbfqZLG36iSBl+pkoafqtMGn6rTRp+rk4afqxNG36rTRt+qUsbfqtMGn6tTRp+qEoZfqpLGX6pShl+pkkZfqpMGn6yUBt+wFccfsNZHX7DWh5+wloefrtRHH6wTRt+rEsafqZGGH6sSxl+r00afq5MG36vTh1+q00efqRMIH6lTSB+oUkdfp5FGn6iRhl+pUcYfqlJGn6lSRx+r1Ejfv6men5+jqSGxFwrfrlPHX7DURp+z1UafsVQGX64Shh+vU8bfs5YHn7fYyJ+4GYlfsVXIn7GVx9+vlIafrhSG36sTRx+qEsefqZIGn6fRRp+oEYbfqZJG36uUSN+kKTAhW17koKnTiF+oEUafp5DGH6bPxZ+oEMWfqVFGH6qSh1+ulUmfr1WKH68UB9+w1AafshQGn7ETRl+2VcZfuVdG37uZSN++Gomfo1IJH+asMaF4WQmfsxXHX7GWR1+wlocfrtZIH60yu+ExWItfrxWH36zUyF+oUgdfq1OIH6sTyJ+o0gdfqZKG36jSh5+a36ShJ9GGn6YQhl+oEUZfq1NHX7PbTd+64JHfuN2PH7OWR9+21wefu5lI37jXB9+YWqBhI9BGn+dRht/qVAkf6RRKH+BOBR/2F0dfr1YHX69XiV+6ohLfvOTWn7wi1F+x2Qwfr5XI37AXSt+ip+8g85fKn7KWyd+vFQffqFIHH6gUy1+hz0afrh3UH6mhm5/1K6Rf+nBqH/30Ll/2K2Lf92shn/ZpoN/lF4/f7pQHn6zTyR+ulEgfsVUHn7NVyF+7WsrfuNrLn6TpL6DsJFxf4RvVYCOeWCA2LWPf+W/n3/vw6N/uZV+f4RbRn+hb1l/67mnf4JpYYDbr5d/rIlvf45sVH+DY0p/pIRqf6pxVn+VenqAp42OgLecnoD10bJ/w59+f6uUgYCijHuAspF8f5ByYH+4m4l/t5eCf6SEcH+UdWJ/3p54frZ5WH6bmo2As7y3gJihf4CxmXR/r6+IgJmjg4Kun3KBvJ2If+/Jsn+6rJmAq6uMgMvLpYCIjmmBm39jf9esg36mh21/ypFzf9GwuYDfv8iApZCegeGykH/ryaZ/t6GOgL2lj4CEcmSA+r+QgJJyV4OBZUyD6Kx/gp99YIKegmt/lX1qf/H04H+71Yd/tMGWf96+iH7X6J9/59WMgamYaILatKN/+9bDf4F1ToKVgVKCq6SAgeTwloCHZk9/jmZNfoJrWH/bnHx/vpqWgMursYDHpKeAuYlqf556W3/bx7F/n4lwgNKvjX+6hmSBk3Nag2JxkIVyf56FqK3GhKeKdX+Xhqp/mZvHf8vamH/c1rN+lH1pfYB5SX+rkGeCjnx7gpKBi36mjYR/8qx+gtqphoKngmaBqYl3gPLFwH6DaVt/xJByfqZcO3+cgoB/w6augKiHg4CATTN/sVsrfoiAeH+Zgmh/nIJofu+yloL1wKeDkoFhgpF1ZYOfiHmDxaSQflhdo3/Yw7F9lXx4fXt8gn23rLN8uLC1e/jl1n2Wgod+mp/KfKydyn20oaWAkpWogKmy1X9/gJd/rpWYfriMdn6Qb11+1nVFfp9+b3/9zcB/kndwgNR/U376eTJ9gV5Ffph8c33GwdN89NLhftCwuYGJeXiAn46agYd2eIL+1cN9lIF1fcC3t36Nf3l9cniJfoOFkn7f4tx9jpCSf4N/i399hKF/q7LTf3J1goDW3PF/iouVf6Kno3+doLF/vq6gfo+MjH7nz7d+lYNyf5aEdH+ZhnV/7c6xfvDhxH6ykXN+tp+Ffburon2skXp/8cGcgIZuXoDZtZx/sJWBgMSmkX/m0MB+xLq1f7Crp3+in5h/oZ2Vf5mUjX+2sat/urOvf9DLzH/f2tx/6OLff9/d33/P0Nh/w8PDf8C8un+2raZ/pp6Uf5+Zi3+YkIF/ioBwf4B5a3/Pwql+4d/Jfu7cxX7Vx7t+taedf5WHgIDDqpyAnYyEgJ6NhICxn5iAjIJ/gPLf2H+EgH+A39vYf9bSy3/NxLp/1szEf+PXyn/v5Np/9+/rf/Tq6X/79/5/7ujof+Xh4n98fYKA8enjf+nd03/p2s1/3s3Bf9jHu3/GtaV/rp6Nf5+QgX+hm5N/w7esf9jIvn/o2NJ/g3dygJiLhYCViIKAj4J7gI2Cf4CLgoGAj4mLgIJ5coD16Nx/7t/Rf+3g1H/j0sB/8d7If/fo1n+DfXeA/PLof/zw53+Ae3iA/vLmf/Dj1X/56dh/g3tygP3r3X/24tR/8d7Qf+fRwH/izsB/4dHGf+vbzn/o0b9/9+Xaf/7t43+AeHWA/Onff4V6doCHfXmAiX13gIl9dYCOg3qA/ezbf/bm1n/x3cZ/7NfBf/Pjzn/469l/9ebRf/jp1H/35c5/8t7Ff/TexH/15M5//e7af4R8c4CEfHOA//Dff4J6coD15NN/8N/Of/jl1H/y3cl/7tbBf/rm13/56+F/gXhzgId+eICFfXiA/urbf/zm1X/86tt/hn11gIN7c4CJgXiAh391gIV9dICFfnWAhX10gIN7cYCEfXWAg310gIJ8c4CCe3GAg3pwgIJ5boCDe3CAiH90gIh/doCCe3KAgnpxgIJ6coD+7dx//OnVf/7t3H/97Nx//O3ef/7v4H+AeXKAgHlygIJ7dYCEfXaAhn94gIR9d4CGf3eAhn93gA==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgo1VpaANVaWgDRWloA0VpeANFaYgDRWmIAzVZiAMlSXgDFTloAyVJaAMlSWgDNVl4AzVpmANFebgDVYnYA2Wp6AOFyggDpeooA8YKOAPmOmgD1ho4A8YKGAPF+fgDxenoA8Xp2APF+egDxenYA6XJuAOVqZgDdZl4A2WJaANleWgDVWl4A0VpeAM1WYgDRWmYAyVJiALlCVgC1Ok4AtTpGALU6RgC9Pj4AwUZGAMlOUgDRWmIA2WZyAOFyigDpgqIA+ZK2AQ2u0gEZvuIBKcruAT3i/gFR9woBWf8KAVHu9gE91toBJbq6ARGemgEBioIA7XZuAOVqZgDdYmIA1VpeAOV2kgDpfp4A6X6mAOV+qgDVcqYAyWaaAMVaigDBVnoAwVJuAMlSYgDNWmYA2WZ2AOl2jgD5jq4BEarWAS3PCgFF8zoBZh9yAYpPogG2f84B4q/yAP1mAgXOl8YBhjtmAVH3FgElvtYBDZ6uAPmGkgDlcoIA5XKCAOVyhgDhcooBCbsOAQ3DIgERzzIBFdNCARHPOgD5sxYA7Z76AOmS2gDlisIA6Ya2APGOugD9msoBEbLuAS3XGgFWB1oBjkuyAOlOCgUJdjoFKaZuBVXaogV1+rIFWdaKBRWGNgXKk+oBhjt+AUHrJgEZuu4BBabWAP2aygD5mtIA/aLiAQWy+gFSM9oAsSYCBLUuEgS5MhYEtS4OBUo38gE2F74BLf+KASHnWgEd30IBJeM+ATnzUgFSE34BfkvGAOVOGgUVil4FXdq2Bao3IgYCo5IGQu/OBjLXqgXiczoFZea6BTmydgTtWhoFgku6AUoDZgEp40YBHds+AR3fTgEp93YBPheqAOl+igT1kqoE+Z6+BQGmxgUFqr4E7Y6iBN1ydgTRWk4ExUImBL02DgTFOgYE0UYWBOleMgURjm4FTdbCBaY3LgYux8YFccpOCcIqsgnmVt4JsiauCVGyLgpK89YFwlMuBUXGngUFfk4E4VIiBMk6CgTFNgoEyUIaBNFSOgTdamIFhjc6BYpbhgWWb64Fnnu6BZ5zqgWOV34Fbi9GBVIDCgU93tYFMcquBT3OngVl7rYFlibyBdZvSgYmz74FXbYuCcIejgpasx4LL1uSC6urogtPUw4K6vrCCnJ+Tgt/r7IGlus+Bj6G1gXiKoIFnfpuBY3ubgVd1oYFae6yBXYO9gevh44CEj5uBmKu6gZ+1xoGgtMOBmqy6gZGisYGKm6qBg5OigYCOmYGIkpiBmKCigba7tYHg49SBi4yAgq2rmILUy6yC7c+kguiBOoPMSAeIvoNDg5FvQoPdtHmCrY9kgoxzUYLhuIWBspNvgZF7Y4H62bqA6M+8gOjMvoDkzsaAuLS7gNDg9YB5h5KBgI+bgYGOmYF7iJOBdIGMgXB7h4FqdoCB0OPzgNzq8oB8gYGBlJeQgbe3qYHm48uBkIx6gq6kiYK+o4GCumgwg6dVHYSbazeD7LNrgrORYYKMc1CC4LmDgbSVbYGPd1yB6sqlgMqxm4C6qJyAuKWegLOlpYBtmdmAcKXygDpXgIE7WIKBO1iAgXGn9IBpnOWAYZDVgFyHx4BZgb2AXYK5gGeMwIB1m9CAibHpgFBnhYFlfJuBgpm1ga3B2IH47u2Bl4F0gvHnzoHPz7uBq62fgX+DgoHA0eCApbPEgIiYrIB1iaWAboSkgGJ/q4BmhbWAaY7GgDdWjYA6W5WAO16agDxgnIA8X5qAOVqUgDVVjIAyT4OAXpb2f1yQ7H9gkep/Z5nwfzlTgIBDXoyAUW2egGWDtoCCodWAqMr9gGt5kYF4hJiBaXuOga/P84CSrtGAcIqwgFRslYBFW4OAdaHwf2iV5n9kkuV/YpPsf2Wa+H81UYSASHPCf0t3yn9Mes9/TXzRf0x6z39Idch/RG+/f0Jqtn9AZq5/P2Sqf0JmqX9Gaq5/TXG3f1d+xn9nj9t/fKf1f0xji4Bedp6AcYiwgHuSt4B1jrGAZX2fgFRqjICJsvZ/bpTXf1t+wH9OcLF/R2mqf0NmqH9CZqt/Q2mxf0ZuuX83V5V/OFmYfzlam385W5x/OFqafzZXl380VZN/M1KOfzNRi38zUIl/NVKJfzhVjX89WpN/Q2Kcf01sqX9Zerh/Z4rKf3ic3H+HrOt/kLbzf4+18H+EqOJ/c5bPf2OEvH9VdKt/SWadf0Bdk387V41/OFSKfzZTi382VI1/N1WRf1+U+X5flfx+X5X+fl6V/n5dlP1+XJL6flqQ935ajvN+Wo7xflyP8X5fkfN+Y5b4fjVPgH85U4Z/P1mMf0VhlX9MaZ1/VHGmf1p4rH9efLB/X3ywf1t5q39VcqN/TWmaf0ZhkH8/WYh/OlOCf2ye/H5nmPd+Y5X1fmGT9X5gk/d+WonjflmJ435ZiON+WIfjfliH435XhuJ+V4bhfleG4X5Yh+F+WojiflyL5H5fjuh+Y5LtfmiY8n5tnvl+OlKAfz1VhH8/WId/QluJf0Ndin9EXYp/Q1yJf0Fahn8+V4N/d6f/fnGh+H5sm/J+Z5XsfmOR6X5gjuZ+XYzkflyK435dit9+XInfflyJ3n5cid5+XIneflyJ3n5cid5+XInffl2K335di+B+XozhfmCN435hjuR+Y5DmfmSS6H5mk+l+Z5XrfmiW7H5pl+1+apjufmqY7n5qmO1+aZfsfmmW635olep+ZpPofmWS5n5jkOR+YY7jfmCN4n5fjOF+Xovgfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgqFjaJ+ho+ifomTpX6Klql+i5WnfomTpn6JkqR+h5GjfoeQo36Hj6R+h5CnfoaPp36FjqZ+hI6nfoKNp36DjKZ+iJKofoaQpn6GkKh+hpCofoeRqn6Hkat+hY+qfoWPqH6Hkal+iJKrfoiRqn6HkKh+hY2jfoWNo36IkKZ+iZOofomPoX6Nk6J+kJelfo+VoX6WnKV+7+GVgq+3hYS8x5KEtb+MhIaDWIOan6R+iY+ifoiOpH6GjaV+gomifoOLqH6Ciqd+g42ufoOOs36CjLR+hpG7foqpgIBiimSFlNCZhY3GkYWp8a+E0v3Lf4aPsn6Diql+gYijfn+Fmn6EiZt+jI+efpyepX7CgEOE6rx1go2RlX6z0Ll/coZ6gI2UmX6jrbJ+4fHafoCDlH6BhZh+hImcfoWIn36Giah+gYWnfn+EqX5/hbV+eoa5fneAv351fsh+eIPSfsXTzn+SoPN+wMjQf4GTeIF2gb1+g5SNf2idcISC0JiCg4ihfoeLnH6Ljpd+yqhsgZJmO4SYnJZ+gYiGfnuBgX7r9ft95vD8feLr+n1zd4J+dnqHfnp9jX6DhZR+3PevhPzPhYB/gqZ+gIS0fmmZcISTjl6CZ3HcfmJu5H5fa9Z+Wmfofldl+35XZOZ+W2bZfmFsy35mb7d+WYxrg4TPmIN/hJ5+hIeXfsy7g4GCdFCCipOLfoSNhX58hoF+zuXhfcja232zxs19v9Hffcrc8X3N3/x9b3aHfnZ6iX673bCBin5Ug3p9on6q8sGBvtKhgV9s+n4pMY9/BBe9gwohx4EeLqt/EznbghU5+4EOIIOBECOXgVFl2H5bacB+anawfoF3UoKGjpp+6tmQgvf3vX+dtI9+fZVffmaBfH6o5u59j9H3fUNmgX5GaIV+isL3fYet132kwed9xdXyfW91hH6akmaCucPMfoS4mYF+jK1/JDzrfwkdq4ITH8V/LE23fyA2zn8UH9p/GCO9fzRC5341QuN+DBuOgQgTroJUZtt+gIFdgZOqsH615rx/u/bYfmuMa36P61t9YpyJfpf1uH1hlo1+aqrIfmyx2n5vtN9+aKjMflqOtn5IaYV+lK/QffXyvH+gm3CBeJOGgBEeloAXPNSACxKDgA0WpIA2W+l/LkrsfyEx7n8nOet/JjS+fyUzy38uU89/KTbjfh8wmX9MbKV/eJqef4Ogm39agH2CYIGDfmSReH5VhWh+a6iofkdviH9BaYh/P2iKf0Jrj39RhXp+mO/XfVqTkX5CZYB+U36UfrnftH9VhvR/GCezfylFsX8sOcd/KDrXfzRWjH8vSKB/MEaFfjhIiH5LYtJ+TGDNfjVanX8vQrh+KD2Of0xpkn+s4Nt+iMS4fbO0cHyVnY19cpyffYS6sX1ifJF+jcX8fnqq3H6BuPJ+RGOAf0Bfgn9bhqN+VXSefq3O93y5xLl9j7KDfWBzg31bd7Z9WJL5fShBjn4vSc1+YJb6fmeq6302P7t+Sk/lfmFzrX17kPx9SICxfj5bon09X4F9eLHofZLU4X3r3KB+mpNrf7SLYn6kiGB+xpFlfci2onwST5F9HF6xfShNgH0TVMJ9GFWrfa1vWH2CdHl9iWVUfvHYun6moZF/d2qDf6eG937Xuex9mKm9fBxclH1aw/B8Ua3PfDDA13wvyul8XbKufEugqXxYtuJ8iHVgfYpran6pfnJ+1MCSfpmPb3+Zjmt/7sSNfsGTan6LYUt+pGtefZiFiX3ayuR889LXfIlzfH3ZnIx9qHldftuwin711rB+jIJwf7Ork3+QhIR/aVeQf72K5H68ich+rpKxfuiowH3PlZx9yr26fdbKzH3fqZl9lHFpfrWPmH64h6F+xZKcfvbNvn6MfWh/uqyFf52RbX+Sf11//9Wafs6Ya37EfFh+5LaKfp5mTH7Rq4F+s4Nlfrh8W37eroJ+/teofop+aX+gl4F/opeEf5mKf3/0u9V+emKif29etn+2iPZ+uIbRftGu4361hrl+wpLBftepzX7Jk7N+2KnwfnpoqH/4wL5+inNkf5ODbH+9sYh/va+Cf5uNaH+Uh2F//tKXfoRvT3+PgFx/hXNPf4t9VX+DcFB/3pJpfot8Wn+QhGN/mI1xf7+ykH+Zj35/oJaHf6SclH+VjJd/bVmif2VYz399cqt/1aLjfmFIjX/Mlvl+4qjhfvrS/X7tv/J+8MP0fpeOhn+sn4h/pZl9f6WZe3+lmnl/r591f5B/X3+PfVt/lYZff5SEWX+RgVJ/jn9Uf5GCW3+Pell/+b2OfpB/Yn+1p4R/qJyBf46Fc3+Tin5/rKGPf6GYkX+Tio1/i3yJf+iu137bms5+a02Hf9KV1X7Wlap+5aCofoZvaX+bi3t/oJaEf6CWg3+flHx/kHtgf5SBY3+ZiWZ/m45rf5uOaX+ZjGl/m45of6WXbn+3p3p/vK1/f7irf3+wonl/kn9ef414Xn+EcV1/+9e7fvXUwn730cJ++cu+fvS8rn72uKN+g2dWf4dyWX+JeVp/i3tbf4Z0Vn+BbVN/iHBYf5B2Wn+LcVd/hm9af4hyXH+WiGR/lYhif5SJZH+WimN/l4tkf5mLZH+Yi2V/nY9qf6CSbH+djmh/oJBpf6CTbX+cj2l/oZNqf5+RaX+bjWV/m41mf56Ran+ZjGV/mIpif5aHYX+RhV5/lYhff5WIYH+WiGF/lohgf5OFX3+Qgl5/lYdgf5SFXn+XiWV/moxofw==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgowUZF/L1CQfy9Pj38tTo5/LE2NfyxOj38rTY5/K02OfyxNjn8uT5B/MFGTfzFTlH8yVJZ/MFSXfzBWnH8zWZ9/NVuffzxhpH8/ZKh/QWaqf0BlqX8+Y6Z/O2GmfzldoX84XJ9/N1uffzRXmX8wVJd/L1OYfyxPkX8sTpB/L1CRfyhMj38nS45/J0uPfylNj38lSYx/JUmMfyZJjH8mS45/J0yOfyhOkX8qUZV/LFSafy9YoH8yXad/OWWxfzxpt38+br5/PnHCfz5xxH89ccR/PG7Cfzpsvn84abh/NmWzfzNhrX8yXqd/MVujfzJaoX8uVJh/LFKVfytQk38oTI5/J1KefyZRnn8mUp9/JlKgfyVRnn8lUJt/JlCcfyVPmX8mUJp/J1KdfypWon8vXat/M2O1fzlswX9Ge9R/SIPif0yN8X9Rlv5/Kk2DgCpNg4ApS4CATY/1f0eG6H9Ae9d/O3HIfzVnun8xYbF/MF6rfzFcp38vWaN/KlSefylTnn8tYb5/LWLCfyxiwX8rYb5/Kl+8fypeu38rXrp/Kly1fylasX8rXLJ/MGK6fzdsyX8/eNp/RoTpfylLgYAuVpGANmOlgD5wtoBCdr6AQna+gD5wtoA5Z6qAMl2cgCtQioBIivJ/P3nbfzhvzH82asV/NWfAfzRlu38uYLZ/LWC5fzV26n82evR/NXnxfzV37n8zdep/MnPmfzFx438wbdl/MGrRfzFqzn82cNZ/P3/rfyRHgYAqUY2ANGCigD9zvYBPjeKAMFWEgTdekIE3XpGBMlaGgVWW7oBHgNGAN2eugCxUk4AkSIGAP4Dsfzt44n84c9t/OnXbfzZw2H8zcN5/I1CZgCVToIAlVKKAJVShgCNRnoAiT5mAIEuSgB9IjIAfRYWAIESBgCNIhYAoUJCAL1yfgDprtIBHgtOALlKBgT1qn4FSiMaBbantgXWy9oFaktKBRHOsgTNbjIFNjeOAO2+7gC9coYAoUZGAJEqIgCJHhYAkSomAI0qLgCJLkIA8fNiAP4LigEKF5YBChOSAPoDggDp61YA3csmANW2/gDRpt4A0Zq+AN2qygD92wIBKhtOAW5/ygDlikYFNgLeBZ6bkgUpwk4LE3/KC98KbiFh/o4JztvmBVIvFgT5pm4FdpPuASojYgD11wIA1abGAMmavgDVsuoA1bsGAN3TLgFFogoFYc4uBV3GJgVBqhIGPxv6Ag7XrgHqn2YB2oNGAdZ7NgHifyYCErNGAlL3hgKva+4Bng5KBgKGzganT54FthpCCk662guT28oKIjoeDp8LKgneSnYK35fqBhazAgWSFmoFSboSBhrjkgHCfzIBmmMuAbqPZgHuz7ICJvvWAiKvSgJa/4oCSu92Aha7UgHegy4Bsk7uAZYatgGKBpoBhgKOAZIGhgG+NqYB7m7aAj7PLgK3Y7YBqhJCBja26gbbb6IF6jpOCvsvFgu305IKKn6OCx/D+gZm9y4FwjZuBqNr6gIm11oBwl7mAXYKkgFV8o4Bbha+AZpK+gHObxoBJj/N/TZb+fyhMgIAnTICASpP7f0aM739Cg+F/P33Xfz55zn8+dsZ/Q3vJf0yI2H9Ym+9/NluIgERxpIBbk82APF+AgVZ/pIFqeYOCvcS+gmWPtYFDaIuBY5/dgEl5roA3X46AWJ30f0mH2n9Aecl/PHXHfz980n9AgNt/Q4blfyNLjH8lTpJ/Jk+TfyVPkn8jTI9/IkqLfyFHhX8/iP9+P4T1fkGD735GifZ+KEyEfy5Wkn84ZaR/RXrAf1mZ6n87YY+AUH6xgISz5ICjz/yAW4q/gEFqmoBip/x/SoPOfzlpq38uV5R/J02Gf0aM+35Dh/V+RYr7fiJFgH8iR4V/MGS/fjBnxH4xZ8V+MGbEfi9lwX4uYr1+LWC4fixds34sXK5+Ll2ufjJitH44bMF+QXnSfkyK6X4uUYV/OGKbf0Z3t39akdZ/dK71f3y1/H9imuB/TH/Bfz1qpn8xV41/TpDyfkJ81n45bsR+NGa5fjJitH4xYbN+MGC0fi9huH4mTpR+Jk+VfiZPln4mTpV+JU6UfiVNkn4lTJB+JUuOfiVMjX4nTY9+KlGUfi5YnX40Yah+PGy4fkZ7zH5SjeR+MFGAfzhcjn8/ZZh/QWeZfztfkX8zVYV/VpXvfkmC1n4+cb9+NmStfjBboX4tVZl+K1KUfilPkX4oTpB+J06RfkWI+n1EiPp9RIf6fUOH+n1Dhvl9Q4b4fUSG931Fh/d9Ron5fUmN/X0nSYN+Kk6Jfi5UkH4zW5p+OWOmfj9tsn5Gd79+TH/KflCF0X5RhtJ+TYHNfkh6xH5Bcbh+OmerfjRen34wV5V+LFGNfilMh34nSYJ+JkeAfkiL/H1Gifp9RYLofUSB531Eged9Q4DmfUOA5n1EgOZ9RIHnfUaD6X1Ihex9SonwfU2N9n1Rkv19KkyDfi1QiH4wVI1+M1iTfjVcl343X5t+OGGefjhhnn44YJ1+Nl2ZfjRalX4xVpB+LlKLfixOhX4qS4F+UJH7fU2M9X1KifB9SIbtfUaE6n1Lh+t9S4fqfUqH6n1Khup9SobqfUqH6n1Lh+t9TIjsfU2K7n1Oi/B9T43yfVCO9H1Rkfd9U5P6fVWV/X0rS4B+K0yAfixNgX4sTYJ+LE2CfixNgn4sTYF+K0yAfitMgH5Ulfx9UpL5fVGQ9n1PjvR9TozxfU2L731Mie19TInsfQ=="];var Ox=Pp.map((i,e)=>qd(e,Uint8Array.from(atob(i),t=>t.charCodeAt(0)).buffer)),As=Ox.map(({data:i,width:e,height:t})=>{let n=new ni(i,e,t,Tn,Ct);return n.mapping=fa,n.colorSpace=os,n.minFilter=n.magFilter=Dt,n.flipY=!0,n.needsUpdate=!0,n.userData.keep=!0,n}),yf=new Map;function Up(i,e){if(yf.has(i))return yf.get(i);let t=fetch("sky-"+i+".bin").then(n=>{if(!n.ok)throw Error("missing environment");return n.arrayBuffer()}).then(n=>Fp(i,n,!0)).then(n=>{let s=As[i];s.dispose(),s.image=n,s.needsUpdate=!0,e()}).catch(()=>yf.delete(i));return yf.set(i,t),t}var Wl=[],ya={value:null},zl={value:0};function Dp(i,e,t,n){Wl.length||(Wl=[...As.slice(2,5),As[6]].map(r=>{let o=r;return o.mapping=to,o.wrapS=Vn,o.generateMipmaps=!0,o.minFilter=An,o}));let s=i.material;s.color.set(990756),s.metalness=.15,s.roughness=.16,s.emissive.set(0),s.emissiveIntensity=0,s.customProgramCacheKey=()=>"shop-glazing",s.onBeforeCompile=r=>{Object.assign(r.uniforms,{lobby:{value:Wl[[3,4,5,16,17,20].includes(e)?3:0]},suite:{value:Wl[1]},studio:{value:Wl[2]},storeProjection:wd,storeImage:Gl,storeParams:kl,cityImage:ya,cityReady:zl,probeY:{value:t*.42},lit:{value:+n},occupancy:{value:{warmglass:1,lightglass:.58,glass:.42,darkglass:.227}[s.name]??.12},entryCenter:{value:e===3?16:0},isShop:{value:[3,4,5,16,17,20].includes(e)?2:1}});let o=`varying vec3 panelP,wallN; varying vec4 aperture;
`;r.vertexShader=o+`attribute vec4 edgeData;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   panelP=position;wallN=normal;aperture=edgeData;`),r.fragmentShader=o+`
  uniform sampler2D lobby,suite,studio,storeImage;
  uniform mat4 storeProjection;
  uniform vec2 storeParams;
  uniform samplerCube cityImage;
  uniform float cityReady,probeY,occupancy,lit,isShop,entryCenter;
  float sampleHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  vec3 panorama(vec3 unitRay,float source,float angle) {
    vec2 hitUV=vec2(atan(unitRay.z,unitRay.x)*.15915494+.5+angle,asin(clamp(unitRay.y,-1.,1.))*.31830989+.5);
    vec3 a;
    if(source<.5)a=texture2D(lobby,hitUV).rgb*mix(.58,1.52,step(1.5,isShop));
    else if(source<1.5)a=texture2D(suite,hitUV).rgb*.74;
    else a=texture2D(studio,hitUV).rgb*.57;
    return a/(.95+a*.24);
  }
  `+r.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 N=normalize(wallN);
  vec3 V=normalize(cameraPosition-panelP);
  if(abs(N.y)<.87){
   vec3 U=normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,U);
   vec2 wh=aperture.zw;
   bool box=min(wh.x,wh.y)>.26;
   vec2 p=vec2(dot(panelP,U),dot(panelP,B));
   vec2 part=box?aperture.xy:p;
   vec2 repeatRoom=box?max(vec2(1.),floor(wh/vec2(5.5,4.5)+.19)):vec2(1.);
   vec2 bay=box?wh/repeatRoom:vec2(3.05,3.65);
   vec2 offset=box?aperture.xy+wh*.5:part;
   vec2 center=(fract(offset/bay)-.5)*bay;
   vec2 cell=floor((p-center)*8.+.5);
   float key=sampleHash(vec3(cell,dot(N,vec3(3.,5.,7.))));
   float random=fract(key*19.04);
   float base=1.-smoothstep(4.4,6.1,p.y-center.y);
   vec2 paneCenter=center;
   vec2 paneSize=bay;
   float storefront=step(.5,base);
   float across=p.x-(N.z>.71?entryCenter:0.);
   float roomId=floor((across+6.8)/13.6);
   if(storefront>.5){
    center=vec2(across-roomId*13.6,p.y-2.14);
    bay=vec2(13.6,4.3);
   }
   vec3 v=vec3(-dot(V,U),-dot(V,B),max(.025,dot(N,V)));
   vec3 span=vec3(max(bay.x*1.22,3.6),max(3.17,bay.y+.53),4.32+2.*random);
   if(storefront>.5)span=vec3(14.25,5.2,9.24);
   vec3 entry=vec3(center.x,center.y-span.y*.03,-span.z*.499);
   vec3 distances=(mix(-.5*span,.5*span,step(vec3(0.),v))-entry)/(v+vec3(1e-6));
   vec3 ray=normalize(entry+v*min(distances.x,min(distances.y,distances.z)));
   float source=base>.5?(isShop>.5?0.:1.):(key<.51?1.:2.);
   vec3 inside=panorama(ray,source,storefront>.5?.273+roomId*.227:random);
   float suiteKey=sampleHash(vec3(floor(p.x/10.1),floor(p.y/3.61),dot(N,vec3(9.,1.5,8.))));
   float on=step(.708-.409*occupancy,suiteKey*.52+key*.48);
   float emission=mix(.079+.047*random,mix(.005,.47+random*1.36,on),lit);
   emission=mix(emission,mix(.105,.855+isShop*.161,lit),base);
   inside*=emission*mix(vec3(.56,.767,1.),vec3(1.27,.772,.391),clamp(suiteKey*.81+base,0.,1.));
   // Slatted blinds stop at a different height in each upper opening.
   float blind=(1.-base)*step(.57,random)*step(.53-fract(key*33.8)*.92,center.y/bay.y);
   float slat=mix(.43+.57*smoothstep(.06,.54,fract(center.y*24.)),.82,smoothstep(.012,.052,fwidth(center.y)));
   inside=mix(inside,vec3(.38,.332,.27)*emission*slat,blind*.95);
   float rim=min(paneSize.x*.5-abs(paneCenter.x),paneSize.y*.5-abs(paneCenter.y));
   if(box)inside*=.42+.58*smoothstep(.01,.128,rim);
   vec3 outward=normalize(N+.008*U*sin(p.x*2.1+key*4.)+.008*B*sin(p.y*1.8+key*11.)+.006*U*(key-.5));
   vec3 rayR=reflect(-V,outward);
   float projectedD=min(130.,42./max(.28,dot(N,rayR)));
   if(rayR.y<-.005)projectedD=min(projectedD,(panelP.y+.26)/(-rayR.y));
   vec3 lookup=panelP+projectedD*rayR-vec3(0.,probeY,0.);
   vec3 outside=textureLod(cityImage,lookup,clamp(log2(max(length(cameraPosition-panelP)*.022,1.)),0.,3.4)+.26).rgb;
   if(storeParams.y>.002&&N.z>.985&&panelP.y<8.){
    float offsetZ=storeParams.x-panelP.z;
    vec4 projected=storeProjection*vec4(panelP+vec3(0.,0.,offsetZ),1.);
    vec2 uvFace=projected.xy/projected.w;
    float frame=1.-smoothstep(.443,.498,max(abs(uvFace.x-.5),abs(uvFace.y-.5)));
    float blend=frame*storeParams.y*(1.-smoothstep(.45,5.75,abs(offsetZ)))*(1.-smoothstep(5.2,8.,panelP.y));
    vec2 grain=vec2(sin(p.x*3.0+key),cos(p.y*3.7+key))*.0013;
    outside=mix(outside,texture2D(storeImage,uvFace+grain).rgb,blend);
    inside*=1.-.36*blend;
   }
   float f=mix(.47,.205,lit)+.51*pow(1.-clamp(dot(N,V),0.,1.),4.);
   vec3 reflected=mix(outgoingLight,min(outside,vec3(4.3))*vec3(.79,.95,1.07)*f+.24*totalSpecular,cityReady);
   reflected+=vec3(.013,.025,.051)*smoothstep(-.42,.33,rayR.y)*(1.-.4*lit);
   outgoingLight=reflected+(1.-f)*inside+vec3(.004,.006,.014);
   if(box)outgoingLight*=.32+.68*smoothstep(.003,.035,rim);
  }
  #include <opaque_fragment>`)}}var Ts={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Yl=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Mf=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Er(Ts),this.copyPass.material.blending=Mn,this.clock=new wl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Yl!==void 0&&(o instanceof Yl?n=!0:o instanceof Mf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bf=class extends Kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Xl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ue},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Le},cameraProjectionMatrixInverse:{value:new Le},cameraWorldMatrix:{value:new Le},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Zl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Af={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function qp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Vx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new z(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ni(s,e,e);return r.wrapS=Vn,r.wrapT=Vn,r.needsUpdate=!0,r}function Vx(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Kl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ld(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ue},cameraProjectionMatrixInverse:{value:new Le},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ld(i,e,t){let n=Gx(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Gx(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new z(Math.cos(r),Math.sin(r),o))}return n}var Tf=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,u=c-f,d=l-f,g=e-u,x=t-d,m,p;g>x?(m=1,p=0):(m=0,p=1);let A=g-m+h,v=x-p+h,_=g-1+2*h,w=x-1+2*h,T=c&255,C=l&255,E=this.perm[T+this.perm[C]]%12,b=this.perm[T+m+this.perm[C+p]]%12,S=this.perm[T+1+this.perm[C+1]]%12,B=.5-g*g-x*x;B<0?n=0:(B*=B,n=B*B*this._dot(this.grad3[E],g,x));let N=.5-A*A-v*v;N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[b],A,v));let R=.5-_*_-w*w;return R<0?r=0:(R*=R,r=R*R*this._dot(this.grad3[S],_,w)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),u=Math.floor(n+l),d=1/6,g=(h+f+u)*d,x=h-g,m=f-g,p=u-g,A=e-x,v=t-m,_=n-p,w,T,C,E,b,S;A>=v?v>=_?(w=1,T=0,C=0,E=1,b=1,S=0):A>=_?(w=1,T=0,C=0,E=1,b=0,S=1):(w=0,T=0,C=1,E=1,b=0,S=1):v<_?(w=0,T=0,C=1,E=0,b=1,S=1):A<_?(w=0,T=1,C=0,E=0,b=1,S=1):(w=0,T=1,C=0,E=1,b=1,S=0);let B=A-w+d,N=v-T+d,R=_-C+d,V=A-E+2*d,W=v-b+2*d,L=_-S+2*d,P=A-1+3*d,q=v-1+3*d,F=_-1+3*d,M=h&255,I=f&255,y=u&255,D=this.perm[M+this.perm[I+this.perm[y]]]%12,k=this.perm[M+w+this.perm[I+T+this.perm[y+C]]]%12,X=this.perm[M+E+this.perm[I+b+this.perm[y+S]]]%12,Y=this.perm[M+1+this.perm[I+1+this.perm[y+1]]]%12,K=.6-A*A-v*v-_*_;K<0?s=0:(K*=K,s=K*K*this._dot3(this.grad3[D],A,v,_));let he=.6-B*B-N*N-R*R;he<0?r=0:(he*=he,r=he*he*this._dot3(this.grad3[k],B,N,R));let re=.6-V*V-W*W-L*L;re<0?o=0:(re*=re,o=re*re*this._dot3(this.grad3[X],V,W,L));let oe=.6-P*P-q*q-F*F;return oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[Y],P,q,F)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,u,d,g,x=(e+t+n+s)*c,m=Math.floor(e+x),p=Math.floor(t+x),A=Math.floor(n+x),v=Math.floor(s+x),_=(m+p+A+v)*l,w=m-_,T=p-_,C=A-_,E=v-_,b=e-w,S=t-T,B=n-C,N=s-E,R=b>S?32:0,V=b>B?16:0,W=S>B?8:0,L=b>N?4:0,P=S>N?2:0,q=B>N?1:0,F=R+V+W+L+P+q,M=o[F][0]>=3?1:0,I=o[F][1]>=3?1:0,y=o[F][2]>=3?1:0,D=o[F][3]>=3?1:0,k=o[F][0]>=2?1:0,X=o[F][1]>=2?1:0,Y=o[F][2]>=2?1:0,K=o[F][3]>=2?1:0,he=o[F][0]>=1?1:0,re=o[F][1]>=1?1:0,oe=o[F][2]>=1?1:0,ie=o[F][3]>=1?1:0,fe=b-M+l,G=S-I+l,$=B-y+l,te=N-D+l,ee=b-k+2*l,se=S-X+2*l,me=B-Y+2*l,ge=N-K+2*l,ve=b-he+3*l,Ue=S-re+3*l,ke=B-oe+3*l,H=N-ie+3*l,U=b-1+4*l,J=S-1+4*l,le=B-1+4*l,de=N-1+4*l,ne=m&255,Re=p&255,xe=A&255,Te=v&255,Fe=a[ne+a[Re+a[xe+a[Te]]]]%32,_e=a[ne+M+a[Re+I+a[xe+y+a[Te+D]]]]%32,we=a[ne+k+a[Re+X+a[xe+Y+a[Te+K]]]]%32,ze=a[ne+he+a[Re+re+a[xe+oe+a[Te+ie]]]]%32,Oe=a[ne+1+a[Re+1+a[xe+1+a[Te+1]]]]%32,Ae=.6-b*b-S*S-B*B-N*N;Ae<0?h=0:(Ae*=Ae,h=Ae*Ae*this._dot4(r[Fe],b,S,B,N));let Xe=.6-fe*fe-G*G-$*$-te*te;Xe<0?f=0:(Xe*=Xe,f=Xe*Xe*this._dot4(r[_e],fe,G,$,te));let Z=.6-ee*ee-se*se-me*me-ge*ge;Z<0?u=0:(Z*=Z,u=Z*Z*this._dot4(r[we],ee,se,me,ge));let ye=.6-ve*ve-Ue*Ue-ke*ke-H*H;ye<0?d=0:(ye*=ye,d=ye*ye*this._dot4(r[ze],ve,Ue,ke,H));let be=.6-U*U-J*J-le*le-de*de;return be<0?g=0:(be*=be,g=be*be*this._dot4(r[Oe],U,J,le,de)),27*(h+f+u+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Jl=class i extends Kn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=qp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Qt(this.width,this.height,{type:Ct}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},Xl.defines),uniforms:ui.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,blending:Mn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _l,this.normalMaterial.blending=Mn,this.pdMaterial=new At({defines:Object.assign({},Kl.defines),uniforms:ui.clone(Kl.uniforms),vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},Zl.defines),uniforms:ui.clone(Zl.uniforms),vertexShader:Zl.vertexShader,fragmentShader:Zl.fragmentShader,blending:Mn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:ui.clone(Ts.uniforms),vertexShader:Ts.vertexShader,fragmentShader:Ts.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Fl,blendDst:eo,blendEquation:Di,blendSrcAlpha:Bl,blendDstAlpha:eo,blendEquationAlpha:Di}),this.blendMaterial=new At({uniforms:ui.clone(Af.uniforms),vertexShader:Af.vertexShader,fragmentShader:Af.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:hh,blendSrc:Fl,blendDst:eo,blendEquation:Di,blendSrcAlpha:Bl,blendDstAlpha:eo,blendEquationAlpha:Di}),this._fsQuad=new Ki(null),this._originalClearColor=new Pe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Zr,this.depthTexture.format=Tr,this.depthTexture.type=Ar,this.normalRenderTarget=new Qt(this.width,this.height,{minFilter:yn,magFilter:yn,type:Ct,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ld(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Tf,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new ni(s,e,e,Tn,Vi);return r.wrapS=Vn,r.wrapT=Vn,r.needsUpdate=!0,r}};Jl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var wf=class extends Kn{constructor(){super(),this.uniforms=ui.clone(jl.uniforms),this.material=new xl({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new Ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ma=class i extends Kn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,o,{type:Ct}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Qt(r,o,{type:Ct});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Qt(r,o,{type:Ct});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Lp;this.highPassUniforms=ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ui.clone(Ts.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Ts.vertexShader,fragmentShader:Ts.fragmentShader,blending:Il,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new ls,this._fsQuad=new Ki(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new At({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ma.BlurDirectionX=new ue(1,0);Ma.BlurDirectionY=new ue(0,1);var Np={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ue(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Cf={},Op=Object.fromEntries(["asphalt_01","beige_wall_002","concrete_wall_005"].flatMap(i=>["diff","rough","nor_gl"].map(e=>[i+"_"+e,i+"_"+e+".jpg"]))),kx=new bl;function Vp(i){for(let e of Object.keys(Op)){let t=kx.load(Op[e],i);t.wrapS=t.wrapT=Vn,t.anisotropy=8,t.userData.keep=!0,Cf[e]=t}}function Hx(i,e,t=1){let n=i.attributes.position,s=i.attributes.normal,r=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){let a=n.getX(o),c=n.getY(o),l=n.getZ(o),h=s.getX(o),f=s.getY(o),u=s.getZ(o),d=Math.abs(f)>.72;r[o*2]=(d?a:a*u-l*h)/e,r[o*2+1]=(d?-l:c)*t/e}i.setAttribute("uv",new Yt(r,2))}function Sa(i,e,t,n,s,r=1){let o=i.material;Hx(i.geometry,t,r),o.map=Cf[e+"_diff"],o.roughnessMap=Cf[e+"_rough"],o.normalMap=Cf[e+"_nor_gl"],o.normalScale.setScalar(n),o.color.multiplyScalar(s)}function Gp(i,e,t,n){let s=i.userData.size;for(let r of i.children){let o=r.material;if(o.name.includes("glass")){Dp(r,t,s.y,n);continue}o.name==="roof"?(Sa(r,"concrete_wall_005",6.7,.78,1.54),o.roughness=1.04):o.metalness<.1&&!o.emissiveIntensity&&(t===19&&["Finish_111519","Finish_181d23","Finish_242930"].includes(o.name)?Sa(r,"beige_wall_002",3.4,.141,1.21,2.1):t===8||t===18?Sa(r,"beige_wall_002",3.8,.31,1.27,3.25):(Sa(r,"beige_wall_002",4.5,.65,1.27,3.75),o.roughness=.93)),Ip(r,t,n,s)}e.traverse(r=>{let o=r.material;if(!o)return;let a=o.name==="Finish_726e69";(a||o.name==="Finish_b5a596")&&(a?(Sa(r,"asphalt_01",4.85,1.08,.88),o.roughness=.81):(Sa(r,"concrete_wall_005",3.95,.67,1.2),o.roughness=.94),r.userData.streetFinish=!0,o.customProgramCacheKey=()=>a?"bitumen":"cement",o.onBeforeCompile=c=>{c.uniforms.mirrorPlane=Cr.matrix,c.uniforms.roadView=Cr.roadView,c.uniforms.water=Cr.wet,c.uniforms.plotSize={value:[s.x*.5,s.z*.5,+n,+a]},c.vertexShader=`varying vec3 streetP;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
streetP=position;`),c.fragmentShader=Sp+`uniform vec4 plotSize;varying vec3 streetP;
`+c.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 uvM=mat2(.221,.154,-.154,.221)*vMapUv;
      vec3 mottling=texture2D(map,uvM).rgb;
      diffuseColor.rgb*=mix(vec3(.48),vec3(1.66),mottling);
      vec2 at=abs(streetP.xz)-plotSize.xy;
      float meters=max(at.x,at.y);
      float track=abs(fract((meters-7.4)/3.12)-.50);
      float rubbed=plotSize.w*(1.-smoothstep(.03,.136,abs(track-.244)))*(1.-smoothstep(4.,10.,min(at.x,at.y)));
      diffuseColor.rgb*=1.-.138*rubbed;
      diffuseColor.rgb*=.55+.45*smoothstep(-1.,1.8,meters);
      diffuseColor.rgb*=1.-.32*exp(-4.*abs(meters-6.17));
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.073-rubbed*.081,.31,.93);
    `).replace("#include <opaque_fragment>",`
      if(plotSize.z>.5 && plotSize.w<.5 && meters<6.){
       float v = at.x>at.y?streetP.z:streetP.x;
       float lobe=.62+.38*cos(v*2.1);
       float power=exp(-abs(meters-.9)*.51);
       outgoingLight+=vec3(1.,.558,.238)*power*lobe*.228;
      }
      if(plotSize.z>.5){
       vec2 nearLane=vec2(abs(streetP.x)-plotSize.x-2.1,streetP.z-plotSize.y-8.88);
       nearLane.x=mod(nearLane.x+11.56,23.11)-11.56;
       vec2 roadPool=nearLane*vec2(.233,.197);
       float bright=exp(-dot(roadPool,roadPool));
       float curb=exp(-abs(at.y-3.6)*.37);
       float window=pow(max(.0,cos(streetP.x*1.675)),4.);
       vec3 practical=vec3(.99,.639,.259)*bright*(.36+.4*plotSize.w);
       practical+=vec3(.61,.366,.151)*curb*(.053+.165*window);
       outgoingLight+=practical*(.57+.66*texture2D(map,vMapUv).r);
      }
      ${bp}
      #include <opaque_fragment>`)})})}function kp(i,e,t){if(!i.extensions.has("EXT_color_buffer_float"))return null;let n=new Sf(i);n.setPixelRatio(1);let s=new bf(e,t),r=new Jl(e,t,512,512);r.updateGtaoMaterial({radius:2.35,distanceExponent:1.86,thickness:1.48,distanceFallOff:1,scale:1.51,samples:16}),r.blendIntensity=.91;let o=matchMedia("(pointer: coarse)").matches,a=location.search.includes("studio"),c=r.setSize.bind(r);r.setSize=(L,P)=>{let q=a?1:o?.55:.73;c(Math.max(1,Math.round(L*q)),Math.max(1,Math.round(P*q))),r.normalRenderTarget.setSize(L,P)};let l=r.render.bind(r);r.render=(...L)=>{let P=[];e.traverseVisible(q=>{(q.userData.skipAO||q.material?.transparent||q.name==="Horizon")&&P.push(q)});for(let q of P)q.visible=!1;try{l(...L)}finally{for(let q of P)q.visible=!0}};let h=new Ma(new ue(512,512),.16,.36,1);h.highPassUniforms.smoothWidth.value=.39;let f=Dd(i,e,t,r),u=new Er(Np);Ep(u);let d=Cp(r.depthTexture);d.uniforms.rangeBuffer.value=r.depthTexture,n.addPass(s),n.addPass(r),n.addPass(f),n.addPass(h),n.addPass(d),n.addPass(new wf),n.addPass(u);let g=0,x=!1,m=40,p=0,A=0,v,_=!0,w=0,T=0,C=0,E=1,b=0,S=null,B=0,N=0,R=0,V=[];function W(L){if(a)return;let P=performance.now(),q=P-b;if(b=P,S!==v||q>450||q<5){V.length=0,S=v,B=0;return}if(V.push(q),V.length<14)return;V.sort((y,D)=>y-D);let F=V[7],M=V[12];V.length=0,B=F<35&&M<40?B+1:0;let I=F>53?Math.max(.68,E-.16):F>41&&M>52?Math.max(.68,E-.08):B>=8?Math.min(1,E+.08):E;Math.abs(I-E)>.005&&(B=0,E=I,L.resize(T,C))}return{moon(L){x=L},ground(L,P,q){v=L,_=P!==4&&P!==19,w=q},lens(L,P){m=Math.max(1,L),p=P},prepare(){if(a)return;let L=0;if(e.traverseVisible(q=>{q.isPointLight&&L++}),this.lastLights===L)return;this.lastLights=L;let P=i.getRenderTarget();try{i.setRenderTarget(n.readBuffer),i.compile(e,t)}finally{i.setRenderTarget(P)}},present(L,P=!1){f.invalidate();let q=performance.now();(!P||!w||!_)&&(Cr.wet.value=0),P?v&&_&&q-g>=150&&(Cr.wet.value=0,Cd(i,e,t,v),Fd(i,e,v,t,w,_),g=q):g=q,h.strength=x?.214:L?.218:.102,h.threshold=x?.659:L?.735:1.19,u.uniforms.nightMix.value=+L,d.enabled=r.enabled=f.enabled=!1;try{n.render()}finally{r.enabled=f.enabled=!0}},render(L,P=!1){v&&_&&(Cr.wet.value=0,Cd(i,e,t,v)),v&&Fd(i,e,v,t,w,_),g=performance.now(),h.strength=x?.214:L?.218:.102,h.threshold=x?.659:L?.735:1.19,d.enabled=p>0,d.uniforms.lens.value.set(1/t.near,1/t.far,1/m,p),u.uniforms.nightMix.value=+L,u.uniforms.filmFrame.value=p>0?A++%127:0,W(this),f.draw(n,v,L,x,P)},resize(L,P){T=L,C=P;let q=a?775e4:o?1e6:25e5,F=a?1:E*Math.min(a?1.8:o?1.5:1.65,Math.max(devicePixelRatio,a?1.38:o?1:1.24),Math.sqrt(q/(L*P))),M=Math.max(1,Math.round(L*F)),I=Math.max(1,Math.round(P*F));N===M&&R===I||(N=M,R=I,n.setSize(M,I),d.uniforms.pixel.value.set(1/M,1/I),u.uniforms.resolution.value.set(1/M,1/I))}}}function Hp(i,e,t,n){let s=new xr(innerWidth>780?512:256,{type:Ct,generateMipmaps:!0,minFilter:An});Cr.wet.value=0;let r=new gr(.4,3200,s);r.position.y=n*.42;let o=[],a=[];for(let c of t.children)c.visible&&(c.isLight?(a.push([c,c.intensity]),c.intensity=0):(o.push(c),c.visible=!1));try{r.update(i,e)}finally{for(let c of o)c.visible=!0;for(let[c,l]of a)c.intensity=l}ya.value=s.texture,zl.value=1;for(let c of t.children){let l=c.material;l?.metalness>.45&&(l.envMap=s.texture,l.envMapIntensity=.9)}return s}var Nd={masonry:[1.65,1.65,.41,.17],metal:[.63,.23,.12,.14],enamel:[.26,.26,.061,.076],glass:[1.13,1.48,.027,.083],cloth:[.17,.17,.28,.107],bark:[.49,1.31,.39,.112],leaf:[.37,.42,.18,.11],earth:[3.65,3.65,.54,.125],lacquer:[.41,.41,.094,.102]};function Wp(i){let e=Nd[i][3],t=128,n=t*t,s=new Float32Array(n),r=new Float32Array(n),o=337061;function a(){return o=Math.imul(o,1664525)+1013904223>>>0,o/2147483648-1}let c=(d,g)=>(d&127)+((g&127)<<7),l=(d,g,x)=>d+(g-d)*x;function h(d,g,x,m){let p=Float32Array.from({length:d*g},a);function A(v,_){return p[v%d+d*(_%g)]}for(let v=0;v<t;v++)for(let _=0;_<t;_++){let w=_*d/t,T=v*g/t,C=w|0,E=T|0,b=w-C,S=T-E;b*=b*(3-2*b),S*=S*(3-2*S);let B=l(l(A(C,E),A(C+1,E),b),l(A(C,E+1),A(C+1,E+1),b),S),N=c(_,v);s[N]+=x*B,r[N]+=m*B}}if(h(6,6,.54,.48),h(23,23,.49,.27),h(128,128,.17,.16),i==="metal")h(5,100,.53,.41);else if(i==="bark")h(79,9,.73,.56);else if(i==="cloth")for(let d=0;d<t;d++)for(let g=0;g<t;g++)s[c(g,d)]+=.31*Math.cos((g+d)*Math.PI/4)+.29*Math.sin((g-d)*Math.PI/4);else h(77,77,.41,.28);let f=new Uint8Array(n*4),u=new Uint8Array(n*4);for(let d=0;d<t;d++)for(let g=0;g<t;g++){let x=c(g,d),m=4*x,p=s[c(g-1,d)]-s[c(g+1,d)],A=s[c(g,d-1)]-s[c(g,d+1)],v=127.5/Math.sqrt(1+p*p+A*A);f[m]=Math.round(127.5+p*v),f[m+1]=Math.round(127.5+A*v),f[m+2]=Math.round(127.5+v),f[m+3]=255;let _=Math.round(255*$t.clamp(1-e+e*r[x],.4,1));u[m]=u[m+1]=u[m+2]=_,u[m+3]=255}return{normals:f,rough:u}}var Od=new Map,zp=new WeakSet,Yp=new Map;function Wx(i){if(Od.has(i))return Od.get(i);let[e,t,n,s]=Nd[i],r=128,{normals:o,rough:a}=Yp.get(i)||Wp(i);Yp.delete(i);function c(h,f){let u=new ni(h,r,r);return u.name=i+" "+f,u.wrapS=u.wrapT=Vn,u.repeat.set(1/e,1/t),u.magFilter=Dt,u.generateMipmaps=!0,u.minFilter=An,u.anisotropy=2,u.userData.keep=!0,u.needsUpdate=!0,u}let l={normal:c(o,"normal"),rough:c(a,"roughness"),strength:n,mean:1-s};return Od.set(i,l),l}function zx(i,e,t){return i.isSkinnedMesh||i.userData.textile?"cloth":i.geometry.attributes.coat?"enamel":t.includes("glazing")||/glass/i.test(e.name)?"glass":/bark|trunk|branch/i.test(i.name)?"bark":/canopy|fan|grass|frond/i.test(i.name)?"leaf":t==="HollywoodHills"||i.geometry.type==="PlaneGeometry"&&e.roughness>=.97?"earth":e.metalness>.32?"metal":e.emissiveIntensity>0&&e.emissive.getHex()||e.roughness<.48?"lacquer":"masonry"}var Yx=`
#if defined(USE_FOG) && defined(FOG_EXP2)
  float atlasDy=-dot(viewMatrix[1].xyz,vViewPosition);
  float atlasH0=max(cameraPosition.y,0.);
  float atlasH1=max(cameraPosition.y+atlasDy,0.);
  float atlasDH=(atlasH1-atlasH0)*.0067;
  float atlasRho=exp(-atlasH0*.0067);
  float atlasMean=abs(atlasDH)<.003?atlasRho*(1.-.5*atlasDH):
      (atlasRho-exp(-atlasH1*.0067))/atlasDH;
  float atlasPath=fogDensity*length(vViewPosition)*mix(.48,1.12,atlasMean);
  float atlasMist=1.-exp(-atlasPath*atlasPath);
  vec3 atlasAir=fogColor;
  #if NUM_DIR_LIGHTS > 0
   float atlasPhase=max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction));
   atlasAir+=directionalLights[0].color*.036*pow(atlasPhase,8.);
  #endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,atlasAir,atlasMist);
#else
  #include <fog_fragment>
#endif`,Xx=`
 #include <aomap_fragment>
 float atlasWall=max(meters,0.);
 float atlasCurb=abs(meters-6.17);
 float atlasVisibility=1.-.39*exp(-atlasWall*6.)-.24*exp(-atlasCurb*13.);
 reflectedLight.indirectDiffuse*=atlasVisibility;
 reflectedLight.indirectSpecular*=mix(atlasVisibility,1.,.38);
`;function Xp(i,e){if(!e?.isMeshStandardMaterial||zp.has(e))return;zp.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey(),s=!!e.normalMap,r=!!e.roughnessMap,o=!s||!r,a=!!i.userData.streetFinish,c=i.userData.textile?`atlasUV=uv*printSize;
`:"";if(o){let l=zx(i,e,n),h=Wx(l);s||(e.normalMap=h.normal,e.normalScale.setScalar(h.strength),c+=`vNormalMapUv=(normalMapTransform*vec3(atlasUV,1.)).xy;
`,e.isMeshPhysicalMaterial&&e.clearcoat>0&&(e.clearcoatNormalMap=h.normal,e.clearcoatNormalScale.setScalar(h.strength*.57),c+=`vClearcoatNormalMapUv=(clearcoatNormalMapTransform*vec3(atlasUV,1.)).xy;
`)),r||(e.roughnessMap=h.rough,l!=="enamel"?e.roughness/=h.mean:e.userData.coatMean=h.mean,c+=`vRoughnessMapUv=(roughnessMapTransform*vec3(atlasUV,1.)).xy;
`)}e.onBeforeCompile=function(l,h){t.call(this,l,h),c&&(l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vec3 atlasAxis=abs(normal);
   vec2 atlasUV=atlasAxis.y>=max(atlasAxis.x,atlasAxis.z)?vec2(position.x,-position.z):
                atlasAxis.x>atlasAxis.z?vec2(-position.z,position.y):position.xy;
   ${c}`)),a&&(l.fragmentShader=l.fragmentShader.replace("#include <aomap_fragment>",Xx)),l.fragmentShader=l.fragmentShader.replace("#include <fog_fragment>",Yx)},e.customProgramCacheKey=()=>n+"|air2|"+c+"|"+Number(a),e.needsUpdate=!0}function Zp(...i){i[1]?.userData.mountDetails?.(i[0]);for(let e of i)e.traverse(t=>{if(t.isMesh)if(Array.isArray(t.material))for(let n of t.material)Xp(t,n);else Xp(t,t.material)})}function Gd(){ya.value=null,zl.value=0}function Kp(i,e,t){let n=i.position.clone().sub(i.target.position),s=n.length();n.normalize();let r=new z().crossVectors(i.up,n).normalize(),o=new z().crossVectors(n,r),a=new z(e.x*.5+17,e.y*.65+5,e.z*.5+17);function c(g){let x=Math.abs(g.x)*a.x+Math.abs(g.y)*a.y+Math.abs(g.z)*a.z;return $t.clamp(x,t*.71,t*1.12)}let l=c(r),h=c(o),f=Math.max(t*1.18,c(n)+8),u=i.shadow,d=2*Math.max(l,h)/u.mapSize.x;Object.assign(u.camera,{left:-l,right:l,top:h,bottom:-h,near:Math.max(.1,s-f),far:s+f}),u.camera.updateProjectionMatrix(),u.normalBias=$t.clamp(.56*d,.007,.039),u.bias=-.23*d/(u.camera.far-u.camera.near)}var Vd;function Jp(i,e,t,n,s,r,o){Vd??=new ga(i);let a=r(i,e,t,n.y),c=Vd.fromCubemap(a.texture),l=null,h=new Set;if(a.addEventListener("dispose",()=>{for(let f of h)f.envMap===l?.texture&&(f.envMap=null,f.needsUpdate=!0);c.dispose(),l?.dispose(),ya.value===a.texture&&Gd()}),t.traverse(f=>{let u=f.material;u?.isMeshStandardMaterial&&u.metalness>.45&&(u.envMap=c.texture,u.needsUpdate=!0)}),!s.userData.environment)return a;if(o&&s.parent?.visible){let f=new xr(128,{type:Ct});try{let u=new gr(.18,2750,f);u.position.set(0,1.47,n.z*.5+8.4),i.shadowMap.needsUpdate=!0,u.update(i,e),l=Vd.fromCubemap(f.texture)}finally{f.dispose()}s.parent.traverse(u=>{let d=u.material;d?.isMeshStandardMaterial&&d.metalness>.32&&(!d.envMap||d.userData.streetProbe)&&(h.add(d),d.userData.streetProbe=!0,d.envMap=l.texture,d.envMapIntensity=.91,d.needsUpdate=!0)})}return s.userData.environment(l?.texture??c.texture),a}var ws="Midtown",Ef="Financial District",jp="Tribeca",Qp="Upper West Side",$p=[["Chrysler Building","405 Lexington Avenue",ws,-73.975366,40.751644,-119,"LEXINGTON AV","E 42 ST"],["Empire State Building","350 Fifth Avenue",ws,-73.985705,40.748453,61,"5 AV","W 34 ST"],["Radio City Music Hall","1260 Sixth Avenue",ws,-73.978626,40.759553,-119,"6 AV","W 50 ST"],["30 Rockefeller Plaza","30 Rockefeller Plaza",ws,-73.979651,40.759166,61,"ROCKEFELLER PLZ","W 50 ST"],["American Radiator Building","40 West 40th Street",ws,-73.9838,40.752786,151,"W 40 ST","6 AV"],["Daily News Building","220 East 42nd Street",ws,-73.973165,40.749757,151,"E 42 ST","2 AV"],["Chanin Building","122 East 42nd Street",ws,-73.976687,40.751219,151,"E 42 ST","LEXINGTON AV"],["General Electric Building","570 Lexington Avenue",ws,-73.972451,40.757092,61,"LEXINGTON AV","E 51 ST"],["500 Fifth Avenue","500 Fifth Avenue",ws,-73.981198,40.753933,-119,"5 AV","W 42 ST"],["New Yorker Hotel","481 Eighth Avenue",ws,-73.993635,40.752739,61,"8 AV","W 34 ST"],["70 Pine Street","70 Pine Street",Ef,-74.007723,40.706481,-35,"PINE ST","PEARL ST"],["40 Wall Street","40 Wall Street",Ef,-74.009731,40.707024,29,"WALL ST","WILLIAM ST"],["20 Exchange Place","20 Exchange Place",Ef,-74.009568,40.705473,-151,"EXCHANGE PL","WILLIAM ST"],["32 Avenue of the Americas","32 Sixth Avenue",jp,-74.004637,40.720009,-106,"6 AV","WALKER ST"],["Barclay\u2013Vesey Building","140 West Street",jp,-74.012937,40.713783,-99,"WEST ST","BARCLAY ST"],["One Wall Street","1 Wall Street",Ef,-74.011788,40.707152,67,"BROADWAY","WALL ST"],["The Eldorado","300 Central Park West",Qp,-73.967675,40.788353,61,"CENTRAL PARK W","W 90 ST"],["The Majestic","115 Central Park West",Qp,-73.97665,40.776061,61,"CENTRAL PARK W","W 72 ST"],["Brooklyn Central Library","10 Grand Army Plaza","Brooklyn",-73.968111,40.672247,-139,"GRAND ARMY PLZ","FLATBUSH AV"],["Bronx County Courthouse","851 Grand Concourse","The Bronx",-73.923808,40.826284,67,"GRAND CONCOURSE","E 161 ST"]].map(([i,e,t,n,s,r,o,a],c)=>({name:i,address:e,area:t,lon:n,lat:s,angle:r,avenue:o,cross:a,id:c+1,x:Math.round((n+73.98)*84450),z:Math.round((40.75-s)*111050),tint:["#9edbff","#ffda86","#f64830","#ffcf89","#ffab35","#fff2c0","#ffb367","#ffb053","#f9c23a","#ff2017","#fcdfa6","#79d9a6","#eac48c","#df9462","#f6cdaa","#e9a75e","#ffb74d","#e8c99d","#efb04a","#ffe2a1"][c]}));var Rf=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],s=Zx(e,t,this.data);for(let r=0,o=s.length;r<o;r++)n.push(...s[r].toShapes());return n}};function Zx(i,e,t){let n=Array.from(i),s=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*s,o=[],a=0,c=0;for(let l=0;l<n.length;l++){let h=n[l];if(h===`
`)a=0,c-=r;else{let f=Kx(h,s,a,c,t);a+=f.offsetX,o.push(f.path)}}return o}function Kx(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new El,a,c,l,h,f,u,d,g;if(r.o){let x=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,p=x.length;m<p;)switch(x[m++]){case"m":a=x[m++]*e+t,c=x[m++]*e+n,o.moveTo(a,c);break;case"l":a=x[m++]*e+t,c=x[m++]*e+n,o.lineTo(a,c);break;case"q":l=x[m++]*e+t,h=x[m++]*e+n,f=x[m++]*e+t,u=x[m++]*e+n,o.quadraticCurveTo(f,u,l,h);break;case"b":l=x[m++]*e+t,h=x[m++]*e+n,f=x[m++]*e+t,u=x[m++]*e+n,d=x[m++]*e+t,g=x[m++]*e+n,o.bezierCurveTo(f,u,d,g,l,h);break}}return{offsetX:r.ha*e,path:o}}var em={glyphs:{\u03BF:{x_min:0,x_max:712,ha:815,o:"m 356 -25 q 96 88 192 -25 q 0 368 0 201 q 92 642 0 533 q 356 761 192 761 q 617 644 517 761 q 712 368 712 533 q 619 91 712 201 q 356 -25 520 -25 m 356 85 q 527 175 465 85 q 583 369 583 255 q 528 562 583 484 q 356 651 466 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 356 85 250 85 "},S:{x_min:0,x_max:788,ha:890,o:"m 788 291 q 662 54 788 144 q 397 -26 550 -26 q 116 68 226 -26 q 0 337 0 168 l 131 337 q 200 152 131 220 q 384 85 269 85 q 557 129 479 85 q 650 270 650 183 q 490 429 650 379 q 194 513 341 470 q 33 739 33 584 q 142 964 33 881 q 388 1041 242 1041 q 644 957 543 1041 q 756 716 756 867 l 625 716 q 561 874 625 816 q 395 933 497 933 q 243 891 309 933 q 164 759 164 841 q 325 609 164 656 q 625 526 475 568 q 788 291 788 454 "},"\xA6":{x_min:343,x_max:449,ha:792,o:"m 449 462 l 343 462 l 343 986 l 449 986 l 449 462 m 449 -242 l 343 -242 l 343 280 l 449 280 l 449 -242 "},"/":{x_min:183.25,x_max:608.328125,ha:792,o:"m 608 1041 l 266 -129 l 183 -129 l 520 1041 l 608 1041 "},\u03A4:{x_min:-.4375,x_max:777.453125,ha:839,o:"m 777 893 l 458 893 l 458 0 l 319 0 l 319 892 l 0 892 l 0 1013 l 777 1013 l 777 893 "},y:{x_min:0,x_max:684.78125,ha:771,o:"m 684 738 l 388 -83 q 311 -216 356 -167 q 173 -279 252 -279 q 97 -266 133 -279 l 97 -149 q 132 -155 109 -151 q 168 -160 155 -160 q 240 -114 213 -160 q 274 -26 248 -98 l 0 738 l 137 737 l 341 139 l 548 737 l 684 738 "},\u03A0:{x_min:0,x_max:803,ha:917,o:"m 803 0 l 667 0 l 667 886 l 140 886 l 140 0 l 0 0 l 0 1012 l 803 1012 l 803 0 "},\u0390:{x_min:-111,x_max:339,ha:361,o:"m 339 800 l 229 800 l 229 925 l 339 925 l 339 800 m -1 800 l -111 800 l -111 925 l -1 925 l -1 800 m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 737 l 167 737 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 103 239 101 q 284 112 257 104 l 284 3 m 302 1040 l 113 819 l 30 819 l 165 1040 l 302 1040 "},g:{x_min:0,x_max:686,ha:838,o:"m 686 34 q 586 -213 686 -121 q 331 -306 487 -306 q 131 -252 216 -306 q 31 -84 31 -190 l 155 -84 q 228 -174 166 -138 q 345 -207 284 -207 q 514 -109 454 -207 q 564 89 564 -27 q 461 6 521 36 q 335 -23 401 -23 q 88 100 184 -23 q 0 370 0 215 q 87 634 0 522 q 330 758 183 758 q 457 728 398 758 q 564 644 515 699 l 564 737 l 686 737 l 686 34 m 582 367 q 529 560 582 481 q 358 652 468 652 q 189 561 250 652 q 135 369 135 482 q 189 176 135 255 q 361 85 251 85 q 529 176 468 85 q 582 367 582 255 "},"\xB2":{x_min:0,x_max:442,ha:539,o:"m 442 383 l 0 383 q 91 566 0 492 q 260 668 176 617 q 354 798 354 727 q 315 875 354 845 q 227 905 277 905 q 136 869 173 905 q 99 761 99 833 l 14 761 q 82 922 14 864 q 232 974 141 974 q 379 926 316 974 q 442 797 442 878 q 351 635 442 704 q 183 539 321 611 q 92 455 92 491 l 442 455 l 442 383 "},"\u2013":{x_min:0,x_max:705.5625,ha:803,o:"m 705 334 l 0 334 l 0 410 l 705 410 l 705 334 "},\u039A:{x_min:0,x_max:819.5625,ha:893,o:"m 819 0 l 650 0 l 294 509 l 139 356 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},\u0192:{x_min:-46.265625,x_max:392,ha:513,o:"m 392 651 l 259 651 l 79 -279 l -46 -278 l 134 651 l 14 651 l 14 751 l 135 751 q 151 948 135 900 q 304 1041 185 1041 q 334 1040 319 1041 q 392 1034 348 1039 l 392 922 q 337 931 360 931 q 271 883 287 931 q 260 793 260 853 l 260 751 l 392 751 l 392 651 "},e:{x_min:0,x_max:714,ha:813,o:"m 714 326 l 140 326 q 200 157 140 227 q 359 87 260 87 q 488 130 431 87 q 561 245 545 174 l 697 245 q 577 48 670 123 q 358 -26 484 -26 q 97 85 195 -26 q 0 363 0 197 q 94 642 0 529 q 358 765 195 765 q 626 627 529 765 q 714 326 714 503 m 576 429 q 507 583 564 522 q 355 650 445 650 q 206 583 266 650 q 140 429 152 522 l 576 429 "},\u03CC:{x_min:0,x_max:712,ha:815,o:"m 356 -25 q 94 91 194 -25 q 0 368 0 202 q 92 642 0 533 q 356 761 192 761 q 617 644 517 761 q 712 368 712 533 q 619 91 712 201 q 356 -25 520 -25 m 356 85 q 527 175 465 85 q 583 369 583 255 q 528 562 583 484 q 356 651 466 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 356 85 250 85 m 576 1040 l 387 819 l 303 819 l 438 1040 l 576 1040 "},J:{x_min:0,x_max:588,ha:699,o:"m 588 279 q 287 -26 588 -26 q 58 73 126 -26 q 0 327 0 158 l 133 327 q 160 172 133 227 q 288 96 198 96 q 426 171 391 96 q 449 336 449 219 l 449 1013 l 588 1013 l 588 279 "},"\xBB":{x_min:-1,x_max:503,ha:601,o:"m 503 302 l 280 136 l 281 256 l 429 373 l 281 486 l 280 608 l 503 440 l 503 302 m 221 302 l 0 136 l 0 255 l 145 372 l 0 486 l -1 608 l 221 440 l 221 302 "},"\xA9":{x_min:-3,x_max:1008,ha:1106,o:"m 502 -7 q 123 151 263 -7 q -3 501 -3 294 q 123 851 -3 706 q 502 1011 263 1011 q 881 851 739 1011 q 1008 501 1008 708 q 883 151 1008 292 q 502 -7 744 -7 m 502 60 q 830 197 709 60 q 940 501 940 322 q 831 805 940 681 q 502 944 709 944 q 174 805 296 944 q 65 501 65 680 q 173 197 65 320 q 502 60 294 60 m 741 394 q 661 246 731 302 q 496 190 591 190 q 294 285 369 190 q 228 497 228 370 q 295 714 228 625 q 499 813 370 813 q 656 762 588 813 q 733 625 724 711 l 634 625 q 589 704 629 673 q 498 735 550 735 q 377 666 421 735 q 334 504 334 597 q 374 340 334 408 q 490 272 415 272 q 589 304 549 272 q 638 394 628 337 l 741 394 "},\u03CE:{x_min:0,x_max:922,ha:1030,o:"m 687 1040 l 498 819 l 415 819 l 549 1040 l 687 1040 m 922 339 q 856 97 922 203 q 650 -26 780 -26 q 538 9 587 -26 q 461 103 489 44 q 387 12 436 46 q 277 -22 339 -22 q 69 97 147 -22 q 0 338 0 202 q 45 551 0 444 q 161 737 84 643 l 302 737 q 175 552 219 647 q 124 336 124 446 q 155 179 124 248 q 275 88 197 88 q 375 163 341 88 q 400 294 400 219 l 400 572 l 524 572 l 524 294 q 561 135 524 192 q 643 88 591 88 q 762 182 719 88 q 797 341 797 257 q 745 555 797 450 q 619 737 705 637 l 760 737 q 874 551 835 640 q 922 339 922 444 "},"^":{x_min:193.0625,x_max:598.609375,ha:792,o:"m 598 772 l 515 772 l 395 931 l 277 772 l 193 772 l 326 1013 l 462 1013 l 598 772 "},"\xAB":{x_min:0,x_max:507.203125,ha:604,o:"m 506 136 l 284 302 l 284 440 l 506 608 l 507 485 l 360 371 l 506 255 l 506 136 m 222 136 l 0 302 l 0 440 l 222 608 l 221 486 l 73 373 l 222 256 l 222 136 "},D:{x_min:0,x_max:828,ha:935,o:"m 389 1013 q 714 867 593 1013 q 828 521 828 729 q 712 161 828 309 q 382 0 587 0 l 0 0 l 0 1013 l 389 1013 m 376 124 q 607 247 523 124 q 681 510 681 355 q 607 771 681 662 q 376 896 522 896 l 139 896 l 139 124 l 376 124 "},"\u2219":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 "},\u00FF:{x_min:0,x_max:47,ha:125,o:"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},w:{x_min:0,x_max:1009.71875,ha:1100,o:"m 1009 738 l 783 0 l 658 0 l 501 567 l 345 0 l 222 0 l 0 738 l 130 738 l 284 174 l 432 737 l 576 738 l 721 173 l 881 737 l 1009 738 "},$:{x_min:0,x_max:700,ha:793,o:"m 664 717 l 542 717 q 490 825 531 785 q 381 872 450 865 l 381 551 q 620 446 540 522 q 700 241 700 370 q 618 45 700 116 q 381 -25 536 -25 l 381 -152 l 307 -152 l 307 -25 q 81 62 162 -25 q 0 297 0 149 l 124 297 q 169 146 124 204 q 307 81 215 89 l 307 441 q 80 536 148 469 q 13 725 13 603 q 96 910 13 839 q 307 982 180 982 l 307 1077 l 381 1077 l 381 982 q 574 917 494 982 q 664 717 664 845 m 307 565 l 307 872 q 187 831 233 872 q 142 724 142 791 q 180 618 142 656 q 307 565 218 580 m 381 76 q 562 237 562 96 q 517 361 562 313 q 381 423 472 409 l 381 76 "},"\\":{x_min:-.015625,x_max:425.0625,ha:522,o:"m 425 -129 l 337 -129 l 0 1041 l 83 1041 l 425 -129 "},\u00B5:{x_min:0,x_max:697.21875,ha:747,o:"m 697 -4 q 629 -14 658 -14 q 498 97 513 -14 q 422 9 470 41 q 313 -23 374 -23 q 207 4 258 -23 q 119 81 156 32 l 119 -278 l 0 -278 l 0 738 l 124 738 l 124 343 q 165 173 124 246 q 308 83 216 83 q 452 178 402 83 q 493 359 493 255 l 493 738 l 617 738 l 617 214 q 623 136 617 160 q 673 92 637 92 q 697 96 684 92 l 697 -4 "},\u0399:{x_min:42,x_max:181,ha:297,o:"m 181 0 l 42 0 l 42 1013 l 181 1013 l 181 0 "},\u038E:{x_min:0,x_max:1144.5,ha:1214,o:"m 1144 1012 l 807 416 l 807 0 l 667 0 l 667 416 l 325 1012 l 465 1012 l 736 533 l 1004 1012 l 1144 1012 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},"\u2019":{x_min:0,x_max:139,ha:236,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 "},\u039D:{x_min:0,x_max:801,ha:915,o:"m 801 0 l 651 0 l 131 822 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 191 l 670 1013 l 801 1013 l 801 0 "},"-":{x_min:8.71875,x_max:350.390625,ha:478,o:"m 350 317 l 8 317 l 8 428 l 350 428 l 350 317 "},Q:{x_min:0,x_max:968,ha:1072,o:"m 954 5 l 887 -79 l 744 35 q 622 -11 687 2 q 483 -26 556 -26 q 127 130 262 -26 q 0 504 0 279 q 127 880 0 728 q 484 1041 262 1041 q 841 884 708 1041 q 968 507 968 735 q 933 293 968 398 q 832 104 899 188 l 954 5 m 723 191 q 802 330 777 248 q 828 499 828 412 q 744 790 828 673 q 483 922 650 922 q 228 791 322 922 q 142 505 142 673 q 227 221 142 337 q 487 91 323 91 q 632 123 566 91 l 520 215 l 587 301 l 723 191 "},\u03C2:{x_min:1,x_max:676.28125,ha:740,o:"m 676 460 l 551 460 q 498 595 542 546 q 365 651 448 651 q 199 578 263 651 q 136 401 136 505 q 266 178 136 241 q 508 106 387 142 q 640 -50 640 62 q 625 -158 640 -105 q 583 -278 611 -211 l 465 -278 q 498 -182 490 -211 q 515 -80 515 -126 q 381 12 515 -15 q 134 91 197 51 q 1 388 1 179 q 100 651 1 542 q 354 761 199 761 q 587 680 498 761 q 676 460 676 599 "},M:{x_min:0,x_max:954,ha:1067,o:"m 954 0 l 819 0 l 819 869 l 537 0 l 405 0 l 128 866 l 128 0 l 0 0 l 0 1013 l 200 1013 l 472 160 l 757 1013 l 954 1013 l 954 0 "},\u03A8:{x_min:0,x_max:1006,ha:1094,o:"m 1006 678 q 914 319 1006 429 q 571 200 814 200 l 571 0 l 433 0 l 433 200 q 92 319 194 200 q 0 678 0 429 l 0 1013 l 139 1013 l 139 679 q 191 417 139 492 q 433 326 255 326 l 433 1013 l 571 1013 l 571 326 l 580 326 q 813 423 747 326 q 868 679 868 502 l 868 1013 l 1006 1013 l 1006 678 "},C:{x_min:0,x_max:886,ha:944,o:"m 886 379 q 760 87 886 201 q 455 -26 634 -26 q 112 136 236 -26 q 0 509 0 283 q 118 882 0 737 q 469 1041 245 1041 q 748 955 630 1041 q 879 708 879 859 l 745 708 q 649 862 724 805 q 473 920 573 920 q 219 791 312 920 q 136 509 136 675 q 217 229 136 344 q 470 99 311 99 q 672 179 591 99 q 753 379 753 259 l 886 379 "},"!":{x_min:0,x_max:138,ha:236,o:"m 138 684 q 116 409 138 629 q 105 244 105 299 l 33 244 q 16 465 33 313 q 0 684 0 616 l 0 1013 l 138 1013 l 138 684 m 138 0 l 0 0 l 0 151 l 138 151 l 138 0 "},"{":{x_min:0,x_max:480.5625,ha:578,o:"m 480 -286 q 237 -213 303 -286 q 187 -45 187 -159 q 194 48 187 -15 q 201 141 201 112 q 164 264 201 225 q 0 314 118 314 l 0 417 q 164 471 119 417 q 201 605 201 514 q 199 665 201 644 q 193 772 193 769 q 241 941 193 887 q 480 1015 308 1015 l 480 915 q 336 866 375 915 q 306 742 306 828 q 310 662 306 717 q 314 577 314 606 q 288 452 314 500 q 176 365 256 391 q 289 275 257 337 q 314 143 314 226 q 313 84 314 107 q 310 -11 310 -5 q 339 -131 310 -94 q 480 -182 377 -182 l 480 -286 "},X:{x_min:-.015625,x_max:854.15625,ha:940,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 428 637 l 675 1013 l 836 1013 l 504 520 l 854 0 "},"#":{x_min:0,x_max:963.890625,ha:1061,o:"m 963 690 l 927 590 l 719 590 l 655 410 l 876 410 l 840 310 l 618 310 l 508 -3 l 393 -2 l 506 309 l 329 310 l 215 -2 l 102 -3 l 212 310 l 0 310 l 36 410 l 248 409 l 312 590 l 86 590 l 120 690 l 347 690 l 459 1006 l 573 1006 l 462 690 l 640 690 l 751 1006 l 865 1006 l 754 690 l 963 690 m 606 590 l 425 590 l 362 410 l 543 410 l 606 590 "},\u03B9:{x_min:42,x_max:284,ha:361,o:"m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 738 l 167 738 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 103 239 101 q 284 112 257 104 l 284 3 "},\u0386:{x_min:0,x_max:906.953125,ha:982,o:"m 283 1040 l 88 799 l 5 799 l 145 1040 l 283 1040 m 906 0 l 756 0 l 650 303 l 251 303 l 143 0 l 0 0 l 376 1012 l 529 1012 l 906 0 m 609 421 l 452 866 l 293 421 l 609 421 "},")":{x_min:0,x_max:318,ha:415,o:"m 318 365 q 257 25 318 191 q 87 -290 197 -141 l 0 -290 q 140 21 93 -128 q 193 360 193 189 q 141 704 193 537 q 0 1024 97 850 l 87 1024 q 257 706 197 871 q 318 365 318 542 "},\u03B5:{x_min:0,x_max:634.71875,ha:714,o:"m 634 234 q 527 38 634 110 q 300 -25 433 -25 q 98 29 183 -25 q 0 204 0 93 q 37 314 0 265 q 128 390 67 353 q 56 460 82 419 q 26 555 26 505 q 114 712 26 654 q 295 763 191 763 q 499 700 416 763 q 589 515 589 631 l 478 515 q 419 618 464 580 q 307 657 374 657 q 207 630 253 657 q 151 547 151 598 q 238 445 151 469 q 389 434 280 434 l 389 331 l 349 331 q 206 315 255 331 q 125 210 125 287 q 183 107 125 145 q 302 76 233 76 q 436 117 379 76 q 509 234 493 159 l 634 234 "},\u0394:{x_min:0,x_max:952.78125,ha:1028,o:"m 952 0 l 0 0 l 400 1013 l 551 1013 l 952 0 m 762 124 l 476 867 l 187 124 l 762 124 "},"}":{x_min:0,x_max:481,ha:578,o:"m 481 314 q 318 262 364 314 q 282 136 282 222 q 284 65 282 97 q 293 -58 293 -48 q 241 -217 293 -166 q 0 -286 174 -286 l 0 -182 q 143 -130 105 -182 q 171 -2 171 -93 q 168 81 171 22 q 165 144 165 140 q 188 275 165 229 q 306 365 220 339 q 191 455 224 391 q 165 588 165 505 q 168 681 165 624 q 171 742 171 737 q 141 865 171 827 q 0 915 102 915 l 0 1015 q 243 942 176 1015 q 293 773 293 888 q 287 675 293 741 q 282 590 282 608 q 318 466 282 505 q 481 417 364 417 l 481 314 "},"\u2030":{x_min:-3,x_max:1672,ha:1821,o:"m 846 0 q 664 76 732 0 q 603 244 603 145 q 662 412 603 344 q 846 489 729 489 q 1027 412 959 489 q 1089 244 1089 343 q 1029 76 1089 144 q 846 0 962 0 m 845 103 q 945 143 910 103 q 981 243 981 184 q 947 340 981 301 q 845 385 910 385 q 745 342 782 385 q 709 243 709 300 q 742 147 709 186 q 845 103 781 103 m 888 986 l 284 -25 l 199 -25 l 803 986 l 888 986 m 241 468 q 58 545 126 468 q -3 715 -3 615 q 56 881 -3 813 q 238 958 124 958 q 421 881 353 958 q 483 712 483 813 q 423 544 483 612 q 241 468 356 468 m 241 855 q 137 811 175 855 q 100 710 100 768 q 136 612 100 653 q 240 572 172 572 q 344 614 306 572 q 382 713 382 656 q 347 810 382 771 q 241 855 308 855 m 1428 0 q 1246 76 1314 0 q 1185 244 1185 145 q 1244 412 1185 344 q 1428 489 1311 489 q 1610 412 1542 489 q 1672 244 1672 343 q 1612 76 1672 144 q 1428 0 1545 0 m 1427 103 q 1528 143 1492 103 q 1564 243 1564 184 q 1530 340 1564 301 q 1427 385 1492 385 q 1327 342 1364 385 q 1291 243 1291 300 q 1324 147 1291 186 q 1427 103 1363 103 "},a:{x_min:0,x_max:698.609375,ha:794,o:"m 698 0 q 661 -12 679 -7 q 615 -17 643 -17 q 536 12 564 -17 q 500 96 508 41 q 384 6 456 37 q 236 -25 312 -25 q 65 31 130 -25 q 0 194 0 88 q 118 390 0 334 q 328 435 180 420 q 488 483 476 451 q 495 523 495 504 q 442 619 495 584 q 325 654 389 654 q 209 617 257 654 q 152 513 161 580 l 33 513 q 123 705 33 633 q 332 772 207 772 q 528 712 448 772 q 617 531 617 645 l 617 163 q 624 108 617 126 q 664 90 632 90 l 698 94 l 698 0 m 491 262 l 491 372 q 272 329 350 347 q 128 201 128 294 q 166 113 128 144 q 264 83 205 83 q 414 130 346 83 q 491 262 491 183 "},"\u2014":{x_min:0,x_max:941.671875,ha:1039,o:"m 941 334 l 0 334 l 0 410 l 941 410 l 941 334 "},"=":{x_min:8.71875,x_max:780.953125,ha:792,o:"m 780 510 l 8 510 l 8 606 l 780 606 l 780 510 m 780 235 l 8 235 l 8 332 l 780 332 l 780 235 "},N:{x_min:0,x_max:801,ha:914,o:"m 801 0 l 651 0 l 131 823 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 193 l 670 1013 l 801 1013 l 801 0 "},\u03C1:{x_min:0,x_max:712,ha:797,o:"m 712 369 q 620 94 712 207 q 362 -26 521 -26 q 230 2 292 -26 q 119 83 167 30 l 119 -278 l 0 -278 l 0 362 q 91 643 0 531 q 355 764 190 764 q 617 647 517 764 q 712 369 712 536 m 583 366 q 530 559 583 480 q 359 651 469 651 q 190 562 252 651 q 135 370 135 483 q 189 176 135 257 q 359 85 250 85 q 528 175 466 85 q 583 366 583 254 "},"2":{x_min:59,x_max:731,ha:792,o:"m 731 0 l 59 0 q 197 314 59 188 q 457 487 199 315 q 598 691 598 580 q 543 819 598 772 q 411 867 488 867 q 272 811 328 867 q 209 630 209 747 l 81 630 q 182 901 81 805 q 408 986 271 986 q 629 909 536 986 q 731 694 731 826 q 613 449 731 541 q 378 316 495 383 q 201 122 235 234 l 731 122 l 731 0 "},"\xAF":{x_min:0,x_max:941.671875,ha:938,o:"m 941 1033 l 0 1033 l 0 1109 l 941 1109 l 941 1033 "},Z:{x_min:0,x_max:779,ha:849,o:"m 779 0 l 0 0 l 0 113 l 621 896 l 40 896 l 40 1013 l 779 1013 l 778 887 l 171 124 l 779 124 l 779 0 "},u:{x_min:0,x_max:617,ha:729,o:"m 617 0 l 499 0 l 499 110 q 391 10 460 45 q 246 -25 322 -25 q 61 58 127 -25 q 0 258 0 136 l 0 738 l 125 738 l 125 284 q 156 148 125 202 q 273 82 197 82 q 433 165 369 82 q 493 340 493 243 l 493 738 l 617 738 l 617 0 "},k:{x_min:0,x_max:612.484375,ha:697,o:"m 612 738 l 338 465 l 608 0 l 469 0 l 251 382 l 121 251 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 402 l 456 738 l 612 738 "},\u0397:{x_min:0,x_max:803,ha:917,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},\u0391:{x_min:0,x_max:906.953125,ha:985,o:"m 906 0 l 756 0 l 650 303 l 251 303 l 143 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 609 421 l 452 866 l 293 421 l 609 421 "},s:{x_min:0,x_max:604,ha:697,o:"m 604 217 q 501 36 604 104 q 292 -23 411 -23 q 86 43 166 -23 q 0 238 0 114 l 121 237 q 175 122 121 164 q 300 85 223 85 q 415 112 363 85 q 479 207 479 147 q 361 309 479 276 q 140 372 141 370 q 21 544 21 426 q 111 708 21 647 q 298 761 190 761 q 492 705 413 761 q 583 531 583 643 l 462 531 q 412 625 462 594 q 298 657 363 657 q 199 636 242 657 q 143 558 143 608 q 262 454 143 486 q 484 394 479 397 q 604 217 604 341 "},B:{x_min:0,x_max:778,ha:876,o:"m 580 546 q 724 469 670 535 q 778 311 778 403 q 673 83 778 171 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 892 q 691 633 732 693 q 580 546 650 572 m 393 899 l 139 899 l 139 588 l 379 588 q 521 624 462 588 q 592 744 592 667 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 303 635 219 q 559 436 635 389 q 402 477 494 477 l 139 477 l 139 124 l 419 124 "},"\u2026":{x_min:0,x_max:614,ha:708,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 m 378 0 l 236 0 l 236 151 l 378 151 l 378 0 m 614 0 l 472 0 l 472 151 l 614 151 l 614 0 "},"?":{x_min:0,x_max:607,ha:704,o:"m 607 777 q 543 599 607 674 q 422 474 482 537 q 357 272 357 391 l 236 272 q 297 487 236 395 q 411 619 298 490 q 474 762 474 691 q 422 885 474 838 q 301 933 371 933 q 179 880 228 933 q 124 706 124 819 l 0 706 q 94 963 0 872 q 302 1044 177 1044 q 511 973 423 1044 q 607 777 607 895 m 370 0 l 230 0 l 230 151 l 370 151 l 370 0 "},H:{x_min:0,x_max:803,ha:915,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},\u03BD:{x_min:0,x_max:675,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 738 l 340 147 l 541 738 l 675 738 "},c:{x_min:1,x_max:701.390625,ha:775,o:"m 701 264 q 584 53 681 133 q 353 -26 487 -26 q 91 91 188 -26 q 1 370 1 201 q 92 645 1 537 q 353 761 190 761 q 572 688 479 761 q 690 493 666 615 l 556 493 q 487 606 545 562 q 356 650 428 650 q 186 563 246 650 q 134 372 134 487 q 188 179 134 258 q 359 88 250 88 q 492 136 437 88 q 566 264 548 185 l 701 264 "},"\xB6":{x_min:0,x_max:566.671875,ha:678,o:"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},\u03B2:{x_min:0,x_max:660,ha:745,o:"m 471 550 q 610 450 561 522 q 660 280 660 378 q 578 64 660 151 q 367 -22 497 -22 q 239 5 299 -22 q 126 82 178 32 l 126 -278 l 0 -278 l 0 593 q 54 903 0 801 q 318 1042 127 1042 q 519 964 436 1042 q 603 771 603 887 q 567 644 603 701 q 471 550 532 586 m 337 79 q 476 138 418 79 q 535 279 535 198 q 427 437 535 386 q 226 477 344 477 l 226 583 q 398 620 329 583 q 486 762 486 668 q 435 884 486 833 q 312 935 384 935 q 169 861 219 935 q 126 698 126 797 l 126 362 q 170 169 126 242 q 337 79 224 79 "},\u039C:{x_min:0,x_max:954,ha:1068,o:"m 954 0 l 819 0 l 819 868 l 537 0 l 405 0 l 128 865 l 128 0 l 0 0 l 0 1013 l 199 1013 l 472 158 l 758 1013 l 954 1013 l 954 0 "},\u038C:{x_min:.109375,x_max:1120,ha:1217,o:"m 1120 505 q 994 132 1120 282 q 642 -29 861 -29 q 290 130 422 -29 q 167 505 167 280 q 294 883 167 730 q 650 1046 430 1046 q 999 882 868 1046 q 1120 505 1120 730 m 977 504 q 896 784 977 669 q 644 915 804 915 q 391 785 484 915 q 307 504 307 669 q 391 224 307 339 q 644 95 486 95 q 894 224 803 95 q 977 504 977 339 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},\u0389:{x_min:0,x_max:1158,ha:1275,o:"m 1158 0 l 1022 0 l 1022 475 l 496 475 l 496 0 l 356 0 l 356 1012 l 496 1012 l 496 599 l 1022 599 l 1022 1012 l 1158 1012 l 1158 0 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},"\u2022":{x_min:0,x_max:663.890625,ha:775,o:"m 663 529 q 566 293 663 391 q 331 196 469 196 q 97 294 194 196 q 0 529 0 393 q 96 763 0 665 q 331 861 193 861 q 566 763 469 861 q 663 529 663 665 "},"\xA5":{x_min:.1875,x_max:819.546875,ha:886,o:"m 563 561 l 697 561 l 696 487 l 520 487 l 482 416 l 482 380 l 697 380 l 695 308 l 482 308 l 482 0 l 342 0 l 342 308 l 125 308 l 125 380 l 342 380 l 342 417 l 303 487 l 125 487 l 125 561 l 258 561 l 0 1013 l 140 1013 l 411 533 l 679 1013 l 819 1013 l 563 561 "},"(":{x_min:0,x_max:318.0625,ha:415,o:"m 318 -290 l 230 -290 q 61 23 122 -142 q 0 365 0 190 q 62 712 0 540 q 230 1024 119 869 l 318 1024 q 175 705 219 853 q 125 360 125 542 q 176 22 125 187 q 318 -290 223 -127 "},U:{x_min:0,x_max:796,ha:904,o:"m 796 393 q 681 93 796 212 q 386 -25 566 -25 q 101 95 208 -25 q 0 393 0 211 l 0 1013 l 138 1013 l 138 391 q 204 191 138 270 q 394 107 276 107 q 586 191 512 107 q 656 391 656 270 l 656 1013 l 796 1013 l 796 393 "},\u03B3:{x_min:.5,x_max:744.953125,ha:822,o:"m 744 737 l 463 54 l 463 -278 l 338 -278 l 338 54 l 154 495 q 104 597 124 569 q 13 651 67 651 l 0 651 l 0 751 l 39 753 q 168 711 121 753 q 242 594 207 676 l 403 208 l 617 737 l 744 737 "},\u03B1:{x_min:0,x_max:765.5625,ha:809,o:"m 765 -4 q 698 -14 726 -14 q 564 97 586 -14 q 466 7 525 40 q 337 -26 407 -26 q 88 98 186 -26 q 0 369 0 212 q 88 637 0 525 q 337 760 184 760 q 465 728 407 760 q 563 637 524 696 l 563 739 l 685 739 l 685 222 q 693 141 685 168 q 748 94 708 94 q 765 96 760 94 l 765 -4 m 584 371 q 531 562 584 485 q 360 653 470 653 q 192 566 254 653 q 135 379 135 489 q 186 181 135 261 q 358 84 247 84 q 528 176 465 84 q 584 371 584 260 "},F:{x_min:0,x_max:683.328125,ha:717,o:"m 683 888 l 140 888 l 140 583 l 613 583 l 613 458 l 140 458 l 140 0 l 0 0 l 0 1013 l 683 1013 l 683 888 "},"\xAD":{x_min:0,x_max:705.5625,ha:803,o:"m 705 334 l 0 334 l 0 410 l 705 410 l 705 334 "},":":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},\u03A7:{x_min:0,x_max:854.171875,ha:935,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 427 637 l 675 1013 l 836 1013 l 504 521 l 854 0 "},"*":{x_min:116,x_max:674,ha:792,o:"m 674 768 l 475 713 l 610 544 l 517 477 l 394 652 l 272 478 l 178 544 l 314 713 l 116 766 l 153 876 l 341 812 l 342 1013 l 446 1013 l 446 811 l 635 874 l 674 768 "},"\u2020":{x_min:0,x_max:777,ha:835,o:"m 458 804 l 777 804 l 777 683 l 458 683 l 458 0 l 319 0 l 319 681 l 0 683 l 0 804 l 319 804 l 319 1015 l 458 1013 l 458 804 "},"\xB0":{x_min:0,x_max:347,ha:444,o:"m 173 802 q 43 856 91 802 q 0 977 0 905 q 45 1101 0 1049 q 173 1153 90 1153 q 303 1098 255 1153 q 347 977 347 1049 q 303 856 347 905 q 173 802 256 802 m 173 884 q 238 910 214 884 q 262 973 262 937 q 239 1038 262 1012 q 173 1064 217 1064 q 108 1037 132 1064 q 85 973 85 1010 q 108 910 85 937 q 173 884 132 884 "},V:{x_min:0,x_max:862.71875,ha:940,o:"m 862 1013 l 505 0 l 361 0 l 0 1013 l 143 1013 l 434 165 l 718 1012 l 862 1013 "},\u039E:{x_min:0,x_max:734.71875,ha:763,o:"m 723 889 l 9 889 l 9 1013 l 723 1013 l 723 889 m 673 463 l 61 463 l 61 589 l 673 589 l 673 463 m 734 0 l 0 0 l 0 124 l 734 124 l 734 0 "},"\xA0":{x_min:0,x_max:0,ha:853},\u03AB:{x_min:.328125,x_max:819.515625,ha:889,o:"m 588 1046 l 460 1046 l 460 1189 l 588 1189 l 588 1046 m 360 1046 l 232 1046 l 232 1189 l 360 1189 l 360 1046 m 819 1012 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1012 l 140 1012 l 411 533 l 679 1012 l 819 1012 "},"0":{x_min:73,x_max:715,ha:792,o:"m 394 -29 q 153 129 242 -29 q 73 479 73 272 q 152 829 73 687 q 394 989 241 989 q 634 829 545 989 q 715 479 715 684 q 635 129 715 270 q 394 -29 546 -29 m 394 89 q 546 211 489 89 q 598 479 598 322 q 548 748 598 640 q 394 871 491 871 q 241 748 298 871 q 190 479 190 637 q 239 211 190 319 q 394 89 296 89 "},"\u201D":{x_min:0,x_max:347,ha:454,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 m 347 851 q 310 737 347 784 q 208 669 273 690 l 208 734 q 267 787 250 741 q 280 873 280 821 l 208 873 l 208 1013 l 347 1013 l 347 851 "},"@":{x_min:0,x_max:1260,ha:1357,o:"m 1098 -45 q 877 -160 1001 -117 q 633 -203 752 -203 q 155 -29 327 -203 q 0 360 0 127 q 176 802 0 616 q 687 1008 372 1008 q 1123 854 969 1008 q 1260 517 1260 718 q 1155 216 1260 341 q 868 82 1044 82 q 772 106 801 82 q 737 202 737 135 q 647 113 700 144 q 527 82 594 82 q 367 147 420 82 q 314 312 314 212 q 401 565 314 452 q 639 690 498 690 q 810 588 760 690 l 849 668 l 938 668 q 877 441 900 532 q 833 226 833 268 q 853 182 833 198 q 902 167 873 167 q 1088 272 1012 167 q 1159 512 1159 372 q 1051 793 1159 681 q 687 925 925 925 q 248 747 415 925 q 97 361 97 586 q 226 26 97 159 q 627 -122 370 -122 q 856 -87 737 -122 q 1061 8 976 -53 l 1098 -45 m 786 488 q 738 580 777 545 q 643 615 700 615 q 483 517 548 615 q 425 322 425 430 q 457 203 425 250 q 552 156 490 156 q 722 273 665 156 q 786 488 738 309 "},\u038A:{x_min:0,x_max:499,ha:613,o:"m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 m 499 0 l 360 0 l 360 1012 l 499 1012 l 499 0 "},i:{x_min:14,x_max:136,ha:275,o:"m 136 873 l 14 873 l 14 1013 l 136 1013 l 136 873 m 136 0 l 14 0 l 14 737 l 136 737 l 136 0 "},\u0392:{x_min:0,x_max:778,ha:877,o:"m 580 545 q 724 468 671 534 q 778 310 778 402 q 673 83 778 170 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 891 q 691 632 732 692 q 580 545 650 571 m 393 899 l 139 899 l 139 587 l 379 587 q 521 623 462 587 q 592 744 592 666 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 302 635 219 q 559 435 635 388 q 402 476 494 476 l 139 476 l 139 124 l 419 124 "},\u03C5:{x_min:0,x_max:617,ha:725,o:"m 617 352 q 540 94 617 199 q 308 -24 455 -24 q 76 94 161 -24 q 0 352 0 199 l 0 739 l 126 739 l 126 355 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 355 492 257 l 492 739 l 617 739 l 617 352 "},"]":{x_min:0,x_max:275,ha:372,o:"m 275 -281 l 0 -281 l 0 -187 l 151 -187 l 151 920 l 0 920 l 0 1013 l 275 1013 l 275 -281 "},m:{x_min:0,x_max:1019,ha:1128,o:"m 1019 0 l 897 0 l 897 454 q 860 591 897 536 q 739 660 816 660 q 613 586 659 660 q 573 436 573 522 l 573 0 l 447 0 l 447 455 q 412 591 447 535 q 294 657 372 657 q 165 586 213 657 q 122 437 122 521 l 122 0 l 0 0 l 0 738 l 117 738 l 117 640 q 202 730 150 697 q 316 763 254 763 q 437 730 381 763 q 525 642 494 697 q 621 731 559 700 q 753 763 682 763 q 943 694 867 763 q 1019 512 1019 625 l 1019 0 "},\u03C7:{x_min:8.328125,x_max:780.5625,ha:815,o:"m 780 -278 q 715 -294 747 -294 q 616 -257 663 -294 q 548 -175 576 -227 l 379 133 l 143 -277 l 9 -277 l 313 254 l 163 522 q 127 586 131 580 q 36 640 91 640 q 8 637 27 640 l 8 752 l 52 757 q 162 719 113 757 q 236 627 200 690 l 383 372 l 594 737 l 726 737 l 448 250 l 625 -69 q 670 -153 647 -110 q 743 -188 695 -188 q 780 -184 759 -188 l 780 -278 "},"8":{x_min:55,x_max:736,ha:792,o:"m 571 527 q 694 424 652 491 q 736 280 736 358 q 648 71 736 158 q 395 -26 551 -26 q 142 69 238 -26 q 55 279 55 157 q 96 425 55 359 q 220 527 138 491 q 120 615 153 562 q 88 726 88 668 q 171 904 88 827 q 395 986 261 986 q 618 905 529 986 q 702 727 702 830 q 670 616 702 667 q 571 527 638 565 m 394 565 q 519 610 475 565 q 563 717 563 655 q 521 823 563 781 q 392 872 474 872 q 265 824 312 872 q 224 720 224 783 q 265 613 224 656 q 394 565 312 565 m 395 91 q 545 150 488 91 q 597 280 597 204 q 546 408 597 355 q 395 465 492 465 q 244 408 299 465 q 194 280 194 356 q 244 150 194 203 q 395 91 299 91 "},\u03AF:{x_min:42,x_max:326.71875,ha:361,o:"m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 737 l 167 737 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 102 239 101 q 284 112 257 104 l 284 3 m 326 1040 l 137 819 l 54 819 l 189 1040 l 326 1040 "},\u0396:{x_min:0,x_max:779.171875,ha:850,o:"m 779 0 l 0 0 l 0 113 l 620 896 l 40 896 l 40 1013 l 779 1013 l 779 887 l 170 124 l 779 124 l 779 0 "},R:{x_min:0,x_max:781.953125,ha:907,o:"m 781 0 l 623 0 q 587 242 590 52 q 407 433 585 433 l 138 433 l 138 0 l 0 0 l 0 1013 l 396 1013 q 636 946 539 1013 q 749 731 749 868 q 711 597 749 659 q 608 502 674 534 q 718 370 696 474 q 729 207 722 352 q 781 26 736 62 l 781 0 m 373 551 q 533 594 465 551 q 614 731 614 645 q 532 859 614 815 q 373 896 465 896 l 138 896 l 138 551 l 373 551 "},o:{x_min:0,x_max:713,ha:821,o:"m 357 -25 q 94 91 194 -25 q 0 368 0 202 q 93 642 0 533 q 357 761 193 761 q 618 644 518 761 q 713 368 713 533 q 619 91 713 201 q 357 -25 521 -25 m 357 85 q 528 175 465 85 q 584 369 584 255 q 529 562 584 484 q 357 651 467 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 357 85 250 85 "},"5":{x_min:54.171875,x_max:738,ha:792,o:"m 738 314 q 626 60 738 153 q 382 -23 526 -23 q 155 47 248 -23 q 54 256 54 125 l 183 256 q 259 132 204 174 q 382 91 314 91 q 533 149 471 91 q 602 314 602 213 q 538 469 602 411 q 386 528 475 528 q 284 506 332 528 q 197 439 237 484 l 81 439 l 159 958 l 684 958 l 684 840 l 254 840 l 214 579 q 306 627 258 612 q 407 643 354 643 q 636 552 540 643 q 738 314 738 457 "},"7":{x_min:58.71875,x_max:730.953125,ha:792,o:"m 730 839 q 469 448 560 641 q 335 0 378 255 l 192 0 q 328 441 235 252 q 593 830 421 630 l 58 830 l 58 958 l 730 958 l 730 839 "},K:{x_min:0,x_max:819.46875,ha:906,o:"m 819 0 l 649 0 l 294 509 l 139 355 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},",":{x_min:0,x_max:142,ha:239,o:"m 142 -12 q 105 -132 142 -82 q 0 -205 68 -182 l 0 -138 q 57 -82 40 -124 q 70 0 70 -51 l 0 0 l 0 151 l 142 151 l 142 -12 "},d:{x_min:0,x_max:683,ha:796,o:"m 683 0 l 564 0 l 564 93 q 456 6 516 38 q 327 -25 395 -25 q 87 100 181 -25 q 0 365 0 215 q 90 639 0 525 q 343 763 187 763 q 564 647 486 763 l 564 1013 l 683 1013 l 683 0 m 582 373 q 529 562 582 484 q 361 653 468 653 q 190 561 253 653 q 135 365 135 479 q 189 175 135 254 q 358 85 251 85 q 529 178 468 85 q 582 373 582 258 "},"\xA8":{x_min:-109,x_max:247,ha:232,o:"m 247 1046 l 119 1046 l 119 1189 l 247 1189 l 247 1046 m 19 1046 l -109 1046 l -109 1189 l 19 1189 l 19 1046 "},E:{x_min:0,x_max:736.109375,ha:789,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},Y:{x_min:0,x_max:820,ha:886,o:"m 820 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 534 l 679 1012 l 820 1013 "},'"':{x_min:0,x_max:299,ha:396,o:"m 299 606 l 203 606 l 203 988 l 299 988 l 299 606 m 96 606 l 0 606 l 0 988 l 96 988 l 96 606 "},"\u2039":{x_min:17.984375,x_max:773.609375,ha:792,o:"m 773 40 l 18 376 l 17 465 l 773 799 l 773 692 l 159 420 l 773 149 l 773 40 "},"\u201E":{x_min:0,x_max:364,ha:467,o:"m 141 -12 q 104 -132 141 -82 q 0 -205 67 -182 l 0 -138 q 56 -82 40 -124 q 69 0 69 -51 l 0 0 l 0 151 l 141 151 l 141 -12 m 364 -12 q 327 -132 364 -82 q 222 -205 290 -182 l 222 -138 q 279 -82 262 -124 q 292 0 292 -51 l 222 0 l 222 151 l 364 151 l 364 -12 "},\u03B4:{x_min:1,x_max:710,ha:810,o:"m 710 360 q 616 87 710 196 q 356 -28 518 -28 q 99 82 197 -28 q 1 356 1 192 q 100 606 1 509 q 355 703 199 703 q 180 829 288 754 q 70 903 124 866 l 70 1012 l 643 1012 l 643 901 l 258 901 q 462 763 422 794 q 636 592 577 677 q 710 360 710 485 m 584 365 q 552 501 584 447 q 451 602 521 555 q 372 611 411 611 q 197 541 258 611 q 136 355 136 472 q 190 171 136 245 q 358 85 252 85 q 528 173 465 85 q 584 365 584 252 "},\u03AD:{x_min:0,x_max:634.71875,ha:714,o:"m 634 234 q 527 38 634 110 q 300 -25 433 -25 q 98 29 183 -25 q 0 204 0 93 q 37 313 0 265 q 128 390 67 352 q 56 459 82 419 q 26 555 26 505 q 114 712 26 654 q 295 763 191 763 q 499 700 416 763 q 589 515 589 631 l 478 515 q 419 618 464 580 q 307 657 374 657 q 207 630 253 657 q 151 547 151 598 q 238 445 151 469 q 389 434 280 434 l 389 331 l 349 331 q 206 315 255 331 q 125 210 125 287 q 183 107 125 145 q 302 76 233 76 q 436 117 379 76 q 509 234 493 159 l 634 234 m 520 1040 l 331 819 l 248 819 l 383 1040 l 520 1040 "},\u03C9:{x_min:0,x_max:922,ha:1031,o:"m 922 339 q 856 97 922 203 q 650 -26 780 -26 q 538 9 587 -26 q 461 103 489 44 q 387 12 436 46 q 277 -22 339 -22 q 69 97 147 -22 q 0 339 0 203 q 45 551 0 444 q 161 738 84 643 l 302 738 q 175 553 219 647 q 124 336 124 446 q 155 179 124 249 q 275 88 197 88 q 375 163 341 88 q 400 294 400 219 l 400 572 l 524 572 l 524 294 q 561 135 524 192 q 643 88 591 88 q 762 182 719 88 q 797 342 797 257 q 745 556 797 450 q 619 738 705 638 l 760 738 q 874 551 835 640 q 922 339 922 444 "},"\xB4":{x_min:0,x_max:96,ha:251,o:"m 96 606 l 0 606 l 0 988 l 96 988 l 96 606 "},"\xB1":{x_min:11,x_max:781,ha:792,o:"m 781 490 l 446 490 l 446 255 l 349 255 l 349 490 l 11 490 l 11 586 l 349 586 l 349 819 l 446 819 l 446 586 l 781 586 l 781 490 m 781 21 l 11 21 l 11 115 l 781 115 l 781 21 "},"|":{x_min:343,x_max:449,ha:792,o:"m 449 462 l 343 462 l 343 986 l 449 986 l 449 462 m 449 -242 l 343 -242 l 343 280 l 449 280 l 449 -242 "},\u03CB:{x_min:0,x_max:617,ha:725,o:"m 482 800 l 372 800 l 372 925 l 482 925 l 482 800 m 239 800 l 129 800 l 129 925 l 239 925 l 239 800 m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 "},"\xA7":{x_min:0,x_max:593,ha:690,o:"m 593 425 q 554 312 593 369 q 467 233 516 254 q 537 83 537 172 q 459 -74 537 -12 q 288 -133 387 -133 q 115 -69 184 -133 q 47 96 47 -6 l 166 96 q 199 7 166 40 q 288 -26 232 -26 q 371 -5 332 -26 q 420 60 420 21 q 311 201 420 139 q 108 309 210 255 q 0 490 0 383 q 33 602 0 551 q 124 687 66 654 q 75 743 93 712 q 58 812 58 773 q 133 984 58 920 q 300 1043 201 1043 q 458 987 394 1043 q 529 814 529 925 l 411 814 q 370 908 404 877 q 289 939 336 939 q 213 911 246 939 q 180 841 180 883 q 286 720 180 779 q 484 612 480 615 q 593 425 593 534 m 467 409 q 355 544 467 473 q 196 630 228 612 q 146 587 162 609 q 124 525 124 558 q 239 387 124 462 q 398 298 369 315 q 448 345 429 316 q 467 409 467 375 "},b:{x_min:0,x_max:685,ha:783,o:"m 685 372 q 597 99 685 213 q 347 -25 501 -25 q 219 5 277 -25 q 121 93 161 36 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 634 q 214 723 157 692 q 341 754 272 754 q 591 637 493 754 q 685 372 685 526 m 554 356 q 499 550 554 470 q 328 644 437 644 q 162 556 223 644 q 108 369 108 478 q 160 176 108 256 q 330 83 221 83 q 498 169 435 83 q 554 356 554 245 "},q:{x_min:0,x_max:683,ha:876,o:"m 683 -278 l 564 -278 l 564 97 q 474 8 533 39 q 345 -23 415 -23 q 91 93 188 -23 q 0 364 0 203 q 87 635 0 522 q 337 760 184 760 q 466 727 408 760 q 564 637 523 695 l 564 737 l 683 737 l 683 -278 m 582 375 q 527 564 582 488 q 358 652 466 652 q 190 565 253 652 q 135 377 135 488 q 189 179 135 261 q 361 84 251 84 q 530 179 469 84 q 582 375 582 260 "},\u03A9:{x_min:-.171875,x_max:969.5625,ha:1068,o:"m 969 0 l 555 0 l 555 123 q 744 308 675 194 q 814 558 814 423 q 726 812 814 709 q 484 922 633 922 q 244 820 334 922 q 154 567 154 719 q 223 316 154 433 q 412 123 292 199 l 412 0 l 0 0 l 0 124 l 217 124 q 68 327 122 210 q 15 572 15 444 q 144 911 15 781 q 484 1041 274 1041 q 822 909 691 1041 q 953 569 953 777 q 899 326 953 443 q 750 124 846 210 l 969 124 l 969 0 "},\u03CD:{x_min:0,x_max:617,ha:725,o:"m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 m 535 1040 l 346 819 l 262 819 l 397 1040 l 535 1040 "},z:{x_min:-.015625,x_max:613.890625,ha:697,o:"m 613 0 l 0 0 l 0 100 l 433 630 l 20 630 l 20 738 l 594 738 l 593 636 l 163 110 l 613 110 l 613 0 "},"\u2122":{x_min:0,x_max:894,ha:1e3,o:"m 389 951 l 229 951 l 229 503 l 160 503 l 160 951 l 0 951 l 0 1011 l 389 1011 l 389 951 m 894 503 l 827 503 l 827 939 l 685 503 l 620 503 l 481 937 l 481 503 l 417 503 l 417 1011 l 517 1011 l 653 580 l 796 1010 l 894 1011 l 894 503 "},\u03AE:{x_min:.78125,x_max:697,ha:810,o:"m 697 -278 l 572 -278 l 572 454 q 540 587 572 536 q 425 650 501 650 q 271 579 337 650 q 206 420 206 509 l 206 0 l 81 0 l 81 489 q 73 588 81 562 q 0 644 56 644 l 0 741 q 68 755 38 755 q 158 721 124 755 q 200 630 193 687 q 297 726 234 692 q 434 761 359 761 q 620 692 544 761 q 697 516 697 624 l 697 -278 m 479 1040 l 290 819 l 207 819 l 341 1040 l 479 1040 "},\u0398:{x_min:0,x_max:960,ha:1056,o:"m 960 507 q 833 129 960 280 q 476 -32 698 -32 q 123 129 255 -32 q 0 507 0 280 q 123 883 0 732 q 476 1045 255 1045 q 832 883 696 1045 q 960 507 960 732 m 817 500 q 733 789 817 669 q 476 924 639 924 q 223 792 317 924 q 142 507 142 675 q 222 222 142 339 q 476 89 315 89 q 730 218 636 89 q 817 500 817 334 m 716 449 l 243 449 l 243 571 l 716 571 l 716 449 "},"\xAE":{x_min:-3,x_max:1008,ha:1106,o:"m 503 532 q 614 562 566 532 q 672 658 672 598 q 614 747 672 716 q 503 772 569 772 l 338 772 l 338 532 l 503 532 m 502 -7 q 123 151 263 -7 q -3 501 -3 294 q 123 851 -3 706 q 502 1011 263 1011 q 881 851 739 1011 q 1008 501 1008 708 q 883 151 1008 292 q 502 -7 744 -7 m 502 60 q 830 197 709 60 q 940 501 940 322 q 831 805 940 681 q 502 944 709 944 q 174 805 296 944 q 65 501 65 680 q 173 197 65 320 q 502 60 294 60 m 788 146 l 678 146 q 653 316 655 183 q 527 449 652 449 l 338 449 l 338 146 l 241 146 l 241 854 l 518 854 q 688 808 621 854 q 766 658 766 755 q 739 563 766 607 q 668 497 713 519 q 751 331 747 472 q 788 164 756 190 l 788 146 "},"~":{x_min:0,x_max:833,ha:931,o:"m 833 958 q 778 753 833 831 q 594 665 716 665 q 402 761 502 665 q 240 857 302 857 q 131 795 166 857 q 104 665 104 745 l 0 665 q 54 867 0 789 q 237 958 116 958 q 429 861 331 958 q 594 765 527 765 q 704 827 670 765 q 729 958 729 874 l 833 958 "},\u0395:{x_min:0,x_max:736.21875,ha:778,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},"\xB3":{x_min:0,x_max:450,ha:547,o:"m 450 552 q 379 413 450 464 q 220 366 313 366 q 69 414 130 366 q 0 567 0 470 l 85 567 q 126 470 85 504 q 225 437 168 437 q 320 467 280 437 q 360 552 360 498 q 318 632 360 608 q 213 657 276 657 q 195 657 203 657 q 176 657 181 657 l 176 722 q 279 733 249 722 q 334 815 334 752 q 300 881 334 856 q 220 907 267 907 q 133 875 169 907 q 97 781 97 844 l 15 781 q 78 926 15 875 q 220 972 135 972 q 364 930 303 972 q 426 817 426 888 q 344 697 426 733 q 421 642 392 681 q 450 552 450 603 "},"[":{x_min:0,x_max:273.609375,ha:371,o:"m 273 -281 l 0 -281 l 0 1013 l 273 1013 l 273 920 l 124 920 l 124 -187 l 273 -187 l 273 -281 "},L:{x_min:0,x_max:645.828125,ha:696,o:"m 645 0 l 0 0 l 0 1013 l 140 1013 l 140 126 l 645 126 l 645 0 "},\u03C3:{x_min:0,x_max:803.390625,ha:894,o:"m 803 628 l 633 628 q 713 368 713 512 q 618 93 713 204 q 357 -25 518 -25 q 94 91 194 -25 q 0 368 0 201 q 94 644 0 533 q 356 761 194 761 q 481 750 398 761 q 608 739 564 739 l 803 739 l 803 628 m 360 85 q 529 180 467 85 q 584 374 584 262 q 527 566 584 490 q 352 651 463 651 q 187 559 247 651 q 135 368 135 478 q 189 175 135 254 q 360 85 251 85 "},\u03B6:{x_min:0,x_max:573,ha:642,o:"m 573 -40 q 553 -162 573 -97 q 510 -278 543 -193 l 400 -278 q 441 -187 428 -219 q 462 -90 462 -132 q 378 -14 462 -14 q 108 45 197 -14 q 0 290 0 117 q 108 631 0 462 q 353 901 194 767 l 55 901 l 55 1012 l 561 1012 l 561 924 q 261 669 382 831 q 128 301 128 489 q 243 117 128 149 q 458 98 350 108 q 573 -40 573 80 "},\u03B8:{x_min:0,x_max:674,ha:778,o:"m 674 496 q 601 160 674 304 q 336 -26 508 -26 q 73 153 165 -26 q 0 485 0 296 q 72 840 0 683 q 343 1045 166 1045 q 605 844 516 1045 q 674 496 674 692 m 546 579 q 498 798 546 691 q 336 935 437 935 q 178 798 237 935 q 126 579 137 701 l 546 579 m 546 475 l 126 475 q 170 233 126 348 q 338 80 230 80 q 504 233 447 80 q 546 475 546 346 "},\u039F:{x_min:0,x_max:958,ha:1054,o:"m 485 1042 q 834 883 703 1042 q 958 511 958 735 q 834 136 958 287 q 481 -26 701 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 729 q 485 1042 263 1042 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 670 q 480 913 640 913 q 226 785 321 913 q 142 504 142 671 q 226 224 142 339 q 480 98 319 98 "},\u0393:{x_min:0,x_max:705.28125,ha:749,o:"m 705 886 l 140 886 l 140 0 l 0 0 l 0 1012 l 705 1012 l 705 886 "}," ":{x_min:0,x_max:0,ha:375},"%":{x_min:-3,x_max:1089,ha:1186,o:"m 845 0 q 663 76 731 0 q 602 244 602 145 q 661 412 602 344 q 845 489 728 489 q 1027 412 959 489 q 1089 244 1089 343 q 1029 76 1089 144 q 845 0 962 0 m 844 103 q 945 143 909 103 q 981 243 981 184 q 947 340 981 301 q 844 385 909 385 q 744 342 781 385 q 708 243 708 300 q 741 147 708 186 q 844 103 780 103 m 888 986 l 284 -25 l 199 -25 l 803 986 l 888 986 m 241 468 q 58 545 126 468 q -3 715 -3 615 q 56 881 -3 813 q 238 958 124 958 q 421 881 353 958 q 483 712 483 813 q 423 544 483 612 q 241 468 356 468 m 241 855 q 137 811 175 855 q 100 710 100 768 q 136 612 100 653 q 240 572 172 572 q 344 614 306 572 q 382 713 382 656 q 347 810 382 771 q 241 855 308 855 "},P:{x_min:0,x_max:726,ha:806,o:"m 424 1013 q 640 931 555 1013 q 726 719 726 850 q 637 506 726 587 q 413 426 548 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 379 889 l 140 889 l 140 548 l 372 548 q 522 589 459 548 q 593 720 593 637 q 528 845 593 801 q 379 889 463 889 "},\u0388:{x_min:0,x_max:1078.21875,ha:1118,o:"m 1078 0 l 342 0 l 342 1013 l 1067 1013 l 1067 889 l 481 889 l 481 585 l 1019 585 l 1019 467 l 481 467 l 481 125 l 1078 125 l 1078 0 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},\u038F:{x_min:.125,x_max:1136.546875,ha:1235,o:"m 1136 0 l 722 0 l 722 123 q 911 309 842 194 q 981 558 981 423 q 893 813 981 710 q 651 923 800 923 q 411 821 501 923 q 321 568 321 720 q 390 316 321 433 q 579 123 459 200 l 579 0 l 166 0 l 166 124 l 384 124 q 235 327 289 210 q 182 572 182 444 q 311 912 182 782 q 651 1042 441 1042 q 989 910 858 1042 q 1120 569 1120 778 q 1066 326 1120 443 q 917 124 1013 210 l 1136 124 l 1136 0 m 277 1040 l 83 800 l 0 800 l 140 1041 l 277 1040 "},_:{x_min:0,x_max:705.5625,ha:803,o:"m 705 -334 l 0 -334 l 0 -234 l 705 -234 l 705 -334 "},\u03AA:{x_min:-110,x_max:246,ha:275,o:"m 246 1046 l 118 1046 l 118 1189 l 246 1189 l 246 1046 m 18 1046 l -110 1046 l -110 1189 l 18 1189 l 18 1046 m 136 0 l 0 0 l 0 1012 l 136 1012 l 136 0 "},"+":{x_min:23,x_max:768,ha:792,o:"m 768 372 l 444 372 l 444 0 l 347 0 l 347 372 l 23 372 l 23 468 l 347 468 l 347 840 l 444 840 l 444 468 l 768 468 l 768 372 "},"\xBD":{x_min:0,x_max:1050,ha:1149,o:"m 1050 0 l 625 0 q 712 178 625 108 q 878 277 722 187 q 967 385 967 328 q 932 456 967 429 q 850 484 897 484 q 759 450 798 484 q 721 352 721 416 l 640 352 q 706 502 640 448 q 851 551 766 551 q 987 509 931 551 q 1050 385 1050 462 q 976 251 1050 301 q 829 179 902 215 q 717 68 740 133 l 1050 68 l 1050 0 m 834 985 l 215 -28 l 130 -28 l 750 984 l 834 985 m 224 422 l 142 422 l 142 811 l 0 811 l 0 867 q 104 889 62 867 q 164 973 157 916 l 224 973 l 224 422 "},\u03A1:{x_min:0,x_max:720,ha:783,o:"m 424 1013 q 637 933 554 1013 q 720 723 720 853 q 633 508 720 591 q 413 426 546 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 378 889 l 140 889 l 140 548 l 371 548 q 521 589 458 548 q 592 720 592 637 q 527 845 592 801 q 378 889 463 889 "},"'":{x_min:0,x_max:139,ha:236,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 "},\u00AA:{x_min:0,x_max:350,ha:397,o:"m 350 625 q 307 616 328 616 q 266 631 281 616 q 247 673 251 645 q 190 628 225 644 q 116 613 156 613 q 32 641 64 613 q 0 722 0 669 q 72 826 0 800 q 247 866 159 846 l 247 887 q 220 934 247 916 q 162 953 194 953 q 104 934 129 953 q 76 882 80 915 l 16 882 q 60 976 16 941 q 166 1011 104 1011 q 266 979 224 1011 q 308 891 308 948 l 308 706 q 311 679 308 688 q 331 670 315 670 l 350 672 l 350 625 m 247 757 l 247 811 q 136 790 175 798 q 64 726 64 773 q 83 682 64 697 q 132 667 103 667 q 207 690 174 667 q 247 757 247 718 "},"\u0385":{x_min:0,x_max:450,ha:553,o:"m 450 800 l 340 800 l 340 925 l 450 925 l 450 800 m 406 1040 l 212 800 l 129 800 l 269 1040 l 406 1040 m 110 800 l 0 800 l 0 925 l 110 925 l 110 800 "},T:{x_min:0,x_max:777,ha:835,o:"m 777 894 l 458 894 l 458 0 l 319 0 l 319 894 l 0 894 l 0 1013 l 777 1013 l 777 894 "},\u03A6:{x_min:0,x_max:915,ha:997,o:"m 527 0 l 389 0 l 389 122 q 110 231 220 122 q 0 509 0 340 q 110 785 0 677 q 389 893 220 893 l 389 1013 l 527 1013 l 527 893 q 804 786 693 893 q 915 509 915 679 q 805 231 915 341 q 527 122 696 122 l 527 0 m 527 226 q 712 310 641 226 q 779 507 779 389 q 712 705 779 627 q 527 787 641 787 l 527 226 m 389 226 l 389 787 q 205 698 275 775 q 136 505 136 620 q 206 308 136 391 q 389 226 276 226 "},"\u204B":{x_min:0,x_max:0,ha:694},j:{x_min:-77.78125,x_max:167,ha:349,o:"m 167 871 l 42 871 l 42 1013 l 167 1013 l 167 871 m 167 -80 q 121 -231 167 -184 q -26 -278 76 -278 l -77 -278 l -77 -164 l -41 -164 q 26 -143 11 -164 q 42 -65 42 -122 l 42 737 l 167 737 l 167 -80 "},\u03A3:{x_min:0,x_max:756.953125,ha:819,o:"m 756 0 l 0 0 l 0 107 l 395 523 l 22 904 l 22 1013 l 745 1013 l 745 889 l 209 889 l 566 523 l 187 125 l 756 125 l 756 0 "},"1":{x_min:215.671875,x_max:574,ha:792,o:"m 574 0 l 442 0 l 442 697 l 215 697 l 215 796 q 386 833 330 796 q 475 986 447 875 l 574 986 l 574 0 "},"\u203A":{x_min:18.0625,x_max:774,ha:792,o:"m 774 376 l 18 40 l 18 149 l 631 421 l 18 692 l 18 799 l 774 465 l 774 376 "},"<":{x_min:17.984375,x_max:773.609375,ha:792,o:"m 773 40 l 18 376 l 17 465 l 773 799 l 773 692 l 159 420 l 773 149 l 773 40 "},"\xA3":{x_min:0,x_max:704.484375,ha:801,o:"m 704 41 q 623 -10 664 5 q 543 -26 583 -26 q 359 15 501 -26 q 243 36 288 36 q 158 23 197 36 q 73 -21 119 10 l 6 76 q 125 195 90 150 q 175 331 175 262 q 147 443 175 383 l 0 443 l 0 512 l 108 512 q 43 734 43 623 q 120 929 43 854 q 358 1010 204 1010 q 579 936 487 1010 q 678 729 678 857 l 678 684 l 552 684 q 504 838 552 780 q 362 896 457 896 q 216 852 263 896 q 176 747 176 815 q 199 627 176 697 q 248 512 217 574 l 468 512 l 468 443 l 279 443 q 297 356 297 398 q 230 194 297 279 q 153 107 211 170 q 227 133 190 125 q 293 142 264 142 q 410 119 339 142 q 516 96 482 96 q 579 105 550 96 q 648 142 608 115 l 704 41 "},t:{x_min:0,x_max:367,ha:458,o:"m 367 0 q 312 -5 339 -2 q 262 -8 284 -8 q 145 28 183 -8 q 108 143 108 64 l 108 638 l 0 638 l 0 738 l 108 738 l 108 944 l 232 944 l 232 738 l 367 738 l 367 638 l 232 638 l 232 185 q 248 121 232 140 q 307 102 264 102 q 345 104 330 102 q 367 107 360 107 l 367 0 "},"\xAC":{x_min:0,x_max:706,ha:803,o:"m 706 411 l 706 158 l 630 158 l 630 335 l 0 335 l 0 411 l 706 411 "},\u03BB:{x_min:0,x_max:750,ha:803,o:"m 750 -7 q 679 -15 716 -15 q 538 59 591 -15 q 466 214 512 97 l 336 551 l 126 0 l 0 0 l 270 705 q 223 837 247 770 q 116 899 190 899 q 90 898 100 899 l 90 1004 q 152 1011 125 1011 q 298 938 244 1011 q 373 783 326 901 l 605 192 q 649 115 629 136 q 716 95 669 95 l 736 95 q 750 97 745 97 l 750 -7 "},W:{x_min:0,x_max:1263.890625,ha:1351,o:"m 1263 1013 l 995 0 l 859 0 l 627 837 l 405 0 l 265 0 l 0 1013 l 136 1013 l 342 202 l 556 1013 l 701 1013 l 921 207 l 1133 1012 l 1263 1013 "},">":{x_min:18.0625,x_max:774,ha:792,o:"m 774 376 l 18 40 l 18 149 l 631 421 l 18 692 l 18 799 l 774 465 l 774 376 "},v:{x_min:0,x_max:675.15625,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 737 l 340 147 l 541 737 l 675 738 "},\u03C4:{x_min:.28125,x_max:644.5,ha:703,o:"m 644 628 l 382 628 l 382 179 q 388 120 382 137 q 436 91 401 91 q 474 94 447 91 q 504 97 501 97 l 504 0 q 454 -9 482 -5 q 401 -14 426 -14 q 278 67 308 -14 q 260 233 260 118 l 260 628 l 0 628 l 0 739 l 644 739 l 644 628 "},\u03BE:{x_min:0,x_max:624.9375,ha:699,o:"m 624 -37 q 608 -153 624 -96 q 563 -278 593 -211 l 454 -278 q 491 -183 486 -200 q 511 -83 511 -126 q 484 -23 511 -44 q 370 1 452 1 q 323 0 354 1 q 283 -1 293 -1 q 84 76 169 -1 q 0 266 0 154 q 56 431 0 358 q 197 538 108 498 q 94 613 134 562 q 54 730 54 665 q 77 823 54 780 q 143 901 101 867 l 27 901 l 27 1012 l 576 1012 l 576 901 l 380 901 q 244 863 303 901 q 178 745 178 820 q 312 600 178 636 q 532 582 380 582 l 532 479 q 276 455 361 479 q 118 281 118 410 q 165 173 118 217 q 274 120 208 133 q 494 101 384 110 q 624 -37 624 76 "},"&":{x_min:-3,x_max:894.25,ha:992,o:"m 894 0 l 725 0 l 624 123 q 471 0 553 40 q 306 -41 390 -41 q 168 -7 231 -41 q 62 92 105 26 q 14 187 31 139 q -3 276 -3 235 q 55 433 -3 358 q 248 581 114 508 q 170 689 196 640 q 137 817 137 751 q 214 985 137 922 q 384 1041 284 1041 q 548 988 483 1041 q 622 824 622 928 q 563 666 622 739 q 431 556 516 608 l 621 326 q 649 407 639 361 q 663 493 653 426 l 781 493 q 703 229 781 352 l 894 0 m 504 818 q 468 908 504 877 q 384 940 433 940 q 293 907 331 940 q 255 818 255 875 q 289 714 255 767 q 363 628 313 678 q 477 729 446 682 q 504 818 504 771 m 556 209 l 314 499 q 179 395 223 449 q 135 283 135 341 q 146 222 135 253 q 183 158 158 192 q 333 80 241 80 q 556 209 448 80 "},\u039B:{x_min:0,x_max:862.5,ha:942,o:"m 862 0 l 719 0 l 426 847 l 143 0 l 0 0 l 356 1013 l 501 1013 l 862 0 "},I:{x_min:41,x_max:180,ha:293,o:"m 180 0 l 41 0 l 41 1013 l 180 1013 l 180 0 "},G:{x_min:0,x_max:921,ha:1011,o:"m 921 0 l 832 0 l 801 136 q 655 15 741 58 q 470 -28 568 -28 q 126 133 259 -28 q 0 499 0 284 q 125 881 0 731 q 486 1043 259 1043 q 763 957 647 1043 q 905 709 890 864 l 772 709 q 668 866 747 807 q 486 926 589 926 q 228 795 322 926 q 142 507 142 677 q 228 224 142 342 q 483 94 323 94 q 712 195 625 94 q 796 435 796 291 l 477 435 l 477 549 l 921 549 l 921 0 "},\u03B0:{x_min:0,x_max:617,ha:725,o:"m 524 800 l 414 800 l 414 925 l 524 925 l 524 800 m 183 800 l 73 800 l 73 925 l 183 925 l 183 800 m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 m 489 1040 l 300 819 l 216 819 l 351 1040 l 489 1040 "},"`":{x_min:0,x_max:138.890625,ha:236,o:"m 138 699 l 0 699 l 0 861 q 36 974 0 929 q 138 1041 72 1020 l 138 977 q 82 931 95 969 q 69 839 69 893 l 138 839 l 138 699 "},"\xB7":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 "},\u03A5:{x_min:.328125,x_max:819.515625,ha:889,o:"m 819 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 533 l 679 1013 l 819 1013 "},r:{x_min:0,x_max:355.5625,ha:432,o:"m 355 621 l 343 621 q 179 569 236 621 q 122 411 122 518 l 122 0 l 0 0 l 0 737 l 117 737 l 117 604 q 204 719 146 686 q 355 753 262 753 l 355 621 "},x:{x_min:0,x_max:675,ha:764,o:"m 675 0 l 525 0 l 331 286 l 144 0 l 0 0 l 256 379 l 12 738 l 157 737 l 336 473 l 516 738 l 661 738 l 412 380 l 675 0 "},\u03BC:{x_min:0,x_max:696.609375,ha:747,o:"m 696 -4 q 628 -14 657 -14 q 498 97 513 -14 q 422 8 470 41 q 313 -24 374 -24 q 207 3 258 -24 q 120 80 157 31 l 120 -278 l 0 -278 l 0 738 l 124 738 l 124 343 q 165 172 124 246 q 308 82 216 82 q 451 177 402 82 q 492 358 492 254 l 492 738 l 616 738 l 616 214 q 623 136 616 160 q 673 92 636 92 q 696 95 684 92 l 696 -4 "},h:{x_min:0,x_max:615,ha:724,o:"m 615 472 l 615 0 l 490 0 l 490 454 q 456 590 490 535 q 338 654 416 654 q 186 588 251 654 q 122 436 122 522 l 122 0 l 0 0 l 0 1013 l 122 1013 l 122 633 q 218 727 149 694 q 362 760 287 760 q 552 676 484 760 q 615 472 615 600 "},".":{x_min:0,x_max:142,ha:239,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},\u03C6:{x_min:-2,x_max:878,ha:974,o:"m 496 -279 l 378 -279 l 378 -17 q 101 88 204 -17 q -2 367 -2 194 q 68 626 -2 510 q 283 758 151 758 l 283 646 q 167 537 209 626 q 133 373 133 462 q 192 177 133 254 q 378 93 259 93 l 378 758 q 445 764 426 763 q 476 765 464 765 q 765 659 653 765 q 878 377 878 553 q 771 96 878 209 q 496 -17 665 -17 l 496 -279 m 496 93 l 514 93 q 687 183 623 93 q 746 380 746 265 q 691 569 746 491 q 522 658 629 658 l 496 656 l 496 93 "},";":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 m 142 -12 q 105 -132 142 -82 q 0 -206 68 -182 l 0 -138 q 58 -82 43 -123 q 68 0 68 -56 l 0 0 l 0 151 l 142 151 l 142 -12 "},f:{x_min:0,x_max:378,ha:472,o:"m 378 638 l 246 638 l 246 0 l 121 0 l 121 638 l 0 638 l 0 738 l 121 738 q 137 935 121 887 q 290 1028 171 1028 q 320 1027 305 1028 q 378 1021 334 1026 l 378 908 q 323 918 346 918 q 257 870 273 918 q 246 780 246 840 l 246 738 l 378 738 l 378 638 "},"\u201C":{x_min:1,x_max:348.21875,ha:454,o:"m 140 670 l 1 670 l 1 830 q 37 943 1 897 q 140 1011 74 990 l 140 947 q 82 900 97 940 q 68 810 68 861 l 140 810 l 140 670 m 348 670 l 209 670 l 209 830 q 245 943 209 897 q 348 1011 282 990 l 348 947 q 290 900 305 940 q 276 810 276 861 l 348 810 l 348 670 "},A:{x_min:.03125,x_max:906.953125,ha:1008,o:"m 906 0 l 756 0 l 648 303 l 251 303 l 142 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 610 421 l 452 867 l 293 421 l 610 421 "},"6":{x_min:53,x_max:739,ha:792,o:"m 739 312 q 633 62 739 162 q 400 -31 534 -31 q 162 78 257 -31 q 53 439 53 206 q 178 859 53 712 q 441 986 284 986 q 643 912 559 986 q 732 713 732 833 l 601 713 q 544 830 594 786 q 426 875 494 875 q 268 793 331 875 q 193 517 193 697 q 301 597 240 570 q 427 624 362 624 q 643 540 552 624 q 739 312 739 451 m 603 298 q 540 461 603 400 q 404 516 484 516 q 268 461 323 516 q 207 300 207 401 q 269 137 207 198 q 405 83 325 83 q 541 137 486 83 q 603 298 603 197 "},"\u2018":{x_min:1,x_max:139.890625,ha:236,o:"m 139 670 l 1 670 l 1 830 q 37 943 1 897 q 139 1011 74 990 l 139 947 q 82 900 97 940 q 68 810 68 861 l 139 810 l 139 670 "},\u03CA:{x_min:-70,x_max:283,ha:361,o:"m 283 800 l 173 800 l 173 925 l 283 925 l 283 800 m 40 800 l -70 800 l -70 925 l 40 925 l 40 800 m 283 3 q 232 -10 257 -5 q 181 -15 206 -15 q 84 26 118 -15 q 41 200 41 79 l 41 737 l 166 737 l 167 215 q 171 141 167 157 q 225 101 182 101 q 247 103 238 101 q 283 112 256 104 l 283 3 "},\u03C0:{x_min:-.21875,x_max:773.21875,ha:857,o:"m 773 -7 l 707 -11 q 575 40 607 -11 q 552 174 552 77 l 552 226 l 552 626 l 222 626 l 222 0 l 97 0 l 97 626 l 0 626 l 0 737 l 773 737 l 773 626 l 676 626 l 676 171 q 695 103 676 117 q 773 90 714 90 l 773 -7 "},\u03AC:{x_min:0,x_max:765.5625,ha:809,o:"m 765 -4 q 698 -14 726 -14 q 564 97 586 -14 q 466 7 525 40 q 337 -26 407 -26 q 88 98 186 -26 q 0 369 0 212 q 88 637 0 525 q 337 760 184 760 q 465 727 407 760 q 563 637 524 695 l 563 738 l 685 738 l 685 222 q 693 141 685 168 q 748 94 708 94 q 765 95 760 94 l 765 -4 m 584 371 q 531 562 584 485 q 360 653 470 653 q 192 566 254 653 q 135 379 135 489 q 186 181 135 261 q 358 84 247 84 q 528 176 465 84 q 584 371 584 260 m 604 1040 l 415 819 l 332 819 l 466 1040 l 604 1040 "},O:{x_min:0,x_max:958,ha:1057,o:"m 485 1041 q 834 882 702 1041 q 958 512 958 734 q 834 136 958 287 q 481 -26 702 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 728 q 485 1041 263 1041 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 669 q 480 912 640 912 q 226 784 321 912 q 142 504 142 670 q 226 224 142 339 q 480 98 319 98 "},n:{x_min:0,x_max:615,ha:724,o:"m 615 463 l 615 0 l 490 0 l 490 454 q 453 592 490 537 q 331 656 410 656 q 178 585 240 656 q 117 421 117 514 l 117 0 l 0 0 l 0 738 l 117 738 l 117 630 q 218 728 150 693 q 359 764 286 764 q 552 675 484 764 q 615 463 615 593 "},"3":{x_min:54,x_max:737,ha:792,o:"m 737 284 q 635 55 737 141 q 399 -25 541 -25 q 156 52 248 -25 q 54 308 54 140 l 185 308 q 245 147 185 202 q 395 96 302 96 q 539 140 484 96 q 602 280 602 190 q 510 429 602 390 q 324 454 451 454 l 324 565 q 487 584 441 565 q 565 719 565 617 q 515 835 565 791 q 395 879 466 879 q 255 824 307 879 q 203 661 203 769 l 78 661 q 166 909 78 822 q 387 992 250 992 q 603 921 513 992 q 701 723 701 844 q 669 607 701 656 q 578 524 637 558 q 696 434 655 499 q 737 284 737 369 "},"9":{x_min:53,x_max:739,ha:792,o:"m 739 524 q 619 94 739 241 q 362 -32 516 -32 q 150 47 242 -32 q 59 244 59 126 l 191 244 q 246 129 191 176 q 373 82 301 82 q 526 161 466 82 q 597 440 597 255 q 363 334 501 334 q 130 432 216 334 q 53 650 53 521 q 134 880 53 786 q 383 986 226 986 q 659 841 566 986 q 739 524 739 719 m 388 449 q 535 514 480 449 q 585 658 585 573 q 535 805 585 744 q 388 873 480 873 q 242 809 294 873 q 191 658 191 745 q 239 514 191 572 q 388 449 292 449 "},l:{x_min:41,x_max:166,ha:279,o:"m 166 0 l 41 0 l 41 1013 l 166 1013 l 166 0 "},"\xA4":{x_min:40.09375,x_max:728.796875,ha:825,o:"m 728 304 l 649 224 l 512 363 q 383 331 458 331 q 256 363 310 331 l 119 224 l 40 304 l 177 441 q 150 553 150 493 q 184 673 150 621 l 40 818 l 119 898 l 267 749 q 321 766 291 759 q 384 773 351 773 q 447 766 417 773 q 501 749 477 759 l 649 898 l 728 818 l 585 675 q 612 618 604 648 q 621 553 621 587 q 591 441 621 491 l 728 304 m 384 682 q 280 643 318 682 q 243 551 243 604 q 279 461 243 499 q 383 423 316 423 q 487 461 449 423 q 525 553 525 500 q 490 641 525 605 q 384 682 451 682 "},\u03BA:{x_min:0,x_max:632.328125,ha:679,o:"m 632 0 l 482 0 l 225 384 l 124 288 l 124 0 l 0 0 l 0 738 l 124 738 l 124 446 l 433 738 l 596 738 l 312 466 l 632 0 "},"4":{x_min:48,x_max:742.453125,ha:792,o:"m 742 243 l 602 243 l 602 0 l 476 0 l 476 243 l 48 243 l 48 368 l 476 958 l 602 958 l 602 354 l 742 354 l 742 243 m 476 354 l 476 792 l 162 354 l 476 354 "},p:{x_min:0,x_max:685,ha:786,o:"m 685 364 q 598 96 685 205 q 350 -23 504 -23 q 121 89 205 -23 l 121 -278 l 0 -278 l 0 738 l 121 738 l 121 633 q 220 726 159 691 q 351 761 280 761 q 598 636 504 761 q 685 364 685 522 m 557 371 q 501 560 557 481 q 330 651 437 651 q 162 559 223 651 q 108 366 108 479 q 162 177 108 254 q 333 87 224 87 q 502 178 441 87 q 557 371 557 258 "},"\u2021":{x_min:0,x_max:777,ha:835,o:"m 458 238 l 458 0 l 319 0 l 319 238 l 0 238 l 0 360 l 319 360 l 319 681 l 0 683 l 0 804 l 319 804 l 319 1015 l 458 1013 l 458 804 l 777 804 l 777 683 l 458 683 l 458 360 l 777 360 l 777 238 l 458 238 "},\u03C8:{x_min:0,x_max:808,ha:907,o:"m 465 -278 l 341 -278 l 341 -15 q 87 102 180 -15 q 0 378 0 210 l 0 739 l 133 739 l 133 379 q 182 195 133 275 q 341 98 242 98 l 341 922 l 465 922 l 465 98 q 623 195 563 98 q 675 382 675 278 l 675 742 l 808 742 l 808 381 q 720 104 808 213 q 466 -13 627 -13 l 465 -278 "},\u03B7:{x_min:.78125,x_max:697,ha:810,o:"m 697 -278 l 572 -278 l 572 454 q 540 587 572 536 q 425 650 501 650 q 271 579 337 650 q 206 420 206 509 l 206 0 l 81 0 l 81 489 q 73 588 81 562 q 0 644 56 644 l 0 741 q 68 755 38 755 q 158 720 124 755 q 200 630 193 686 q 297 726 234 692 q 434 761 359 761 q 620 692 544 761 q 697 516 697 624 l 697 -278 "}},cssFontWeight:"normal",ascender:1189,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-334,xMin:-111,yMax:1189,xMax:1672},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Regular",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr/",full_font_name:"Helvetiker",font_family_name:"Helvetiker",copyright:"Copyright (c) \u039Cagenta ltd, 2004",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"\u039Cagenta ltd:Helvetiker:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"\u039Cagenta ltd",font_sub_family_name:"Regular"},descender:-334,familyName:"Helvetiker",lineHeight:1522,underlineThickness:50};var jx=new Rf(em),Qx={gold:"#e4b257",bronze:"#7c5735",glass:"#435d68",darkglass:"#233542",lightglass:"#77939a",warmglass:"#ab967a",ivory:"#ffefd1",neon:"#fff0a9",redneon:"#ff4737",tealneon:"#40ffe2",black:"#1c1e23",roof:"#817e77"},kd=new Ms(1,1,1),$x=new jr(1,22,14),ev=new z(0,1,0),ho=(...i)=>new z(...i);function tv(i,e,t,n){let s=new Float32Array(e*3),r=new Float32Array(e*3),o=n?new Float32Array(e*4):null,a=!1;if(e>=65536){let d=e;for(let g=i.length-1;g>=0&&d>65535&&!a;g--){let x=i[g].g;if(d-=x.attributes.position.count,!x.index)a=!0;else for(let m=x.index.array.length-1;m>=0;m--)if(d+x.index.array[m]>=65535){a=!0;break}}}let c=a?new Uint32Array(t):new Uint16Array(t),l=new st,h=0,f=0;for(let d of i){let{g,m:x,w:m,h:p,d:A}=d,v=g===kd,_=g.attributes.position,w=g.attributes.normal,T=_.count,C=_.itemSize===3&&w.itemSize===3&&!_.normalized&&!w.normalized&&!_.isInterleavedBufferAttribute&&!w.isInterleavedBufferAttribute&&!_.isFloat16BufferAttribute&&!w.isFloat16BufferAttribute,E=_.array,b=w.array,S=x.elements,B=l.getNormalMatrix(x).elements;for(let N=0,R=3*h;N<T;N++,R+=3){let V=N*3,W=C?E[V]:_.getX(N),L=C?E[V+1]:_.getY(N),P=C?E[V+2]:_.getZ(N);if(s[R]=S[0]*W+S[4]*L+S[8]*P+S[12],s[R+1]=S[1]*W+S[5]*L+S[9]*P+S[13],s[R+2]=S[2]*W+S[6]*L+S[10]*P+S[14],v&&N&3)r[R]=r[R-3],r[R+1]=r[R-2],r[R+2]=r[R-1];else{let q=C?b[V]:w.getX(N),F=C?b[V+1]:w.getY(N),M=C?b[V+2]:w.getZ(N),I=B[0]*q+B[3]*F+B[6]*M,y=B[1]*q+B[4]*F+B[7]*M,D=B[2]*q+B[5]*F+B[8]*M,k=1/(Math.sqrt(I*I+y*y+D*D)||1);r[R]=I*k,r[R+1]=y*k,r[R+2]=D*k}}if(o&&v)for(let N=0,R=4*h;N<24;N++,R+=4){let V=N<8?A:m,W=N>=8&&N<16?A:p;o[R]=((N&1)-.5)*V,o[R+1]=(.5-(N>>1&1))*W,o[R+2]=V,o[R+3]=W}if(g.index){let N=g.index.array;for(let R=0;R<N.length;R++)c[f++]=h+N[R]}else for(let N=0;N<T;N++)c[f++]=h+N;h+=T}let u=new Mt;return u.setAttribute("position",new Yt(s,3)),u.setAttribute("normal",new Yt(r,3)),u.setIndex(new Yt(c,1)),o&&u.setAttribute("edgeData",new Yt(o,4)),u}function Ql(i=!1){let e=new Map,t=new Map,n=new Map,s=new Le,r=0,o=ho(),a=ho(),c=new Li,l=new Yn,h=(d,g,x)=>l.setFromEuler(c.set(d,g,x,"YXZ"));function f(d,g,x,m,p,A,v,_,w){if(!_||!Number.isFinite(g)||!Number.isFinite(x)||!Number.isFinite(m)||!Number.isFinite(p)||!Number.isFinite(A)||!Number.isFinite(v))throw new Error("Invalid geometry "+JSON.stringify([_,g,x,m,p,A,v]));let T=e.get(_);T||(T={parts:[],vertices:0,indices:0},e.set(_,T)),p=Math.abs(p),A=Math.abs(A),v=Math.abs(v);let C=new Le().compose(o.set(g,x,m),w,a.set(p||1e-4,A||1e-4,v||1e-4)).premultiply(s);T.parts.push({g:d,m:C,w:p,h:A,d:v}),T.vertices+=d.attributes.position.count,T.indices+=d.index?d.index.array.length:d.attributes.position.count,r++}return{mesh(d,g){let{position:x,normal:m}=d.attributes;f({attributes:{position:x.clone(),normal:m.clone()},index:d.index?.clone()},0,0,0,1,1,1,g,h(0,0,0))},box(d,g,x,m,p,A,v,_=0,w=0,T=0){f(kd,d,g,x,m,p,A,v,h(T,_,w))},cyl(d,g,x,m,p,A,v,_=32,w=0,T=0,C=0){let E=m+","+p+","+_,b=t.get(E);b||(b=new cl(m,p,1,_),t.set(E,b)),f(b,d,g,x,1,A,1,v,h(w,C,T))},ball(d,g,x,m,p,A,v){f($x,d,g,x,m,p,A,v,h(0,0,0))},beam(d,g,x,m,p){let A=ho(...g).sub(ho(...d)),v=ho(...d).lerp(ho(...g),.5),_=A.length();_&&f(kd,v.x,v.y,v.z,x,_,m,p,new Yn().setFromUnitVectors(ev,A.normalize()))},text(d,g,x,m,p,A,v,_=0){if(!String(d).trim())return;let w=String(d),T=n.get(w);if(!T){let S=new Jr(jx.generateShapes(w,1),{depth:.03,bevelEnabled:!1,curveSegments:7});S.computeBoundingBox(),T={g:S,S:S.boundingBox.getSize(ho())},S.center(),n.set(w,T)}let{g:C,S:E}=T,b=String(d)==="I"?Math.min(p,A*.175):p;f(C,g,x,m,b/E.x,A/E.y,Math.min(A,1),v,h(0,_,0))},group(d,g,x,m,p){let A=s;s=A.clone().multiply(new Le().makeRotationY(m).setPosition(d,g,x)),p(),s=A},end(){let d=new On;d.userData.pieces=r;for(let[g,x]of e){let m=tv(x.parts,x.vertices,x.indices,i),p=/glass/.test(g),A=g=="gold"||g=="bronze",v=/neon/.test(g),_=["#91999f","#c4c7c3"].includes(g),w=["#111519","#181d23","#242930"].includes(g),T=g.startsWith("neon#")?g.slice(4):Qx[g]||g,C=new ii({color:T,metalness:A?.68:p?.46:.04,roughness:p?.19:A?.29:.73,emissive:v?T:0,emissiveIntensity:v?.52:0});_&&(C.metalness=.64,C.roughness=.295),w&&(C.roughness=.19,C.metalness=.085),g==="#33424c"&&(C.roughness=.105,C.metalness=.53),C.name=String(g).replace("#","Finish_");let E=new Xt(m,C);E.name=C.name,E.castShadow=!0,E.receiveShadow=!0,d.add(E)}return d}}}var ba=i=>"https://s-media.nyc.gov/agencies/lpc/lp/"+String(i).padStart(4,"0")+".pdf",zd={1:{w:61,d:59,h:319,focus:[0,250,10],year:1930,architect:"William Van Alen",source:ba(992),detail:"Follow the corner radiator caps up to the eagles on the 61st floor. Triangular windows light up the seven nested arches of stainless steel."},2:{w:57,d:129.2,h:443.2,focus:[0,324,19],year:1931,architect:"Shreve, Lamb & Harmon",source:ba(2e3),detail:"Above the 86th-floor terrace, the fluted mast was designed for docking airships. The much thinner broadcast antenna came later."},5:{w:23.5,d:30,h:103,focus:[0,87,7],year:1924,architect:"Raymond Hood and Andr\xE9 Fouilhoux",source:ba(878),detail:"The black brick was chosen to blend in with the dark windows. Gold-leaf terra cotta catches the light along the stepped parapets."},6:{w:29,d:59,h:145,focus:[0,8,29.95],year:1930,architect:"Raymond Hood and John Mead Howells",source:ba(1049),detail:"White brick piers alternate with narrow columns of dark windows. Look for the skyline and the crowd in the carved panel above the doors on 42nd Street."},7:{w:38,d:60.2,h:207,focus:[0,6,30.7],year:1929,architect:"Sloan & Robertson",source:ba(993),detail:"Bands of bronze and terra cotta wrap around the street fa\xE7ades. Their patterns suggest plants and animals, part of a larger design about evolution."},8:{w:34,d:47,h:196,focus:[0,182,10],year:1931,architect:"Cross & Cross",source:ba(1412),detail:"Look for the clock at the rounded corner on Lexington Avenue. At the crown, openwork terracotta takes the form of lightning and radio waves."}},rt=Math.PI,He="#c4c7c3",dt="#91999f",pt="#394650",Ff="#726f6a",un="#111519",Cs="#181d23";var ri="#d1c7b4",hs="#e1d8c4",tm="#b89873",Zt="gold",mt="bronze",im="neon#c8e1ff",Pf="neon#eaa044",Ji="neon#fff0cd",nm="neon#c47828";var Qs="neon#767f92",ft=i=>{i(-1),i(1)},tn=(i,e)=>{for(let t=0;t<i;t++)e(t)},Et=(i,e,t)=>tn(i,n=>t((n-(i-1)*.5)*e,n)),uo=(i,e,t=0)=>{let n=Math.abs(Math.sin(i*53.493+e*29.351+t*8.7)*53801.435)%1;return n<.14?"warmglass":n<.37?"lightglass":n<.72?"glass":"darkglass"};function Uf(i){let e=new Map;function t(n,s,r,o,a,c,l){let h=e.get(l);h||(h=[],e.set(l,h)),r+=c*.5,h.push(n-o*.5,s-a*.5,r,n+o*.5,s-a*.5,r,n+o*.5,s+a*.5,r,n-o*.5,s+a*.5,r)}return t.finish=()=>{for(let[n,s]of e){let r=new Mt,o=[];for(let a=0;a<s.length/3;a+=4)o.push(a,a+1,a+2,a+2,a+3,a);r.setIndex(o),r.setAttribute("position",new vt(s,3)),r.computeVertexNormals(),i.mesh(r,n)}},t}function If(i,e,t){let n=new Mt,s=[];for(let r=1;r<t.length-1;r++)s.push(...t[0],...t[r],...t[r+1]);n.setAttribute("position",new vt(s,3)),n.computeVertexNormals(),i.mesh(n,e)}function Sn(i,e,t,n,s=0,r=0,o=0){tn(4,a=>{let c=a*rt/2,l=(a%2?t:e)/2,h=(a%2?e:t)/2;i.group(r+h*Math.sin(c),0,o+h*Math.cos(c),c,()=>n(l*2-s*2,a)),s>0&&i.group(r+(h-s/2)*Math.sin(c)+(l-s/2)*Math.cos(c),0,o+(h-s/2)*Math.cos(c)-(l-s/2)*Math.sin(c),c+rt/4,()=>n(s*Math.SQRT2,a+4))})}function Rn(i,e,t,n,s,r,o=0){if(!o){i.box(0,(n+s)*.5,0,e,s-n,t,r);return}let a=e/2,c=t/2,l=[[-a+o,c],[a-o,c],[a,c-o],[a,-c+o],[a-o,-c],[-a+o,-c],[-a,-c+o],[-a,c-o]],h=d=>l.map(([g,x])=>[g,d,x]),f=h(n),u=h(s);If(i,r,u),If(i,r,f.slice().reverse());for(let d=0;d<8;d++){let g=(d+1)%8;If(i,r,[f[d],f[g],u[g],u[d]])}}function en(i,e,t,n,s,r,o,a){i.beam([e,t,r],[n,s,r],o,o,a)}function Hd(i,e,t,n,s,r,o,a=18){for(let c=0;c<a;c++){let l=c*rt/a,h=(c+1)*rt/a;en(i,e+s*Math.cos(l),t+s*Math.sin(l),e+s*Math.cos(h),t+s*Math.sin(h),n,r,o)}}function di(i,e,t,n,s,r,o,a){i.box(e,(t+n)*.5,s,r,n-t,o,a)}function po(i,e,t,n,s,r,o,a){let c=i.box,l=s/o;c(e,t+r*.5,n,s,r,.28,Cs),Et(o,l,h=>{c(e+h,t+r*.5,n+.158,l-.09,r-.12,.101,"warmglass"),ft(f=>{c(e+h+f*(l*.5-.022),t+r*.5,n+.242,.072,r,.139,a),c(e+h+f*.145,t+r*.425,n+.327,.035,r*.19,.085,a)}),c(e+h,t+r*.5,n+.235,.054,r,.106,a),c(e+h,t+r*.058,n+.225,l-.065,r*.114,.091,a)}),c(e,t+r-.022,n+.232,s+.058,.106,.142,a),c(e,t+r+.063,n+.182,s,.047,.11,Ji)}function $l(i,e,t,n,s,r,o,a=4){let c=i.box;Sn(i,e,t,(l,h)=>{let f=r(h),u=Math.floor((l*.5-f)/a);if(!u)return;let d=(l*.5-f)/u;ft(g=>tn(u,x=>{let m=g*(f+(x+.5)*d),p=d-.54;c(m,n*.5,.043,p,n-.93,.094,uo(h+12,x)),ft(A=>c(m+A*p*.5,n*.5,.083,.114,n-.81,.166,s)),c(m,n*.68,.105,p,.11,.12,o),c(m,n*.51,.112,.064,n-.91,.093,o),c(m,.437,.065,p+.19,.17,.134,o),c(m,n-.38,.057,p+.22,.17,.129,o)}))})}function sm(i,e,t,n,s,r){tn(4,o=>{let a=o*rt*.5;en(i,e,t,e+Math.cos(a)*s,t+Math.sin(a)*s,n,.072,r)})}function fo(i,e,t,n,s,r,o){i.box(e,t+r*.32,n,s,r*.64,s,o),i.cyl(e,t+r*.82,n,s*.045,s*.706,r*.36,o,4,0,0,rt/4)}function Rr(i,e,t,n,s,r,o=0){Rn(i,e+.25,t+.25,n-.26,n+.08,s,o),Rn(i,e+.34,t+.34,n+.08,n+.18,r,o)}function Mi(i,{w:e,d:t,y:n,t:s,n:r,m:o,edge:a,cut:c=0,spacing:l=2.7,gl:h=.54,gh:f=.61,sp:u=pt,pier:d=0,lip:g,kind:x=0,alt:m=0}){let p=i.box,A=(s-n)/r;Rn(i,e,t,n,s,o,c),Sn(i,e,t,(v,_)=>{let w=Uf(i),T=_>3?Math.max(1,Math.round(v/l)):Math.max(2,Math.round((v-.65)/l)),C=(v-.49)/T;Et(T,C,(E,b)=>{let S=C*h;if(u&&w(E,(s+n)*.5,.023,S+.068,s-n-.017,.055,u),d&&b>0){let B=E-.5*C;p(B,(n+s)*.5,.072,d*(b%3===0?1.3:.8),s-n,.15,a||o),x===3&&p(B,(n+s)*.5,.151,.078,s-n,.091,tm)}tn(r,B=>{let N=n+A*(B+.52);p(E,N,.092,S,A*f,.105,uo(b+B*.02,B+Math.round(n),_)),(x!==1||B<2&&n===0)&&w(E,N+A*.055,.157,S,.061,.066,x===4?mt:a||u||o),x===2&&(p(E,N-A*.396,.079,S-.125,.09,.069,m||mt),B||p(E,n+.125,.129,S+.04,.146,.176,o)),x===3&&B%3===0&&ft(R=>en(i,E,n+A*(B+.22),E+S*R*.47,n+A*(B+.046),.171,.089,tm)),x===4&&p(E,N,.172,.065,A*f,.081,mt)})}),w.finish(),g&&p(0,s-.14,.077,v,.18,.228,g)},c)}function Wd(i,e,t,n,s,r){i.group(e,t,n,s,()=>{let o=r*.226,a=[[-.94,-.32],[-.94,.39],[-.74,.83],[-.33,1.041],[0,1.097],[.33,1.041],[.74,.83],[.94,.39],[.94,-.32],[.451,-.803],[0,-1],[-.451,-.803]],c=[[-.16,0,1.19],[.09,.043,1.09],[.34,.205,.969],[.54,.255,.837],[.674,.239,.688],[.744,.233,.543],[.843,.136,.414],[.947,-.061,.272],[.991,-.383,.169],[1.016,-.731,.047]],l=(u,d)=>[o*a[d][0]*c[u][2],o*(c[u][1]+a[d][1]*c[u][2]),r*c[u][0]],{section:h,finish:f}=Yd(i);tn(c.length-1,u=>tn(12,d=>{let g=(d+1)%12;h(d===8||d===11||d===0||d===7?dt:d===9||d===10?pt:He,[l(u+1,d),l(u+1,g),l(u,g),l(u,d)])})),h(dt,a.map((u,d)=>l(9,11-d))),f(),i.box(0,-o*.086,-.027,o*2.29,o*2.01,r*.328,dt),ft(u=>{i.group(u*o*.696,o*.456,r*.568,u*.258,()=>{i.cyl(0,0,0,o*.245,o*.241,o*.081,pt,12,0,rt*.5),i.cyl(u*o*.058,.002,.01,o*.159,o*.153,o*.054,un,12,0,rt*.5),i.cyl(u*o*.094,o*.033,o*.031,o*.072,o*.063,o*.055,Qs,10,0,rt*.5)}),i.beam([u*o*.556,o*.703,r*.706],[u*o*1.18,o*.947,r*.081],o*.18,o*.191,He),i.beam([u*o*.69,o*.304,r*.541],[u*o*1.157,-o*.053,r*.124],o*.093,o*.083,pt),i.beam([u*o*.648,o*.194,r*.641],[u*o*.307,o*.077,r*.933],o*.068,o*.095,Cs),tn(3,d=>i.beam([u*o*.674,-o*(d*.25-.084),r*.576],[u*o*1.36,-o*(d*.319+.12),r*.024],o*.139,o*.098,d===1?dt:He))})})}function nv(i){let e=i.box;e(0,6.1,.152,11.56,12.2,.29,un),e(0,6.01,.322,9.26,11.38,.114,"darkglass"),po(i,0,0,.43,8.76,2.83,3,He);for(let t of[-5.41,-4.92,-4.6,4.6,4.92,5.41])e(t,6.12,.328,.136,12.26,.282,He);Et(23,.392,(t,n)=>{let s=11.4-Math.floor(Math.abs(t)*1.01)*.222;di(i,t,2.95,s,.408,.063,.074,He);let r=n%2?.48:1.19;en(i,t,3.15,t*.38,s-r,.47,.057,He),n%3===0&&en(i,t,s-r,t*.17,8.1,.47,.046,dt)});for(let t=0;t<4;t++)e(0,11.68+t*.24,.45,9.216+t*.695,.112,.23,He);e(0,3.2,.74,10.24,.2,1.29,dt),e(0,3.18,1.394,10.25,.064,.07,im),e(0,3.77,.55,8.91,.856,.13,Cs),i.text("CHRYSLER",0,3.768,.628,4.1,.422,He)}function Yd(i){let e=new Map;function t(r,o){e.has(r)||e.set(r,[]);let a=e.get(r);for(let c=1;c<o.length-1;c++)a.push(...o[0],...o[c],...o[c+1])}function n(r,o,a,c,l){let h=o[0]-r[0],f=o[1]-r[1],u=.5*c/Math.max(.001,Math.hypot(h,f));h*=u,f*=u,t(l,[[r[0]+f,r[1]-h,a],[o[0]+f,o[1]-h,a],[o[0]-f,o[1]+h,a],[r[0]-f,r[1]+h,a]])}function s(){for(let[r,o]of e){let a=new Mt;a.setAttribute("position",new vt(o,3)),a.computeVertexNormals(),i.mesh(a,r)}}return{section:t,edge:n,finish:s}}var js=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);function iv(i){let e=i.box,t=[[15.61,228.4],[13.98,236.9],[12.09,245.05],[10.18,253.21],[8.17,261.04],[6.21,268.34],[4.25,276.32]];t.forEach(([s,r],o)=>{let[a,c]=t[o-1]||[9.35,228.4],l=o?c-.12:224.16,h=(g,x,m=0)=>[Math.sin(g)*x,r+Math.cos(g)*x,m],f=[11,9,9,7,7,5,3][o],u=(o?2.314:2.85)/f,d=(g,x=.214)=>{let m=o?s*.895*Math.sin(g):a*Math.sin(g);return[m,c+Math.sqrt(Math.max(.001,a*a-m*m))+(o?.59:.27),x]};Sn(i,s*2,s*2,(g,x)=>{let{edge:m,section:p,finish:A}=Yd(i);e(0,(l+r)/2,-.113,s*2,r-l,.226,dt);let v=36;tn(v,w=>{let T=rt*(w/v-.5),C=T+rt/v,E=h(T,s),b=h(C,s),S=B=>[B[0],B[1],Math.abs(B[0])-s];p(dt,[[E[0],r-.052,0],[b[0],r-.052,0],b,E]),w===v-1?p(pt,[E,b,S(E)]):w===0?p(pt,[E,b,S(b)]):p(pt,[E,b,S(b),S(E)]);for(let[B,N,R,V]of[[.328,.048,.222,un],[.227,.095,.058,dt],[.053,.131,.172,He],[.003,.199,.064,Qs]])m(h(T,s-B),h(C,s-B),N,R,V);w%3===0&&i.beam(h(T,s-.078,.048),h(C,s-.078,.048),.138,.21,Qs)});let _=f*5;tn(_,w=>{let T=(w/_-.5)*f*u,C=T+f*u/_,E=d(T,.041),b=d(C,.041),S=h(T,s-.44,.046),B=h(C,s-.44,.046);if(w%4===0&&p(He,[E,b,B,S]),m(E,S,.084,.042,pt),m([E[0]+.055,E[1]],[S[0]+.055,S[1]],.104,.053,He),w%2===0)for(let N of[.23,.49,.76])m(js(E,S,N),js(b,B,N),.105,.033,pt)}),ft(w=>{for(let T=0;T<3;T++)di(i,(s-.19-T*.331)*w,l,r+.08,.075,.131,.172,T===1?He:pt)}),o||(Et(9,2.664,(w,T)=>{let C=228.4+Math.sqrt(Math.max(0,71.57160000000002-w*w));for(let E=225.974;E<C-1.05;E+=3.52)e(w,E,.074,1.634,2.312,.109,un),e(w,E,.166,1.372,2.064,.099,uo(T,E,x)),e(w,E,.229,1.386,.071,.08,He),e(w,E-1.079,.175,1.657,.146,.315,He)}),Hd(i,0,r,.166,9.42,.226,Cs,30),Hd(i,0,r,.194,9.21,.118,He,30),Et(21,.859,w=>m([w,224.36],[w,r+Math.sqrt(9.04**2-w*w)],.056,.029,pt))),Et(f,u,(w,T)=>{let C=d(w-u*.391),E=d(w+u*.391),b=h(w,s-.704,.214),S=js(js(C,E,.5),b,.32),B=(o+T+x*2)%5,N=["neon#8b8074","neon#afa284","neon#b3a587","neon#746751","neon#a49c89"][B];p(N,[C,E,b]);for(let R=1;R<=3;R++)m(js(C,b,R*.222),js(E,b,R*.222),.239,.068,pt);m(js(C,E,.5),b,.251,.071,pt);for(let[R,V]of[[C,b],[b,E],[C,E]])m(R,V,.271,.363,un),m(R,V,.306,.237,He),m(R,V,.341,.136,Ji),m(js(R,S,.123),js(V,S,.123),.359,.051,pt)}),A()})});let n=[[277.31,3.531],[281.82,2.728],[287.24,1.987],[294.16,1.37],[302.6,.874],[311.81,.476],[318.86,.082]];for(let s=1;s<n.length;s++){let[r,o]=n[s-1],[a,c]=n[s];i.cyl(0,(r+a)/2,0,c,o,a-r,s%3===0?He:dt,12),i.cyl(0,r+.14,0,o+.04,o+.108,.185,pt,12),tn(4,l=>{let h=l*rt/2,f=Math.sin(h),u=Math.cos(h),d=[o*f,r,o*u],g=[c*f,a,c*u];i.beam(d,g,.148,.157,He),s<5&&i.beam([d[0]*1.05,d[1],d[2]*1.05],[g[0]*1.05,g[1],g[2]*1.05],.088,.093,Qs)})}i.cyl(0,318.837,0,.065,.096,.326,"redneon",8)}function sv(i){let e=i.box;Rn(i,61,59,0,5,un),$l(i,61,59,5,un,t=>t<2?5.87:0,He),Mi(i,{w:61,d:59,y:5,t:16,n:3,m:hs,sp:null,spacing:3,edge:He}),Sn(i,61,59,(t,n)=>{n<2&&nv(i)}),ft(t=>i.group(t*20.05,0,0,0,()=>Mi(i,{w:20.9,d:59,y:16,t:61,n:12,m:hs,spacing:2.88,sp:null,edge:He,kind:1}))),Mi(i,{w:19.21,d:35,y:16,t:61,n:12,m:hs,spacing:2.96,sp:null,edge:He,kind:1});for(let[t,n,s,r,o]of[[53,46,61,68.3,2],[46.7,42.38,68.3,86.7,5],[40.2,38,86.7,104.7,5],[36.52,35,104.7,115.8,3]])Mi(i,{w:t,d:n,y:s,t:r,n:o,m:hs,spacing:2.69,sp:s>=85?dt:Ff,edge:He,pier:.38}),Rr(i,t,n,r,He,dt),s>=85&&Sn(i,t,n,a=>{Et(14,(a-.4)/14,(c,l)=>{let h=(a-.4)/28;ft(f=>en(i,c,r-.44,c+f*h,r-1.3,.192,.34,un)),r>112&&(i.cyl(c,r-1.734,.233,.865,.865,.162,dt,12,rt/2),i.cyl(c,r-1.734,.355,.61,.61,.094,un,12,rt/2),sm(i,c,r-1.734,.439,.56,He))})});Rn(i,31.42,31.42,115.8,224.2,hs),Sn(i,31.42,31.42,t=>{let n=Uf(i);Et(3,8.4,s=>{e(s,169.94,.044,7.05,107.49,.1,dt),Et(3,2.262,r=>{e(s+r,170.15,.113,1.65,107.88,.084,Ff),tn(29,o=>{let a=117.93+o*3.702;e(s+r,a,.189,1.645,2.214,.114,uo(s,o,r)),n(s+r,a+.116,.27,1.65,.067,.052,He)})}),ft(r=>e(s+r*3.596,170.26,.157,.29,108.02,.408,ri))}),ft(s=>{tn(29,r=>n(13.72*s,117.74+3.7*r,.026,3.96,.822,.078,pt)),Wd(i,s*14.04,223.37,.47,s*.214,5.39),Wd(i,s*15.33,115.46,2.64,s*.12,3.45)}),n.finish()}),Rr(i,31.42,31.42,224.16,He,dt),iv(i)}function rv(i){let e=i.box,t=i.cyl;Rn(i,57,129.2,0,5.35,Cs),$l(i,57,129.2,5.35,Cs,o=>o?0:7.1,He,4.83),Mi(i,{w:57,d:129.2,y:5.35,t:22.6,n:4,m:ri,spacing:2.35,sp:pt,gl:.742,pier:.21,edge:dt}),Rr(i,57,129.2,22.6,ri,Ff),i.group(0,0,64.6,0,()=>{e(0,11.36,.182,14.62,22.72,.337,hs),e(0,10.11,.41,11.42,20.22,.226,pt),e(0,11.47,.574,10.84,16.7,.237,"warmglass"),Et(13,.817,(o,a)=>{di(i,o,3.1,19.85,.741,.077,.158,He);for(let c=0;c<4;c++)ft(l=>en(i,o,4.2+c*3.93,o+l*.405,4.88+c*3.93,.84,.061,He))});for(let o of[5.82,9.62,13.46,17.35])e(0,o,.778,11.3,.186,.184,He);Et(3,3.77,o=>po(i,o,0,.856,3.64,3.34,2,He)),ft(o=>{for(let a=0;a<4;a++)e((5.82+.433*a)*o,11.1,.663-.102*a,.46,22.2,.91,ri);e(5.484*o,10.13,.811,.142,20.24,.263,He),Wd(i,o*6.68,22.54,.42,o*.4,2.17)}),e(0,3.53,1.38,11.9,.36,2.18,dt),e(0,3.59,2.475,11.84,.069,.06,Ji),e(0,20.98,.681,11.5,1.87,.294,ri),i.text("EMPIRE STATE",0,21.062,.857,10.792,.969,Zt)}),ft(o=>i.group(o*28.5,0,0,o*rt/2,()=>ft(a=>{let c=a*34.31;e(c,2.6,.149,12.4,5.18,.25,pt),po(i,c,0,.296,11.1,3.3,5,He),e(c,3.85,1.68,13.3,.69,3.67,pt),e(c,3.57,3.531,13.35,.104,.089,im),i.text("EMPIRE STATE BUILDING",c,3.985,3.54,7.05,.386,He)})));let n=[[47.55,91.44,22.6,82.48,16],[45.29,80.2,82.48,97.48,4],[43.3,70.05,97.48,116.06,5],[41.3,58,116.06,272.15,42],[34.74,44.88,272.15,305.77,9],[26.25,30.75,305.77,320.63,4]];for(let[o,a,c,l,h]of n){let f=c>=271;Rn(i,o,a,c,l,f?"#bdb3a1":ri),Sn(i,o,a,(d,g)=>{let x=Uf(i),m=Math.floor((d-.211)/5.89),p=(d-.32)/m;Et(m,p,(A,v)=>{let _=v===0||v===m-1?2:3,w=(p-.988)/_;if(x(A,(l+c)*.5,.047,p-.769,l-c-.03,.121,f?"#887867":pt),v){let T=A-p*.5;e(T,(l+c)*.5,.15,.974,l-c,.354,f?ri:hs),f&&(e(T,(l+c)*.5,.34,.538,l-c-.285,.263,c>300?"neon#aa9575":"neon#85765e"),ft(C=>x(T+C*.394,(l+c)*.5,.349,.083,l-c,.091,pt)))}Et(_,w,(T,C)=>{C&&x(A+T-w*.5,(l+c)*.5,.177,.13,l-c,.165,dt),tn(h,E=>{let b=c+(E+.533)*(l-c)/h;e(A+T,b,.157,w-.151,2.172,.113,uo(v+C*.337,E+c,g)),(f||c<50)&&x(A+T,b+.066,.217,w-.134,.062,.064,dt),f&&(x(A+T,b-1.142,.241,w-.086,.174,.083,He),x(A+T,b+1.212,.229,w-.112,.228,.064,dt))})})}),ft(A=>e((d*.5-.311)*A,(l+c)*.5,.089,.714,l-c,.28,f?Qs:hs)),x.finish(),f&&(e(0,l-.46,.24,d,.191,.61,dt),e(0,c+.43,.451,d,.156,.271,Qs))}),Rr(i,o,a,l,dt,f?pt:ri)}function s(o,a,c,l){Rn(i,o,a,c-.012,c+.035,pt),Sn(i,o,a,h=>{let f=Math.max(3,Math.round(h/l)),u=h/f,d=Yd(i);e(0,c+.142,-.078,h,.28,.315,dt),e(0,c+.312,-.074,h,.067,.327,ri);for(let g of[.52,.77,1.06])d.edge([-h*.5,c+g],[h*.5,c+g],.012,.041,dt);Et(f,u,(g,x)=>{d.edge([g,c+.285],[g,c+1.131],.047,.058,He),!(x%2)&&(e(g,c+.376,-.449,.88,.344,.579,pt),e(g,c+.577,-.493,.751,.149,.387,Ji,0,0,-.91))}),d.finish()})}s(41.26,57.96,272.33,1.6),s(34.72,44.86,305.94,1.6),Rn(i,26.26,30.79,320.76,321.34,pt),Rn(i,23.21,27.92,321.34,324.21,ri,3.62),Sn(i,23.21,27.92,(o,a)=>{let c=Math.max(2,Math.round(o/1.61));Et(c,o/c,(l,h)=>{e(l,322.582,.089,o/c-.105,1.974,.158,uo(h,7,a)),e(l,323.042,.183,o/c,.074,.083,dt)})},3.62),Rr(i,23.21,27.92,324.19,He,Qs,3.62),Sn(i,26.18,30.55,o=>{let a=Math.ceil(o/1.23);Et(a,o/a,(c,l)=>{i.beam([c,321.31,.072],[c,323.83,-.793],.055,.049,He),l%6===1&&(e(c,322.01,-.79,.084,1.27,.085,dt),e(c,322.624,-.74,.278,.363,.438,pt,0,0,.198))});for(let c=0;c<5;c++)e(0,321.47+c*.561,.014-c*.19,o,.064,.065,dt)}),t(0,327.87,0,8.378,10.83,7.08,dt,24),tn(24,o=>{let a=(o+.5)*rt/12;i.group(0,0,0,a,()=>{e(0,327.89,9.488,1.698,6.166,.231,o%3===0?Qs:pt,0,0,-.333),e(-1.065,327.87,9.495,.295,7.296,.537,He,0,0,-.333),o%3&&tn(3,c=>e(0,326.213+c*1.655,10.296-c*.584,1.68,.177,.251,dt,0,0,-.333))})}),t(0,349.72,0,5.45,7.51,36.75,pt,32),tn(24,o=>{let a=o*rt/12,c=Math.sin(a),l=Math.cos(a),h=o%3===0;i.beam([7.63*c,330.98,7.63*l],[5.513*c,368.51,5.513*l],h?1.2:.335,.651,h?He:dt),i.group(0,0,0,a,()=>{if(h){e(0,349.566,6.979,.456,34.839,.315,Ji,0,0,-.056),ft(f=>e(f*.536,349.55,6.946,.104,35.986,.093,pt,0,0,-.056));for(let f=0;f<6;f++)e(0,333+f*5.695,8.155-f*.317,1.29,.148,.182,He,0,0,-.056)}else e(0,349.68,6.913,.175,35.76,.183,"neon#999985",0,0,-.056)})});for(let o=0;o<10;o++){let a=334.697+o*3.347,c=7.396-o*.193;t(0,a,0,c,c,.097,dt,26)}for(let[o,a,c,l]of[[325,11.08,.61,He],[330.65,8.91,.263,pt],[330.976,8.782,.231,Ji],[332.036,8.054,1.514,He],[366.83,6.815,.662,He],[367.55,6.843,.492,pt],[368.1,6.899,.319,Ji],[369.341,6.136,2.372,dt],[370.262,6.601,.341,He],[370.607,6.542,.232,un],[371.323,6.421,.249,Qs],[372.863,5.892,3.745,"darkglass"],[374.591,6.759,.398,Ji],[375.171,6.006,.535,pt],[376.21,5.83,1.837,He]])t(0,o,0,a,a,c,l,28);tn(32,o=>{let a=o*rt/16;e(Math.sin(a)*5.919,372.952,Math.cos(a)*5.919,.148,2.87,.129,He,a)}),t(0,378.85,0,2.32,5.211,3.691,dt,24),t(0,380.64,0,2.537,2.537,.538,pt,16),t(0,402.1,0,.594,1.46,42.65,pt,16),t(0,433.2,0,.094,.534,20,dt,12);let r=[[381.8,3.42],[384.4,3.54],[389.9,3.05],[395.7,2.861],[401.8,2.55],[411.55,2.106],[423.629,1.769]];for(let o=0;o<r.length;o++){let[a,c]=r[o];if(t(0,a,0,c,c,.212,pt,18),t(0,a+.094,0,c+.052,c+.052,.077,dt,18),!o)continue;let[l,h]=r[o-1],f=a-l;tn(8,u=>{let d=u*rt/4,g=Math.sin(d),x=Math.cos(d);if(i.beam([g*h*.679,l,x*h*.679],[g*c*.679,a,x*c*.679],.165,.17,u%2===0?dt:pt),u%2===0)e(g*c*.756,(a+l)*.5,x*c*.756,.492,f*.81,.316,o%2?He:dt,d),e(g*c*.768,a-.413,x*c*.768,.667,.193,.472,un,d);else{let m=d+rt/4;i.beam([g*h*.679,l,x*h*.679],[Math.sin(m)*c*.679,a,Math.cos(m)*c*.679],.089,.092,dt)}})}for(let[o,a]of[[385.18,2.95],[402.23,2.183],[423.946,1.538]])ft(c=>{t(c*a,o,0,.163,.194,.691,"redneon",8)});t(0,442.85,0,.121,.148,.599,"redneon",8)}function rm(i,e){switch(i){case 1:return sv(e);case 2:return rv(e);case 5:return ov(e);case 6:return av(e);case 7:return lv(e);case 8:return hv(e)}}function ov(i){let e=i.box,t=i.cyl,n="#373036",s="#221f24",r="#463b3b",o="neon#88521e",a="neon#5b3917";function c(l,h,f,u,d){let g=f+u*.47,x=h+d*.57;e(l,h+d*.27,f,u,d*.54,u*.94,mt),e(l,h+d*.291,g,u*.714,d*.55,.1,a),e(l,h+d*.29,g+.042,u*.44,d*.466,.096,Zt),e(l,h+d*.232,g+.101,u*.249,d*.39,.109,o),ft(m=>{di(i,l+m*u*.476,h-.459,h+d*.39,f+.095,u*.224,u*.736,Zt),e(l+m*u*.476,h+d*.161,g+.059,u*.095,d*.4,.07,o),t(l+m*u*.476,h+d*.448,f+.114,.011,u*.252,d*.142,Zt,4,0,0,rt/4),en(i,l+m*u*.446,h+d*.331,l,h+d*.528,g+.071,.068,Zt),i.beam([l+m*u*.45,x,g+.03],[l,h+d*.956,f+.043],.058,.058,o)}),e(l,x-d*.038,f,u*1.135,d*.062,u*1.169,Zt),e(l,x,f,u*1.059,.062,u*1.061,o),t(l,h+d*.774,f,u*.035,u*.667,d*.451,Zt,4,0,0,rt/4),e(l,h+d*.412,g+.136,u*.357,u*.357,.145,mt,0,rt/4),e(l,h+d*.412,g+.214,u*.184,u*.184,.046,nm,0,rt/4)}Rn(i,23.5,30,0,9.92,un),$l(i,23.5,30,9.85,un,l=>l?0:3.18,mt,4),i.group(0,0,15,0,()=>{e(0,4.12,.113,6.65,8.24,.184,Cs),e(0,3,.253,4.36,5.96,.196,"darkglass");for(let l=0;l<16;l++){let h=rt*l/16,f=2.112;If(i,"warmglass",[[0,5.7,.344],[f*Math.cos(h),5.7+f*Math.sin(h),.344],[f*Math.cos(h+rt/16),5.7+f*Math.sin(h+rt/16),.344]]),en(i,0,5.7,f*Math.cos(h),5.7+f*Math.sin(h),.387,.068,Zt)}for(let l=0;l<4;l++){let h=2.16+.186*l;Hd(i,0,5.72,.4,h,.17,l%2?mt:Zt,28),ft(f=>di(i,h*f,0,5.72,.4,.168,.192,l%2?mt:Zt))}ft(l=>{fo(i,l*2.95,4.15,.417,.692,4.99,Zt),e(l*2.934,2.061,.254,.499,4.172,.423,mt),e(l*2.971,1.82,.493,.265,.443,.091,Zt)}),po(i,0,0,.411,4.22,3.34,2,mt),e(0,3.66,.766,4.63,.56,1.28,un),i.text("BRYANT PARK HOTEL",0,3.682,1.427,4.078,.258,Ji),Et(9,2.704,(l,h)=>{t(l,9.18,.234,.48,.21,.955,Zt,4,0,0,rt/4),e(l,9.62,.33,1.21,.272,.63,mt),e(l,9.284,.626,.44,.461,.121,Zt,0,rt*.25),h!==4&&sm(i,l,9.26,.743,.22,Pf)})}),Rr(i,23.5,30,9.875,mt,o);for(let[l,h,f,u,d,g]of[[23.5,30,9.99,15.17,1,0],[21.4,27.83,15.17,48.76,8,1.14],[20.51,24.8,48.76,69.77,5,1.74],[18.71,21.12,69.77,82.7,3,2.82],[15.68,17.64,82.7,91.3,2,2.34],[11.21,11.83,91.3,96.4,1,1.26]])Mi(i,{w:l,d:h,y:f,t:u,n:d,m:n,cut:g,spacing:2.38,gl:.64,gh:.62,sp:s,pier:.352,edge:r,kind:4}),Sn(i,l,h,(m,p)=>{let A=Uf(i),v=(u-f)/d,_=p>3?Math.max(1,Math.round(m/2.38)):Math.max(2,Math.round((m-.65)/2.38)),w=(m-.49)/_;Et(_,w,(T,C)=>{ft(E=>{di(i,T+E*w*.335,f+.07,u-.09,.112,.074,.184,s),A(T+E*w*.373,(u+f)*.5,.115,.047,u-f,.039,r)}),tn(d,E=>{let b=f+v*(E+.21);e(T,b-.06,.141,w*.724,.114,.244,r),A(T,b-.145,.123,w*.655,.07,.067,un),A(T,b+v*.623,.125,w*.674,.087,.106,un),Et(5,w*.097,(S,B)=>{let N=(.142-.022*Math.abs(2-B))*v;A(T+S,b-.198-N*.5,.076,w*.059,N,.066,r),A(T+S,b-.224-N*.5,.11,w*.024,N*.83,.023,f>=69?mt:s)})})}),A.finish()},g),f<11||u>68?(Rr(i,l,h,u,mt,o,g),Sn(i,l,h,(m,p)=>{let A=Math.max(1,Math.round((m-.65)/2.38)),v=(m-.49)/A;Et(A,v,(_,w)=>{if(e(_,u-.6,.218,v-.439,.798,.124,Zt),e(_,u-.6,.269,v-.514,.572,.058,a),Et(11,(v-.58)/11,(T,C)=>{let E=.314+.266*Math.abs(Math.cos(rt*C/5));e(_+T,u-.922+E*.5,.311,.051,E,.087,C%2?o:Zt)}),e(_,u-.963,.188,v-.265,.074,.295,mt),e(_,u-.91,.324,v-.299,.039,.047,o),e(_,u-.63,.302,.478,.478,.127,mt,0,rt/4),(f>=69||w%2===0)&&e(_,u-.63,.411,.248,.248,.085,nm,0,rt/4),f>67){ft(C=>en(i,_,u-.927,_+(v-.41)*.49*C,u-.27,.371,.08,Zt));let T=_-v*.5;di(i,T,f+.28,u-.22,.172,.28,.379,mt),ft(C=>di(i,T+.102*C,f+.334,u-.37,.367,.059,.109,Zt)),di(i,T,f+.395,u-.79,.366,.066,.083,a),e(T,f+.283,.213,.51,.422,.532,Zt),ft(C=>en(i,T,f+.526,T+.186*C,f+1.19,.397,.075,o))}}),p<4&&Et(A+1,v,(_,w)=>{let T=w===0||w===A,C=f>67?T?5.18:w%2?2.39:3.26:1.58;c(_,u-.32,.058,T?.772:.488,C),T&&ft(E=>fo(i,_+E*.448,u,.252,.218,C*.616,o))})},g)):Rr(i,l,h,u,s,r,g);Rn(i,6.89,7.41,96.4,100.52,mt,.81),Sn(i,6.89,7.41,(l,h)=>{h>3||Et(5,l/5,f=>{di(i,f,96.67,99.3,.063,.621,.14,a),ft(u=>di(i,f+u*.246,96.64,99.27,.148,.097,.221,Zt)),di(i,f,96.8,99.3,.157,.131,.173,o),c(f,99.05,.141,.639,2.44-Math.abs(f)*.164)})},.81),t(0,101.64,0,.461,2.94,2.72,Zt,8)}function av(i){let e=i.box,t="#e1dfd5",n="#49312b";Rn(i,29,59,0,5.53,Cs),$l(i,29,59,5.53,Cs,r=>r?0:6.79,mt);let s=(r,o,a,c,l,h)=>{i.group(0,0,a,0,()=>Mi(i,{w:r,d:o,y:c,t:l,n:h,m:t,spacing:2.669,gl:.591,sp:n,edge:"#68554b",kind:2,alt:"#a14e32"}))};s(29,59,0,5.53,29.06,6),s(29,56,1.5,29.06,36.83,2),s(29,49,-2,36.83,52.15,4),s(29,46,-.5,52.15,106.76,14),s(29,38.5,3.25,106.76,129.99,6),s(28.72,30.43,1.11,129.99,141.72,3),Rn(i,21.83,20.17,141.72,144.46,n),e(0,144.63,0,22,.39,20.31,hs),i.group(0,0,29.5,0,()=>{e(0,7.154,.226,13.68,14.269,.467,"#978773"),e(0,8.82,.481,10.65,10.16,.162,"#baac98"),e(0,11.785,.609,9.94,2.001,.153,"#927f66"),i.text("THE NEWS",0,11.793,.736,8.733,1.168,mt),Et(23,.422,(r,o)=>{let a=1.197+Math.sin(o*1.79)*.9+Math.pow(1-Math.abs(r)/5,2)*2.033;e(r,6.65+a*.5,.636,.394,a,.205,"#978773"),o%3===0&&e(r,6.65+a,.636,.172,.717,.138,"#978773"),tn(3,c=>e(r,6.86+a*(c+1)*.172,.748,.221,.081,.05,Ff))});for(let r=0;r<2;r++)Et(27,.352,(o,a)=>{let c=5.64+r*.554+Math.sin(a*6.91)*.153,l=.798-r*.071;i.cyl(o,c+.425,l,.149,.138,.153,"#c5b295",7,rt/2),e(o,c,l,.322,.54,.176,"#b7a188")});i.text("HE MADE SO MANY OF THEM",0,4.897,.675,7.8,.397,mt),po(i,0,.02,.541,10.36,3.838,4,mt),ft(r=>{e(5.82*r,6.665,.467,.906,13.287,.564,mt),e(r*5.82,6.961,.797,.609,12.382,.121,"neon#cfb683"),tn(23,o=>e(r*5.82,.5+o*.561,.876,.813,.085,.165,mt));for(let o=0;o<3;o++)e(r*(6.28+.187*o),6.91,.385,.083,13.813,.119,mt)})})}function lv(i){let e=i.box,t="#c5ad8d",n="#b3916f",s="#bb9f7b",r="#7a5734";Rn(i,38,60.2,0,5.13,un),$l(i,38,60.2,5.14,un,a=>a<2?5.32:0,mt,4.08),Mi(i,{w:38,d:60.2,y:5.13,t:14.34,n:2,m:ri,spacing:3.89,sp:mt,pier:.42,gl:.736,gh:.737,kind:4,edge:ri}),Mi(i,{w:38,d:60.2,y:14.34,t:18.97,n:1,m:s,spacing:3.89,sp:n,pier:.32,gl:.674,gh:.623,kind:4,edge:ri}),Sn(i,38,60.2,(a,c)=>{let l=Math.ceil(a/1.68),h=a/l;e(0,5.31,.166,a,.957,.426,r),e(0,5.794,.247,a,.103,.423,Zt),e(0,4.865,.15,a,.193,.547,mt),e(0,14.28,.216,a,1.489,.481,n),Et(l,h,(f,u)=>{let d=u%2?1:-1;e(f,5.33,.421,.47,.457,.134,mt,0,rt/4),e(f,14.223,.484,.842,.843,.19,s,0,rt/4),ft(g=>{en(i,f,4.98,f+h*g*.48,5.622,.41,.083,Zt),en(i,f,13.68,f+h*g*.489,14.472,.548,.127,hs),en(i,f,14.91,f+h*g*.485,14.421,.549,.125,ri)}),en(i,f,13.94,f+d*.189,14.56,.654,.123,n),e(f,5.33,.536,.174,.171,.094,Zt,0,rt/4)}),c<=1&&(e(0,2.613,.212,10.73,5.217,.428,un),po(i,0,0,.512,8.73,3.49,3,mt),e(0,3.947,.529,9.6,.821,.195,Cs),i.text("CHANIN BUILDING",0,3.97,.643,7.219,.441,Zt),ft(f=>{for(let u=0;u<4;u++)di(i,(4.45+.202*u)*f,0,4.78,.671,.113,.217,mt);tn(6,u=>e(4.836*f,.584+u*.642,.827,.39,.387,.109,Zt,0,rt/4))}),e(0,4.596,1.143,10.81,.218,2.235,mt),e(0,4.538,2.273,10.64,.059,.127,Pf))});let o={m:t,sp:n,pier:.248,spacing:2.656,gl:.611,edge:t};Mi(i,{...o,w:31.2,d:53.7,y:18.97,t:63.86,n:13}),ft(a=>i.group(15.971,0,19.721*a,0,()=>{Mi(i,{...o,w:6.05,d:15.88,y:18.969,t:54.25,n:10}),Mi(i,{...o,w:5.26,d:14.01,y:54.25,t:62.97,n:3})}));for(let[a,c,l,h,f]of[[30.26,46.62,63.86,75.01,3],[28.47,41.36,75.01,85.33,3],[26.81,39.6,85.33,109.38,7],[23.2,35.84,109.38,183.16,22],[19.81,33.62,183.16,193.59,3]])Mi(i,{...o,w:a,d:c,y:l,t:h,n:f}),Sn(i,a,c,(u,d)=>{if(ft(g=>{let x=(u*.5-.541)*g;e(x,(h+l)*.5,.11,1.019,h-l,.541,s),e(x,(h+l)*.5,.421,.367,h-l,.173,ri),fo(i,x,h-.92,.213,.913,2.57,t)}),h>=183){let g=Math.floor(u/2.36),x=(u-.55)/g;Et(g,x,(m,p)=>{let A=3.88+(p%2===0?1.286:0),v=h-(h>190?3.331:4.669);e(m,v,.24,.75,A,.616,ri),e(m,v,.589,.183,A+.667,.265,s),ft(_=>di(i,m+_*.397,v-A*.47,v+A*.47,.47,.125,.49,n)),e(m,h-.636,.139,x*.63,.958,.293,mt),e(m,h-.636,.31,.385,.385,.109,s,0,rt/4)})}});Rn(i,18.6,30.9,193.59,196.84,n),Sn(i,18.6,30.9,a=>{let c=Math.ceil(a/2.6);Et(c,(a-.5)/c,l=>{e(l,195.67,0,1.22,4.35,1.18,t),e(l,195.99,.573,.62,4.304,.38,hs)})}),i.cyl(0,201.857,0,.092,.267,10.286,He,8)}function Bf(i,e,t,n,s,r,o,a,c){let l=[[0,0],[o*s*.57,r*.46],[o*s*.05,r*.43],[o*s*.608,r]];for(let h=0;h<3;h++){let[f,u]=l[h],[d,g]=l[h+1];en(i,e+f,t+u,e+d,t+g,n,c,a)}}function cv(i,e,t,n){let s=i.box;s(0,t*.5,.1,e,t,.202,"#573931"),s(0,t*.48,.251,e-.63,t-.65,.169,n?"warmglass":"darkglass"),n?(po(i,0,0,.467,e-1.271,3.54,3,He),s(0,3.856,.482,e-.316,.501,.219,un),i.text("570 LEXINGTON AVENUE",0,3.86,.617,e-1.11,.267,Ji)):(s(0,t*.64,.347,e-.62,.113,.117,mt),Et(3,e/4,r=>s(r,t*.48,.344,.102,t-.65,.111,mt))),ft(r=>{for(let o=0;o<4;o++)s(r*(e*.5-.107-o*.115),t*.5,.247+o*.034,.083,t-.03,.244,mt);for(let o=0;o<4;o++)en(i,0,t+2.112-o*.242,r*(e*.5-o*.22),t+.03-o*.202,.362+o*.036,.165,o===3?mt:"#ae7050");s(r*(e*.5-.122),t+.483,.295,.451,1.38,.331,"#af7354"),Bf(i,0,t-.419,.5,e*.32,1.394,r,dt,.1)})}function hv(i){let e=i.box,t=i.cyl,n="#b37d5e",s="#8d5640",r="#ca8e5f",o="#976346",a="neon#ae7243";Rn(i,34,47,0,7.55,s,2.31),Sn(i,34,47,(l,h)=>{if(h>3)return;let f=h===0?5:Math.round(l/5.834),u=l/f;Et(f,u,(d,g)=>i.group(d,0,0,0,()=>cv(i,u-.294,6.38,h===0&&g===2)))},2.31);for(let[l,h,f,u,d,g]of[[34,47,7.55,47.34,11,2.31],[31.74,40.01,47.34,58.28,3,2.38],[30.71,34.39,58.28,69.11,3,2.46],[27.49,29.81,69.11,80.02,3,2.93],[24.61,26.9,80.02,91.05,3,3.29],[24.07,24.07,91.05,170.69,22,5.27],[23.96,23.96,170.69,181.11,3,5.27]])Mi(i,{w:l,d:h,y:f,t:u,n:d,cut:g,m:n,sp:s,spacing:2.68,gl:.632,pier:.521,gh:.617,edge:r,kind:3}),Sn(i,l,h,(x,m)=>{if(u<92&&m<4){let p=Math.floor(x/5.076);Et(p,4.839,(A,v)=>{let _=1+5.48*(1-Math.abs(A)*2/x);fo(i,A,u-.134,-.317,.786,_,r),ft(w=>en(i,A,u-2,A+w*1.485,u-.35,.232,.116,o))})}ft(p=>di(i,p*(x*.5-.211),f,u,.136,.356,.387,o))},g);let c=2.31;t(14.69,26.036,21.19,c,c,41.728,n,28),i.group(14.69,0,21.19,rt/4,()=>{e(0,4.41,2.241,2.147,8.82,.901,s),e(0,3.97,2.727,1.81,7.805,.117,"#754035"),t(0,5.856,2.89,1.13,1.13,.378,He,36,rt/2),t(0,5.856,3.106,1.013,1.013,.088,un,36,rt/2),tn(12,l=>{let h=l*rt/6;e(.873*Math.sin(h),5.856+.873*Math.cos(h),3.193,.066,.164,.066,Ji,0,-h)}),en(i,0,5.856,-.411,6.107,3.22,.083,He),en(i,0,5.856,.625,6.221,3.219,.065,Ji),t(0,7.65,2.82,.618,.618,.293,pt,24,rt/2),i.text("GE",0,7.65,2.989,.847,.487,He),ft(l=>Bf(i,l*.317,7.427,2.971,.93,2.065,l,He,.091));for(let l=0;l<4;l++)e(0,8.97+l*.198,2.572,2.175-l*.421,.206,.308,r);for(let l=0;l<10;l++){let h=10.914+l*3.616;for(let f=-2;f<=2;f++){let u=f*.263;e(Math.sin(u)*2.329,h,Math.cos(u)*2.329,.56,2.233,.097,uo(f,l),u),e(Math.sin(u)*2.414,h,Math.cos(u)*2.414,.634,.068,.055,mt,u)}}}),Rn(i,17.04,17.04,181,186.71,o,4.79),Sn(i,23.96,23.96,(l,h)=>{let f=h>3?3:5,u=(l-.34)/f;if(Et(f,u,(d,g)=>{let x=Math.abs(d)<.68,m=x?194.24:191.737-Math.abs(d)*.29;e(d,177.406,.116,u*.569,5.71,.343,un),e(d,177.408,.351,.128,5.69,.216,r),ft(p=>{en(i,d,181.193,d+p*u*.297,180.138,.371,.193,a),en(i,d,183.967-Math.abs(d)*.419,d+p*u*.473,182.56-Math.abs(d)*.419,.44,.174,r),en(i,d,183.21,d+p*u*.477,188.42,.345,.159,r)}),fo(i,d,180.097,.155,x?1.18:.54,m-180.097,x?a:r),x||Bf(i,d,184.01,.543,1.53,4.564,g%2?1:-1,a,.144)}),ft(d=>{for(let g=0;g<3;g++)en(i,0,182.979+g*.315,d*l*.442,178.53+g*.315,.61,.206,g===2?a:r);fo(i,d*(l*.5-.275),179.33,.124,.641,h>3?10.66:13.27,a)}),h<4)for(let d=-2;d<=2;d++)i.beam([d*.472,185.54,.751],[d*1.55,187.44+Math.abs(d)*.671,1.251],.173,.276,Pf)},5.27),Rn(i,10.86,10.86,186.7,192.37,s,3.21),Sn(i,10.86,10.86,l=>{fo(i,0,191.61,0,.754,4.39,a),ft(h=>Bf(i,0,187.01,.207,l*.731,6.034,h,Pf,.176))},3.21)}var Lf={3:{w:61,d:110,h:127,year:1932,architect:"Edward Durell Stone and the Associated Architects",focus:[29.2,7.35,53.7],source:"https://www.rockefellercenter.com/magazine/arts-culture/radio-city-music-hall/",detail:"Three projecting blades frame the theater. Follow the blue tubes around the corner, where the cursive Music Hall lettering hangs over the entrance."},4:{w:61,d:163,h:259,year:1933,architect:"Associated Architects, led by Raymond Hood",focus:[0,8.6,81.51],source:"https://www.rockefellercenter.com/leasing/30-rockefeller-plaza/",detail:"The narrow end of the tower faces Rockefeller Plaza. Look around the side to see the long limestone slab step back toward the observation decks."},9:{w:30,d:65,h:212,year:1931,architect:"Shreve, Lamb & Harmon",focus:[6,6,32.52],source:"https://hdc.org/buildings/500-fifth-avenue-building/",detail:"The Fifth Avenue wall steps back sooner than the longer fa\xE7ade on 42nd Street. Edward Amateis designed the sculpted relief above the entrance."},10:{w:60,d:59,h:146,year:1930,architect:"Sugarman & Berger",focus:[0,136,12.2],source:"https://newyorkerhotel.com/history/",detail:"The deep light courts divide the hotel into stepped wings. The rooftop letters are about 21 feet tall."},19:{w:124,d:73,h:23,year:1941,architect:"Alfred Morton Githens and Francis Keally",focus:[0,9.5,30.2],source:"https://www.bklynlibrary.org/locations/central/history",detail:"The two wings open like the pages of a book. Fifteen gold figures from American literature decorate the grille inside the curved entrance."},20:{w:102,d:102,h:48,year:1934,architect:"Max Hausle and Joseph H. Freedlander",focus:[0,10.4,50.9],source:"https://www.nyc.gov/site/dcas/business/dcasmanagedbuildings/bronx-mario-merola-building.page",detail:"Dedicated in 1934, the courthouse has a monumental portico below narrow bands of windows. Its copper and nickel panels sit between limestone piers."}},Ot=Math.PI,Pt=Ot/2,Ye=[-1,1],tt="#d6cab5",nn="#dfceb0",ct="#a69f92",dn="#eee5d2",kt="#242930",ji="#111519",Jn="#7d5835",ut="#c6a364",jn="#c4c7c3",zt="#655c55",Ir="#beab95",Df="neon#ffc276",$s="neon#ffeeb9",qf="neon#ff2716",om="neon#096dfe",mo="neon#c48836",Tt=(i,e)=>{for(let t=0;t<i;t++)e(t)},Ce=(i,e,t)=>Tt(i,n=>t((n-.5*(i-1))*e,n));function am(i,e){let{w:t,d:n,h:s}=Lf[i],r=n/2,o=t/2,a=e.box,c=e.group,l=e.cyl,h=e.beam,f=e.text,u=12094*i,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,g=(F=.25)=>d()<F?d()<.66?"warmglass":"lightglass":d()<.33?"glass":"darkglass";function x(F,M,I,y,D){for(let k of Ye)c(F,0,M+k*y/2,k===1?0:Ot,()=>D(I,k)),c(F+k*I/2,0,M,Pt*k,()=>D(y,k*2))}function m(F,M,I,y,D,k,X=tt){a(F,(D+k)/2,M,I,k-D,y,X),a(F,k+.02,M,I+.28,.24,y+.28,ct),a(F,k+.158,M,I-.34,.045,y-.34,"roof")}function p(F,M,I,y,D,k=.61,X=.24,Y=tt,K=!1){let he=(I-M)/y,re=(F-.8)/D;Ce(D,re,(oe,ie)=>{a(oe,(M+I)*.5,.046,re*k+.16,I-M,.15,kt),a(oe-re*(k*.5)-.11,(M+I)*.5,.124,.115,I-M,.22,Y),k>.67&&a(oe+re*k*.5+.12,(M+I)*.5,.138,.11,I-M,.216,Y),Tt(y,fe=>{let G=M+(fe+.51)*he;a(oe,G,.131,re*k,he*.626,.034,g(X)),K&&(a(oe,G,.169,re*k,.078,.08,kt),a(oe,G-he*.324,.182,re*k+.15,.116,.211,ct))})})}function A(F,M,I,y,D,k,X,Y,K,he,re,oe){m(F,M,I,y,D,k,he),x(F,M,I,y,(ie,fe)=>{if(oe==="north"&&fe===2){Ce(3,ie/4,G=>a(G,(D+k)*.5,.04,1.18,k-D,.1,ji));return}p(ie,D+.15,k-.84,X,Math.max(2,Math.floor(ie/Y)),K,re,he)})}function v(F,M,I,y,D,k){c(F,M,I,0,()=>{a(0,D/2,.006,y,D,.096,ji),Ce(k,y/k,X=>{a(X,D/2,.081,y/k-.126,D-.172,.07,"warmglass"),a(X,D*.5,.135,.068,D,.082,"bronze"),a(X,1.08,.145,y/k-.08,.062,.072,ut),a(X,2.37,.144,y/k,.123,.102,Jn),a(X,.14,.162,y/k-.05,.26,.09,"bronze");for(let Y of Ye)a(X+Y*.145,1.13,.196,.036,.67,.052,"gold")})})}function _(F,M,I,y,D){c(F,M,I,0,()=>{v(0,0,0,y,4.22,D),a(0,4.32,1.31,y+.7,.41,2.88,"bronze"),a(0,4.48,1.33,y+.8,.113,2.94,ut),Ce(D*3,y/(D*3),k=>l(k,4.1,1.85,.123,.123,.077,$s,8));for(let k of Ye)h([k*y*.45,4.55,2.49],[k*y*.45,6.34,.15],.055,.055,jn)})}function w(F,M,I,y=0,D=0,k=Math.floor(F/4.12)){let X=F/k;Ce(k,X,Y=>{Math.abs(Y-D)<y+X*.33||(a(Y,(M+I)/2,.082,X-.48,I-M,.177,ji),a(Y,(M+I)/2,.177,X-.65,I-M-.32,.035,g(.55)),a(Y,(M+I)/2,.206,.069,I-M,.073,"bronze"),a(Y,I-.94,.21,X-.47,.077,.087,"bronze"),a(Y,M,.157,X-.33,.125,.29,ct))})}function T(F,M,I,y=1){a(F,M+.74*y,I,3.68*y,1.5*y,2.68*y,"roof");for(let D of Ye)l(F+D*.91*y,M+1.62*y,I,.72*y,.72*y,.25*y,kt,14),Ce(7,.166*y,k=>a(F+D*.91*y+k,M+1.77*y,I,.05*y,.066*y,1.05*y,jn))}function C(F,M,I,y,D){a(F,M,I,y,D,.682,tt),Ce(4,y/4.65,k=>a(F+k,M,I+.366,.058,D,.077,dn)),a(F,M+D/2,I,y+.22,.284,.84,nn)}function E(F,M,I,y,D,k,X=.055){let Y=new ks;for(let he=0;he<k.length;he+=2)Y[he?"lineTo":"moveTo"](F+k[he]*y,M+k[he+1]*y);Y.closePath();let K=new Jr(Y,{depth:y*X,bevelEnabled:!1,curveSegments:1,steps:1});K.translate(0,0,I),e.mesh(K,D),K.dispose()}function b(F,M,I,y,D){l(F,M,I,y*.34,y*.34,.064,D,12,Pt),Tt(12,k=>{let X=k*Ot/6,Y=y*(k%2?.704:1);h([F+Math.cos(X)*y*.294,M+Math.sin(X)*y*.294,I],[F+Math.cos(X)*Y,M+Math.sin(X)*Y,I],y*.094,.047,D)})}function S(F,M,I,y){let D=y*.122;a(F,M,I,D*1.64,y,.225,Jn),a(F,M,I+.148,D*1.381,y*.856,.163,"neon#fac988");for(let k of Ye)a(F+k*D*.52,M,I+.228,.027,y*.829,.037,ut),a(F,M+k*y*.457,I+.096,D*1.94,y*.057,.42,ut);a(F,M,I+.252,D*.142,y*.845,.034,"bronze")}function B(F,M,I,y,D,k){c(F,M,I,0,()=>{let X=(re,oe)=>[re*y,oe*y,.047*y],Y=k%2?1:-1;k=(k+21)%21;let K=k%4,he=k%5;(K===0||K===3)&&(E(0,0,.029*y,y,D,[-.101,.157,.099,.154,.079,.018,.181,-.373,.026,-.345,-.209,-.413,-.103,-.072]),Ce(3,.061,re=>h([re*y,.038*y,.1*y],[(re*1.6-.013)*y,-.323*y,.1*y],.011*y,.014*y,ut))),E(0,0,.048*y,y,D,[-.108,.244,-.064,.288,.066,.282,.123,.216,.071,.066,-.043,.038,-.101,.15]),E(0,0,.038*y,y,D,[-.057,.412,-.012,.451,.062,.403,.092,.362,.067,.358,.044,.302,-.012,.269,-.057,.355]),he===0||he===1?(a(0,.424*y,.076*y,.248*y,.022*y,.061*y,D,0,.09*Y),a(0,.463*y,.051*y,.145*y,.084*y,.092*y,D)):he===2&&E(0,0,.097*y,y,D,[-.068,.405,-.137,.493,.077,.443,.078,.409]),k%3===2?h([-.201*y,-.475*y,.019*y],[-.207*y,.41*y,.019*y],.016*y,.014*y,D):k%3===0?a(.193*y,.424*y,.058*y,.143*y,.183*y,.048*y,D,0,-.145):a(-.176*y,.037*y,.091*y,.148*y,.13*y,.048*y,D,0,.29),a(0,-.015*y,.095*y,.181*y,.026*y,.022*y,ut),l(0,.368*y,0,.084*y,.084*y,y*.081,D,10,Pt),a(0,.158*y,0,.213*y,.258*y,.091*y,D,0,(k%3-1)*.13),a(0,-.04*y,.001,.175*y,.207*y,.076*y,D);for(let re of Ye){let oe=(k+re+4)%3;h(X(.086*re,.221),X(.183*re,oe===1?.312:.082),.059*y,.08*y,D),h(X(.183*re,oe===1?.312:.082),X(.2*re,oe===1?.46:oe===2?.221:-.04),.047*y,.073*y,D),h(X(.046*re,-.096),X((.047+.037*oe)*re,-.459),.078*y,.074*y,D),a(.112*y*re,-.472*y,.046*y,.113*y,.036*y,.075*y,D)}})}function N(F,M,I){for(let y=1;y<F.length;y++)h(F[y-1],F[y],M,M,I)}function R(){m(0,0,t,n,0,33.52,tt),A(-.18,29.8,54.8,43.2,33.58,99,17,3.03,.58,tt,.34),A(.08,29.2,48.9,37.3,99,119.3,5,3.11,.58,tt,.33),A(-1.64,26.85,36.44,26.5,119.3,126.85,2,3.11,.58,tt,.19),Tt(6,ie=>T((ie%3-1)*8.8,33.71,-34.44+12.8*Math.floor(ie/3),1.53)),c(0,0,r,0,()=>{a(0,1,0,t,2,.21,ct),p(t,8.82,32.96,6,17,.51,.25,tt,!0),a(0,7,.21,t,.73,.52,tt),Ce(16,3.541,ie=>{for(let fe of Ye)a(ie+fe*.719,20.517,.188,.162,23.93,.374,ct),a(ie+fe*.571,20.517,.289,.13,23.93,.347,nn),a(ie+fe*.354,20.516,.248,.042,23.88,.533,tt)}),Ce(17,3.541,ie=>{for(let fe of[12.71,16.77,20.84,24.92,28.91])a(ie,fe,.197,1.626,.673,.052,"#454545"),a(ie,fe,.264,.376,.376,.087,ut,0,.785)}),Ce(8,4.389,(ie,fe)=>{let G=ie+10.383;a(G,4.676,.37,3.59,.332,.529,Jn),a(G,4.842,.636,3.658,.039,.058,"gold"),a(G,4.522,.638,3.656,.046,.068,ut),Ce(6,.511,$=>a(G+$,4.67,.661,.087,.087,.062,"gold",0,Ot/4));for(let $ of Ye)a(G+1.768*$,2.343,.471,.087,4.468,.156,Jn)}),v(11.22,0,.048,35.6,4.5,16),c(-20.41,0,0,0,()=>w(19.7,.31,5.68)),Ce(9,4.39,(ie,fe)=>{let G=10.38+ie;a(G,2.823,.338,.807,5.646,.86,ct),a(G,.438,.461,.88,.873,.867,zt),a(G,5.442,.391,.956,.33,.944,tt),S(G,3.55,.797,1.037);for(let $ of[-1,1])a(G+$*.313,2.898,.781,.05,4.022,.096,dn),a(G,4.271+$*.082,.86,.692,.044,.073,ut)}),a(2.15,1.75,1,4.26,3.5,2.05,Jn),a(2.15,2.12,2.065,4.03,1.62,.072,"warmglass"),Ce(4,.93,ie=>a(2.15+ie,2.12,2.11,.076,1.76,.085,ut)),a(2.15,3.68,1.11,4.52,.52,2.36,kt),f("BOX OFFICE",2.15,3.682,2.311,3.15,.272,$s);for(let ie of[1.23,1.36,2.914,3.157])a(2.15,ie,2.147,4.324,.066,.265,"gold");Ce(6,.651,ie=>a(2.15+ie,1.546,2.133,.223,.068,.137,Df)),Ce(3,1.302,ie=>l(2.15+ie,1.87,2.135,.12,.12,.055,Jn,12,Pt)),Ce(24,.168,ie=>a(2.15+ie,.626,2.069,.036,1.119,.064,"bronze")),a(30.21,2.866,.475,.79,5.708,.633,tt)});for(let ie of Ye)c(ie*o,0,0,ie*Pt,()=>{a(0,.75,.066,n,1.5,.17,ct),a(0,5.773,.081,n,.185,.246,nn),a(0,32.983,.063,n,.34,.223,dn),ie===1&&(v(-40.68,.03,.074,27.47,4.42,12),Ce(7,4.03,fe=>{a(fe-40.12,2.89,.45,.71,5.78,.84,ct),a(fe-40.12,.486,.478,.784,.969,.923,zt),S(fe-40.12,3.447,.828,1.128)}),Ce(6,4.029,fe=>{a(fe-40.12,4.56,.39,3.393,.268,.563,Jn),a(fe-40.12,4.718,.681,3.431,.043,.093,ut)}),Ce(3,10,(fe,G)=>{let $=-34+fe;l($,19.1,.194,3.72,3.72,.307,kt,12,Pt,0,Ot/12),l($,19.1,.356,3.46,3.46,.061,ut,12,Pt,0,Ot/12),l($,19.1,.402,3.27,3.27,.066,"#364459",12,Pt,0,Ot/12),Tt(32,te=>{let ee=te*Ot/16,se=Math.sin(ee),me=Math.cos(ee);h([$+se*1.81,19.12+me*1.81,.548],[$+se*3.242,19.12+me*3.242,.548],.061,.037,ut)}),B($,19.12,.566,4.42,dn,G);for(let te of Ye)h([$+te*1.08,17.3,.508],[$+te*2.36,20.28,.508],.276,.164,ut)})),c(37,0,0,0,()=>p(33,6.7,32.724,6,8,.556,.17,ct)),Ce(8,4.29,fe=>a(fe+1,14.53,.151,.214,27.58,.421,nn)),Tt(4,fe=>{let G=5.1+fe*6.19;a(.82,G,.99,15,.31,2.02,ct),a(.82,G+1.27,1.94,15,.078,.082,zt),Ce(31,.479,$=>a($+.82,G+.65,1.95,.052,1.3,.055,zt));for(let $ of Ye)h([-5.46,G+6.15,.96+$*.76],[6.57,G,.96+$*.76],.282,.078,zt)})});c(0,0,-r,Ot,()=>p(60.4,5.44,32.72,6,15,.43,.081,ct));let F="neon#0061ff",M="neon#ff3111",I="neon#ffb02c",y="#91999f",D="#3a4554",k=[27,51.5],X=7.82,Y=X*Pt;function K(ie,fe,G=0){let $=Math.max(0,Math.min(Pt,ie/X)),te=X+G;return[k[0]+Math.sin($)*te+Math.min(ie,0),fe,k[1]+Math.cos($)*te-Math.max(ie-Y,0)]}function he(ie,fe,G){let $=(fe-ie)/G;Tt(G,te=>{let ee=ie+(te+.5)*$,se=Math.min(Pt,Math.max(0,ee/X)),[me,,ge]=K(ee,0,-.004);c(me,0,ge,se,()=>{let ve=G===1?$:2*X*Math.tan(.5*$/X)+.019;a(0,7.16,-.162,ve,3.16,.325,y),a(0,7.598,.002,ve,1.788,.049,D);for(let Ue of[5.744,6.662,8.561]){a(0,Ue,.049,ve,.342,.102,D);for(let ke of[-1,0,1])a(0,Ue+.129*ke,.139,ve+.009,.084,.103,F);a(0,Ue+.222,.121,ve+.011,.034,.105,jn),a(0,Ue-.222,.121,ve+.011,.034,.105,jn)}})})}he(-35.54,0,1),he(0,Y,36),he(Y,Y+31.17,1),c(9.29,0,r,0,()=>{a(0,5.696,2,35.72,.326,4.19,Jn),Ce(40,.88,ie=>Ce(5,.808,fe=>a(ie,5.518,fe+2,.767,.065,.666,"neon#e6bc90")))}),c(o,0,35.95,Pt,()=>{a(0,5.696,2.08,31.29,.326,4.231,Jn),Ce(35,.884,ie=>Ce(5,.8,fe=>a(ie,5.518,fe+2.08,.754,.065,.656,"neon#e6bc90")))}),Tt(18,ie=>{let fe=(ie+.5)*Pt/18;c(27,0,51.5,fe,()=>{a(0,5.694,3.904,.69,.324,7.79,Jn),Ce(5,.787,G=>a(0,5.518,G+5.779,.384,.065,.666,"neon#e6bc90"))})}),Tt(28,ie=>{let fe=-34.81+ie*2.72,[G,,$]=K(fe,0,.205);c(G,0,$,fe<0?0:fe<Y?fe/X:Pt,()=>{for(let te of[5.74,6.659,8.571])a(0,te,0,.024,.345,.046,"bronze")})}),Ce(4,9,ie=>{a(ie,33.897,-31,.218,.414,47.48,"roof"),a(ie+.27,33.994,-31,.139,.557,47.48,jn)}),Ce(7,6.365,ie=>{a(ie,33.821,-9.892,.811,.566,18.36,zt),Tt(8,fe=>a(ie,34.157,-2.163-2.092*fe,.87,.115,.071,jn))});for(let ie of Ye)a(ie*30.13,33.915,-11.7,.412,.621,85.86,ct),a(ie*30.13,34.273,-11.7,.518,.133,85.86,dn);function re(ie,fe,G){c(ie,0,fe,G,()=>{a(0,21.79,0,1.1,26.03,3.85,zt),a(0,21.79,1.95,1.218,26.05,.27,y),Ce(7,.144,$=>a($,21.81,2.138,.033,26,.058,zt)),Tt(17,$=>a(0,9.5+$*1.48,2.165,1.18,.023,.046,"bronze"));for(let $ of Ye)a(.48*$,21.79,2.096,.082,25.95,.033,om),c(.594*$,0,0,Pt*$,()=>{a(0,21.79,0,3.92,26.15,.11,y);for(let ee of Ye)for(let se of[0,1])a(ee*(1.68+.139*se),21.78,.124,.053,26.03,.073,F);for(let ee of Ye)a(ee*1.513,21.77,.094,.088,25.84,.099,"bronze");let te="RADIOCITY";Tt(9,ee=>{let se=33.34-ee*2.032-(ee>=5?1.017:0);f(te[ee],0,se,.238,1.756,1.697,M);for(let me of Ye)a(.538*me,se,.091,.068,1.29,.135,zt);f(te[ee],0,se-.069,.147,1.83,1.806,Jn)}),f("MUSIC",0,13.52,.178,2.625,.771,I),f("HALL",0,12.48,.178,2.234,.763,I)});l(0,34.829,-.035,2.03,2.03,1.35,y,28,0,Pt),l(0,34.859,.094,1.979,1.979,1.384,om,28,0,Pt),l(0,34.858,.094,1.854,1.854,1.396,y,28,0,Pt)})}re(-7.716,57.054,0),re(27.259,56.901,0),re(32.254,20.838,Pt);function oe(ie){let fe=ie.map(([te,ee])=>new z(te,ee,0)),$=new sa(fe,!1,"catmullrom",.41).getPoints(fe.length*3);for(let[te,ee,se]of[[.121,.164,Jn],[.234,.093,I]]){let me=$.map(({x:ge,y:ve})=>K(ge*1.24+.816,6.926+ve*.968,te));N(me,ee,se)}}oe([[-.04,.75],[0,1.1],[.19,1.31],[.46,1.29],[.42,.06],[.56,.92],[.8,1.39],[1.023,1.31],[.961,.064],[1.102,.968],[1.312,1.39],[1.521,1.318],[1.457,.244],[1.579,.04],[1.863,.286],[1.935,.817],[1.887,.151],[2.041,.018],[2.299,.14],[2.465,.8],[2.459,.209],[2.58,.102],[2.855,.361],[3.19,.867],[3.067,.921],[3.02,.821],[3.342,.241],[3.173,.054],[2.981,.203],[3.192,.036],[3.566,.153],[3.766,.828],[3.719,.193],[3.88,.04],[4.101,.221],[4.46,.788],[4.702,.692],[4.656,.534],[4.519,.768],[4.177,.689],[4.062,.339],[4.163,.073],[4.47,.046],[4.819,.212]]),oe([[3.83,1.102],[3.861,1.196]]),oe([[5.648,1.251],[5.826,1.15],[5.945,.142],[5.753,.025],[5.466,.227],[5.49,.416],[5.703,.595],[6.302,.597],[6.594,.784],[6.862,1.2],[6.678,1.322],[6.484,1.132],[6.424,.227],[6.28,.05],[6.113,.206],[6.295,.608],[6.768,.616],[7.087,.779],[7.26,.68],[7.076,.783],[6.847,.638],[6.754,.271],[6.856,.063],[7.073,.041],[7.321,.698],[7.274,.191],[7.418,.064],[7.824,.469],[8.027,1.178],[7.934,1.372],[7.751,1.156],[7.694,.417],[7.847,.053],[8.126,.156],[8.467,.669],[8.582,1.238],[8.457,1.378],[8.292,1.131],[8.3,.26],[8.43,.049],[8.722,.238]]);for(let[ie,fe]of[[-8.121,0],[Y+8.15,Pt]]){let[G,$,te]=K(ie,7.657,.213);c(G,$,te,fe,()=>{Ce(10,1.594,(ee,se)=>{let me="RADIO CITY"[se];me!==" "&&(f(me,ee,-.031,-.077,1.207,1.425,Jn),f(me,ee,0,0,1.151,1.364,M))})})}for(let[ie,fe]of[[-25.58,19.08],[Y+23.71,14.96]]){let[G,$,te]=K(ie,7.637,.151);c(G,$,te,ie>0?Pt:0,()=>{a(0,0,0,fe,1.633,.13,ji),f("MUSIC HALL",0,0,.113,fe-.88,1.201,I)})}for(let[ie,fe]of[[-24.525,21.346],[Y+23.55,15.013]]){let[G,$,te]=K(ie,6.201,.132);c(G,$,te,ie>0?Pt:0,()=>{a(0,0,0,fe,.565,.124,ji),f("RADIO CITY MUSIC HALL",0,0,.101,fe*.734,.354,$s)})}}function V(){m(0,0,t,n,0,36.44,tt),c(0,0,r,0,()=>{Ce(22,2.589,y=>{a(y,24.51,.119,.164,22.451,.446,dn),a(y,35.337,.381,.223,.942,.114,ut)}),a(0,.633,.064,t,1.266,.137,"#5c5752"),a(0,5.666,.189,60.9,.106,.406,ct);for(let y of Ye){c(y*22.52,0,0,0,()=>{w(15.71,.684,5.48,0,0,4),p(15.71,5.751,13.24,2,6,.64,.72,tt,!0)}),a(y*7.41,6.072,.09,4.46,12.17,.244,kt),v(y*7.41,0,.249,4.214,4.647,2),a(y*7.41,6.495,.233,4.077,3.322,.172,"lightglass"),a(y*7.41,10.061,.238,4.011,3.41,.116,"#915c36"),c(y*7.41,10.05,.373,0,()=>{Tt(13,D=>h([y*1.822,-1.535,.008],[y*(1.837-D*.302),1.554,.004],.056,.075,ut));for(let D of Ye)E(0,0,.123,1,nn,[D*.296,-.212,D*.494,.421,D*1.648,1.393,D*1.609,.737,D*.928,-.424,D*.196,-.64],.134);B(0,0,.341,2.53,dn,y)});for(let D of[5.106,10.132,12.756])C(D*y,6.51,.462,1.092,13.02);for(let D of[5.19,10.126])a(D*y,4.746,.871,.53,4.471,.382,Jn),Ce(3,.128,k=>a(D*y+k,4.751,1.091,.081,4.077,.171,$s))}p(60.44,13.43,35.81,6,23,.558,.44,tt),a(0,6.622,.115,9.334,13.34,.292,kt),v(0,0,.286,9.133,4.68,4),a(0,7.977,.266,8.778,6.247,.206,"lightglass"),Ce(19,.447,y=>a(y,7.655,.445,.022,5.656,.084,jn)),Ce(9,.507,y=>a(0,y+7.059,.438,8.995,.026,.046,jn));let F="#502b23",M="#f0dfc4",I="#695447";a(0,11.211,.471,9.206,4.118,.176,F),a(0,8.887,.539,9.203,1.562,.195,"#c8a476"),Ce(31,.283,(y,D)=>a(y,9.518,.677,.177,.177,.058,D%2?"gold":ji,0,Ot/4)),f("AND",0,9.15,.686,.789,.167,ji);for(let y of Ye){f(y===-1?"WISDOM":"KNOWLEDGE",y*2.354,9.15,.662,3.349,.267,ji),f(y===-1?"SHALL BE":"THE",y*2.354,8.762,.662,y===1?1.445:3.139,.251,ji),f(y===-1?"STABILITY":"OF THY TIMES",y*2.354,8.338,.662,3.563,.252,ji);for(let D of[10.018,10.556,12.303,12.844]){let k=[];Tt(21,X=>{let Y=.651+X*.193;k.push([Y*y,D+.132*Math.abs(Math.sin(X*Ot/5))+.084*Y,.621])}),N(k,.075,D>11?"gold":ut)}Tt(4,D=>{let k=[];Tt(15,X=>{let Y=.34+X*.285;k.push([y*Y,11.657-D*.127+.374*Y+.061*Math.sin(X*1.991),.958+.025*D])}),N(k,.179,D%2?tt:M)})}E(0,10.91,.824,1,tt,[-1.91,.711,-1.342,.881,-.507,.752,.282,1,1.16,1.032,2.266,1.475,1.688,.586,2.04,-.052,1.569,-.64,.14,-.586,-.8,-.667,-1.796,-.32],.556),E(0,10.21,1.393,1,nn,[-1.878,1.402,-2.043,1.107,-1.825,.674,.146,-.464,.335,-.308,-1.013,.747,-1.354,1.234],.167),E(0,10.898,1.569,1,M,[.7,.831,1.43,.981,1.346,.188,1.074,-.292,-.398,-.428,-1.084,-.155,-1.101,.06,.792,.161],.139),Tt(4,y=>{h([-.622,10.831,1.701],[-1.361+.093*y,10.732+y*.141,1.776],.102,.079,M),h([.097,9.828,1.707],[.135+(y-1.5)*.097,9.466,1.774],.109,.109,M)}),l(.073,9.563,1.849,.174,.172,.203,"gold",12,Pt);for(let y of Ye)h([.072,9.555,1.85],[y*3.488,7.952,1.055],.089,.071,"gold"),h([.072,9.481,1.85],[y*3.488,7.952,1.055],.063,.063,Jn);E(-.381,12.182,1.327,1,nn,[-.41,.371,-.228,.667,.165,.676,.429,.414,.358,-.31,.138,-.755,-.205,-.72,-.366,-.275],.449),Ce(7,.107,(y,D)=>{let k=12.842-Math.abs(y)*.51;h([-.381+y,k,1.635],[-.381+1.667*y,k+.38,1.63],.106,.09,"gold"),a(-.381+y,k,1.859,.083,.087,.049,M,0,Ot/4),h([-.381+y,11.856,1.807],[-.155+y*.684,10.998+.186*Math.abs(D-3),1.874],.101,.091,D%2?M:nn)});for(let y of Ye)a(-.381+y*.165,12.257,1.799,.196,.063,.068,I,0,y*.204),a(-.381+y*.165,12.354,1.834,.285,.092,.111,M,0,y*.329),h([-.381,11.915,1.917],[-.381+y*.326,11.692,1.925],.122,.089,M);a(-.381,12.134,1.897,.11,.344,.187,M),Ce(4,2.238,y=>{a(y,6.612,.557,2.097,2.584,.067,"#65818d"),Ce(7,.272,D=>a(y+D,6.612,.629,.032,2.588,.049,jn)),Ce(9,.298,D=>a(y,D+6.612,.612,2.155,.037,.042,jn)),Tt(5,D=>h([y-.993,5.404+D*.478,.676],[y+.987,5.981+D*.477,.672],.031,.037,ut))}),a(0,5.138,.494,9.393,.548,.209,ct),f("ROCKEFELLER PLAZA",0,5.132,.631,7.53,.306,dn),a(0,4.76,.783,9.661,.124,1.75,ut)}),c(0,0,-r,Ot,()=>{w(60,.5,5.32,4.91),_(0,0,.201,9,3),p(60,6.014,35.48,8,22,.58,.35)});for(let F of Ye)c(F*o,0,0,F*Pt,()=>{w(162,.461,5.311,5),_(0,0,.276,9.601,4);for(let M of[-1,1])c(M*51.5,0,0,0,()=>p(58,6.1,35.42,8,21,.58,.41));Ce(15,2.92,M=>a(M,20.18,.118,.224,27.78,.376,dn))});A(0,-67,56.3,28.7,36.5,62.3,7,3,.56,tt,.32),A(0,-67.47,45.27,20.55,62.33,68.65,1,3,.56,tt,.11);for(let[F,M,I,y,D,k]of[[36.5,124.48,42.21,100.12,30.44,23],[124.48,156.52,37.76,97.43,30.656,8],[156.52,189.74,34.13,95.37,29.323,9],[189.74,228.36,30.92,90.88,28.58,10],[228.36,239.56,24.3,79.68,26.85,3],[239.56,249.54,18.77,66.4,24.5,2],[249.54,255.86,10.57,54.76,23.7,1]])A(0,D,I,y,F,M,k,2.79,.585,tt,.371);for(let F of Ye){for(let M of Ye)a(F*20.974,80.48,30.44+M*49.961,1.233,87.86,1.078,dn),a(F*18.658,140.48,30.656+M*48.472,1.082,32.11,1.14,dn);c(F*15.49,0,31,Pt*F,()=>{Ce(16,2.39,I=>a(I,230.762,.76,.14,6.091,.19,zt)),a(0,228.665,.819,40,.22,1.72,kt),a(0,231.265,.869,39.22,.227,.408,zt),f("COMCAST",0,231.42,1.331,33.516,3.65,"neon#e6e4dd");let M=["#ffbc17","#f66a31","#c83a51","#9b4980","#2595dc","#3aab58"];Tt(6,I=>{let y=(I-2.5)*.528;h([Math.sin(y)*.628,234.1,1.451],[Math.sin(y)*3,234.1+2.527*Math.cos(y),1.451],.916,.291,"neon"+M[I])})})}Tt(3,F=>T(0,256.1,10+F*11,.74)),e.ball(0,257.097,39.4,1.63,1.797,1.63,dn),Ce(5,4.17,F=>T(F,69,-69,.707))}function W(){m(0,0,30,65,0,16.5,tt);for(let M of Ye)c(15*M,0,0,M*Pt,()=>{M===-1?(w(64,.311,5.226,1.87),p(64,5.617,15.989,3,18,.761,.283,tt,!0),Ce(17,3.55,I=>{a(I,5.37,.217,.796,10.735,.69,tt);for(let y of Ye)h([I,9.767,.594],[I+y*.351,10.316,.594],.148,.106,ut)})):Ce(3,14.4,I=>a(I,8.31,.104,1.494,16.205,.225,zt))});c(0,0,r,0,()=>{a(0,.482,.022,29.854,.963,.1,zt),c(-6.659,0,0,0,()=>{w(16.481,.546,5.481,0,0,4),p(16.371,5.763,15.552,3,5,.747,.183,tt,!0)}),c(12.9,0,0,0,()=>{w(3.89,.541,5.481,0,0,1),p(3.736,5.763,15.552,3,1,.792,.178,tt,!0)}),c(6,0,0,0,()=>{a(0,5.362,.154,7.599,10.73,.32,zt),v(0,0,.312,6.522,4.321,3);for(let M of Ye)C(3.935*M,5.983,.358,1.223,11.964),a(3.357*M,5.305,.665,.166,10.391,.166,"bronze"),a(3.354*M,4.417,.894,.116,3.932,.144,Df);a(0,4.944,.324,6.67,1.163,.121,"bronze"),f("500",0,4.891,.437,1.931,.713,"gold"),a(0,8.18,.367,6.467,5.153,.271,ct),B(-.801,8.207,.634,3.344,ut,2);for(let M=0;M<5;M++)a(1.036,6.77+M*.524,.665,1.498-.178*M,.536,.245,tt);h([-1.83,6.493,.739],[-1.935,10.085,.739],.073,.069,"gold"),c(0,0,.173,0,()=>p(7.331,11.043,15.642,1,3,.656,.166))}),Ce(5,3.195,M=>{a(M-6.659,5.567,.242,2.445,.861,.223,"#729690");for(let I of Ye)h([M-6.659,5.214,.404],[M-6.659+I*.964,5.851,.404],.112,.127,ut)})});let F=16.5;for(let[M,I,y,D,k]of[[64.43,-15,32.5,-32.5,13],[78.6,-15,29.71,-25.79,4],[82.11,-15,26.32,-21.94,1],[89.55,-12.5,26.32,-19.4,2],[100.12,-12.5,22.116,-18.9,3],[122.15,-9.7,22.116,-15.221,6],[180.76,-7.842,22.116,-9.884,16],[191.581,-6.354,20.663,-6.146,3],[202.35,-5.59,18.541,-5.68,3],[208.74,-4.02,16.85,-3.8,2]])A((I+14.94)*.5,(y+D)*.5,14.94-I,y-D,F,M,k,3.145,.652,Ir,.33,"north"),F=M;m(5.32,5.9,13.65,16.57,208.68,211.82,ct),Ce(8,1.701,M=>a(5.32+M,210.096,14.259,.995,2.187,.16,zt))}function L(){m(0,0,t,n,0,14.72,tt),x(0,0,t,n,(M,I)=>{a(0,.51,.04,M,1.011,.188,zt);let y=I===-1||I===1||I===-2;if(w(M,.359,4.51,y?6.112:0),y){_(0,0,.214,11.875,4),a(0,10.316,.294,3.106,10.83,.57,kt),f("THE NEW YORKER",0,4.416,3.036,10.248,.533,$s),Ce(9,1.067,(D,k)=>f("NEWYORKER"[8-k],0,10.254+D,.653,1.314,.908,qf));for(let D of Ye)a(D*1.4,10.252,.642,.094,10.614,.075,Df),C(D*5.746,6.646,.324,1.106,13.29)}for(let D of Ye)c(D*(M/4+1.023),0,0,0,()=>p(M/2-3.123,5.291,14.093,3,8,.611,.66,tt,!0))});let F=[[14.72,63.44,60,59,14,12.544],[63.44,80.06,55.19,53.39,5,12.193],[80.06,96.54,50.65,46.33,5,11.531],[96.54,109.58,45.6,40.37,4,11.2],[109.58,119.83,41.55,32.23,3,10.845],[119.83,132.192,38.852,22.532,4,0]];for(let[M,I,y,D,k,X]of F){if(!X){A(0,0,y,D,M,I,k,3.258,.506,Ir,.333);continue}let Y=(y-6.45)/2;m(0,-X/2,y,D-X,M,I,Ir),c(0,0,-D/2,Ot,()=>p(y,M+.131,I-.86,k,Math.floor(y/3.07),.476,.33,Ir)),c(0,0,D/2-X,0,()=>p(6.45,M+.121,I-.617,k,2,.49,.21,Ir));for(let K of Ye){let he=K*(y-Y)/2;m(he,(D-X)/2,Y,X,M,I,Ir),c(he,0,D/2,0,()=>{a(0,I+.126,.146,Y,.294,.574,dn),a(0,I-.968,.204,Y,.134,.322,ct),a(0,I+.405,-.09,Y,.392,.231,tt);let re=Math.round(Y/3.35);Ce(re,(Y-.8)/re,oe=>{let ie=(I-M-1.063)/k;Tt(k,fe=>{let G=M+.14+(fe+.51)*ie;a(oe,G,.229,1.536,.083,.078,"#4a413b"),a(oe,G-ie*.321,.214,1.938,.104,.273,nn),a(oe,G+ie*.414,.176,1.418,.268,.093,"#775e50")});for(let fe of Ye)a(oe+fe*.991,(M+I)*.5,.161,.125,I-M-.243,.286,tt),a(oe+fe*1.191,I-.559,.366,.147,.633,.205,dn)}),p(Y,M+.14,I-.923,k,re,.491,.331,Ir),Ce(re,Y/re,oe=>{a(oe,I-.597,.146,Y/re-.18,.911,.238,nn),a(oe,I-.565,.31,.558,.558,.178,tt,0,Ot/4)})}),c(K*3.263,0,(D-X)/2,-Pt*K,()=>p(X,M+.214,I-.814,k,3,.42,.127,ct)),c(K*y/2,0,0,K*Pt,()=>p(D,M+.15,I-.764,k,Math.round(D/3.38),.488,.323,Ir))}}m(0,0,28.541,15.641,132.113,136.287,ct),x(0,0,28.541,15.641,M=>{Ce(Math.floor(M/3.3),3.105,I=>{a(I,134.384,.071,2.618,2.791,.172,zt),Ce(11,.221,y=>a(I,134.387+y,.188,2.53,.078,.141,ct)),a(I,134.383,.24,.083,2.777,.127,"bronze")}),a(0,136.468,.138,M,.267,.389,nn)});for(let M of Ye)a(M*18.865,132.552,0,.47,.462,22.166,nn),l(M*10.259,138.523,0,.144,.162,4.296,zt,10),Ce(3,.598,I=>a(M*10.279,139.394+I,0,2.924,.048,.055,kt)),l(M*10.279,140.758,0,.091,.091,.187,qf,8),h([.668,143.076,.063],[M*6.525,136.542,.281],.038,.038,zt);for(let M of Ye)c(0,0,M*12.034,M===1?0:Ot,()=>{Ce(21,1.946,(k,X)=>{a(k,135.918,-.79,.13,7.711,.156,kt),X%2||h([k,138.74,-.681],[k,132.12,-6.376],.134,.13,kt)});for(let k of[133.37,136.121,138.81])a(0,k,-.526,39.264,.15,.154,kt);let I={N:[[-.5,0,-.5,1,.5,0,.5,1]],E:[[.5,1,-.5,1,-.5,0,.5,0],[-.5,.507,.382,.507]],W:[[-.535,1,-.302,0,.007,.709,.293,0,.535,1]],Y:[[-.55,1,0,.479,.55,1],[0,.493,0,0]],K:[[-.5,1,-.5,0],[.49,1,-.5,.422],[-.162,.604,.505,0]],R:[[-.5,0,-.5,1,.125,1,.35,.975,.501,.861,.512,.742,.405,.615,.196,.558,-.484,.558],[.093,.55,.535,0]],O:[Array.from({length:29},(k,X)=>[.565*Math.sin(Ot*X/14),.5+.506*Math.cos(Ot*X/14)]).flat()]},y=[3.151,2.916,4.111,1.751,3.118,3.174,2.994,2.904,2.885,2.994],D=-(y.reduce((k,X)=>k+X)+9*1.025)/2;Tt(10,k=>{let X=y[k],Y=D+X/2,K="NEW YORKER"[k];if(D+=X+1.025,K!==" ")for(let[he,re,oe,ie]of[[-.198,.829,.56,"#41201c"],[.128,.687,.102,"neon#f30d0a"],[.196,.134,.039,"neon#ff4522"]])for(let fe of I[K])for(let G=2;G<fe.length;G+=2){let $=[Y+X*fe[G-2],133.451+5.578*fe[G-1]],te=[Y+X*fe[G],133.451+5.578*fe[G+1]],ee=Math.hypot($[0]-te[0],$[1]-te[1]);a(($[0]+te[0])/2,($[1]+te[1])/2,he,re,ee+Math.min(re*.74,ee*.38),oe,ie,0,-Math.atan2(te[0]-$[0],te[1]-$[1]))}}),Ce(20,1.943,(k,X)=>{h([k-.966,133.321,-.886],[k+.966,136.121,-.886],.066,.066,zt),h([k+.966,136.121,-.886],[k-.966,138.798,-.886],.066,.066,zt),a(k,132.548,-.648,1.923,.154,1.421,kt),a(k,132.841,-1.359,.049,.843,.059,jn)}),a(0,133.221,-1.364,38.644,.051,.073,jn);for(let k of Ye)a(k*18.431,139.849,-.707,.151,.765,.14,kt),l(k*18.431,140.27,-.707,.134,.153,.226,qf,9);c(0,0,-.759,0,()=>{a(0,131.322,.238,38.68,.166,.602,dn),Ce(11,38.052/11,k=>{Tt(4,X=>{let Y=121.446+X*2.847;a(k,Y,.186,1.823,.078,.074,zt),a(k,Y-.864,.188,2.038,.105,.307,tt),a(k,Y+.994,.174,1.814,.348,.058,"#654f43")}),a(k,131.768,.24,.628,.628,.231,tt,0,Ot/4);for(let X of Ye)a(k+X*.611,131.803,.254,.182,.653,.182,ut)})})});l(.664,141,0,.08,.146,10,zt,12),l(.664,145.876,0,.163,.163,.203,qf,8),Ce(3,6.81,M=>T(M,136.549,0,.919))}function P(){m(0,5.62,32.02,47.96,0,22.73,tt),m(0,-25.381,47.81,21.918,0,17.82,ct);for(let M of Ye){let I=M*Ot*.222;c(M*16,0,32.514,I,()=>{let D=59.66,k=25.614;m(M*D/2,-k/2-.01,D,k,0,19.735,ct),a(M*D/2,10.824,.11,D,17.614,.323,tt),a(M*D/2,1.476,.063,D,2.91,.736,zt),a(M*D/2,19.114,.272,D,.224,.33,dn),Tt(9,X=>{let Y=M*(4.41+X*6.276);a(Y,10.12,.311,3.112,13.142,.198,zt),Ce(3,4.31,K=>{a(Y,10.11+K,.429,2.682,3.008,.117,"darkglass"),a(Y,10.11+K,.51,2.617,.086,.09,kt),a(Y,8.041+K,.44,2.652,.881,.087,"bronze")}),a(Y,3.51,.48,3.374,.164,.792,tt)}),c(M*D/2,0,-k,Ot,()=>p(D,3.193,17.438,4,11,.525,.187,ct,!0)),c(M*D,0,-k/2,Pt*M,()=>p(k,2.84,17.951,4,5,.618,.34,tt,!0)),Ce(4,9.147,X=>T(M*30+X,19.91,-11.39,.776))});let y=50.86;Tt(21,D=>{let k=(.102+(D+.5)*.01043)*M;c(Math.sin(k)*y,0,29.947+(1-Math.cos(k))*y,-k,()=>{a(0,11.39,-2.196,.606,22.77,4.39,tt),a(0,1.687,-.06,.551,3.373,.327,ct),a(0,22.703,.046,.548,.208,.246,dn),a(0,22.294,.017,.548,.134,.15,nn),a(0,3.28,.139,.548,.17,.244,zt)})}),c(M*10.31,0,29.947+1.315,-M*.205,()=>{Tt(5,D=>Ce(20,.453,(k,X)=>a(k,3.667+.197*D,.11,.14+d()*.285,.065,.024,ct)))})}c(0,0,-36.45,Ot,()=>p(47.16,3.788,16.499,3,12,.609,.219,ct,!0)),c(0,0,29.947,0,()=>{a(0,20.278,-.166,10.848,4.921,.752,tt),a(0,22.709,.09,10.66,.204,.271,dn),a(0,22.294,.076,10.66,.14,.19,nn),f("BROOKLYN PUBLIC LIBRARY",0,18.64,.272,10.152,.593,"#605040"),a(0,10.029,-.322,10.773,15.893,.218,"#181d23"),a(0,17.712,.244,10.426,.323,1.453,ct),Ce(3,2.338,M=>{l(M,17.532,.332,.117,.107,.055,$s,10),b(M,17.213,.229,.289,ut),l(M,17.213,.289,.113,.113,.052,$s,10,Pt)}),a(0,17.712,1.004,10.26,.07,.143,$s),a(0,17.812,1.019,10.589,.086,.164,"gold"),v(0,2.164,-.182,6.989,2.892,3),Ce(3,2.103,(M,I)=>{a(M,10.94,-.177,1.918,11.427,.12,"darkglass"),Tt(5,y=>{let D=5.865+y*1.571;a(M,D,-.045,1.883,1.515,.138,Jn),a(M,D,.044,1.715,1.384,.061,"darkglass");for(let k of Ye){a(M+k*.58,D,.146,.047,1.378,.124,"bronze"),a(M,D+k*.54,.147,1.295,.041,.096,jn),a(M+k*.606,D,.178,.026,1.365,.076,jn),a(M+k*.746,D,.142,.061,1.395,.103,kt),a(M+k*.778,D,.176,.018,1.398,.029,ut);for(let X of Ye)a(M+k*.566,D+X*.528,.216,.087,.087,.039,ut,0,Ot/4)}if(Ce(3,.166,k=>{a(M+k,D+.649,.204,.105,.104,.074,jn,0,Ot/4),a(M+k,D-.646,.206,.098,.098,.075,"bronze",0,Ot/4)}),a(M,D-.693,.147,1.723,.062,.101,ut),y%2&&I!==1){let k=I===0?1:-1;c(M,D,.264,k<0?Ot:0,()=>{let X=k<0?-.05:0;E(0,0,X,1,mo,[-.404,.063,-.331,.147,.154,.152,.312,.302,.385,.301,.349,.224,.491,.121,.405,.063,.302,.089,.211,-.146,-.219,-.138,-.316,-.076,-.406,-.224,-.495,-.269]);for(let Y of Ye)h([.201*Y,-.111,X],[.288*Y,-.314,X],.076,.081,mo),h([.288*Y,-.314,X],[.34*Y,-.322,X],.064,.081,mo);for(let Y=0;Y<3;Y++)h([.296,.232,X],[.222-Y*.071,.311+.074*Y,X],.026,.046,"gold")})}else{let k=I===1&&y%2===0?.873:1.026;B(M,D,.226,k,mo,y*3+I),I===1&&y%2===0&&(a(M,D-.319,.258,.768,.154,.194,"gold"),a(M+.284,D-.048,.23,.129,.564,.153,"gold"))}for(let k of Ye)h([M+k*.52,D-.315,.202],[M+k*.602,D+.374,.202],.053,.063,"gold")});for(let y of[13.21,14.748,16.877])a(M,y,.032,1.82,.193,.288,"bronze");b(M,16.588,.303,.256,"gold"),a(M,5.017,.103,1.935,.162,.192,"bronze"),Ce(11,.157,y=>a(M+y,5.012,.224,.069,.069,.054,ut,0,.782)),a(M,4.761,.145,1.938,.066,.107,mo),a(M,2.326,.064,1.968,.142,.161,ut);for(let y of Ye)a(M+y*.784,3.509,.076,.051,2.219,.15,"gold"),a(M+y*.143,3.236,.235,.029,.629,.086,ut)}),Ce(4,2.103,(M,I)=>{a(M,11.295,.091,.223,12.881,.438,ji);for(let y of Ye)a(M+.086*y,11.387,.328,.047,12.325,.052,ut);if(I===1||I===2){for(let y of Ye)E(M,14.676,.382,1,"gold",[0,.136,.26*y,.383,.339*y,.281,.398*y,.014,.26*y,-.085,.109*y,-.09,.072*y,-.261,0,-.337],.073);a(M,14.379,.449,.276,.116,.132,mo),l(M,14.646,.391,.216,.216,.116,mo,8,Pt)}});for(let M of Ye){let I=M*4.228;l(I,9.825,.383,.926,.926,15.241,ct,36);for(let y of[2.328,17.323])l(I,y,.383,.986,.986,.286,ut,36);Tt(24,y=>{c(I,0,.384,y*Ot/12,()=>{a(0,2.703,.949,.101,.553,.069,ut),a(0,2.703,.978,.04,.422,.032,ct)})}),Tt(5,y=>{let D=3.826+y*2.885;c(I,0,.396,M*(y%2?.302:-.204),()=>{B(0,D,.969,1.763,"gold",y+(M>0?7:1)),c(0,0,0,M*.865,()=>B(0,D,.939,1.246,"gold",y+8)),c(0,0,0,-M*.724,()=>{b(0,D+.629,.974,.214,"gold");for(let k of Ye)h([0,D-.942,.99],[.207*k,D+.221,.99],.044,.052,ut),h([k*.094,D-.3,.999],[k*.362,D-.062,.999],.057,.052,"gold")}),Ce(7,.388,(k,X)=>c(0,0,0,k,()=>{a(0,D-1.281,.946,.243,.049,.036,ut),(X===1||X===5)&&a(0,D,.942,.115,1.932,.056,ut,0,.138*(y%2?1:-1))}))})})}}),a(0,1.029,31.376,30.454,2.058,4.961,ct),Tt(13,M=>{let I=(M+1)*.167,y=37.858-M*.411-(M>4?.591:0);a(0,.5*I,(y+29.1)*.5,30.314,I,y-29.1,tt),a(0,I-.042,y,30.498,.078,.138,dn)});for(let M of Ye){a(M*15.728,1.363,34.855,1.756,2.742,6.719,ct),a(M*15.728,2.812,34.855,1.881,.189,6.811,tt);for(let y of[8.31,13.77])h([M*y,1.114,37.708],[M*y,3.097,32.366],.076,.076,jn),Tt(3,D=>l(M*y,1.569-D*.471,32.366+D*2.661,.039,.039,3.111-.955*D,jn,10));let I=M*15.72;l(I,5.514,35.661,.088,.133,5.275,kt,14),l(I,3.442,35.661,.206,.391,1.023,kt,12);for(let y of[3.088,3.762,7.788])l(I,y,35.661,.227,.227,.134,ut,12);l(I,8.481,35.661,.023,.14,.891,kt,10),l(I,9.004,35.661,.097,.095,.133,ut,12),a(I,7.98,35.661,1.613,.173,.154,kt);for(let y of Ye){l(I+y*.621,8.525,35.661,.157,.135,1.126,$s,9),l(I+y*.621,9.165,35.661,.03,.247,.19,kt,9);for(let D of Ye)a(I+y*.621+D*.135,8.511,35.763,.027,1.073,.036,kt)}}}function q(){m(0,0,88,88,0,45.31,tt),m(0,0,49.24,52.44,45.31,47.82,ct),Ce(5,8,F=>T(F,45.54,-32,.777)),x(0,0,88,88,F=>{a(0,2.166,.143,F,4.332,.761,ct),Ce(8,.489,M=>a(0,M+2.117,.559,F,.064,.12,zt)),a(0,4.291,.508,F+.295,.241,.367,nn),a(0,11.587,.253,F,3.304,.492,ct);for(let M of[9.943,13.175,41.396,43.549,44.516])a(0,M,.141,F+.166,.225,.647,dn);Ce(13,6.167,(M,I)=>{a(M,27.239,.087,2.35,27.9,.232,kt),Tt(9,y=>{let D=14.631+y*3.106;a(M,D,.251,2.143,1.777,.148,g(.32)),a(M,D,.312,.057,1.849,.151,kt),a(M,D,.372,2.287,.061,.095,kt),y<8&&(a(M,D+1.519,.282,2.157,1.179,.159,"gold"),a(M,D+1.519,.409,.592,.592,.141,ut,0,Ot/4))}),a(M,6.847,.327,2.142,4.848,.348,g(.33)),a(M,6.847,.56,2.196,1.026,.189,"gold"),a(M,11.5,.491,1.881,1.666,.16,"darkglass"),a(M,11.5,.627,1.959,.112,.108,kt)}),Ce(12,6.167,M=>{a(M,11.621,.542,3.247,1.783,.23,nn);for(let I of Ye)a(M+I*.79,11.622,.711,.901,.901,.111,tt,0,Ot/4)}),Ce(31,2.772,(M,I)=>{a(M,42.491,.172,2.63,1.821,.367,ct),a(M,42.491,.417,1.613,1.28,.22,nn,0,(I%2?1:-1)*.154),h([M-.866,41.729,.569],[M+.927,43.268,.566],.239,.113,tt)}),v(0,4.337,.779,24.134,5.171,8),a(0,15.626,2.758,29.457,4.724,5.675,tt),a(0,13.328,2.786,29.783,.357,5.87,nn),a(0,17.829,2.786,29.753,.435,5.953,dn);for(let M of Ye)a(10.748*M,15.887,5.644,6.38,3.461,.457,ct),Ce(3,1.784,(I,y)=>B(10.748*M+I,15.918,5.929,2.771,nn,y));f("BRONX COUNTY",0,15.975,5.636,12.019,.663,ct),f("COURT HOUSE",0,14.913,5.637,10.559,.628,ct),Ce(5,5.41,M=>{a(M,11.309,.837,3.866,2.616,.415,"darkglass"),Ce(4,.861,I=>a(M+I,11.316,1.076,.099,2.644,.091,Jn));for(let I of[10.488,11.467,12.274])a(M,I,1.149,3.86,.098,.102,ut);l(M,12.946,2.581,.365,.334,.139,Df,12)});for(let M of Ye){let I=M*13.256;l(I,6.021,6.055,.095,.143,3.426,kt,8),l(I,4.706,6.055,.23,.314,.816,ji,12),a(I,7.736,6.055,1.385,.189,.201,"bronze");for(let y of[-1,0,1]){let D=I+y*.576,k=8.246+(1-Math.abs(y))*.392;l(D,k,6.055,.208,.153,.886,"neon#fac988",8),l(D,k+.519,6.055,.029,.283,.239,"bronze",8),l(D,k-.442,6.055,.217,.077,.295,"bronze",8)}h([I,4.958,4.867],[I,1.178,7.036],.086,.11,"bronze")}Ce(6,5.41,M=>{l(M,8.873,4.263,.919,1.081,9.075,tt,16),l(M,4.514,4.263,1.183,1.297,.427,nn,16),l(M,12.993,4.263,1.211,1.093,.444,dn,16),Ce(8,.311,I=>h([M+Math.sin(I)*1.058,4.902,4.263+Math.cos(I)*1.058],[M+Math.sin(I)*.913,12.78,4.263+Math.cos(I)*.913],.077,.082,nn))}),Tt(23,M=>{let I=7.063-M*.263,y=.189*(M+1);a(0,y*.5,I/2,30.862,y,I,ct),a(0,y-.038,I,30.97,.069,.127,nn)});for(let M of Ye){let I=18.125*M;a(I,2.411,3.651,4.093,4.822,5.936,ct),a(I,4.863,3.651,4.297,.269,6.152,tt),a(I,6.518,3.651,3.643,3.078,2.784,nn),a(I,4.965,3.751,4.121,.316,5.817,tt);for(let y of Ye)a(I+y*1.608,6.514,4.413,.426,3.174,1.541,ct),a(I+y*1.321,6.511,4.921,.209,3.148,.571,nn);for(let y of Ye)B(I+.841*y,6.61,5.139,2.912,tt,y)}})}({3:R,4:V,9:W,10:L,19:P,20:q})[i]()}var go=i=>"https://s-media.nyc.gov/agencies/lpc/lp/"+i+".pdf",fm={11:{w:75.3,h:290.2,d:39.4,year:1932,architect:"Clinton & Russell, Holton & George",focus:[20.54,4.35,20.67],source:go(2441),detail:"Look between the doors for a sculpted miniature of 70 Pine itself. Above the observation floor, a glass lantern carries a stainless steel spire."},12:{w:46.3,h:282.55,d:60.1,year:1930,architect:"H. Craig Severance, Yasuo Matsui and Shreve & Lamb",focus:[0,5.8,30.8],source:"https://hdc.org/buildings/manhattan-company-building/",detail:"The pale masonry rises in steps above Wall Street. Follow the piers to the steep green pyramid above the Manhattan Company\u2019s former offices."},13:{w:58.4,h:225.9,d:49.2,year:1931,architect:"Cross & Cross",focus:[0,6,25.4],source:go(1941),detail:"The round arch on Exchange Place bears a row of carved coins. Look up for the enormous sculpted heads at the nineteenth floor."},14:{w:62,h:167,d:73,year:1932,architect:"Ralph Walker, Voorhees, Gmelin & Walker",focus:[0,6,37.23],source:go(1747),detail:"In the 1930\u201332 expansion, Walker wrapped an existing telephone exchange in folded brick piers. Two modern communications masts stand above the pale parapets."},15:{w:64,h:151.8,d:76.2,year:1926,architect:"Ralph Walker, McKenzie, Voorhees & Gmelin",focus:[0,5.28,39.05],source:go(1745),detail:"The New York Telephone Company commissioned this early Deco tower. Its West Street entrance has a tall ornamental grille, and open arches line Vesey Street."},16:{w:31.1,h:199.3,d:54.6,year:1931,architect:"Ralph Walker, Voorhees, Gmelin & Walker",focus:[0,6.1,28.23],source:go(2029),detail:"The Irving Trust tower\u2019s limestone folds like fabric. The pointed, faceted shapes are repeated above the entrance and in the windows of the crown."},17:{w:61.1,h:105.5,d:60,year:1931,architect:"Margon & Holder with Emery Roth",focus:[0,4.4,30.8],source:go(1521),detail:"The bronze entrance is divided into three angular portals. Across Central Park, the Eldorado is recognizable by the fins on its two rocket-shaped pinnacles."},18:{w:61,h:105.5,d:66,year:1931,architect:"Irwin S. Chanin",focus:[0,3,33.86],source:go(1518),detail:"Chanin called the wraparound corner windows solaria. Horizontal bands of glass meet tall vertical ribs that rise into a pair of sculpted towers."}},{cos:In,sin:Bn,PI:Ht,round:ec,sqrt:um,abs:Br,max:dm,min:lm}=Math,Ut="#c4c7c3",mn="#292a2b",Rt="#91999f",Ge="bronze",Hn="gold",wa="#181d23",Be="#dbcaaa",tc="#785049",$e="#c3b69d",pi="#ab8059",pn="#a69783",Zd="#867464",St="#ebdfc9",qt="#bd986d",pm="neon#ffdca0",jd="neon#eadfc1",Of="neon#c99145",an="neon#907451";function je(i,e){for(let t=0;t<i;t++)e(t)}function ot(i){i(-1),i(1)}function Qe(i,e,t){je(i,n=>t((n-(i-1)/2)*e,n))}function Un(i,e,t,n){je(4,s=>{let r=Ht*s/2,o=(s%2?e:t)/2;i.group(o*Bn(r),0,o*In(r),r,()=>n(s%2?t:e,s))})}function ki(i,e,t,n,s,r,o=16){i.cyl(e,t,n,s,s,.077,r,o,Ht/2)}function xo(i,e,t,n,s,r,o,a){let c=[[-s/2,0],[0,r/2],[s/2,0],[0,-r/2]];je(4,l=>{let[h,f]=c[l],[u,d]=c[(l+1)%4];i.beam([e+h,t+f,n],[e+u,t+d,n],o,o,a)})}function Hi(i,e,t,n,s,r,o,a){Qe(r,s/r,c=>ot(l=>i.beam([e+c+l*(s/r)*.5,t-o/2,n],[e+c,t+o/2,n],.075,.094,a)))}function fv(i,e,t,n,s,r,o,a=1){if(!o&&a===1){i.box(0,n+s/2,0,e,s,t,r);return}let c=e/2,l=t/2,h=dm(o,.001),f=[[c-h,l],[-c+h,l],[-c,l-h],[-c,-l+h],[-c+h,-l],[c-h,-l],[c,-l+h],[c,l-h]],u=[],d=(x,m=0)=>{let[p,A]=f[x%8],v=m?a:1;return[p*v,n+s*m,A*v]};je(8,x=>{let m=d(x,1),p=d(x+1,1),A=d(x),v=d(x+1);u.push(...A,...m,...p,...A,...p,...v,0,n+s,0,...p,...m,0,n,0,...A,...v)});let g=new Mt;g.setAttribute("position",new vt(u,3)),g.computeVertexNormals(),i.mesh(g,r),g.dispose()}function Pn(i,e,t,n,s,r,o=0,a=1){fv(i,e,t,n,s,r,o,a)}function Kd(i,e,t,n,s,r=10,o=Rt){let a=i.box;for(let c of[.15,.86])a(e,t+c,n,s,.065,.066,o);Qe(r+1,s/r,c=>a(e+c,t+.45,n,.053,.905,.058,o))}function Xd(i,e,t,n,s,r){i.box(e,t,n+.43,s,.18,1,r),Kd(i,e,t,n+.91,s,8),ot(o=>i.group(e+o*s/2,t,n+.5,Ht/2,()=>Kd(i,0,0,0,.87,2)))}function Ta(i,e,t,n,s,r,o,a,c){if(s<=0||r<=0||e<=0)return;let l=i.box,h=n-t,f=(t+n)/2,u=h/s,d=a.edge??lm(.54,e*.05),g=(e-2*d)/r,x=lm(2.4,g*(a.ratio||.63)),m=u*(a.rise||.605),p=a.fin||o,A=a.span||o;Qe(r,g,(v,_)=>{l(v,f,.039,g*.99,h-.05,.094,A),je(s,w=>{let T=t+u*(w+.505),C=(_*19+w*29+c*13+ec(t)*71+(_+3)*(w+4)%13)%37,E=C<3?"warmglass":C>29?"lightglass":C>10?"glass":"darkglass";l(v,T,.121,x,m,.09,E),a.split&&l(v,T,.187,.064,m,.041,mn)})}),Qe(r+1,g,(v,_)=>{let w=_===r||_===0,T=w||a.stride&&_%a.stride===0,C=g-x,b=v+(w?(_===0?-1:1)*(d/2-C*.25):0),S=w?d+C*.5:C;if(l(b,f,.118,S,h+.008,.35,p),a.fold?ot(B=>l(b+B*S*.21,f,.316,S*.55,h,.176,p,B*.529)):T&&l(b,f,.31,S*.595,h+.03,.217,a.accent||p),a.tip){let B=a.tip*(T?1:.579);l(b,n+B/2-.078,.155,S,B+.16,.56,p),l(b,n+B+.035,.154,S+.09,.132,.646,a.accent||p)}}),je(s,v=>{let _=t+u*(v+.505);l(0,_+.036,.182,e,.083,.057,a.sash||mn),l(0,_-m*.5,.167,e,.087,.167,a.sill||p),a.bands&&l(0,_-m*.5-.27,.113,e,.12,.098,a.bands)}),l(0,n-.135,.21,e+.054,.254,.491,a.cap||p),a.rail&&Kd(i,0,n,0,e,r)}function gt(i,e,t,n,s,r,o,a,c,l={}){let h=l.cut||0;Pn(i,e,t,n,s-n,c,h),Pn(i,e-.69,t-.69,s,.037,"roof",h),Un(i,e,t,(f,u)=>{l.skip?.includes(u)||Ta(i,f-2*h,n,s,r,u%2?a:o,c,l,u)}),h>0&&je(4,f=>{let u=(f+.5)*Ht/2,d=h*um(2);i.group(Math.sign(Bn(u))*(e-h)/2,0,Math.sign(In(u))*(t-h)/2,u,()=>{d>2.25?Ta(i,d,n,s,r,ec(d/2.65),c,{...l,edge:.18},f):i.box(0,(n+s)/2,.043,d,s-n,.18,l.fin||c)})})}function fs(i,e,t,n,s,r,o,a=Ge){let c=i.box;c(e,t+r*.5,n-.04,s+.12,r+.07,.18,mn),Qe(o,s/o,(l,h)=>{let f=s/o,u=e+l+(h%2?-1:1)*(f/2-.174);c(e+l,t+r*.5,n+.092,f-.078,r-.104,.135,a),c(e+l,t+r*.545,n+.175,f-.218,r*.782,.059,"warmglass"),c(e+l,t+.174,n+.207,f-.167,.204,.052,a),c(u,t+1.18,n+.321,.04,.74,.052,Ut);for(let d of[.814,1.554])c(u,t+d,n+.27,.063,.057,.156,a)})}function vo(i,e,t,n,s,r=Ge){let o=i.box;o(e,t,n,.59,s+.22,.297,r),o(e,t,n+.19,.304,s,.152,pm);for(let a of[-1,0,1])o(e+a*.183,t,n+.29,.042,s+.025,.064,r);for(let a of[-.5,-.35,.35,.5])o(e,t+a*s,n+.219,.48,.047,.215,r)}function Dn(i,e,t,n,s,r,o=4,a=Ge){let c=i.box;c(e,t+r/2,n,s,r,.192,a),c(e,t+r/2,n+.093,s-.2,r-.174,.11,"glass"),Qe(o-1,s/o,l=>c(e+l,t+r/2,n+.166,.078,r,.098,a));for(let l of[.37,.72])c(e,t+r*l,n+.162,s,.086,.089,a);c(e,t,n+.102,s+.22,.155,.29,a)}function mm(i,e,t,n,s,r,o,a,c=0){let l=i.box;l(0,n/2,0,e,n,t,o),l(0,.547,0,e+.256,1.097,t+.253,a),Un(i,e,t,(h,f)=>{let u=f%2?r:s,d=h/u;Qe(u,d,(g,x)=>{f===0&&Br(g)<c||(Dn(i,g,1.19,.122,d*.72,n-2.17,d>4?4:2,mn),l(g,n-.57,.173,d*.8,.416,.44,$e),l(g-d/2+.163,n/2,.22,.331,n,.46,o))}),l(0,n-.101,.165,h+.32,.24,.37,a)})}function gm(i,e,t,n,s,r){ki(i,e,t,n,s,mn,14),je(12,o=>{let a=o*Ht/6;i.box(e+Bn(a)*s*.53,t+In(a)*s*.53,n+.064,.092*s,s*.87,.094,r,0,-a)}),ki(i,e,t,n+.113,s*.29,r,12)}function Fn(i,e,t,n,s,r,o,a,c){let l=In(o),h=Bn(o),f=[],u=(m,p,A=0)=>[e+m*l-p*h,t+m*h+p*l,n+A],d=[u(0,r),u(-s,.1*r),u(-s*.69,-r*.66),u(0,-r),u(s*.69,-r*.66),u(s,.1*r)],g=u(0,-.145*r,a);je(6,m=>f.push(...d[m],...d[(m+1)%6],...g));let x=new Mt;x.setAttribute("position",new vt(f,3)),x.computeVertexNormals(),i.mesh(x,c),x.dispose()}function Jd(i,e,t,n,s,r,o,a){je(r,c=>{let l=2*Ht*c/r;Fn(i,e-Bn(l)*s*.528,t+In(l)*s*.528,n,s*Ht*.81/r,s*.484,l,s*.214,c%2?o:a)}),ki(i,e,t,n+.031,s*.195,a,10)}function Nf(i,e,t,n,s,r,o){let a=i.box;ot(c=>{for(let l=0;l<4;l++){let h=.38+l*.358;Fn(i,e+c*s*.45*Bn(h),t+s*(.43*In(h)-.049),n+l*.009,.105*s,s*(.496-l*.03),-c*h,.059*s,l%2?r:o)}Fn(i,e+c*.303*s,t-s*.282,n+.023,.137*s,.353*s,c*.794,.051*s,r),i.beam([e+c*.055*s,t+s*.231,n+.051],[e+c*.216*s,t+s*.478,n+.055],s*.028,s*.03,o)}),Fn(i,e,t,n+.061,s*.099,s*.481,0,.119*s,o),a(e,t+.069*s,n+.161,s*.055,s*.353,.062,r)}function uv(i,e,t,n){let s=i.box;s(e,t,n,3.282,1.129,.169,"#383632"),Qe(4,.829,(r,o)=>{o===1||o===2?Nf(i,e+r,t-.058,n+.139,.513,Rt,Ut):Jd(i,e+r,t+.005,n+.109,.351,15,Ut,Rt)}),Qe(5,.774,r=>{for(let o of[-1,1])ot(a=>{i.beam([e+r+o*.266,t+a*.472,n+.111],[e+r,t+a*.316,n+.122],.059,.083,Rt),i.beam([e+r+o*.273,t+a*.38,n+.119],[e+r,t+a*.184,n+.126],.043,.065,Ut)})}),ot(r=>{s(e,t+r*.559,n+.153,3.303,.087,.195,Rt),s(e,t+r*.497,n+.167,3.271,.037,.224,Ut)})}function dv(i,e,t){let n=i.box;n(e,7.95,t+.081,8.298,15.901,.48,Be),n(e,7.83,t+.39,7.712,15.66,.219,mn);for(let r of[-1,1]){let o=e+1.88*r;je(4,a=>n(e+r*(3.53+.22*a),7.53-a*.34,t+.502+.11*a,.28,15.08-.68*a,.56,Be)),je(4,a=>n(o,15.46-a*.23,t+.621+.063*a,3.77,.188,.25,a%2?Ut:$e)),je(4,a=>Dn(i,o,4.67+a*2.576,t+.45,3.17,2.388,3,Rt)),fs(i,o,.45,t+.507,3.22,2.764,3,Ut),uv(i,o,3.841,t+.686),Qe(3,1.073,a=>{for(let c of[1.37,1.457,2.887])n(o+a,c,t+.758,.913,.037,.058,Rt);n(o+a,2.946,t+.755,.91,.14,.043,"#424847"),Qe(5,.169,c=>n(o+a+c,2.949,t+.789,.028,.139,.041,Ut))});for(let a of[3.209,3.847,4.076])n(e+r*a,6.55,t+.97,.082,13.1,.077,$e),n(e+r*a,1.186,t+1.008,.136,1.505,.11,Rt);for(let a of[1.932,4.186])n(e+r*3.546,a,t+1.21,.741,.092,.594,Rt),n(e+r*3.546,a,t+1.253,.635,.172,.403,Ut);je(4,a=>{let c=4.987+a*2.576;n(o,c-.381,t+.727,3.311,.088,.274,Rt),n(o,c-.461,t+.727,3.349,.063,.314,Ut)}),vo(i,e+3.546*r,3.06,t+1.023,1.94,Ut),je(7,a=>{let c=e+3.907*r,l=4.86+1.14*a;n(c,l,t+1.1,.326,1.051,.109,pn),ot(h=>i.beam([c+h*.156,l-.352,t+1.19],[c,l+.379,t+1.19],.046,.061,Ut)),n(c,l-.341,t+1.19,.321,.06,.066,Ut),Fn(i,c,l-.116,t+1.163,.089,.207,0,.06,Rt)})}je(3,r=>n(e,.082+r*.15,t+1.089-r*.142,7.421,.157,1.843-r*.339,pn)),n(e,7.7,t+.58,.676,15.397,.67,$e),n(e,1.04,t+1.036,1.093,1.221,.507,tc);for(let r of[.515,.641,1.506,1.576])n(e,r,t+1.107,1.134,.046,.432,r<1?mn:Ge);n(e,1.712,t+1.117,1.24,.168,.62,St),n(e,1.812,t+1.112,1.163,.049,.576,pn),ot(r=>n(e+r*.491,1.065,t+1.302,.054,.777,.044,Rt));let s=1.831;for(let[r,o,a]of[[1.076,.46,9],[.941,.24,9],[.843,.26,9],[.703,.23,7],[.613,.27,7],[.523,1.26,7],[.39,.279,5],[.31,.211,5],[.215,.243,3],[.161,.28,3]]){let c=t+1.127+r*.2965;n(e,s+o/2,t+1.096,r,o,r*.593+.062,pn),Qe(a,r/a,l=>n(e+l,s+o/2,c+.024,.028,o,.043,Be)),je(ec(o/.068),l=>n(e,s+.026+l*.069,c+.008,r-.01,.021,.026,$e)),n(e,s+o-.013,c-.054,r+.027,.033,.173,Be),ot(l=>n(e+l*(r/2-.007),s+o/2,c+.018,.028,o,.102,St)),s+=o}i.cyl(e,s+.206,t+1.147,.009,.064,.436,Ut,8),i.text("70",e,1.072,t+1.302,.511,.31,Ut)}function pv(i){let e=i.box,t=75.3,n=39.4;e(0,8.1,0,t,16.2,n,Be),e(0,2.36,0,t+.18,4.72,n+.18,tc),e(0,.374,0,t+.26,.753,n+.27,wa),Un(i,t,n,(r,o)=>{let a=[11,5,12,5][o],c=r/a;Qe(a,c,(l,h)=>{if(o===0&&h===8||o===2&&h===2){dv(i,l,0);return}let f=o===0&&h===1||o===2&&h===10||o===1&&h===2,u=c*.776;f?(fs(i,l,.043,.185,u,3,4,Ut),Hi(i,l,3.65,.35,u,6,1.08,Ut)):Dn(i,l,1.067,.195,u,3.087,3,Rt),Dn(i,l,4.66,.108,u,3.21,3,Rt),e(l,8.51,.175,u,1.097,.25,Rt),Hi(i,l,8.51,.352,u,5,.809,Ut);for(let d=0;d<2;d++)Dn(i,l,9.31+d*3.479,.108,u,2.799,3,Rt);o===0?Qe(3,u/3,d=>gm(i,l+d,12.341,.286,.316,$e)):e(l,12.347,.18,u,.445,.28,$e),e(l-c/2+.24,8.09,.23,.56,16.18,.505,$e)})});let s=16.2;for(let[r,o,a,c,l,h]of[[75.3,39.4,6,30,15,pi],[70.9,38.4,2,28,15,pi],[65,37.6,3,26,14,qt],[59,35.4,3,24,14,qt],[53.2,33.4,3,21,13,qt],[46.9,32.4,3,19,12,qt],[41.2,30.4,3,17,12,qt],[35.7,27.9,3,15,11,$e],[30.8,24.6,24,13,10,$e],[26.7,22.3,3,11,9,Be],[23.1,19.8,2,9,8,Be],[19.3,16.7,2,7,6,Be],[15.7,14.1,2,6,5,Be],[12.7,11.5,1,5,4,St]]){let f=s+a*3.653;gt(i,r,o,s,f,a,c,l,h,{cut:s>190?1.38:.65,stride:3,fin:h,span:s>196?qt:pn,cap:Be,ratio:.599,rail:s<110||s>196,tip:s>196?.85:0}),s>196&&Un(i,r,o,(u,d)=>{let g=d%2?l:c,x=(u-2.76-1.08)/g;Qe(g+1,x,(m,p)=>{let A=p===0||p===g,v=A?1.899:p%3===0?1.085:.559;e(m,(s+f+v)*.5,.443,A?.682:.41,f-s+v,.316,A?Be:$e),e(m,(s+f+v)*.5,.632,A?.294:.148,f-s+v-.433,.091,A?an:Be),Fn(i,m,f+v-.237,.673,A?.311:.201,.57,0,.214,A?an:St)}),e(0,f-.586,.234,u-2.643,.108,.231,pn),e(0,f-.402,.182,u-2.798,.098,.271,St)}),s=f}gt(i,10.7,9.81,s,249.41,3,4,4,Be,{cut:1.147,tip:1.1,fin:Be,span:$e,cap:an,ratio:.749}),Un(i,10.7,9.81,r=>{let o=(r-3.374)/4;Qe(5,o,a=>{e(a,(s+250.937)*.5,.409,.359,250.937-s,.388,an),e(a,(s+250.312)*.5,.604,.158,250.312-s,.143,St),Fn(i,a,250.511,.659,.216,.861,0,.102,an)}),Hi(i,0,248.711,.295,r-2.307,9,.619,Ge)}),Pn(i,10.6,10,249.41,2.97,Be,1.511,.786),je(4,r=>{let o=7.37-1.11*r,a=252.38+r*2.05;Pn(i,o,o,a,2.05,"neon#b0925f",o*.208),Pn(i,o+.04,o+.04,a+1.91,.14,Ut,o*.208),Un(i,o,o,c=>{Qe(5,o*.142,l=>e(l,a+1,.067,.131,2,.144,Rt)),e(0,a+.642,.069,o*.586,.097,.121,Rt),e(0,a+1.319,.069,o*.586,.097,.121,Rt),e(0,a+1.968,.076,o*.618,.208,.214,Rt)})}),i.cyl(0,266,0,1.086,2.062,10.894,Ut,12),i.cyl(0,280.721,0,.161,1.091,18.55,"neon#838484",12),je(8,r=>{let o=r*Ht/4;i.beam([2.084*Bn(o),260.51,2.084*In(o)],[.263*Bn(o),286.89,.263*In(o)],.127,.124,r%2?Rt:an)}),je(7,r=>{let o=2.178-r*.274;i.cyl(0,260.79+r*3.281,0,o,o,.137,Rt,16)}),i.cyl(0,290.022,0,.128,.133,.348,"redneon",8)}function xm(i,e){switch(i){case 11:return pv(e);case 12:return _v(e);case 13:return Mv(e);case 14:return Sv(e);case 15:return bv(e);case 16:return Av(e);case 17:return xv(e);case 18:return vv(e);default:throw new Error("No city model for "+i)}}function mv(i,e){let t=i.box;t(e,4.896,.271,3.243,9.792,.366,Be),t(e,3.542,.489,2.984,7.084,.114,mn),fs(i,e,.052,.594,2.461,2.742,2,Ge),je(4,n=>{let s=1.166+.126*n,r=.788+n*.081,o=3.339+n*.092;ot(a=>{t(e+a*s,o*.5,r,.161,o,.162,n%2?Ge:Hn),i.beam([e+a*s,o,r],[e+a*.588,o+.736,r],.175,.174,n%2?Ge:Hn)}),t(e,o+.737,r,1.303,.161,.175,n%2?Ge:Hn)}),Hi(i,e,3.18,.739,2.211,6,.49,Ge),ot(n=>{let s=e+n*.673;t(s,5.653,.577,1.276,2.506,.23,Ge),t(s,5.652,.711,1.131,2.301,.049,mn),xo(i,s,5.664,.77,1.08,2.199,.069,Ge),xo(i,s,5.664,.772,.73,1.789,.044,Hn),gm(i,s,5.655,.829,.324,Ge);for(let r of[-1,1])t(s,5.668+r*1.073,.777,.241,.242,.096,Hn,0,Ht/4);t(s,8.279,.566,1.147,1.984,.182,"darkglass"),t(s,8.279,.681,.085,1.995,.064,Ge),t(s,8.319,.68,1.23,.082,.076,Ge)})}function gv(i){let e=i.box;gt(i,12.3,12.6,88.08,91.72,1,4,4,Be,{cut:1.22,fin:qt,cap:an,rail:!0}),Pn(i,10.6,10.6,91.72,3.219,qt,2.077,.883),Pn(i,8.44,8.44,94.94,3.81,Be,1.742,.67),Pn(i,5.5,5.5,98.74,3.71,an,1.143,.56),Pn(i,3.01,3.01,102.45,2.066,"neon#c19b63",.729,.441),Pn(i,1.303,1.303,104.516,.984,jd,.243,.193),je(4,t=>i.group(0,0,0,t*Ht/2,()=>{e(0,94.317,4.585,3.41,4.763,1.322,Zd),Qe(5,.622,n=>{e(n,94.28,5.268,.334,4.414,.146,Of),je(3,s=>e(n,93.14+1.17*s,5.369,.413,.067,.071,Ge)),e(n,96.574,5.27,.496,.16,.249,an)});for(let n of[-1,1])e(n*3.26,94.25,3.556,1.478,5.374,1.553,qt),je(3,s=>e(n*(3.031+s*.298),94.193,4.362,.167,4.913,.113,an)),e(n*2.82,96.507,3.37,1.278,2.325,1.421,Be),xo(i,n*2.788,96.669,4.086,.77,1.47,.088,pi);je(5,n=>{let s=11.41-1.629*n,r=2.155+n*.803;e(0,91.86+s*.5,r,.932,s,.967,n===4?an:Be),ot(o=>{e(o*.38,91.86+s*.5,r+.516,.079,s*.974,.16,qt),i.beam([0,91.38+s,r+.638],[o*.424,91.745+s,r+.638],.118,.121,Ge)}),e(0,91.86+s*.5,r+.408,.411,s*.973,.274,n===4?Of:an)})}))}function xv(i){let e=i.box,t=61.1,n=60;e(0,5.082,0,t,10.164,n,Be),e(0,27.092,0,t,33.856,n,qt),e(0,.473,0,t+.326,.944,n+.351,pn),Un(i,t,n,(s,r)=>{r!==0&&(Ta(i,s,1.095,10.165,3,21,Be,{stride:3,fin:Be,span:$e,split:!0},r),Ta(i,s,10.165,44.02,11,23,qt,{edge:.721,span:pi,fin:qt,split:!0,stride:3},r),r===2&&Qe(3,4.45,o=>{e(o,2.35,.417,4.42,4.7,.28,$e),Dn(i,o,.102,.62,3.738,3.844,7,mn)}))}),i.group(0,0,30,0,()=>{let s=-30.55;for(let[r,o]of[2,3,2,3,2,6,2,3,2,3,2].entries()){let a=r<3||r>7,c=[0,2,8,10].includes(r)?.47:.075,l=o*1.67+1,h=s+l/2;s+=l;let f=[1,4,6,9].includes(r);i.group(h,0,c,0,()=>{r===5?(Qe(3,3.524,d=>mv(i,d)),Qe(4,3.524,d=>{e(d,4.84,.523,.44,9.68,.75,Be),e(d,5.69,.982,.139,6.243,.24,$e),vo(i,d,3.468,1.025,1.622)})):(e(0,5.037,-.15,l,10.078,.355,Be),Ta(i,l,.891,10.079,3,o,Be,{fin:Be,span:$e,edge:.429,split:!0,ratio:.698},0),Qe(o,(l-.858)/o,d=>{e(d,1.407,.27,1.223,.094,.084,mn),Qe(6,.197,g=>e(d+g,1.345,.237,.045,.93,.08,mn))})),Hi(i,0,9.739,.535,l,o*2,.514,pn),e(0,10.111,.344,l,.166,.619,St);let u=a?50.17:44.02;e(0,(10.165+u)*.5,-.247,l,u-10.165,.523,f?pi:qt),Ta(i,l,10.165,u,a?13:11,o,qt,{edge:.399,split:!0,span:f?"#8e5c3e":qt,fin:f?pi:qt,ratio:.705,bands:f?qt:null},0),f&&Hi(i,0,u-.527,.489,l,o*2,.706,$e),[0,2,8,10].includes(r)&&Xd(i,0,44.215,.472,l*.765,Be),r===5&&ot(d=>Xd(i,d*.859,37.861,.328,1.61,Be))})}e(0,3.644,2.291,3.524,.549,4.252,"#183831"),e(0,3.416,2.331,3.566,.065,4.245,Hn),i.text("300",0,3.725,4.426,.654,.204,Hn),i.text("EL DORADO",0,3.601,4.426,2.112,.183,Hn),ot(r=>i.cyl(1.647*r,1.73,4.206,.049,.068,3.46,Ge,10))}),gt(i,60.979,51.98,44.02,50.17,2,23,20,qt,{stride:3,rail:!0}),ot(s=>i.group(s*23.2,0,26.588,0,()=>{gt(i,14.7,6.824,44.02,50.17,2,6,2,qt,{skip:[0,2]})})),i.group(0,0,2.1,0,()=>gt(i,57.6,46.55,50.17,53.252,1,22,18,qt,{rail:!0,stride:3})),ot(s=>i.group(s*21.4,0,17.5,0,()=>{gt(i,15.72,16.245,53.252,88.08,11,6,6,qt,{span:pi,fin:qt,accent:Be,ratio:.599,bands:qt,stride:5,split:!0,rail:!0}),Un(i,15.72,16.245,r=>{ot(o=>{Xd(i,o*1.206,78.776,.375,1.932,Be),Hi(i,o*1.206,87.587,.419,2.2,3,.58,Be)}),Qe(4,(r-1.08)/6,o=>e(o,69.88,.201,1.955,.651,.088,pi))}),gv(i)}))}function cm(i,e,t,n,s,r,o,a,c){let l=i.box,h=(o-r)/a;ot(f=>i.group(n+f*e/2,0,s+t/2,0,()=>{for(let u=0;u<2;u++)i.group(0,0,0,u*f*Ht/2,()=>{let d=u?3.746:6.212,g=(u?f:-f)*d/2;l(g,(r+o)/2,.623,d,o-r,.381,c),je(a,x=>{let m=r+h*(x+.5);l(g,m,.861,d+.073,h*.649,.128,"darkglass");for(let p of[-.171,.171])l(g,m+h*p,.954,d,.071,.054,mn);l(g,m-h*.39,.904,d,.075,.179,qt)}),Qe(u?4:8,d/(u?4:8),x=>l(g+x,(r+o)/2,.953,.085,o-r,.111,mn))})}))}function vv(i){let e=i.box,t=61,n=66,s="#d6cfc1",r="#d9b783";gt(i,t,n,0,10.749,3,22,20,s,{span:s,fin:s,stride:3,split:!0,ratio:.661}),e(0,.41,0,t+.96,.82,n+1.012,tc),Un(i,t,n,(o,a)=>{if(a!==2){e(0,2.975,.516,8.447,5.95,.716,tc),e(0,2.469,.874,7.535,4.938,.315,wa);for(let c of[-2.216,0,2.216])fs(i,c,.044,.975,2.077,3.047,2,Ge);Dn(i,0,3.173,1.001,6.584,1.408,11,Ge);for(let c of[0,1,2])e(0,5.123+c*.192,.94,7.823+c*.182,.051,.122,mn);ot(c=>vo(i,c*3.853,2.871,.999,2.84,Ut))}}),i.group(0,0,33,0,()=>{e(0,3.526,2.8,5.25,.639,4.831,"#27352f"),e(0,3.247,2.81,5.29,.069,4.844,Hn),i.text("THE MAJESTIC",0,3.555,5.232,3.345,.266,Hn),ot(o=>i.cyl(o*2.519,1.61,5.01,.051,.058,3.22,Ge,10))}),gt(i,t,n,10.749,44.192,10,25,22,r,{fin:r,span:pi,stride:3,bands:qt,split:!0,ratio:.692}),cm(i,t,n,0,0,10.749,44.192,10,r),gt(i,59.8,62,44.192,50.88,2,24,21,r,{rail:!0,span:pi}),gt(i,57,58,50.88,57.569,2,22,18,r,{rail:!0,span:pi}),gt(i,54,48,57.569,64.258,2,20,16,r,{rail:!0,span:pi}),e(0,65.72,11.429,13,3.023,6.1,"lightglass"),ot(o=>e(0,67.66,11.429+o*1.509,13,.15,3.186,"lightglass",0,0,o*.291)),Qe(14,.986,o=>e(o,65.911,14.55,.102,3.179,.171,Ge)),ot(o=>i.group(o*17.91,0,11.381,0,()=>{gt(i,17.28,24.4,64.258,100.999,11,8,9,r,{stride:3,bands:qt,span:pi,ratio:.657,rail:!0}),cm(i,17.28,24.4,0,0,64.258,100.999,11,r),e(0,102.128,5.082,13.891,2.588,13.341,s),gt(i,11.55,12.29,101.08,104.13,1,5,5,s,{fin:s,span:Be,cap:an}),Un(i,11.55,12.29,a=>{e(0,104.19,0,a+.37,.226,.438,s),e(0,104.32,0,a+.464,.076,.469,qt)}),e(0,104.178,0,11.14,.132,11.73,"#726559"),Qe(3,3.189,a=>{e(a,104.456,0,2.758,.433,5.21,mn),Qe(9,.537,c=>e(a,104.723,c,2.78,.143,.287,$e))}),e(0,103.418,8.991,13.95,.187,5.701,s),Qe(6,1.478,(a,c)=>{e(a,84.872,12.921,.722,40.612,.841,r),e(a,103.72,12.933,1.132,3.368,.861,s),e(a,104.198,13.421,.604,1.541,.116,$e),e(a,104.198,13.509,.189,1.541,.121,an),ot(l=>{e(a+l*.423,103.736,13.438,.104,3.088,.191,qt),je(3,h=>Fn(i,a+l*.154,103.688+h*.481,13.588,.086,.272,-l*.58,.078,Hn))}),e(a,105.332,13.036,1.183,.143,1.127,an)}),Qe(5,2.133,a=>{e(a,83.846,-12.931,1.638,38.887,1.68,s),je(12,c=>{let l=c*Ht/22;e(a,101.054+3.976*In(l),-9.938-3.976*Bn(l),1.577,.762,.778,s,0,0,-l)})})}))}function _v(i){let e=i.box,t=46.3,n=60.1,s="#46776e";mm(i,t,n,10.5,9,11,Be,wa,7.4),i.group(0,0,n/2,0,()=>{e(0,5,.282,15.73,10,.188,$e);for(let o of[-4.76,0,4.76])Dn(i,o,3.302,.391,4.087,5.577,4,Ge),fs(i,o,.092,.481,4.071,3.2,4,Ge);e(0,4.289,1.141,15.027,.487,1.9,wa),e(0,4.107,1.21,15.223,.06,1.961,Ge),i.text("40 WALL STREET",0,4.344,2.108,6.674,.307,Hn),Qe(4,4.764,o=>{e(o,5.141,.646,.546,10.281,.741,St),vo(i,o,2.613,1.15,1.869)}),Qe(9,4.989,o=>{Dn(i,o,11.523,.271,3.765,10.941,4,mn),e(o,17.341,.614,3.857,.648,.348,Be),Hi(i,o,17.333,.893,3.516,7,.458,Ge)}),Qe(10,4.989,o=>{e(o,16.169,.507,1.077,12.197,.914,Be),Qe(5,.171,a=>e(o+a,16.243,.994,.07,10.711,.149,$e));for(let a of[10.874,22.081])e(o,a,.668,1.312,.607,1.212,St)})}),gt(i,t,n,10.5,23.225,3,18,21,Be,{skip:[0],stride:3,rail:!0});let r=23.225;for(let[o,a,c,l]of[[8,t,59,12],[7,43.19,55,11],[7,40.26,52,10],[7,36.49,46,9]]){let h=o*3.742;i.group(0,0,-l/2,0,()=>gt(i,a,c-l,r,r+h,o,ec(a/2.49),ec((c-l)/2.49),Be,{span:pn,stride:3,cap:St})),ot(f=>i.group(f*(a*.356),0,(c-l)/2,0,()=>{gt(i,a*.288,l,r,r+h,o,5,4,Be,{skip:[2],span:pn,cap:St,stride:3})})),r+=h}gt(i,32.2,33.7,r,226.865,25,13,13,Be,{span:pn,stride:3,ratio:.662,cut:1.38}),gt(i,32.2,33.7,226.865,234.48,2,13,13,Be,{fin:St,span:qt,tip:1.964,stride:3,cut:1.38,cap:an}),Un(i,32.2,33.7,o=>Qe(11,(o-3)/11,a=>{e(a,229.449,.57,.397,8.064,.478,$e),e(a,232.938,.842,.184,3.285,.097,Of)})),Pn(i,31.75,33.05,234.48,3.053,s,2.803,.85),Pn(i,27,28.09,237.527,30.474,s,2.41,.218),je(7,o=>{let a=1-o*.11169;Pn(i,27.281*a,28.29*a,237.59+4.353*o,.192,"#2e554e",2.41*a),Un(i,27*a,28.09*a,c=>Qe(7,2.878*a,(l,h)=>{if(o>4&&h%2===0)return;let f=239.152+4.353*o,u=dm(.49,1.526*a);e(l,f,-.479,u,1.125,.159,"darkglass",0,0,-.346),ot(d=>{e(l+d*u*.5,f,-.416,.095,1.265,.173,"#81a192",0,0,-.346),e(l,f+.558*d,-.413-d*.202,u+.15,.091,.242,"#93b4a1")}),e(l,f,-.384,.047,1.117,.062,mn,0,0,-.346)}))}),je(4,o=>i.group(0,0,0,o*Ht/2,()=>{let a=o%2?13.57:14.136;Qe(21,1.09,(c,l)=>{l%2===0&&Br(c)<10||i.beam([c,237.53,a],[c*.218,268.04,a*.218],.091,.116,"#82a899")}),ot(c=>i.beam([c*11.12,237.53,a],[c*2.42,268.04,a*.218],.27,.244,"#86b1a2"))})),i.cyl(0,269.158,0,2.184,3.427,2.354,s,8),i.cyl(0,272.293,0,.791,2.132,3.932,an,8),je(6,o=>i.cyl(0,268.173+o*.377,0,3.56-o*.201,3.55-o*.201,.097,"#99bbae",8)),je(8,o=>i.group(0,0,0,o*Ht*.25,()=>i.beam([0,270.31,2.207],[0,274.23,.85],.126,.14,Ge))),i.ball(0,274.76,0,.866,.864,.868,jd),i.cyl(0,278.997,0,.071,.163,7.106,Ut,10)}function Aa(i,e,t,n,s,r,o,a=22){let c=i.box;je(a,l=>{let h=Ht*(l+.5)/a;c(e+s*In(h),t+s*Bn(h),n,s*Ht/a*1.071,r,.726,o,0,h+Ht/2)})}function yv(i,e,t,n,s,r,o){let a=[[-.67,-.54],[-.254,-.353],[-.558,.031],[-.591,.369],[-.332,.678],[.126,.738],[.475,.482],[.479,.239],[.705,.04],[.483,.025],[.429,-.248],[.14,-.259],[.181,-.49],[.456,-.606]],c=[],l=([f,u])=>[e+r*f*s,t+u*s,n];je(a.length,f=>{let u=l(a[f]),d=l(a[(f+1)%a.length]);r>0&&([u,d]=[d,u]),c.push(...u,...d,e,t+.119*s,n+.092)});let h=new Mt;h.setAttribute("position",new vt(c,3)),h.computeVertexNormals(),i.mesh(h,o),h.dispose(),je(6,f=>Fn(i,e-r*.296*s,t+s*(.559-f*.107),n+.057,.049*s,.327*s,-r*1.093,.057,$e))}function hm(i,e,t,n){let s=i.box;s(e,t,n,1.49,3.491,1.093,Be),ot(r=>{Fn(i,e+.521*r,t-.248,n+1.048,.313,.644,-.322*r,.215,Be),Fn(i,e+.391*r,t+.118,n+1.116,.096,.253,1.391*r,.086,pn),Fn(i,e+.374*r,t+.073,n+1.157,.029,.183,1.391*r,.071,$e),Fn(i,e+.259*r,t-.695,n+1.178,.111,.326,-1.182*r,.178,$e),Fn(i,e+.894*r,t-.149,n+.681,.106,.352,-.308*r,.176,$e)}),Qe(7,.147,r=>Fn(i,e+r,t-1.197,n+1.035,.09,.569-Br(r)*.347,-r*.219,.216,$e)),s(e,t+.684,n+.625,1.884,1.258,.741,$e),s(e,t-.299,n+.673,1.269,1.666,.64,Be),s(e,t-.265,n+1.013,.333,.874,.5,St),s(e,t-.836,n+1.018,.809,.152,.248,Zd),ot(r=>{s(e+r*.426,t+.147,n+.998,.403,.166,.147,Zd),s(e+r*.436,t+.371,n+1.096,.853,.206,.256,St,0,r*.169)}),Qe(7,.245,r=>s(e+r,t+1.121,n+1.029,.175,.813,.24,St))}function Mv(i){let e=i.box,t=58.4,n=49.2;Pn(i,t,n,0,13.4,$e,4.55),Pn(i,t+.33,n+.33,0,1.021,pn,4.67),Un(i,t,n,(s,r)=>{Qe(r%2?7:9,(s-9.45)/(r%2?7:9),(o,a)=>{r===0&&Br(o)<7.47||(Dn(i,o,1.741,.183,4.416,8.959,4,Rt),e(o,11.352,.216,4.763,1.088,.626,Be),ki(i,o,11.349,.57,.642,St),ki(i,o,11.349,.623,.462,$e),e(o,1.431,.437,4.543,.323,.651,Be))})}),je(4,s=>{let r=s*Ht/2+Ht*.25;i.group(Math.sign(Bn(r))*(t-4.55)/2,0,Math.sign(In(r))*(n-4.55)/2,r,()=>{Dn(i,0,3.349,.193,5.26,7.713,6,Rt),fs(i,0,.056,.271,5.357,3.31,4,Ut),Qe(4,1.366,o=>xo(i,o,4.711,.53,1.141,2.113,.096,Ge))})}),i.group(0,0,24.6,0,()=>{e(0,6.68,.343,13.89,13.344,.595,$e),Dn(i,0,3.846,.618,8.716,3.352,8,Rt);let s=4.422,r=7.13;Qe(37,2*s/37,o=>{let a=um(s*s-o*o);e(o,r+a*.5,.695,2*s/37+.003,a,.153,"darkglass")}),Aa(i,0,r,1.12,5.279,.267,pn,38),Aa(i,0,r,1.062,4.86,.764,Be,33),Aa(i,0,r,1.182,4.391,.183,$e,37),Aa(i,0,r,.941,4.247,.149,Ut,44);for(let o of[1.118,2.437,3.468])Aa(i,0,r,.587,o,.091,Rt,36);je(15,o=>{let a=o*Ht/14;i.beam([0,r,.882],[4.293*In(a),r+4.293*Bn(a),.882],.079,.084,Ut)});for(let o of[4.021,7.106])e(0,o,.901,8.66,.207,.39,Rt);Qe(7,1.088,o=>e(o,5.603,.944,.078,3.043,.181,Ut)),i.cyl(0,10.871,1.563,.042,.049,1.391,Ge,8),i.cyl(0,10.029,1.563,.107,.372,.347,Ge,8),i.cyl(0,9.528,1.563,.295,.295,.697,"neon#c49d68",8),je(8,o=>e(.296*Bn(o*Ht/4),9.528,1.563+.296*In(o*Ht/4),.042,.71,.042,Ge)),i.cyl(0,9.153,1.563,.359,.089,.237,Ge,8),je(11,o=>{let a=Ht*(.5+o)/11,c=4.9*In(a),l=r+4.9*Bn(a);if(ki(i,c,l,1.467,.568,pn,32),ki(i,c,l,1.518,.534,St,32),ki(i,c,l,1.566,.493,$e,28),je(19,h=>{let f=h*2*Ht/19;e(c+.434*In(f),l+.434*Bn(f),1.623,.055,.026,.051,Be,0,f)}),o===5?Nf(i,c,l,1.605,.409,Be,St):o%3===0?Jd(i,c,l,1.62,.359,9+o,Be,St):yv(i,c,l,1.625,.428,o<5?1:-1,St),o>0){let h=Ht*o/11;Nf(i,4.987*In(h),r+4.987*Bn(h),1.411,.379,$e,St)}}),ot(o=>{ki(i,o*5.389,11.75,.711,1.172,pn,36),ki(i,o*5.389,11.75,.797,1.04,Be,32),ki(i,o*5.389,11.75,.871,.882,$e,32),o>0?Jd(i,o*5.389,11.75,.943,.761,17,Be,St):Nf(i,o*5.389,11.715,.943,.883,Be,St);for(let a=0;a<3;a++)e(o*(4.302+a*.163),3.565,1.073+.056*a,.134,7.121,.256,a===1?Ut:pn);for(let a of[-1,1])e(o*5.86+a*.687,4.314,1.027,.088,2.101,.226,Rt);for(let a of[-1,1])e(o*5.86,4.314+a*.984,1.027,1.445,.125,.24,Ut)}),je(5,o=>e(0,.093+o*.167,1.874-o*.152,9.221,.172,2.528-.303*o,pn)),fs(i,0,.858,.734,8.207,3.018,6,Ut),ot(o=>Gf(i,o*1.98,.849,1.981,1.235,Rt)),ot(o=>{e(o*4.931,3.568,.936,.762,7.141,.671,Be),e(o*5.86,4.31,.91,1.24,1.833,.35,mn),i.text("20",o*5.86,4.304,1.107,.813,.546,jd)})}),gt(i,58.4,49.2,13.4,65.11,14,18,15,Be,{cut:4.55,stride:3,span:$e,ratio:.514,accent:St}),gt(i,48.9,42.72,65.11,72.462,2,15,13,Be,{cut:3.545,span:$e,tip:.518}),Un(i,48.9,42.72,(s,r)=>{r%2===0?Qe(5,6.36,o=>hm(i,o,71.316,.65)):ot(o=>hm(i,o*5.98,71.316,.65))}),gt(i,41.36,38.01,72.462,79.821,2,14,12,Be,{cut:4.652,span:$e}),i.group(0,0,-.75,.227,()=>{gt(i,29.192,29.192,79.821,211.863,35,8,8,"#ded5c3",{cut:3.085,span:$e,stride:4,ratio:.586}),gt(i,28.77,28.77,211.863,220.781,2,8,8,Be,{cut:3.447,span:pn,tip:1.06}),gt(i,26.436,26.436,220.781,225.9,1,8,8,Be,{cut:3.125,span:$e,cap:an}),Un(i,26.436,26.436,s=>Hi(i,0,225.034,.498,s-6.24,16,.824,pn))})}function Vf(i,e,t,n,s,r,o,a){Qe(o,s/o,(c,l)=>{i.box(e+c,t,n,.062,r,.086,a),je(3,h=>xo(i,e+c,t+(h-1)*r/3,n+.051,s/o*.901,r*.326,.047,a))})}function Gf(i,e,t,n,s,r){let o=i.box;i.cyl(e,t+3.061,n,s+.07,s+.07,.246,r,20),i.cyl(e,t+.067,n,s+.12,s+.12,.106,r,20),i.cyl(e,t+1.539,n,.057,.06,3.064,r,8),je(4,a=>i.group(e,t,n,a*Ht/2+.368,()=>{o(0,1.547,s/2,.145,2.826,s-.078,"darkglass"),o(0,1.547,s-.033,.095,2.839,.093,r),o(0,1.286,s/2,.227,.094,s-.096,r)}))}function Sv(i){let e=i.box,t="#986347",n="#6c463a",s="#bf996e",r="#d7c6a9";mm(i,62,73,12.816,15,17,t,tc,6.5),i.group(0,0,36.5,0,()=>{for(let a of[-1,1])fs(i,a*4.815,.047,.456,2.416,3.164,2,Ge),fs(i,a*1.759,.046,.327,3.49,3.103,2,Ge),Gf(i,a*1.76,.023,1.585,1.269,Ge),vo(i,a*6.3,3.955,.824,3.319),je(5,c=>e(a*(6.764+c*.318),5.65-c*.232,.257+c*.208,.549,11.297-c*.461,.783,c%2?n:s));e(0,3.478,1.57,12.217,.434,2.79,Ge),e(0,3.289,1.597,12.298,.063,2.836,pm),Dn(i,0,3.67,.212,12.497,6.752,13,Ge),Vf(i,0,6.98,.493,12.186,6.302,17,Ge),je(4,a=>{e(0,10.611+a*.311,.655+.27*a,13.783+.916*a,.281,.582,a%2?t:s),Hi(i,0,10.655+a*.311,.995+.27*a,13.61+.92*a,28,.185,r)}),i.text("32 AVENUE OF THE AMERICAS",0,3.519,2.988,8.671,.275,Hn)});let o={fin:t,span:n,bands:t,fold:!0,accent:s,stride:3,ratio:.558,sill:n,cap:r};gt(i,62,73,12.816,71.218,13,23,25,t,{...o,cut:2.586}),i.group(0,0,32.11,0,()=>gt(i,24,8.78,71.218,75.75,1,9,3,t,{...o,tip:.681})),i.group(0,0,-6,0,()=>gt(i,59,60,71.218,93.331,5,20,22,t,{...o,cut:3.26})),i.group(0,0,-10.28,0,()=>gt(i,54.46,45.64,93.331,108.98,3,19,15,t,{...o,cut:3.86,tip:1.142,fin:pi})),i.group(0,0,-11.55,0,()=>gt(i,42.31,35.22,108.98,122.616,3,15,12,s,{...o,fin:pi,tip:1.026,cut:2.3})),i.group(0,0,-11.55,0,()=>gt(i,35.142,23.745,122.616,129.166,1,13,8,s,{...o,fin:r,tip:1.775,cut:3.284,accent:an})),ot(a=>i.group(a*13.916,0,-10.7,0,()=>{i.cyl(0,147.389,0,.529,.977,37.184,Rt,12),je(5,c=>{let l=133+c*6.781;i.cyl(0,l,0,2.891,2.891,.243,Rt,16),i.cyl(0,l+1.153,0,2.838,2.838,.1,Ut,16),je(8,h=>{let f=h*Ht/4;i.beam([.684*Bn(f),l-2.569,.684*In(f)],[2.767*Bn(f),l,2.767*In(f)],.09,.09,Ut),e(2.695*Bn(f),l+.829,2.695*In(f),.668,2.153,.181,St,f)})}),i.cyl(0,166.248,0,.074,.145,1.498,Rt,8),i.cyl(0,166.918,0,.158,.158,.163,"redneon",8)}))}function bv(i){let e=i.box,t=64,n=76.2,s="#b28b58",r="#7c5938",o="#d6c09a";e(0,5.793,0,t,11.586,n,s),e(0,.503,0,t+.426,1.009,n+.514,pn),Un(i,t,n,(c,l)=>{let h=l%2?23:19,f=c/h;l!==1?Qe(h,f,(u,d)=>{(l===0||l===2)&&Br(u)<5.011||(Dn(i,u,1.16,.223,2.714,5.635,3),e(u,7.22,.391,3.106,.674,.633,o),Hi(i,u,7.27,.726,2.971,6,.418,$e),Dn(i,u,7.84,.166,2.215,2.88,2,mn),e(u-f/2+.121,5.771,.254,.448,11.549,.568,Be))}):Qe(11,c/11,u=>{e(u,4.89,.108,6.55,8.609,.261,mn),e(u,7.876,.265,6.727,6.072,.323,s),ki(i,u,4.88,.47,2.791,wa,28),e(u,2.473,.496,5.625,4.86,.117,wa),Aa(i,u,4.89,.754,2.927,.505,o,15),ot(d=>e(u+2.922*d,2.444,.658,.492,4.88,.814,$e)),Dn(i,u,8.41,.319,4.428,2.381,3,Ge)}),!(l%2)&&(e(0,5.588,.29,11.63,11.178,.255,Be),Dn(i,0,3.354,.379,9.836,6.29,5,Ge),Vf(i,0,6.494,.652,9.689,6.083,15,Ge),Qe(9,.933,u=>je(4,d=>{let g=4.251+1.436*d,x=d%2?1:-1;ot(m=>Fn(i,u+.207*m,g+.057*m*x,.836,.147,.443,-m*.477,.114,Ge)),Fn(i,u,g+.198,.858,.128,.429,.012,.077,Hn),i.beam([u,g-.683,.834],[u,g,.834],.053,.053,Ge)})),fs(i,0,.056,.481,9.721,3.142,6,Ge),ot(u=>{Gf(i,u*2.977,.019,1.49,1.319,Ge),vo(i,u*5.571,3.991,.864,3.441)}),e(0,10.297,.698,10.72,1.186,.667,o),Hi(i,0,10.219,1.074,10.426,24,.849,$e),ki(i,0,10.286,1.177,.832,$e,20),i.cyl(0,10.38,1.242,.23,.413,.67,Ge,12),e(0,10.047,1.276,.913,.112,.59,Ge),i.ball(0,9.934,1.352,.105,.111,.114,Ge))});let a={fin:s,span:r,accent:o,cap:o,stride:3,bands:s,ratio:.589};gt(i,t,n,11.586,49.854,8,19,23,s,a),gt(i,55.2,51.1,49.854,82.619,7,17,15,s,{...a,tip:1.549}),ot(c=>i.group(c*21.089,0,0,0,()=>{for(let l of[-1,1])i.group(0,0,l*(n*.5-8.016),0,()=>{gt(i,12.865,9.291,49.854,77.503,6,4,3,s,{...a,tip:1.213,skip:[l===1?2:0]})})})),i.group(0,0,0,.125,()=>{gt(i,35.286,32.86,82.619,138.677,12,11,10,s,{...a,stride:4}),gt(i,33.541,30.937,138.677,148.422,2,11,10,s,{...a,tip:3.291,fin:o,accent:an}),Un(i,33.541,30.937,c=>{ot(l=>{e(l*(c/2-1.458),145.132,.492,2.815,12.396,.914,o),e(l*(c/2-1.458),146.893,1.013,1.634,8.823,.312,an),xo(i,l*(c/2-1.458),146.829,1.268,1.199,5.183,.243,$e)}),Hi(i,0,148.074,.742,c-5.876,16,.871,$e)})})}function Av(i){let e=i.box,t=31.1,n=54.6;Pn(i,t,n,0,12.573,St,2.071),Pn(i,t+.271,n+.264,0,1.231,pn,2.071),Un(i,t,n,(o,a)=>{let c=a%2?13:7,l=(o-4.873)/c;Qe(c,l,h=>{a===0&&Br(h)<5||(Dn(i,h,1.41,.182,2.457,7.52,2,Ge),ot(f=>i.beam([h+1.381*f,9,.481],[h,10.597,.481],.35,.436,$e)),e(h-l*.5,6.248,.347,.661,12.491,.697,Be,Ht/4),Vf(i,h,5.139,.463,2.317,6.937,3,Ge))})}),i.group(0,0,n/2,0,()=>{Dn(i,0,1.197,.257,7.513,8.417,8,Ge),Qe(13,.563,(o,a)=>{let c=5.748-.267*Br(o);e(o,4.701+c/2,.429,.557,c,.124,a%4===1?"warmglass":a%4===3?"lightglass":"glass"),e(o,4.701+c/2,.514,.512,c-.07,.084,"#532b23"),e(o,4.701+c/2,.582,.475,c-.097,.103,a%3===0?"glass":"warmglass"),e(o+.277,4.634+c/2,.721,.067,c+.201,.125,Ge);for(let l=0;l<5;l++){let h=l%2?-1:1;i.beam([o-.263*h,4.757+l*c/5,.751],[o+.263*h,4.753+(l+1)*c/5,.751],.046,.047,Ge)}}),Vf(i,0,6.784,.732,7.297,4.727,5,Ge),fs(i,0,.913,.544,7.46,2.862,6,Ge),je(5,o=>e(0,.094+o*.181,1.533-o*.164,9.872-o*.247,.182,2.651-o*.328,$e)),ot(o=>{Gf(i,o*1.91,.884,1.655,1.354,Ge),vo(i,o*4.462,4.252,1.751,3.187,Ge),je(4,a=>{let c=o*(3.913+.324*a),l=.816+a*.319;e(c,4.849,l,.368,9.698,.404,a%2?St:Be),i.beam([c,9.675,l],[0,11.121+.303*a,l],.286,.419,a%2?St:Be)}),i.beam([6.139*o,8.581,.49],[7.11*o,12.173,4.568],.096,.096,Hn)}),e(0,4.458,1.033,7.461,.727,.751,mn),e(0,4.477,1.448,7.32,.579,.102,"#34302c"),i.text("ONE WALL STREET",0,4.497,1.532,5.275,.329,Hn);for(let o of[4.153,4.791])e(0,o,1.504,7.39,.069,.086,Ge);ot(o=>{e(o*3.546,4.475,1.505,.064,.604,.065,Hn),je(5,a=>{let c=o*(4.019+a*.209);e(c,7.048,1.023+a*.231,.074,4.725,.182,a%2?Be:$e),Fn(i,c,8.95,1.151+a*.231,.127,.783,o*.137,.171,St)})});for(let o of[-1,1])for(let a of[0,1,2,3]){let c=[o*3.683,9.23-a*.487,.867],l=[0,10.445-a*.486,.867];i.beam(c,l,.058,.064,a%2?Ge:Hn)}});let s={fold:!0,fin:St,span:Be,cap:St,ratio:.529,sill:Be,bands:$e},r=12.573;for(let[o,a,c,l,h,f]of[[t,n,17,7,13,0],[30.95,49,4,7,11,-.55],[30.22,43,4,7,10,-.91],[29.93,38.09,3,7,9,-1.05],[28.82,33.45,4,7,8,-1.093],[26.83,29.41,12,6,7,-1.202]]){let u=r+c*3.821;i.group(0,0,f,0,()=>gt(i,o,a,r,u,c,l,h,St,{...s,cut:2.603})),r=u}i.group(0,0,-1.202,0,()=>{gt(i,25.612,27.149,r,191.87,1,5,5,Be,{...s,cut:3.07,ratio:.766,tip:2.194,fin:an}),Pn(i,23.777,24.762,191.87,4.523,Be,4.192,.693),Pn(i,16.57,17.033,196.393,2.906,Be,2.988,.755),Un(i,25.612,27.149,(o,a)=>Qe(5,(o-6.14)/5,(c,l)=>{let h=195.941-Br(l-2)*.657;ot(f=>i.beam([c+f*(o-6.14)/10,191.556,.519],[c,h,.519],.369,.371,an)),e(c,h-2,.457,.263,4.528,.606,St),e(c,188.935,.287,.153,5.475,.189,Of),ot(f=>{e(c+f*.68,188.977,.26,.112,5.535,.153,Ge),i.beam([c+f*1.487,189.37,.333],[c,191.042,.336],.127,.158,Ge),Fn(i,c+f*.552,192.541,.603,.291,1.482,f*.272,.201,Be)}),xo(i,c,191.957,.733,1.058,1.911,.093,St)}))})}var Tv={...zd,...Lf,...fm},nc=$p.map(i=>({...i,...Tv[i.id]}));function Qd(i){let e=Ql(!0),t=nc[i-1];(zd[i]?rm:Lf[i]?am:xm)(i,e);let n=e.end();return n.name=t.name,n.userData.id=i,n.userData.size=new z(t.w,t.h,t.d),n}var Kt="#26313a",Si="#4c5053",ic="#37434b",us="#141922",tr="#aba9a0",Wn="#626d6c";var er="#144037",sc="#e9ede5",Ca="#7c2820",wv="#85705a",Sm="#a16d28",Qi=Math.PI,mi=[-1,1];function ds(i,e){for(let t=0;t<i;t++)e(t)}function $d(i,e,t,n,s){i.group(e,t,n,s,()=>{let r=i.cyl,o=i.box;r(0,-.005,0,.439,.448,.016,us,24),r(0,.002,0,.412,.419,.008,Wn,24),r(0,.006,0,.378,.378,.004,Kt,24),r(0,.008,0,.352,.353,.005,Si,24);for(let a=-6;a<=6;a++){let c=a*.05,l=Math.sqrt(.1156-c*c)*2;o(c,.011,0,.014,.005,l,Wn),o(0,.012,c,l,.004,.014,Wn)}for(let a of mi)o(.295*a,.014,0,.058,.003,.092,us);r(0,.014,0,.105,.11,.004,Kt,12),r(0,.016,0,.082,.082,.004,Wn,12),r(0,.018,0,.04,.04,.004,Si,6)})}function vm(i,e,t){let n=i.box;n(e,-.133,t,.98,.238,.051,Si),n(e,-.154,t+.026,.862,.156,.016,us),n(e,-.053,t+.031,1.051,.071,.104,Wn),n(e,-.251,t+.277,1.037,.022,.606,Si),n(e,-.239,t+.267,.933,.009,.497,us);for(let s of mi)n(e+s*.221,-.147,t+.045,.038,.17,.055,Kt),n(e,-.232,t+.267+s*.089,.964,.024,.027,Wn),n(e+s*.497,-.241,t+.284,.028,.013,.537,Wn);ds(15,s=>n(e+(s-7)*.061,-.233,t+.271,.026,.022,.505,Si))}function Cv(i,e,t){i.group(e,0,t,0,()=>{let n=i.box;n(0,.004,0,2.095,.012,1.016,Si),n(0,.01,0,2.004,.008,.959,Kt);for(let s of mi){let r=.501*s;n(r,.014,0,.989,.009,.939,Wn),n(r,.018,-.094,.877,.006,.592,us);for(let o of mi)n(s*.978,.022,o*.314,.05,.016,.113,tr),n(r+.185*o,.026,-.092,.024,.008,.613,Si);ds(10,o=>n(r,.022,-.366+o*.0598,.89,.009,.031,Si)),n(.149*s,.021,.304,.146,.009,.089,Kt),n(.149*s,.028,.303,.115,.008,.02,tr)}})}function e1(i,e,t,n){let s=i.cyl,r=i.box,o=n?er:Kt;s(e,.041,t,.292,.303,.082,ic,16),s(e,.427,t,.303,.249,.778,us,20),ds(20,a=>{let c=Qi*a/10,l=Math.sin(c),h=Math.cos(c);i.beam([e+.249*l,.068,t+.249*h],[e+.313*l,.808,t+.313*h],.029,.033,o)}),s(e,.224,t,.277,.276,.031,o,20),s(e,.618,t,.301,.3,.025,o,20),s(e,.771,t,.332,.321,.139,o,20),s(e,.851,t,.335,.336,.038,Wn,20),s(e,.886,t,.291,.339,.052,o,20),s(e,.91,t,.218,.241,.019,us,20),r(e,.777,t+.334,.158,.041,.014,sc)}function Ev(i,e,t,n){i.group(e,0,t,n*.29,()=>{let s=i.box;s(0,1.495,0,.069,2.99,.023,Wn);for(let r of mi)s(.032*r,1.502,-.018,.012,3.005,.044,Si);ds(17,r=>s(0,.13+r*.113,.015,.012,.023,.006,Kt)),s(0,2.673,.027,.441,.617,.036,tr),s(0,2.673,.05,.422,.596,.016,Ca),s(0,2.673,.06,.392,.567,.008,sc),s(-.043,2.74,.069,.035,.203,.008,Kt),s(.009,2.82,.069,.107,.039,.009,Kt),s(.009,2.745,.069,.107,.037,.009,Kt),s(.052,2.785,.069,.038,.087,.009,Kt),ds(16,r=>{let o=r*Qi/8;s(.145*Math.sin(o),2.74+.145*Math.cos(o),.079,.061,.028,.013,Ca,0,-o)}),s(0,2.74,.089,.289,.029,.011,Ca,0,-Qi/4),s(0,2.492,.074,.301,.032,.009,Ca);for(let r of mi)s(.122*n,2.492+.024*r,.081,.078,.028,.008,Ca,0,-r*n*.733);for(let r of[2.431,2.918])i.cyl(0,r,.074,.011,.013,.027,Si,6,Qi/2)})}function _m(i,e,t,n){i.group(e,0,t,Qi,()=>{let s=i.box;s(0,.057,0,.499,.103,.397,Kt),s(0,.312,0,.219,.538,.222,n),s(0,.851,0,.576,.671,.481,n),s(0,1.194,.028,.603,.072,.552,n),s(0,.871,.247,.508,.452,.016,ic),s(0,.864,.259,.432,.403,.011,tr),s(0,1.025,.268,.38,.044,.015,Kt),s(-.073,.916,.268,.225,.135,.015,Wn),ds(5,r=>{s(.116,.968-r*.029,.269,.112,.011,.014,Si),s(0,.822-r*.031,.27,.36,.013,.015,Wn)}),s(0,1.138,.263,.261,.029,.09,Kt),s(.203,1.135,.255,.061,.089,.019,tr),s(.203,1.14,.268,.023,.049,.011,us);for(let r of mi)s(.142*r,.626,.258,.085,.038,.031,Si)})}function ym(i,e,t,n){i.group(e,0,t,n,()=>{for(let r of mi)i.cyl(.307*r,.035,0,.072,.082,.061,Si,8),i.cyl(.307*r,.329,0,.031,.031,.624,Wn,8);let s=r=>[.307*Math.cos(r),.631+.307*Math.sin(r),0];ds(10,r=>i.beam(s(r*Qi/10),s((r+1)*Qi/10),.062,.062,Wn)),i.box(0,.474,0,.61,.059,.057,Wn)})}function t1(i,e,t,n,s,r){i.group(e,t,n,r,()=>{let o=s?er:Kt,a=s?wv:Wn,c=i.box,l=i.beam;ds(6,h=>c(0,.468+h*.004,-.184+h*.082,1.975,.041,.072,a,0,0,-.049)),ds(5,h=>c(0,.573+h*.086,-.25-h*.024,1.965,.076,.042,a,0,0,-.27));for(let h of mi){let f=h*.775;for(let u of mi)c(f,.024,.203*u,.113,.046,.131,o),l([f,.039,.203*u],[f,.411,.133*u],.066,.078,o);c(f,.406,.022,.077,.085,.526,o),l([f,.367,-.229],[f,.958,-.385],.065,.062,o),l([f,.421,.166],[f,.624,.194],.051,.059,o),l([f,.624,.194],[f,.694,.115],.051,.059,o),l([f,.694,.115],[f,.673,-.303],.076,.045,o);for(let u of[.57,.91])c(f,u,-.221-(u-.57)*.279,.023,.023,.009,tr)}c(0,.326,-.154,1.578,.073,.049,o)})}function Mm(i,e,t,n,s){let r=(a,c,l,h,f)=>i.cyl(e,t+a,n,c,l,h,f,10);r(.113,.173,.223,.226,Kt),r(.442,.116,.159,.447,er),r(.672,.149,.146,.067,Kt),r(.769,.089,.134,.14,er),r(1.971,.056,.079,2.28,er),r(3.016,.087,.085,.091,Kt),r(3.15,.202,.069,.213,er),r(3.259,.203,.218,.067,Kt);let o=s?"neon#ffe8bd":sc;r(3.452,.287,.143,.329,o),r(3.719,.258,.287,.204,o),r(3.824,.308,.319,.054,Kt),r(3.896,.128,.307,.121,er),r(3.991,.023,.116,.094,er),r(4.067,.038,.038,.079,Kt);for(let a of mi)i.beam([e+.176*a,t+3.257,n],[e+.294*a,t+3.61,n],.023,.025,Kt),i.beam([e+.294*a,t+3.61,n],[e+.266*a,t+3.832,n],.023,.025,Kt)}function Rv(i,e,t,n){i.group(e,0,t,Qi,()=>{let s=i.box;s(0,.061,0,.535,.124,.371,Kt),s(0,.43,0,.389,.679,.256,ic),s(0,1.112,0,.492,.781,.36,Kt),s(0,1.118,.188,.44,.686,.031,ic),s(0,1.279,.213,.308,.178,.026,us),s(0,1.28,.231,.251,.124,.014,n?"neon#ffe8bd":tr),s(.123,.963,.227,.113,.172,.056,Kt),s(.123,.973,.264,.093,.018,.027,tr),s(-.075,.878,.226,.194,.089,.039,us),ds(3,r=>ds(3,o=>s(-.146+.051*r,1.109-o*.043,.217,.036,.029,.031,o===2&&r===1?Sm:tr))),s(0,1.603,0,.462,.238,.339,ic),s(0,1.739,0,.523,.046,.445,Wn,0,0,-.112),s(0,1.763,0,.465,.024,.393,us,0,0,-.112);for(let r of mi)s(.112*r,1.775,0,.006,.012,.387,Si,0,0,-.112);s(0,1.606,0,.475,.208,.352,"#253f82"),i.text("P",0,1.609,.182,.102,.145,sc),i.text("P",0,1.609,-.182,.102,.145,sc,Qi);for(let r of mi)s(r*.215,1.117,.205,.009,.631,.011,Wn)})}function bm(i,e,t){let{id:n}=e,s=e.w*.5,r=e.d*.5,o=n===4||n===19,a=[5,17,18,19,20].includes(n),c=n%2?1:-1;i.group(0,0,r,0,()=>{if(!o){$d(i,c*(3.91+n%4),-.26,10.19,.174*n),$d(i,-c*(s*.623),-.26,14.45,.526*n);for(let l of mi){vm(i,l*(s+1.193),6.22),vm(i,l*(s+22.04),6.22);let h=s+(n===3&&l>0?23:2.1);Ev(i,l*(h+7.804),5.52,l),a||ym(i,l*(h+10.69),5.372,-l*.29)}if(!a){let l=c*Math.min(21.7,s*.766);if(Cv(i,-l,4.263),$d(i,l,0,4.206,.29*n),[2,6,8,10,13,14,15].includes(n)&&Rv(i,-l,5.509,t),s>23&&ym(i,-l*.769,5.471,c*.2),[1,3,6,7,9,10,14].includes(n)){let h=n===3?-s*.816:c*(s*.902);_m(i,h,5.338,n%2?Ca:Sm),(n===6||n===7)&&_m(i,h-.688,5.321,er)}}}if(a||o){let l=o?-.001:-.023,h=o?14.64:22.674;for(let f of mi){let u=f*(o?7.011:Math.max(s*.53,8.33));t1(i,u,l,h,a,Qi),t1(i,u+f*4.836,l,h,a,Qi),Mm(i,u+f*2.39,l,h+.141,t),Mm(i,u+f*7.362,l,h+.212,t),i.group(u+f*6.508,l,h-.08,0,()=>e1(i,0,0,a))}}else e1(i,c*(s+.398),5.377,!1),e1(i,-c*(s+2.976),5.434,!1),n%3!==0&&t1(i,-c*(s+16.46),0,4.922,!1,Qi)})}var ps="#baa58e",Iv="#1d494e",Bv="#b95248",oi="#91999f",Es="#242930",Fv=["#756154","#956e59","#978664","#9c9385","#777979","#735551"];var n1="neon#ffdd9d";function i1(i,e,t,n,s,r){let o=i.box,a=i.cyl,c=i.group,l=Math.imul(r,2246822519)>>>0,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,f=[4,2,1,4,2][(r+Math.floor(r/5))%5],u=e!==0,d=u&&Math.abs(e)<52,g=Fv[Math.floor(h()*6)],x=f===1?g:ps,m=h()<.7?"#96866f":"neon#9b6a3d",p=h()<.48?Bv:Iv,A=n*.5,v=u?22+Math.floor(h()*6):21,_=Math.max(2,Math.round((s-4.2)/3.11)),w=(s-4.19)/_,T=n>=19?6:4,C=n/T,E=S=>4.08+(S+.5)*w,b=[-1,1];c(e,0,t,0,()=>{o(0,s/2,-v/2,n,s,v,g),o(0,s+.013,-v/2,n-.28,.044,v-.29,"roof");for(let P of b)o(P*(A-.09),s+.14,-v/2,.18,.39,v,x),o(0,s+.154,-v/2+P*(v/2-.088),n+.05,.413,.177,x);let S=n*.16*(r%2?1:-1),B=1.3+h()*1.72;o(S,s+B*.5,-v*.6,n*.41,B,5.7,g),o(S,s+B,-v*.6,n*.41+.22,.16,5.95,x);for(let P=0;P<3;P++)o(S,s+B*.6+P*.104,-v*.6+2.87,n*.24,.064,.07,Es);for(let P=0;P<3;P++){let q=(P-1)*2.43-S*.6,F=-4.3-h()*.55;if(o(q,s+.44,F,1.75,.8,1.61,"roof"),o(q,s+.57,F+.8,1.52,.4,.064,Es),a(q,s+.86,F,.57,.57,.063,Es,12),u)for(let M=-2;M<=2;M++)o(q,s+.909,F+M*.17,1.11,.036,.041,oi)}o(-S,s+.132,-v*.34,.32,.18,v*.415,oi);function N(P,q,F,M,I){if(o(P,q,.04,F+.13,M+.146,.125,Es),o(P,q,.116,F,M,.037,"glass"),I>0&&(o(P,q,.149,.055,M+.03,.052,oi),o(P,q-M/2-.057,.117,F+.29,.104,.345,x)),I>1){o(P,q+M*.258,.158,F+.05,.05,.046,oi);for(let y of b)o(P+y*(F*.5+.077),q,.095,.093,M+.17,.235,x),(f===0||f===4)&&o(P+y*F*.26,q,.147,.035,M,.043,oi)}}for(let P of b)c(P*A,0,-v/2,P*Math.PI/2,()=>{for(let q=0;q<_;q++){let F=E(q);for(let M=0;M<6;M++){let I=(M-2.5)*v/6;N(I,F,M===2?1.12:1.78,1.68,d?1:0)}o(0,F+.98,.076,v+.01,.115,.292,x)}o(0,3.63,.037,v,.38,.164,x),o(0,.39,.071,v,.77,.21,"roof");for(let q=-2;q<3;q++)N(q*3.7,2.06,1.8,1.72,0);u&&(o(-P*v*.28,s/2,.101,.116,s,.15,oi),o(P*v*.43,s/2,.101,.116,s,.15,oi))});c(0,0,-v,Math.PI,()=>{for(let P=0;P<_;P++){let q=E(P);for(let F=0;F<T;F++)N((F+.5-T/2)*C,q,1.7,1.65,u?1:0);o(0,q-.991,.08,n,.099,.25,x)}o(0,1.52,.046,3.46,3.04,.17,Es);for(let P=0;P<9;P++)o(0,.22+.31*P,.146,3.17,.235,.061,"roof");for(let P of b)N(P*n*.29,1.89,2.8,1.92,1);o(0,3.55,.34,n,.17,.89,x)});for(let P=0;P<_;P++){let q=E(P),F=Math.min(2.12,w-.71),M=f===1,I=f===3;(f===0||f===4)&&o(0,q,.031,n-.25,F+.22,.079,f===0?ps:p);for(let y=0;y<T;y++){let D=(y+.5-T/2)*C;if(I&&(y===0||y===T-1)){for(let[k,X,Y]of[[.91,.08,ps],[.789,.145,"bronze"],[.714,.198,"darkglass"]])a(D,q,X,k,k,.075,Y,24,Math.PI/2);o(D,q,.247,.047,1.39,.035,oi),o(D,q,.246,1.39,.047,.035,oi)}else{let k=f===4&&(y===0||y===T-1),X=f===2?C*.54:C*.713-(k?.69:0);N(D-(k?Math.sign(D)*.351:0),q-(M?.112:0),X,F+(M?.224:0),d?2:1),(f===2||I)&&o(D,q+F*.5+.11,.264,X+.58,.12,.68,x)}}if(!I&&f!==2&&(o(0,q+F/2+.121,.297,n+.18,.133,.735,x),f===0))for(let y of b)a(y*(A-.51),q+F*.5+.122,.08,.653,.653,.138,ps,24),a(y*(A-.51),q+F*.5+.11,.08,.67,.67,.043,P===_-1?m:p,24),o(y*(A-.022),q+F*.5+.11,-1.05,.345,.136,2.27,ps);if(M)for(let y of b){let D=y*n*.246,k=n*.47,X=q-F*.5-.286;o(D,X,.572,k,.204,1.43,ps),o(D,X+.255,1.199,k,.44,.127,g);for(let Y=0;Y<3;Y++)o(D,X+.59+Y*.19,1.223,k,.045,.043,oi);for(let Y=-2;Y<=2;Y++)o(D+k*Y*.246,X+.644,1.22,.04,.719,.047,oi);for(let Y of b)o(D+Y*(k/2-.04),X+.49,.693,.1,.97,1.137,ps)}(f===0||f===4)&&o(0,q+F*.5+.11,.673,n,.04,.036,P===_-1?m:p)}if(f===3)for(let P of b){let q=P*(A-.235);a(q,(s+4.19)/2,.032,.314,.314,s-3.22,x,20);for(let F of[4.01,s+.33,s+.59])a(q,F,.032,.339,.339,.094,p,20);a(q,s+.958,.032,.317,.317,.206,m,20),a(q,s+1.099,.032,.2,.328,.101,Es,20)}if(f===2||f===4)for(let P of f===2?[0]:b){let q=P*(A-.47);for(let F=-1;F<=1;F++){let M=s+1.28-.59*Math.abs(F);o(q+F*.29,(M+3.72)/2,.353,.275,M-3.72,.78-Math.abs(F)*.26,ps),o(q+F*.29,(M+3.98)/2,.758-Math.abs(F)*.13,.052,M-4.55,.038,F===0?m:p)}}else{let P=n*(f===1?.68:.36);o(0,s+.44,-.46,P,1.042,1.52,g),o(0,s+1.015,-.46,P+.2,.15,1.66,ps);for(let q=0;q<3;q++)o(0,s+.384+.195*q,.332,P*.83-.34*q,.068,.088,p)}o(0,s+.077,.16,n+.22,.176,.411,ps),(f===1||f===3)&&o(0,s+.079,.387,n+.22,.041,.053,m),o(0,1.722,.054,n-.16,3.44,.18,Es);let R=T+1,V=n/R;for(let P=0;P<R;P++){let q=(P-T/2)*V,F=P===T/2;if(o(q,1.668,.161,V-.226,3.157,.064,"glass"),o(q,2.64,.218,V-.08,.088,.08,oi),o(q,1.362,.234,.07,2.51,.07,oi),o(q,.173,.225,V-.12,F?.12:.302,.138,F?oi:Es),F)for(let M of b){o(q+M*.151,1.212,.32,.047,.731,.055,"gold");for(let I of[.89,1.55])o(q+M*.151,I,.265,.04,.04,.133,"gold")}}for(let P=0;P<=R;P++){let q=(P-R/2)*(n-.32)/R;o(q,1.7,.231,.277,3.4,.417,x),u&&(o(q,.243,.295,.326,.475,.45,"bronze"),o(q,2.21,.464,.16,.682,.171,Es),o(q,2.21,.558,.107,.567,.124,n1))}o(0,3.548,.254,n,.542,.664,x);let W=f===0||f===3;if(W){let P=u?Math.floor(n/.34):19,q=(n-.12)/P;for(let F=0;F<P;F++){let M=(F+.5-P/2)*q,I=F%2?ps:p;o(M,3.089,1.165,q,.084,2.11,I,0,0,.286),o(M,2.709,2.161,q,.192,.062,I)}for(let F=0;F<=R;F++){let M=(F-R/2)*(n-.32)/R;i.beam([M,2.34,.32],[M,2.75,2.15],.038,.036,oi)}}else{o(0,3.495,1.042,n+.123,.263,2.236,x);for(let P of[3.422,3.567])o(0,P,2.183,n+.107,.052,.056,P>3.5?m:p);for(let P=0;P<R;P++)o((P-T/2)*V,3.354,1.596,.274,.033,.213,n1)}let L=W?.599:2.211;W||o(0,3.691,L-.11,n*.94,.177,.183,p),o(0,3.669,L,n*.337,.688,.136,Es);for(let P of b)o(P*n*.321,3.705,L,n*.296,.042,.051,m);if(d){let P=["C A F E","B O O K S","D E L I","B A R","C O F F E E"][f];i.text(P,0,3.673,L+.094,Math.min(P.length*.326,n*.29),.393,n1)}else for(let P of[-1,0,1])o(0,3.668+P*.118,L+.084,n*.226-.33*Math.abs(P),.035,.036,P===0?m:oi)})}var Am=`varying vec3 blockP,blockN;varying vec4 reveal;
`,Pv=`
uniform float duskLevel;
float bayHash(vec3 at){
 at=fract(at*.1031); at+=dot(at,at.yzx+33.33);
 return fract((at.x+at.y)*at.z);
}
`,Uv=`
if(min(reveal.z,reveal.w)>.22 && abs(blockN.y)<.3){
 vec3 outN=normalize(blockN);
 vec3 across=vec3(outN.z,0.,-outN.x);
 vec3 eye=normalize(cameraPosition-blockP);
 vec2 aperture=reveal.zw;
 vec3 key=floor((blockP-across*reveal.x-vec3(0.,reveal.y,0.))*8.+.5);
 float variant=bayHash(key);
 float shop=1.-step(4.1,blockP.y-reveal.y);
 float occupied=step(.48,variant);
 vec2 pos=reveal.xy;
 vec3 dir=vec3(-dot(eye,across),-eye.y,max(.001,dot(eye,outN)));
 vec3 span=vec3(max(3.7,aperture.x*1.36),3.24,4.6);
 // The lower windows span a shared shop interior.
 if(shop>.5){
  float run=dot(blockP,across);
  pos=vec2(mod(run+5.5,11.)-5.5,blockP.y-1.83);
  span=vec3(12.6,4.8,8.5);
  variant=bayHash(vec3(floor((run+5.5)/11.),floor(dot(blockP,outN)),1.));
 }
 vec3 start=vec3(pos,-.499*span.z);
 vec3 travel=(mix(-.5*span,.5*span,step(vec3(0.),dir))-start)/(dir+vec3(.00001));
 vec3 ray=normalize(start+dir*min(min(travel.x,travel.y),travel.z));
 vec2 envUV=vec2(atan(ray.z,ray.x)*.15915494+.5+variant,asin(clamp(ray.y,-1.,1.))*.31830989+.5);
 vec3 room=shop>.5?texture2D(bistro,envUV).rgb:texture2D(suite,envUV).rgb;
 room=room/(1.+.42*room);
 float warm=step(.23,fract(variant*31.6));
 vec3 kelvin=mix(vec3(.62,.8,1.),vec3(1.,.79,.59),max(shop,warm));
 float watts=mix(.083,mix(mix(.046,.42+.37*variant,occupied),.319+.19*variant,shop),duskLevel);
 vec2 relative=reveal.xy/aperture;
 float folds=sin(reveal.x*36.+.35*sin(reveal.y*2.+variant*3.));
 float drape=.34+.105*folds*(1.-smoothstep(.022,.088,fwidth(reveal.x)));
 float pulled=smoothstep(.035+variant*.31,.12+variant*.31,abs(relative.x));
 float blind=step(.67,fract(variant*17.3))*step(.42-fract(variant*46.9)*.7,relative.y);
 float slat=.269+.082*sin(reveal.y*77.)*(1.-smoothstep(.023,.056,fwidth(reveal.y)));
 room=mix(room,vec3(drape),pulled*.91*(1.-shop));
 room=mix(room,vec3(slat),blind*.94*(1.-shop));
 vec2 edge=aperture*.5-abs(reveal.xy);
 float fresnel=.91-.68*pow(1.-clamp(dot(outN,eye),0.,1.),3.);
 outgoingLight+=room*kelvin*watts*fresnel;
 outgoingLight*=.4+.6*smoothstep(.005,.105,min(edge.x,edge.y));
}
`,Dv=`
vec3 surfN=normalize(blockN);
vec2 run=abs(surfN.y)>.8?blockP.xz:vec2(dot(blockP.xz,vec2(surfN.z,-surfN.x)),blockP.y);
float grit=bayHash(vec3(floor(run*57.),3.));
float wear=bayHash(vec3(floor(run*2.04),8.));
vec2 joint=abs(fract((run+vec2(.3,.04))*vec2(.676,1.353))-.5);
float seam=max(joint.x,joint.y);
float footprint=max(fwidth(run.x),fwidth(run.y));
vec2 distanceToEdge=.5*reveal.zw-abs(reveal.xy);
float rim=1.-smoothstep(.003,.031,min(distanceToEdge.x,distanceToEdge.y));
float widthCut=1.-smoothstep(.025,.19,footprint);
float stone=1.+(grit-.5)*.131*widthCut+(wear-.5)*.043;
float grooved=smoothstep(.485,.499,seam)*step(2.,min(reveal.z,reveal.w));
float grime=1.-smoothstep(0.,.85,blockP.y);
outgoingLight*=stone*(1.-grooved*.24*widthCut-grime*.32+rim*.09*widthCut);
float pool=exp(-abs(blockP.y-3.68)*.86)*(.21+.79*pow(.5+.5*cos(run.x*1.86),3.));
outgoingLight+=diffuseColor.rgb*vec3(.24,.115,.073)*duskLevel*pool;
`;function Tm(i,e){let t=As[3],n=As[6];for(let s of[t,n])s.mapping=to,s.wrapS=Vn,s.generateMipmaps=!0,s.minFilter=An;for(let s of i.children){let r=s.material,o=r.name;if(o.includes("neon")){r.emissiveIntensity=e?o==="neonFinish_ffdd9d"?1.68:1.18:.12,s.castShadow=!1;continue}if(o==="darkglass"){r.roughness=.185,r.metalness=.43;continue}if(o==="glass")r.color.set(1319208),r.roughness=.194,r.metalness=.32;else if(r.metalness>.15||o==="Finish_242930")continue;if(!s.geometry.attributes.edgeData)continue;let a=o==="glass";r.customProgramCacheKey=()=>a?"block-rooms-v1":"block-stucco-v1",r.onBeforeCompile=c=>{c.uniforms.duskLevel={value:+e},a&&Object.assign(c.uniforms,{suite:{value:t},bistro:{value:n}}),c.vertexShader=Am+`attribute vec4 edgeData;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blockP=position; blockN=normal; reveal=edgeData;`),c.fragmentShader=Am+Pv+(a?`uniform sampler2D suite,bistro;
`:"")+c.fragmentShader.replace("#include <opaque_fragment>",(a?Uv:Dv)+`
#include <opaque_fragment>`)}}return i}var ln=(i,e,t)=>new z(i,e,t),bi=ln(0,1,0),nr=Math.PI*2,_o;function Lv(){if(_o)return _o;let i=5282,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");function s(o,a,c,l){n.save(),n.translate(o,a),n.rotate(c);let h=l*(.178+.144*e()),f=133+Math.floor(e()*114),u=e()<.062,d="rgb("+f+","+Math.floor(f*(u?.71:.96))+","+Math.floor(f*(u?.53:.87))+")";n.fillStyle=d,n.beginPath(),n.moveTo(0,0);let g=(e()-.5)*.33*l;n.bezierCurveTo(h,-l*.184,h+g,-l*.669,g,-l),n.bezierCurveTo(-h+g,-l*.84,-h,-l*.151,0,0),n.fill(),n.strokeStyle="rgba(58,59,35,.47)",n.lineWidth=.81,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(g*.29,-l*.37,g,-l*.91),n.stroke(),n.fillStyle="rgba(251,249,223,.23)",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(h,-l*.184,h+g,-l*.669,g,-l),n.fill(),n.restore()}function r(o,a,c,l,h,f){n.save(),n.translate(o,a),n.rotate(c);let u=(e()-.5)*l*.36;n.lineWidth=f,n.strokeStyle="#846d50",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(u,-l*.51,0,-l),n.stroke();for(let d=0;d<h;d++){let g=(d+.3)/h,x=d%2===0?1:-1,m=2*u*g*(1-g);s(m,-l*g,x*(e()*.89+.32),16+e()*18)}s(0,-l,e()*.39,19+e()*18),n.restore()}for(let o=0;o<4;o++){n.save(),n.translate(256+o%2*512,256+Math.floor(o/2)*512);let a=8+o;for(let c=0;c<a;c++){let l=c*2.4+.33*e(),h=130+e()*39;n.save(),n.rotate(l),n.scale(.92,1-.29*e()),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-h),n.lineWidth=3.47,n.strokeStyle="#66533e",n.stroke();for(let f=0;f<8;f++){let u=.13+.087*f+e()*.106;r(0,-h*u,(f%2?-1:1)*(.38+.94*e()),47+e()*64,8+Math.floor(e()*5),1.41)}r(0,-h,e()*.48,42+e()*24,10,1.5),n.restore()}n.restore()}return _o=new Xr(t),_o.colorSpace=fi,_o.anisotropy=4,_o.userData.keep=!0,_o}function rc(){let e=[],t=[],n=[],s=0,r=0,o=0,a,c,l,h,f;function u(p,A,v,_=1){let w=s%16384*3;return w||(a=new Float32Array(16384*3),c=new Float32Array(16384*3),l=new Float32Array(16384*3),e.push([a,c,l])),a[w]=p.x,a[w+1]=p.y,a[w+2]=p.z,c[w]=A.x,c[w+1]=A.y,c[w+2]=A.z,l[w]=v.r*_,l[w+1]=v.g*_,l[w+2]=v.b*_,s++}function d(p,A){let v=o++%16384*2;v||(h=new Float32Array(16384*2),n.push(h)),h[v]=p,h[v+1]=A}function g(p,A,v){let _=r++%16384*3;_||(f=new Uint32Array(16384*3),t.push(f)),f[_]=p,f[_+1]=A,f[_+2]=v}function x(p,A,v,_){let w=new A(v*_),T=0;for(let C of p)w.set(C.subarray(0,w.length-T),T),T+=C.length;return new Yt(w,_)}function m(p,A,v=!0){if(!s)return null;let _=new Mt;for(let[T,C]of["position","normal","color"].entries())_.setAttribute(C,x(e.map(E=>E[T]),Float32Array,s,3));o&&_.setAttribute("uv",x(n,Float32Array,o,2)),_.setIndex(x(t,s>65535?Uint32Array:Uint16Array,r*3,1));let w=new Xt(_,p);return w.castShadow=v,w.receiveShadow=!0,w.name=A,w}return{vertex:u,tri:g,coord:d,get triangles(){return r},mesh:m}}var Ea=["#526934","#647943","#899445","#556d42","#596e41","#8c954e","#405a35","#a0a451"].map(i=>new Pe(i)),s1=["#716459","#675448","#4a433a","#574e40","#a8977b"].map(i=>new Pe(i));function wm(i){let e=rc(),t=rc(),n=rc(),s=rc(),r=rc();function o(g,x,m,p,A,v=6,_=null,w=1){let T=x.clone().sub(g).normalize(),C=Math.abs(T.x)>.95?ln(0,1,0):ln(1,0,0),E=T.clone().cross(C).normalize(),b=T.clone().cross(E),S=[];for(let B=0;B<v;B++){let N=nr*B/v,R=E.clone().multiplyScalar(Math.cos(N)).addScaledVector(b,Math.sin(N)),V=(.87+.26*Math.sin(B*43.721))*w,W=x.clone().addScaledVector(R,p*(.935+.14*i())),L=_?_[B].p:g.clone().addScaledVector(R,m*(.935+.14*i())),P=n.vertex(L,_?_[B].n:R,A,V*.88);n.vertex(W,R,A,V),S.push({p:W,n:R});let q=B===v-1?P-2*(v-1):P+2;n.tri(P,q,q+1),n.tri(P,q+1,P+1)}return S}function a(g,x,m,p,A,v=null,_=!1){let w=ln(x.z,0,-x.x).normalize(),T=x.clone().cross(w),C=i()*nr,E=w.clone().multiplyScalar(Math.cos(C)*m).addScaledVector(T,Math.sin(C)*m),b=x.clone().cross(E).multiplyScalar(.69+i()*.37),S=x.clone().multiplyScalar(.52).addScaledVector(bi,.78).normalize(),B=Math.floor(4*C/nr),N=B%2*.5,R=Math.floor(B/2)*.5,V=g.clone().addScaledVector(x,m*.216);if(v&&!_){let P=V.clone().sub(v),q=.0038+P.length()*.009,F=n.vertex(V,x,s1[3],.76);for(let M=0;M<3;M++){let I=nr*M/3,y=w.clone().multiplyScalar(Math.cos(I)).addScaledVector(T,Math.sin(I));n.vertex(v.clone().addScaledVector(y,q),y,s1[1],.72)}n.tri(F,F+1,F+2),n.tri(F,F+2,F+3),n.tri(F,F+3,F+1)}let W=_||!v,L=W?0:t.vertex(V,S,p,A);W||t.coord(N+.25,R+.25);for(let[P,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let F=E.clone().multiplyScalar(P).addScaledVector(b,q),M=S.clone().addScaledVector(F,.33/m).normalize(),I=.937+.21*F.y/m,y=t.vertex(g.clone().add(F),M,p,A*I);W&&P===-1&&q===-1&&(L=y),t.coord(N+(P===1?.499:.001),R+(q===1?.499:.001))}t.tri(L,L+1,L+2),t.tri(L,L+2,L+3),W||(t.tri(L,L+3,L+4),t.tri(L,L+4,L+1))}function c(g,x,m,p=-.26,A=!1){let v=s1[Math.floor(i()*4)],_=Ea[Math.floor(i()*5)],w=ln(g,p,x),T=w.clone().add(ln(.07,m*.06,.086)),C=o(w,T,m*.032,m*.021,v,8),E=T.clone().add(ln((i()-.5)*m*.055,m*.23,i()*.21));o(T,E,m*.021,m*.016,v,8,C);let b=.828+i()*.69,S=i()*6;for(let B=0;B<7;B++){let N=S+B*2.4,R=ln(Math.cos(N),0,Math.sin(N)),V=ln(R.z,0,-R.x),W=E.clone().addScaledVector(R,m*(.042+i()*.079)).addScaledVector(bi,m*(.082+i()*.088)),L=w.clone().addScaledVector(bi,m*(.522+i()*.15+B*.042)).addScaledVector(R,m*b*(.209+i()*.134)*(1-B*.122)),P=o(E,W,m*.013,m*.0091,v,5);o(W,L,m*.0091,m*.0033,v,5,P,.89);let q=A?2:3;for(let F=0;F<q;F++){let M=L.clone();if(F>0){let y=F===1?-1:1;M.addScaledVector(V,y*m*(.088+.055*i())).addScaledVector(bi,-m*.062);let D=W.clone().lerp(L,.44);o(D,M,m*.006,m*.0017,v,4)}let I=_.clone().lerp(Ea[Math.floor(i()*7)],.37);for(let y=0;y<(A?6:10);y++){let D=ln(i()-.5,i()-.37,i()-.5).normalize(),k=M.clone().addScaledVector(D,m*(.044+i()*(A?.076:.103))),X=I.clone().lerp(Ea[Math.floor(i()*8)],.26),Y=(.74+.43*i()+D.y*.44)*(.67+B*.139);a(k,D,m*(.091+i()*.082)*(A?1.32:1),X,Y,M,A)}}}}function l(g,x,m,p=!1){let A=ln((i()-.5)*.87,0,(i()-.5)*.66),v=ln(g,-.022,x),_=I=>v.clone().addScaledVector(bi,m*I).addScaledVector(A,I*(2.07-I)),w=Math.floor((g*11.43+x*17.32+m*87.31)*23571)>>>0,T=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296,C=new Pe("#afa292"),E=new Pe("#624930"),b=Math.ceil(m/(p?.36:.114)),S=p?9:15,B=T()*.17+.93,N=(I,y,D,k)=>{let X=0;for(let Y=0;Y<=S;Y++){let K=Y*nr/S,he=ln(Math.cos(K),.06*(1-I),Math.sin(K)).normalize(),re=1+.021*Math.cos(K*3+I*4)+.017*Math.sin(K*5+I*9.2)+.024*Math.sin(K*7),oe=_(I).addScaledVector(he,y*re);oe.y+=.012*Math.sin(K*2+28*I);let ie=C.clone().lerp(E,$t.smoothstep(I,.79,.97)),fe=e.vertex(oe,he,ie,D*B*(.95+.05*Math.sin(K*5)));e.coord(Y/S,I*m),Y===0&&(X=fe),Y&&k!=null&&(e.tri(k+Y-1,fe-1,fe),e.tri(k+Y-1,fe,k+Y))}return X},R=null;for(let I=0;I<=b;I++){let y=I/b,D=.149+.195*Math.exp(-24*y)+.017*Math.sin(y*5.3)+.106*y**8,k=1-.27*$t.smoothstep(y,.85,1);!p&&I>0&&(R=N((I-.162)/b,D+.005+T()*.004,k,R)),R=N(y,D,k*(.79+T()*.135),R)}let V=_(1),W=p?36:54,L=T()*nr,P=.92+.14*T(),q=["#496532","#5c762f","#708439","#638238","#8e9349","#476834","#789143","#506c34"].map(I=>new Pe(I)),F=["#795a3d","#886336","#79522f","#ac8242"].map(I=>new Pe(I));function M(I,y,D,k,X){let Y=y.clone().sub(I).normalize(),K=ln(Y.z,0,-Y.x).normalize(),he=Y.clone().cross(K);for(let re=0;re<4;re++){let oe=K.clone().multiplyScalar(Math.cos(re*nr/4)).addScaledVector(he,Math.sin(re*nr/4)),ie=n.vertex(I.clone().addScaledVector(oe,D),oe,X,.64);n.vertex(y.clone().addScaledVector(oe,k),oe,X,.93);let fe=re<3?ie+2:ie-6;n.tri(ie,fe,fe+1),n.tri(ie,fe+1,ie+1)}}for(let I=0;I<W;I++){let U=function(de,ne){let Re=ne*ee,xe=me*de*(1-.31*ne*ne),Te=ie(ve-ge*de*de*.72);return G.clone().addScaledVector(Te,Math.cos(Re)*xe).addScaledVector(Ue,Math.sin(Re)*xe).addScaledVector(ke,-.124*xe*ne*ne-.058*xe*Math.cos(8*ne+I)).addScaledVector(bi,-.063*xe*ne*ne)},y=I/(W-1),D=y>.81,k=L+I*2.39997+T()*.45,X=ln(Math.cos(k),0,Math.sin(k)),Y=ln(-X.z,0,X.x),K=1.49-2.92*y+(T()-.5)*.39,he=D?F[I%4]:q[Math.floor(T()*8)],re=V.clone().addScaledVector(X,.145).addScaledVector(bi,.19-.627*y),oe=(D?.45+T()*.51:.78+.447*T())*P,ie=de=>X.clone().multiplyScalar(Math.cos(de)).addScaledVector(bi,Math.sin(de)),fe=re.clone().addScaledVector(ie(K+.175),oe*.53),G=fe.clone().addScaledVector(ie(K-.084),oe*.47),$=he.clone().lerp(new Pe("#ad8b44"),.47);if(p)M(re,G,.048,.017,$);else if(M(re,fe,.077,.033,$),M(fe,G,.033,.016,$),y>.47){let de=V.clone().addScaledVector(bi,-.45-(y-.47)*1.87);M(de.clone().addScaledVector(X,.14),de.clone().addScaledVector(X,.324).addScaledVector(bi,.28),.138,.061,F[I%4])}let te=p?13:D?20:31,ee=(D?.73:1.07)+T()*.25,se=(T()-.5)*.75,me=P*(D?.73+T()*.45:1.05+T()*.38),ge=.22+.23*T()+y*.36,ve=K-.161+(T()-.5)*.23,Ue=Y.clone().multiplyScalar(Math.cos(se)).addScaledVector(Y.clone().cross(ie(ve)),Math.sin(se)),ke=Ue.clone().cross(ie(ve)).normalize(),H=(D?.58:1.02-.47*y)*(.84+.34*T()),J=(de,ne,Re,xe,Te,Fe)=>{let _e=s.vertex(de,ne,Re,xe);return s.coord(Te,Fe),_e},le=null;for(let de=0;de<te;de++){let ne=de*2/te-1,Re=(de+1)*2/te-1,xe=(ne+Re)/2,Te=.492+.014*Math.sin(ne*11+y*8),Fe=le||U(Te,ne),_e=U(.492+.014*Math.sin(Re*11+y*8),Re);le=_e;let we=Fe.clone().lerp(_e,.5),ze=ke.clone().addScaledVector(Ue,xe*.57).normalize(),Oe=ze.clone().addScaledVector(Ue,-.29).normalize(),Ae=ze.clone().addScaledVector(Ue,.29).normalize(),Xe=H*(.76+.38*T()),Z=J(G,ze,he,Xe*.48,.5,0);J(Fe,Oe,he,Xe*.84,0,Te),J(_e,Ae,he,Xe,1,Te),s.tri(Z,Z+2,Z+1);let ye=1-Te,be=U(Te+.032,xe).sub(we).normalize(),De=(T()-.5)*.158,Me=(T()-.5)*.23,pe=me*ye*(.789+.34*T())*(1-.23*xe*xe),Ne=.421+.54*y+T()*.5,it=Ue.clone().multiplyScalar(De),Nt=we,bt=ze,Ii=p?2:3;for(let vi=1;vi<=Ii;vi++){let zi=vi/Ii,gs=be.clone().addScaledVector(bi,-Ne*zi*zi*1.7).addScaledVector(it,zi).normalize(),Dr=Nt.clone().addScaledVector(gs,pe/Ii),Eo=Ue.clone().addScaledVector(ke,zi*Me).normalize(),lr=Eo.clone().cross(gs).normalize();lr.dot(bt)<0&&lr.negate();let qr=Fe.distanceTo(_e)*.5*(1-zi**2*.97)*(.86+.17*T()),Ps=J(Dr.clone().addScaledVector(Eo,-qr),lr.clone().addScaledVector(Ue,-.225).normalize(),he,Xe*(.89+.143*zi),0,Te+ye*zi);J(Dr.clone().addScaledVector(Eo,qr),lr.clone().addScaledVector(Ue,.248).normalize(),he,Xe*(1.12+.094*zi),1,Te+ye*zi),s.tri(Ps-2,Ps-1,Ps),s.tri(Ps-1,Ps+1,Ps),Nt=Dr,bt=lr}}}}function h(g,x,m,p,A,v,_=20){for(let w=0;w<p*_;w++){let T=ln(i()-.5,i()-.24,i()-.5).normalize(),C=ln(g+(i()-.5)*(p-.31),m+i()*v,x+(i()-.5)*A);a(C,T,(.17+i()*.23)*(_<20?2:1),Ea[Math.floor(i()*8)],.64+i()*.67)}}function f(g,x,m,p,A=1){let v=Ea[Math.floor(i()*8)].clone().lerp(new Pe("#92804e"),.09+.36*i());for(let _=0;_<14;_++){let w=_*2.4+i()*.32,T=Math.cos(w),C=Math.sin(w),E=Math.sqrt(i())*.92,b=Math.sqrt(1-E*E),S=ln(T*E,b-.17,C*E).normalize(),B=ln(g+T*E*p,m+.05+(b-.2)*p*A,x+C*E*p);a(B,S,p*(.39+i()*.34),v,(.42+.84*b)*(.67+i()*.62))}}function u(g,x,m,p,A,v=18,_=0,w=0){let T=m*p*v;for(let C=0;C<T;C++){let E=g+(i()-.5)*m,b=x+(i()-.5)*p;if(_||w){let q=b<x?_:w,F=Math.max(0,Math.abs(E-g)-m/2+q),M=Math.max(0,Math.abs(b-x)-p/2+q);if(F*F+M*M>q*q||E*E+(b-59.5)**2<7.41**2)continue}let S=Ea[Math.floor(i()*8)],B=i()*nr,N=.022+i()*.081,R=.013+i()*.031,V=Math.cos(B)*R,W=Math.sin(B)*R,L=.89+.21*Math.sin(b*1.1)+.12*Math.cos(E*2.22),P=r.vertex(ln(E-V,A,b-W),bi,S,.53*L);r.vertex(ln(E+V,A,b+W),bi,S,.72*L),r.vertex(ln(E+W,A+N,b-V),bi,S,1.56*L),r.tri(P,P+1,P+2)}}function d(g){function x(p){p&&g.add(p)}let m=new ii({roughness:.934,vertexColors:!0});if(m.onBeforeCompile=p=>{p.vertexShader=`varying vec3 bpos;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bpos=position;`),p.fragmentShader=`varying vec3 bpos;
    float woodHash(vec3 p){
     p=fract(p*.1031);p+=dot(p,p.zyx+33.33);return fract((p.x+p.y)*p.z);
    }
    float barkFlake(vec3 p){
     vec3 v=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(mix(woodHash(v),woodHash(v+vec3(1,0,0)),f.x),mix(woodHash(v+vec3(0,1,0)),woodHash(v+vec3(1,1,0)),f.x),f.y),
      mix(mix(woodHash(v+vec3(0,0,1)),woodHash(v+vec3(1,0,1)),f.x),mix(woodHash(v+vec3(0,1,1)),woodHash(v+1.),f.x),f.y),f.z);
    }
   `+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float nearWood=1.-smoothstep(.004,.085,length(fwidth(bpos)));
    float scaleWood=barkFlake(bpos*vec3(11.,6.,11.));
    vec3 grainP=bpos*vec3(55.,6.,55.)+.42*scaleWood;
    float knots=barkFlake(grainP);
    float barkGrain=barkFlake(bpos*vec3(155.,51.,155.));
    float fissure=1.-smoothstep(.221,.383,knots+.12*(barkGrain-.5));
    diffuseColor.rgb*=vec3(1.17,1.20,1.21)*(.652+.66*scaleWood);
    diffuseColor.rgb*=1.+nearWood*(.51*(barkGrain-.5)+.28*(knots-.5)-.415*fissure);
   `)},x(n.mesh(m,"Bark")),t.triangles){let p=new ii({roughness:.74,vertexColors:!0,side:fn,map:Lv(),alphaTest:.229,alphaToCoverage:!0});p.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`),v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vec3(.133,.142,.109);
     #if NUM_DIR_LIGHTS > 0
      float forward=max(0.,-dot(directionalLights[0].direction,normalize(vViewPosition)));
      float backscatter=.21+.56*pow(forward,5.);
      outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.133,.125,.061)*backscatter;
     #endif
     #include <opaque_fragment>`)};let A=t.mesh(p,"Evergreen canopy");A.userData.skipAO=!0,x(A)}if(e.triangles){let p=new ii({vertexColors:!0,roughness:.89});p.onBeforeCompile=A=>{A.vertexShader=`varying vec2 barkUV;
`+A.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
barkUV=uv;`),A.fragmentShader=`varying vec2 barkUV;
    float barkHash(vec2 p){
     vec3 h=fract(p.xyx*.1031);h+=dot(h,h.yzx+33.31);return fract((h.x+h.y)*h.z);
    }
    float barkNoise(vec2 p){
     vec2 v=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(barkHash(v),barkHash(v+vec2(1,0)),f.x),mix(barkHash(v+vec2(0,1)),barkHash(v+vec2(1)),f.x),f.y);
    }
    `+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 pBark=barkUV;
     float macro=barkNoise(pBark*vec2(15.,4.));
     float fibra=barkNoise(pBark*vec2(172.,11.));
     float speck=barkNoise(pBark*vec2(272.,207.));
     float ribs=pBark.y*8.63+.28*macro+.104*fibra+.066*sin(pBark.x*43.983);
     float wave=abs(fract(ribs+.5)-.5);
     float mask=1.-smoothstep(.09,.26,length(fwidth(pBark))*8.);
     float scar=(1.-smoothstep(.012,.092,wave))*(1.-smoothstep(.05,.66,speck))*.73;
     float pit=smoothstep(.71,.96,fibra+.27*speck);
     diffuseColor.rgb*=mix(vec3(.57,.47,.37),vec3(1.24,1.28,1.25),macro);
     diffuseColor.rgb*=1.+mask*(.44*(speck-.52)+.44*(fibra-.5)-scar-.41*pit);
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     float bumpHeight=mask*(.00178*fibra+.0009*speck-.00175*scar-.00151*pit);
     vec3 axB=dFdx(vViewPosition),ayB=dFdy(vViewPosition);
     vec3 aB=cross(ayB,normal),bB=cross(normal,axB);
     float vDet=dot(axB,aB);
     normal=normalize(normal+sign(vDet)*(dFdx(bumpHeight)*aB+dFdy(bumpHeight)*bB)/max(abs(vDet),1e-8));
    `)},x(e.mesh(p,"Weathered palm bark"))}if(s.triangles){let p=new ii({roughness:.69,vertexColors:!0,side:fn});p.onBeforeCompile=A=>{A.vertexShader=`varying vec2 ribUV;
`+A.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
ribUV=uv;`),A.fragmentShader=`varying vec2 ribUV;
`+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float closeBlade=1.-smoothstep(.11,.59,fwidth(ribUV.x));
     float midrib=1.-smoothstep(.002,.076,abs(ribUV.x-.5));
     diffuseColor.rgb*=1.+closeBlade*(.29*midrib+.076*cos(ribUV.x*37.7));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.148,.102,.036),smoothstep(.918,1.12,ribUV.y));
    `).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.145,.148,.096);
     #if NUM_DIR_LIGHTS > 0
      vec3 sunDir=directionalLights[0].direction;
      float wrap=pow(max(0.,-dot(sunDir,normalize(vViewPosition))),3.);
      outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.118,.123,.042)*(.37+wrap);
     #endif
     #include <opaque_fragment>`)},x(s.mesh(p,"Washingtonia \u2022 pleated fans"))}r.triangles&&x(r.mesh(new ii({roughness:.86,vertexColors:!0,side:fn}),"Grass",!1))}return{tree:c,palm:l,hedge:h,meadow:u,scrub:f,out:d}}var{sin:ir,cos:sr,PI:Fa,abs:Ia,max:Nv,min:iM,sqrt:Ov}=Math,yo=2*Fa,{lerp:qn,smoothstep:Ra}=$t,Ba=[1,-1],Ti=(i,e,t,n=0,s=0)=>[...new Pe(i).toArray(),e,t,n,s],Fr=Ti(16777215,.29,.35,.91,1),Cm=Ti(2503747,.1,.49,.55),Ai=Ti(13554392,.22,.83),cn=Ti(1382170,.46,.18),Hf=Ti(592909,.74,.06),Vv=Ti(2368294,.77,.02),r1=Ti(11274248,.19,.22,.68,2),kf=Ti(8782855,.23,.12,.59,3),Gv=Ti(14381344,.25,.22,.36,4),o1=Ti(15592928,.14,.18,.51,5),a1=Ti(14803672,.35,.32),kv=Ti(2638697,.41,.24),Wf=Ti(10922414,.27,.76),Pa=Ti(4407618,.5,.64);function Em(){let i=[],e=[],t=[],n=[],s=(c,l,h,f)=>{let u=i.length/3;for(let d=0;d<=h;d++)for(let g=0;g<=l;g++)i.push(...f(g/l,d/h,g,d)),e.push(c[0],c[1],c[2]),t.push(c[3],c[4],c[5],c[6]),d&&g&&n.push(u-l-2,u-l-1,u,u-l-2,u,u-1),u++},r=(c,l,h,f,u,d,g,x=8,m=5)=>s(c,x,m,(p,A)=>{let v=(A-.5)*Fa;return[l+u*sr(v)*sr(p*yo),h+d*ir(v),f+g*sr(v)*ir(p*yo)]}),o=(c,l,h,f)=>{let u=[];for(let d=0;d<=l;d++){let g=new z(...f(d/l)),m=new z(...f(d<l?(d+1)/l:(d-1)/l)).sub(g).normalize().multiplyScalar(d===l?-1:1),p=new z(0,1,0);Ia(m.y)>.94&&p.set(0,0,1);let A=m.clone().cross(p).normalize(),v=m.clone().cross(A);u.push([[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].map(([_,w])=>g.clone().addScaledVector(A,_*h*.5).addScaledVector(v,w*h*.5).toArray()))}s(c,l,4,(d,g,x,m)=>u[x][m])};function a(){let c=new Mt;for(let[l,h,f]of[["position",i,3],["color",e,3],["coat",t,4]])c.setAttribute(l,new vt(h,f));return c.setIndex(n),c.computeVertexNormals(),c}return{patch:s,oval:r,rail:o,end:a}}var oc=[[2.38,.91,1.391,.331,.969,1.47,-1.9,-.9,1.12,.265],[2.34,.936,1.37,.36,1.058,1.696,-2.22,-1.814,1.09,.318],[2.088,.865,1.264,.316,.932,1.456,-1.977,-1.466,.953,.205]];function Rm(i){let[e,t,n,s,r,o,a,c,l,h]=oc[i],f=i===1,u=i===0,{patch:d,oval:g,rail:x,end:m}=Em(),p=s+.047,A=R=>Ra(Ia(R),e-.574,e+.201),v=R=>t-.134*A(R)+.013*Math.cos((Ia(R)-n)*3),_=R=>r-(R>0?.221:.055)*A(R)-R*.014,w=R=>{let V=Ia(Ia(R)-n);return V>p?(f?.214:.168)+.059*A(R):s+Ov(Nv(0,p*p-V*V))},T=[-e,-e+.054,-e+.126,-e+.221];for(let R of[-1,1]){for(let V=0;V<=16;V++)T.push(n*R-p*sr(V*Fa/16));T.push(R*n-p-.002,R*n+p+.002,R*n-p-.06,R*n+p+.06)}T.push(e-.22,e-.123,e-.05,e,-.74,-.33,0,.33,.74),T.sort((R,V)=>R-V);let C=(R,V)=>{let W=_(R),L=w(R),P=W-L,q=v(R);return[[L,q-.043],[L+.067*P,q-.013],[L+.156*P,q-.009],[L+.452*P,q-.017],[L+.755*P,q-.003],[L+.84*P,q+.001],[L+.86*P,q],[L+.982*P,q-.026],[W,q-.062],[W+.029,q-.15],[W+.053,q-.32],[W+.065,0]][V]},E=(R,V,W)=>{let L=Ia(R),P=R>0?1:-1,q=v(P*e),F=.102*(1-W*W/(q*q)),M=.026*Ra(V,.222,.326)-.017*Ra(V,.361,.437)-.044*(1-Ra(V,.196,.291)),I=.059*Ra(V,_(R)-.049,_(R)+.059);return R+P*(F+M-I)*Ra(L,e-.391,e)},b=(R,V,W)=>{let[L,P]=C(R,V);return[E(R,L,P),L,W*P]};for(let R of Ba){d(Fr,T.length-1,11,(F,M,I,y)=>b(T[I],y,R)),d(cn,T.length-1,1,(F,M,I)=>{let y=T[I],D=b(y,0,R);return[qn(D[0],y*.958,M),qn(D[1],.183,M),qn(D[2],R*(t-.304),M)]}),x(f?cn:Ai,10,f?.065:.029,F=>[(2*F-1)*(n-p),f?.245:.223,R*(v((2*F-1)*(n-p))-.019)]);for(let F of Ba){let M=(I,y)=>{let D=Fa*I,k=n*F-(p+y)*sr(D),X=s+(p+y)*ir(D);return[E(k,X,v(k)),X,R*(v(k)+.004)]};d(f?cn:Fr,16,1,(I,y)=>M(I,y*(f?.034:.022))),d(Hf,16,1,(I,y)=>{let[D,k,X]=M(I,0);return[D,k,X-R*y*.295]}),d(Hf,16,1,(I,y)=>{let[D,k,X]=M(I,0);return[D,qn(.194,k,y),X-R*.294]})}let V=F=>C(R*e,F),W=(F,M,I=0)=>[E(R*e,F,M)+R*I,F,M];for(let F of Ba){let M=[0,.14,.27,V(10)[1],.47,V(9)[1],V(8)[1]];d(Fr,6,8,(I,y,D,k)=>{let[X,Y]=V(k),K=M[D]/M[6];if(k===8){let he=D<=3?[11,10,0,3]:D<=5?[10,9,3,5]:[9,8,5,6];X=qn(V(he[0])[0],V(he[1])[0],(M[D]-M[he[2]])/(M[he[3]]-M[he[2]]))}return W(X,Y*K*F)})}d(cn,12,1,(F,M)=>{let I=2*F-1,y=W(V(0)[0],V(0)[1]*I);return[qn(y[0],R*e*.958,M),qn(y[1],.183,M),qn(y[2],I*(t-.304),M)]});let L=(F,M,I,y,D,k=.008,X=0,Y=0)=>d(F,8,1,(K,he)=>{let re=qn(y,D,K)*(1-X*(1-he));return W(M+(he-.5)*I+Y*K,re,k)}),P=r-.309,q=r-.196;if(L(f?cn:Fr,.296,.121,-.725,.725,.012,.045),L(cn,.243,.056,-.701,.701,.013,.061),L(f?Pa:Ai,.273,.018,-.672,.672,.024,.012),R===1){L(cn,.445,.273,-.487,.487,.009,f?-.1:.11);for(let F=0;F<5;F++)L(f?Ai:Pa,.346+.047*F,.014,-.456,.456,.021);L(cn,P,.135,-.32,.32,.012),L(Ai,P+.052,.018,-.47,.47,.021),g(Ai,e+.138,P,0,.021,.038,.051)}else L(Ai,q-.076,.021,-.58,.58,.015),g(Ai,-e-.124,q+.021,0,.018,.037,.056),u||L(cn,.292,.079,-.687,.687,.011);for(let F of Ba){let M=R===1?P:q;if(L(R===1?cn:kf,M,.126,.315*F,.755*F,.019,0,.021),L(R===1?o1:r1,M+.036,.029,.34*F,.75*F,.023,0,.017),R===1){L(Pa,M-.018,.055,.346*F,.708*F,.025);for(let y of[.417,.537,.645]){let D=W(M-.012,y,.036)[0];g(o1,D,M-.012,F*y,.022,.024,.043)}L(cn,.389,.114,F*.56,F*.688,.014,.05),L(Ai,.357,.017,F*.548,F*.706,.02)}else L(a1,M-.018,.026,.34*F,.476*F,.022),L(r1,M-.033,.024,.51*F,.737*F,.032,0,.022),g(Ai,-e-.062,.238,F*.568,.056,.042,.075),g(Hf,-e-.073,.238,F*.568,.055,.033,.064);let I=(y,D)=>{let k=R*(e-.341*y),X=M+.02+.074*y+D*(1-.75*y);return[E(k,X,v(k)),X,F*(v(k)+.002)]};d(R===1?Ai:kf,6,1,(y,D)=>I(y,.109*(D-.5))),d(R===1?o1:r1,6,1,(y,D)=>{let[k,X,Y]=I(y,.024*D+.019);return[k,X,Y+F*.005]}),d(Gv,2,1,(y,D)=>{let[k,X,Y]=I(.28+y*.35,.036*D-.035);return[k,X,Y+F*.006]})}L(cn,.488,.175,-.175,.175,.032),L(a1,.488,.148,-.154,.154,.039),L(kf,.539,.012,-.068,.068,.043);for(let F=-3;F<=3;F++){let M=F*.036;L(kv,.477,.056,M-.012,M+.011,.042),L(a1,.467+F%2*.018,.013,M-.007,M+.009,.044)}}d(cn,1,1,(R,V)=>[(R*2-1)*e*.958,.183,(V*2-1)*(t-.304)]);let S=(R,V)=>R>0?qn(l,h,V):qn(a,c,V);function B(R,V,W){let L=qn(S(-1,V),S(1,V),R),P=ir(Fa*R),q=qn(_(L)-.018,o-.098+P*.047,V);return[L,q,W*(t-.073-.155*V+.022*ir(V*Fa)-.018*(1-P)-.106*A(L))]}let N=(R,V)=>{let[W,L,P]=B(R,1,1);return[W,L+.051*(1-V*V),P*V]};d(Fr,12,8,(R,V)=>N(R,2*V-1));for(let R of Ba){let V=(M,I)=>{let[y,D,k]=B(R>0?1:0,I,1),X=2*M-1;return[y+R*.084*(1-I)*(1-X*X),D+(.067-.016*I)*(1-X*X),k*X]},W=[0,.101,.929,1];for(let M=1;M<W.length;M++)d(M===2?Cm:cn,9,M===2?5:1,(I,y)=>V(I,qn(W[M-1],W[M],y)));if(R===1)for(let M of[0,.42])x(cn,6,.017,I=>{let y=V(.053+M+I*.416,.118+.038*I);return y[0]+=.009,y});R<0&&(x(kf,6,.024,M=>{let I=V(.407+.186*M,.884);return I[0]-=.009,I}),u||x(Fr,7,.067,M=>{let I=V(.024+.952*M,.972);return I[0]-=.061,I}));let L=(M,I,y)=>{let D=B(M,I,R);return D[2]+=R*y,D},P=[0,u?.119:.075,u?.18:.233,u?.203:.255,.507,.56,.972,1];for(let M=1;M<P.length;M++){let I=M===1||M===7?Fr:M%2?cn:Cm;d(I,M%2?2:5,5,(y,D)=>B(qn(P[M-1],P[M],y),D,R))}for(let M of[.035,.955])x(Ai,15,.021,I=>L(qn(P[1],.977,I),M,.005));if(f){x(Wf,10,.036,M=>{let I=N(M,R*.845);return I[1]+=.033,I});for(let M of[.06,.5,.94]){let I=N(M,R*.845);g(cn,I[0],I[1]+.014,I[2],.102,.023,.025)}}for(let M of[P[3],.533,.96]){let I=B(M,0,R)[0],y=I<-n+p?5:1;if(d(cn,1,8-y,(X,Y,K,he)=>{let re=b(I+.008*(X-.5),y+he,R);return re[2]+=R*.005,re}),M===.96)continue;let D=I+.201,k=_(D)-.119;g(cn,D,k,(v(D)-.003)*R,.111,.027,.009),g(Ai,D,k+.009,(v(D)+.009)*R,.093,.017,.018)}let q=l-.279,F=r+.093;x(cn,3,.049,M=>[q-.025*M,r+.03+.059*M,R*(t-.124+.195*M)]),g(cn,q,F,R*(t+.08),.109,.063,.124),g(Fr,q+.017,F+.025,R*(t+.08),.098,.051,.115),g(Wf,q-.083,F+.013,R*(t+.08),.02,.042,.092)}return m()}function Im(){let{patch:i,oval:e,end:t}=Em(),n=(r,o,a,c,l)=>i(r,24,1,(h,f)=>[sr(yo*h)*qn(o,a,f),ir(yo*h)*qn(o,a,f),qn(c,l,f)]),s=[[.645,-.327],[.921,-.288],[1,-.214],[1,-.092],[.981,-.086],[.981,-.059],[1,-.053],[1,.048],[.981,.054],[.981,.081],[1,.087],[1,.214],[.928,.297],[.76,.341],[.648,.323]];i(Vv,24,s.length-1,(r,o,a,c)=>[sr(yo*r)*s[c][0],ir(yo*r)*s[c][0],s[c][1]]),n(Ai,.665,.582,.331,.342),n(Pa,.59,.586,.34,.17),n(Hf,0,.667,.17,.17),n(Pa,.182,.504,.204,.204);for(let r=0;r<5;r++){let o=yo*r/5;for(let a of Ba){let c=(l,h,f)=>{let u=.132+h*.481,d=o+(a*.269+.057*(2*l-1))*h+.089*(2*l-1);return[u*sr(d),u*ir(d),.372-.047*h+f]};i(Wf,1,3,(l,h)=>c(l,h,0));for(let l of[0,1])i(Pa,1,3,(h,f)=>c(l,f,-h*.067))}e(cn,.117*sr(o),.117*ir(o),.379,.024,.024,.017,4,3)}return n(Ai,.163,.163,.219,.376),n(Wf,.163,0,.376,.376),n(cn,.064,0,.381,.381),t()}var Bm=[16752647,2237747,9935258,8135460,3422270,16162828,1912884,14145491,2898251,11911107,15307523,14934231,3489099,5725795,1590864];function Hv(i){let e=new vl({side:fn,vertexColors:!0,clearcoat:1,clearcoatRoughness:.18});return e.customProgramCacheKey=()=>"automotive-"+Number(i),e.onBeforeCompile=t=>{t.vertexShader=`attribute vec4 coat;
  attribute vec3 enamel, motor;
  varying vec4 vCoat;
  varying vec3 vLamp;
  `+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
    vCoat=coat;vLamp=vec3(0.);
    if(coat.w==1.) vColor.rgb*=enamel;
    bool blink=motor.y*position.z>0.;
    if(coat.w==2.||coat.w==3.){
     float running=coat.w==2.?${i?"2.25":".086"}:0.;
     vLamp=vec3(1.,.019,.007)*(running*motor.z+motor.x*(coat.w==2.?2.3:1.7));
     if(blink&&coat.w==2.)vLamp=vec3(3.85,1.17,.03);
    }
    if(coat.w==4.&&blink)vLamp=vec3(4.2,1.27,.019);
    if(coat.w==5.)vLamp=vec3(1.,.959,.927)*motor.z*${i?"5.58":".69"};
  `),t.fragmentShader=`varying vec4 vCoat;varying vec3 vLamp;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
    float roughnessFactor=vCoat.x;
    #ifdef USE_ROUGHNESSMAP
      float paintGrain=texture2D(roughnessMap,vRoughnessMapUv).g/${(e.userData.coatMean??1).toFixed(5)};
      roughnessFactor=clamp(roughnessFactor*paintGrain,.045,1.);
    #endif
   `).replace("#include <metalnessmap_fragment>","float metalnessFactor=vCoat.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vLamp;").replace("#include <lights_physical_fragment>",lt.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = vCoat.z;"))},e}function Wv(i){let e=new ls({transparent:!0,depthWrite:!1,side:rs,polygonOffset:!0,polygonOffsetFactor:-.7,polygonOffsetUnits:-2});return e.customProgramCacheKey=()=>"car-pools-"+Number(i),e.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 motor;attribute vec4 dims;varying vec2 road;varying vec4 shape;varying vec3 lamps;varying vec2 carProjection;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    road=position.xz;shape=dims;lamps=motor;
    vec2 projected=vec2(1.47,-1.09)/${i?".57":"1.36"};
    carProjection=vec2(dot(instanceMatrix[0].xz,projected),dot(instanceMatrix[2].xz,projected))/dot(instanceMatrix[0].xz,instanceMatrix[0].xz);`),t.fragmentShader=`varying vec2 road;varying vec4 shape;varying vec3 lamps;varying vec2 carProjection;
   float sweptProfile(vec2 p,vec2 dim,vec2 d){
    vec2 q=abs(p)-dim-abs(d);
    vec2 norm=normalize(vec2(-d.y,d.x));
    float edge=abs(dot(p,norm))-dot(dim,abs(norm));
    float left=abs(p.x-p.y)-abs(d.x-d.y)-dim.x-dim.y+.215;
    float right=abs(p.x+p.y)-abs(d.x+d.y)-dim.x-dim.y+.215;
    return max(max(q.x,q.y),max(edge,.7071*max(left,right)));
   }
  `+t.fragmentShader.replace("#include <color_fragment>",`
    vec2 q=abs(road);
    vec2 b=q/shape.xy;
    float edge=length(pow(b,vec2(2.)));
    float body=.77*(1.-smoothstep(.62,1.318,edge))*(1.-smoothstep(.91,1.043,b.x));
    vec2 rubber=(q-shape.zw)/vec2(.386,.228);
    float contact=.91*exp(-dot(rubber,rubber));
    // Sweep each cross section analytically along the parallel sun rays.
    float bodyCast=sweptProfile(road-carProjection*.562,shape.xy-vec2(.073,.047),carProjection*.397);
    float topCast=sweptProfile(road+vec2(.349,0.)-carProjection*1.113,shape.xy-vec2(.985,.159),carProjection*.363);
    float projected=(1.-smoothstep(-.153,.213,min(bodyCast,topCast)))*${i?".165":".466"};
    diffuseColor=vec4(.002,.0025,.003,max(projected,max(contact,body)));
    if(lamps.z>.5){
     float ahead=road.x-shape.x,back=-road.x-shape.x;
     float wid=.44+.198*max(0.,ahead);
     vec2 offset=(road.y+vec2(-.537,.537))/wid;
     vec2 cones=exp(-offset*offset);
     float beam=(cones.x+cones.y)*smoothstep(.04,2.9,ahead)*(1.-smoothstep(3.,12.4,ahead));
     float small=exp(-pow(abs((q.y-.48)*1.27),2.))*smoothstep(.06,.74,back)*(1.-smoothstep(.6,3.1,back));
     ${i?`if(beam>.001)diffuseColor=mix(diffuseColor,vec4(.82,.83,.91,.15*beam),smoothstep(.01,.23,beam));
     if(small>.001)diffuseColor=mix(diffuseColor,vec4(.79,.029,.009,(.091+.132*lamps.x)*small),smoothstep(.01,.23,small));`:""}
    }
    if(diffuseColor.a<.002) discard;
   `)},e}function Fm(i,e,t=!1){let n=new On;if(n.name="Curbside",e===4||e===19)return n;let{PI:s}=Math,r=i.x/2,o=i.z/2,a=[1,-1],c=[],l=[],h=[0,0,0],f=[],u=15711+e*2341;function d(){return(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296}function g(P,q,F,M=!1,I=-.26){let y=c.length,D=(y*7+e*3+Math.floor(d()*2))%3,k=new Pe(Bm[(y*7+e*23+Math.floor(y/5)*2)%Bm.length]),X=.974+d()*.059,[Y,K,he,re]=oc[D],oe={j:y,x:P,z:q,yaw:F,roadY:I,scale:X,color:k,length:Y,width:K,axle:he*X,wheel:re*X,type:D,b:h[D]++,seed:d()*43,active:M};return c.push(oe),M||l.push(oe),oe}for(let P=-4;P<=4;P++)Math.abs(P)<2||Math.abs(P*7.4)<r*.49||d()>.25&&g(P*7.4,o+7.46,s);for(let P of a){if([5,6,7,11,12,13].includes(e)&&P<0)continue;let q=P>0?9:7,F=[];for(let y=0;y<q;y++)F.push(g(0,0,0,!0));let M=4.1+d()*2.1,I=22+e*9+P*7;f.push({drive(y,D,k){for(let X=0;X<q;X++){let Y=F[X],K=D*M,he=P*(94-(I+K+X*188/q+Y.seed*.14)%188);k(Y,he,o+(P>0?10.5:13.6),P>0?s:0,K/Y.wheel,0,0,0)}}})}let x=Hv(t);function m(P,q,F,M,I=!1){let y=new zs(q,F,M);return y.receiveShadow=!0,y.frustumCulled=!1,y.name=P,y.instanceMatrix.setUsage(so),I&&q.setAttribute("enamel",new Ws(new Float32Array(M*3),3)),q.setAttribute("motor",new Ws(new Float32Array(M*3),3).setUsage(so)),q.addEventListener("dispose",()=>y.dispose()),n.add(y),y}let p=h.map((P,q)=>P?m(["Sedans","Crossovers","Hatchbacks"][q],Rm(q),x,P,!0):null),A=c.filter(P=>P.color.r>.78&&P.color.b<.012),v;if(A.length){let P=new ii({color:16110225,roughness:.39,emissive:16761945,emissiveIntensity:t?1.54:0});v=m("Taxi medallions",new Ms(.338,.139,.652),P,A.length),A.forEach((q,F)=>q.taxi=F)}let _=m("Wheels",Im(),x,c.length*4,!0),w=new Ys(t?23:9.1,t?12:7).rotateX(-s/2).translate(t?4.84:0,.018,0);w.setAttribute("dims",new Ws(new Float32Array(4*c.length),4));let T=m("Tire shadows and driving lights",w,Wv(t),c.length);T.receiveShadow=!1,T.renderOrder=2,T.userData.skipAO=!0;for(let P of c){let{j:q,color:F,length:M,width:I,axle:y,scale:D,b:k,type:X}=P;p[X].geometry.attributes.enamel.setXYZ(k,F.r,F.g,F.b),w.attributes.dims.setXYZW(q,M,I,y/D,I-.073)}let C=new Le,E=new Le,b=new Le,S=new z;function B(P,q,F,M,I=0,y=0,D=0,k=0){let{j:X,b:Y,type:K,scale:he,active:re}=P,oe=p[K],[,,ie,fe]=oc[K];C.makeRotationY(M).scale(S.setScalar(he)).setPosition(q,P.roadY,F),oe.setMatrixAt(Y,C),T.setMatrixAt(X,C),P.taxi!=null&&v.setMatrixAt(P.taxi,E.makeTranslation(-.284,oc[K][5]+.058,0).premultiply(C)),oe.geometry.attributes.motor.setXYZ(Y,D,k,+re),w.attributes.motor.setXYZ(X,D,k,+re);let G=4*X;for(let $ of a)for(let te of a){let ee=$===1?y:0;E.makeRotationY(ee+(te<0?s:0)).setPosition($*ie,fe,te*(P.width-.077)),b.makeRotationZ(-te*I).scale(S.setScalar(fe)),_.setMatrixAt(G++,E.multiply(b).premultiply(C))}}for(let P of l)B(P,P.x,P.z,P.yaw);let N=0;function R(P){N+=P;for(let q of f)q.drive(P,N,B);for(let q of n.children)q.instanceMatrix.needsUpdate=!0,q.geometry.attributes.motor.needsUpdate=!0}R(0),n.userData.environment=P=>{x.envMap=P,x.envMapIntensity=t?.87:1.02,x.needsUpdate=!0};let V=new Le,W=new vr,L=new qi(new z(-r-18,-.27,-o-18),new z(r+18,1.56,o+18));return n.userData.step=(P,q)=>!n.visible||q&&(L.distanceToPoint(q.position)>240||(q.updateMatrixWorld(),W.setFromProjectionMatrix(V.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse)),!W.intersectsBox(L)))?!1:(R(Math.max(0,Math.min(.17,P))),!0),n}var{sin:xt,cos:Ln,sqrt:zv,PI:Da,abs:l1,min:Yv,max:Ua,atan2:Xv,acos:Pm}=Math,c1=2*Da,{lerp:Um,clamp:So,smoothstep:Mo}=$t,rr=[-1,1],wi=(i,e)=>new Pe(i).multiplyScalar(e),Rs=3482656,zf=11768147,Zv=2106155,Yf=15262417,Dm=[12088402,14787969,9131072,13470051,15646112,6897459,12353111,14130560],qm=[[9922376,Yf,3159617,Rs],[2371903,13420718,4537911,15130058],[6957113,1710623,2368819,2104093],[13748398,6107686,5069412,7492154],[2443587,14537916,3289911,13284760],[5525058,13019793,3425108,2301984],[4081236,Yf,2368812,2170401],[7754054,12891028,3223610,6044201],[3420729,9988172,4410201,2760992],[8409656,15459288,12891802,Rs],[4610148,15854040,2303014,11708821],[3225915,13415838,7364946,2433317]],Lm=[2169624,3548442,1512728,4335649,8872774,6971998,2826266,10517848];function Kv(){let i=[],e=0,t=0,n=32768,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Uint16Array(n*4),a=new Float32Array(n*4),c=new Uint32Array(n*6);function l(m,p){let A=new m.constructor(p);return A.set(m),A}function h(m,p,A,v=0){let _=new ta,w=m?.userData.origin;return _.position.set(p,A,v),_.userData.origin=_.position.clone(),m&&(m.add(_),_.position.sub(w)),_.userData.key=i.length,i.push(_),_}function f(m,p,A,v,_,w=_,T=!1){let C=e;C+m*(p+1)>n&&(n=Math.max(C+m*(p+1),2*n),s=l(s,3*n),r=l(r,3*n),o=l(o,4*n),a=l(a,4*n),c=l(c,6*n));let E=new Pe(A);for(let b=0;b<=p;b++)for(let S=0;S<m;S++){let[B,N,R,V=0,W=1]=v(S*c1/m,b/p,b),L=e*3,P=e++*4;if(s[L]=B,s[L+1]=N,s[L+2]=R,r[L]=E.r*W,r[L+1]=E.g*W,r[L+2]=E.b*W,o[P]=_.userData.key,o[P+1]=w.userData.key,a[P]=1-V,a[P+1]=V,b){let q=C+(b-1)*m+S,F=C+(b-1)*m+(S+1)%m;c[t++]=q,c[t++]=T?F+m:F,c[t++]=T?F:F+m,c[t++]=q,c[t++]=T?q+m:F+m,c[t++]=T?F+m:q+m}}}function u(m,p,A,v,_,w,T,C,E=8,b=5,S=0,B=0){f(E,b,p,(N,R)=>{let V=Da*(R-.5)*.983,W=Ln(V),L=w*W*xt(N),P=T*xt(V),q=C*W*Ln(N),F=P*Ln(B)-q*xt(B);return[A+L*Ln(S)-F*xt(S),v+F*Ln(S)+L*xt(S),_+q*Ln(B)+P*xt(B),0,.845+.155*xt(V)]},m)}function d(m,p,A,v,_=m,w=12,T=0){f(w,v.length-1,p,(C,E,b)=>{let[S,B,N,R=0,V=0,W=1,L=0]=v[b],P=xt(C*4+1.4*S)*.47+xt(S*57+C*2+.4)*.29+xt(125*S+xt(C)*2)*.21,q=1+T*P;return[A+L+B*xt(C)*q,S,N*Ln(C)*q+R,V,W*(1+T*1.55*P)]},m,_)}function g(m,p,A,v,_){let w=new z(...A),T=new z(...v),C=T.clone().sub(w).normalize(),E=C.clone().cross(new z(0,0,1));E.length()<.01&&E.copy(C).cross(new z(1,0,0)),E.normalize().multiplyScalar(_);let b=E.clone().cross(C);f(5,1,p,(S,B)=>w.clone().lerp(T,B).addScaledVector(E,xt(S)).addScaledVector(b,Ln(S)).toArray(),m,m,!0)}function x(){let m=new Mt;m.setIndex(new Yt(e<=65535?new Uint16Array(c.subarray(0,t)):c.subarray(0,t),1));for(let[v,_,w]of[["position",s,3],["color",r,3],["skinIndex",o,4],["skinWeight",a,4]])m.setAttribute(v,new Yt(_.subarray(0,e*w),w));m.computeVertexNormals();let p=new ol(i),A=new Yr(m,new ii({vertexColors:!0,roughness:.78,metalness:.018,side:fn}));A.name="Passersby",A.frustumCulled=!1,A.receiveShadow=!0;for(let v of i)v.parent||A.add(v);return A.bind(p),m.addEventListener("dispose",()=>p.dispose()),A}return{bone:h,grid:f,oval:u,loft:d,seam:g,end:x}}function Jv(i,e,t){let{grid:n,oval:s,loft:r,seam:o}=i,{tone:a,hair:c,fem:l,style:h,eyewear:f,age:u}=t,d=wi(a,.54),g=wi(c,.38),x=l?10047302:wi(a,.644),m=.038,p=l?.96:1.024,A=[[1.532,.016,.022,.069,.52],[1.541,.038,.046,.048,.66],[1.56,.057,.072,.024,.81],[1.584,.067,.086,.011,.95],[1.604,.073,.091,.004,.91],[1.619,.077,.093,.001,.96],[1.634,.079,.094,.002,1],[1.651,.078,.096,.003,.92],[1.669,.078,.099,.003,1],[1.689,.081,.099,.002,1],[1.718,.079,.096,-.002,1],[1.747,.069,.081,-.003,1],[1.764,.047,.052,-.005,.94],[1.772,.022,.023,-.005,.93],[1.773,.002,.003,-.005,1]];n(22,A.length-1,a,(w,T,C)=>{let[E,b,S,B,N]=A[C],R=xt(w)*b*p,V=Ln(w)*S+m+B;if(Ln(w)>.45){let W=Math.exp(-((l1(R)-.031)**2)/192e-6-(E-1.65)**2/137e-6);V-=.009*W,N*=1-.247*W,!l&&C<=2&&h%2===1&&(N*=.64)}return[R,E,V,0,N]},e),r(e,a,0,[[1.602,.007,.004,.137,0,.6],[1.61,.012,.013,.145,0,.7],[1.618,.012,.011,.151],[1.628,.008,.011,.147],[1.652,.007,.008,.137],[1.672,.009,.006,.131]],e,8),s(e,x,0,1.582,.135,.02,.0046,.004,9,4),s(e,wi(x,1.29),0,1.577,.135,.018,.0035,.004,9,4);for(let w of rr){s(e,a,.012*w,1.611,.144,.006,.005,.007,6,4),s(e,a,.077*w,1.624,.027,.009,.028,.014,8,5,-.116*w),s(e,d,.084*w,1.629,.028,.003,.014,.009,6,4),l&&h%3!==1&&s(e,zf,.082*w,1.597,.033,.004,.008,.004,6,4);let T=w*.031;s(e,d,T,1.648,.123,.017,.007,.006,8,4,0,0),s(e,14665646,T,1.649,.126,.015,.004,.005,8,4),s(e,2497559,T,1.649,.131,.005,.005,.0021,6,4),o(e,g,[w*.019,1.653,.132],[w*.047,1.654,.122],.0015),o(e,wi(c,.69),[w*.013,1.667,.141],[w*.039,1.673,.131],.003),o(e,wi(c,.69),[w*.039,1.673,.131],[w*.059,1.666,.111],.0023),f&&(s(e,1974307,T*1.14,1.648,.144,.035,.022,.0063,10,5),s(e,3095104,T*1.14,1.649,.146,.031,.018,.0051,10,5),o(e,g,[w*.068,1.656,.144],[w*.081,1.648,.033],.003))}f&&o(e,g,[-.02,1.652,.145],[.02,1.652,.145],.003);let v=l&&h%3!==1,_=h%3===1;if(n(24,11,c,(w,T)=>{let C=Ln(w),E=xt(w),b=Um(v?1.499:1.571,_?1.721:1.704,Mo(C,-.33,.607))-.007*xt(3*w)+.017*xt(w)*xt(w),S=Um(b,1.797,T),B=Ua(0,(S-1.689)/.108),N=zv(Ua(1e-4,1-B*B))*(1.036+.023*xt(w*9+T*2)+.022*xt(6*w-T*4))*(v?1:1-.191*(1-Mo(S,1.55,1.643))*(1-Mo(C,-.53,.24)));return[.091*E*N*p+.004*T,S,m-.004+N*.113*C,0,.78+.19*T+.081*Ln(w*10+T*2)]},e),v)for(let w of rr)for(let T=0;T<4;T++){let C=1.33+T*.458;s(e,wi(c,.86+.097*T),w*.077*xt(C),1.571-T*.012,m+.084*Ln(C)-.021,.027,.146,.035,7,6,w*.066,.206)}else l?s(e,c,0,1.691,-.072,.054,.059,.053,12,7):h%3===0?s(e,c,-.009,1.736,.076,.081,.044,.063,11,6,.125):u<.2&&s(e,wi(c,1.27),0,1.757,.014,.087,.052,.103,11,6)}function jv(i,e,t){let{bone:n,oval:s,loft:r,seam:o}=i,{style:a,idle:c}=t,[l,h,f,u]=qm[a%qm.length],d=t.fem,g=e(),x=Dm[Math.floor(e()*Dm.length)],m=Lm[Math.floor(e()*Lm.length)],p=(d?.896:.963)+e()*.092,A=a%3!==0,v=a%4===1,_=!t.dusk&&e()<.33,w=n(null,0,0),T=n(w,0,.923),C=n(T,0,1.074),E=n(C,0,1.517,.019),b=[],S=[],B=d?.166:.192,N=d?.097:.094,R=d?.908:1.008;Jv(i,E,{tone:x,hair:m,fem:d,style:a,eyewear:_,age:g}),r(C,x,0,[[1.414,.068,.064,.013,0,.52],[1.485,.055,.061,.013],[1.546,.049,.058,.021,.61,.69],[1.589,.053,.056,.022,1,.44]],E);let V=A?.894:.946;if(r(T,f,0,[[.807,.092,.067,-.017,0,.44],[.856,.162,.11,-.022,0,.71],[.94,.17,.113,-.02,0,.78],[1.028,.142,.102,-.012,0,.48]],T,13,.045),r(T,l,0,[[V,.205,.141,-.009,0,.6],[V+.015,.21,.144,-.008,0,.78],[.985,.198,.135,-.009,.06],[1.05,.179*R,.129,-.01,.22,.8],[1.079,.182*R,.121,-.014,.48],[1.149,.162*R,.115,-.013,.81],[1.253,.184*R,.127,0,1],[1.337,.202*R,.136,.009,1],[1.398,.207*R,.123,.002,1],[1.443,.211*R,.097,-.003,1],[1.477,.133*R,.083,.008,1],[1.503,.064,.071,.014,1,.81],[1.488,.038,.051,.018,1,.51]],C,16,.041),A){r(C,h,0,[[1.106,.011,.014,.104],[1.214,.034,.025,.109],[1.331,.067,.032,.119],[1.412,.073,.021,.114],[1.487,.046,.026,.073]],C,10),o(C,wi(l,.716),[0,1.106,.113],[0,.871,.131],.004);for(let W of rr)o(C,wi(l,1.18),[W*.011,1.136,.123],[W*.089,1.387,.137],.015),o(C,wi(l,.84),[W*.089,1.387,.137],[W*.061,1.478,.089],.019),o(T,wi(l,.54),[W*.083,1.001,.095],[W*.141,1.063,.06],.005);for(let W=0;W<3;W++)s(T,zf,.012,.941+W*.065,.127,.006,.006,.005,6,3)}else r(C,wi(l,.64),0,[[1.464,.093,.083,.008],[1.494,.093,.085,.012],[1.508,.069,.066,.013]],C);if(v){s(C,Rs,0,1.23,-.163,.151,.224,.101,12,8),s(C,wi(Rs,1.49),0,1.169,-.231,.136,.107,.058,10,6);for(let W of rr){let L=W*.121;o(C,Rs,[L,1.068,-.165],[L,1.484,-.053],.023),o(C,Rs,[L,1.484,-.055],[L,1.438,.093],.022),o(C,Rs,[L,1.438,.093],[L,1.304,.132],.021),o(C,Rs,[L,1.304,.132],[L*1.3,1.124,-.066],.019)}}if(d&&a%2===0){let W=a===2?12624514:10570810;r(C,W,0,[[1.4,.104,.101,.034,0,.65],[1.453,.109,.106,.027],[1.481,.102,.108,.021,0,.82],[1.521,.082,.088,.011]],C,14,.079),s(C,W,.061,1.324,.14,.041,.159,.022,7,5,-.37,.082)}for(let W of rr){let L=N*W,P=B*W,q=n(T,L,.923),F=n(q,L,.493),M=n(F,L,.075),I=n(C,P,1.408),y=n(I,P,1.122),D=n(y,P,.864);if(b.push({upper:I,elbow:y,hand:D,s:W}),S.push({thigh:q,knee:F,foot:M,s:W}),r(F,f,L,[[.092,.047,.048,-.003,0,.61],[.113,.063,.066,-.006],[.135,.069,.063,-.01,0,.76],[.147,.062,.064,-.004],[.197,.061,.059,-.009],[.332,.078*R,.086,-.022],[.414,.074*R,.067,-.013,0,.83],[.476,.073*R,.077,.004,.3],[.503,.072*R,.082,.006,.591],[.553,.078*R,.077,.003,.922],[.681,.087*R,.093,.005,1],[.805,.097*R,.106,.001,1,.929],[.878,.094*R,.114,-.014,1,.81],[.94,.074,.089,-.017,1,.61]],q,12,.075),r(M,u,L,[[.018,.059,.136,.056,0,.45],[.047,.061,.142,.056],[.067,.061,.134,.057],[.082,.053,.084,.012],[.111,.047,.062,-.005],[.136,.046,.049,-.009,0,.61]],M,12),r(M,u===Yf?Yf:Zv,L,[[.001,.058,.134,.056,0,.4],[.016,.062,.145,.056],[.024,.061,.144,.056]],M,12),a%2===1)for(let k=0;k<3;k++)o(M,h,[L-.028,.109-.008*k,.058+k*.016],[L+.028,.109-.008*k,.058+k*.016],.0024);r(y,l,P,[[.855,.038,.041,0,0,.55],[.868,.048,.052],[.904,.047,.051,0,0,.7],[.929,.052,.055],[1.014,.058,.064,-.005],[1.085,.056,.063,-.003,.093,.81],[1.122,.059,.066,-.002,.481],[1.169,.061,.066,0,.872],[1.266,.072*R,.079,.002,1],[1.371,.074*R,.085,0,1],[1.422,.069*R,.081,0,1],[1.455,.046,.06,0,1],[1.466,.016,.023,0,1]],I,10,.073),r(D,x,P,[[.761,.023,.039],[.802,.026,.041],[.852,.027,.031],[.893,.031,.034]],D,8);for(let k=0;k<4;k++)s(D,x,P-.013*W,.745-(k===1||k===2?.006:0),-.029+.018*k,.012,.044,.011,5,4,-W*.26);if(s(D,x,P-.014*W,.802,.038,.014,.044,.014,6,4,W*.29,-.51),a%3===1&&W<0&&r(D,zf,P,[[.839,.033,.039],[.857,.033,.039]],D,8),W===1&&a%4===2){s(D,Rs,P+.037,.496,.014,.064,.143,.172,11,7);for(let k of rr)o(D,Rs,[P+.036,.595,.121*k],[P,.753,0],.009);s(D,zf,P+.102,.534,.021,.005,.011,.027,6,4)}}return{root:w,hips:T,back:C,head:E,arms:b,legs:S,scale:p,slot:t}}function Nm(i,e,t){function s(r,o){return[154/2-((r-i+1.45+154/2)%154+154)%154,e+t,-Da*.5+(o<0?Da:0)]}return{L:154,path:s}}function Qv(i,e){let t=new Ys(1,1).rotateX(-Da/2),n=new ls({color:591880,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});n.onBeforeCompile=l=>{l.vertexShader=`varying vec2 contact;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=position.xz*2.;`),l.fragmentShader=`varying vec2 contact;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   diffuseColor.a*=${e?".38":".49"}*(1.-smoothstep(.0,1.,dot(contact,contact)));`)},n.customProgramCacheKey=()=>"shoeprints"+Number(e);let s=new Le,r=new z,o=new zs(t,n,i*3);o.name="Footfall",o.frustumCulled=!1,o.renderOrder=2,o.userData.skipAO=!0,t.addEventListener("dispose",()=>o.dispose());function a(l,h,f,u,d,g,x){s.makeRotationY(d).scale(r.set(g,1,x)).setPosition(h,f,u),o.setMatrixAt(l,s)}function c(l,h,f,u,d,g,x){let m=Ln(d),p=xt(d);for(let v=0;v<2;v++){let{x:_,z:w,h:T}=x[v],C=g*So(1-T*3.51,.21,1);a(3*l+v,h+g*(_*m+p*w),f+.009,u+g*(w*m-p*_),d,.29*C,.612*C)}let A=e?.214:.716;a(3*l+2,h+g*A*.72,f+.008,u-g*A*.53,-.93,.785*g,(1.13+2.19*A)*g)}return{o,feet:c}}function $v(i,e,t,n){let{root:s,hips:r,back:o,head:a,arms:c,legs:l,scale:h,slot:f}=i,{idle:u,phase:d,pace:g,dir:x}=f,m=e+d*7,p=u?0:g*e,[A,v,_]=u?[f.x,f.z,f.angle]:f.route.path(f.start+x*p,x);s.position.set(A,f.y,v),s.rotation.y=_,s.scale.setScalar(h);let w=.626+.039*xt(d*11),T=(d+p/(2*w*h))%1,C=c1*T,E=xt(m*1.648);r.position.y=u?.917+.0012*E:.902-.0195*Ln(C*2),r.position.x=u?.024*xt(m*.57):.022*xt(C),o.rotation.z=u?.025*xt(m*.57):-.029*xt(C),o.rotation.y=u?.086*xt(m*.998):-.082*Ln(C),o.rotation.x=.032+.008*E,a.rotation.y=.18*xt(m*.817)+.076*Ln(m*1.9)+.045*Ln(C),a.rotation.x=.028+.048*xt(m*1.043)+.018*xt(C*2);let b=[];for(let S=0;S<2;S++){let{s:B,thigh:N,knee:R,foot:V}=l[S],{upper:W,elbow:L,hand:P}=c[S],q=(T+S*.5)%1,F,M=0,I=0;if(u)F=B*(.044+.023*xt(d*4));else{let fe=(q-.59)/.41000000000000003,G=Mo(q,.396,.59);F=w*(.478-2*q),I=.794*G-.12*(1-Mo(q,0,.087)),M=.121*G+.009*(1-Mo(q,0,.067)),q>.59&&(F+=2*w*fe*fe*(3-2*fe),I=.794-.914*Mo(fe,.113,.894),M=.121*(1-fe)+.064*xt(Da*fe)+.009*fe)}let y=r.position.y-.075-M,D=So(Math.hypot(y,F),.15,.84799),k=.43,X=.418,Y=Xv(F,y)+Pm(So((k*k+D*D-X*X)/(2*k*D),-1,1)),K=Pm(So((D*D-k*k-X*X)/(2*k*X),-1,1));N.rotation.x=-Y,R.rotation.x=K,V.rotation.x=I+Y-K,N.rotation.z=B*(u?.038:-.021)-r.position.x*.919,V.rotation.y=B*.068,b.push({x:B*(u?.129:.079),z:F+.049,h:M});let he=f.style%4===2&&B>0,re=u?.056*xt(m*1.091+B):.326*Ln(c1*q-.31);if(W.rotation.x=he?.084+.34*re:.118+re,W.rotation.z=B*(he?.202:.116+.026*xt(m*1.387+B)),L.rotation.x=he?-.133:-.257-.153*Ua(0,-re*3),u&&!he&&(f.style+S)%3===1){let oe=.5+.5*xt(m*1.6+S);W.rotation.x=-.144*oe,L.rotation.x=-.78-.607*oe,L.rotation.y=-B*.639}P.rotation.x=.088*xt(C+B)}t.feet(n,A,f.y,v,_,h,b)}function Om(i,e,t=!1){let n=new On;n.name="Sidewalk",n.userData.step=()=>!1;let s=i.x*.5,r=i.z*.5,o=e===3?14:e===11?20.54:e===9?6:0,a=[1,2,3,4,5,10,11,16,17,19,20].includes(e),c=31261+e*1287,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,h=Kv(),f=[];function u(v){let _=f.length;f.push(jv(h,l,{style:(e*7+_*5)%12,fem:(e+_)%2===1,dusk:t,y:-.004,phase:l(),...v}))}function d(v,_,w){for(let T of rr)u({idle:!0,x:v+.561*T,z:_+.11*T,y:w,angle:-T*1.798+.19*l()})}let g=So(o+4.31,-s+2,s-1.88);if(d(g,r+.798,-.004),a&&d(So(o-4.19,-s+2,s-2),r+.826,-.004),s>13&&d(-s*.43,r+20.103,e===4||e===19?0:-.049),e===3&&(d(25.76,r+3.31,0),d(11.64,r+3.61,0),d(-3.63,r+3.51,0)),e===4||e===19){d(-6.23,r+10.92,0),d(10.1,r+7.08,0);for(let v of rr){let _=Nm(s,r,v>0?6.23:14.36);for(let w=0;w<3;w++)u({route:_,dir:v,start:s-1.45+v*(w*9.34-9.12),pace:1.4-.069*w})}}for(let v of rr){let _=Nm(s,r,v>0?1.779:2.589),w=v>0?1.167+.08*l():1.287+.131*l(),T=e===3?11:a?8:6;for(let C=0;C<T;C++){let E=C===0?s-1.45-So(o+v*(a?4.11:3.64),-s+2.5,s-2.5):s-1.45-o+_.L*((C+.32*(l()-.5))/T);u({route:_,dir:v,start:E,pace:w,fem:(e+C+ +(v>0))%2===1})}}let x=h.end(),m=Qv(f.length,t);n.add(x,m.o);let p=0;function A(){for(let v=0;v<f.length;v++)$v(f[v],p,m,v);m.o.instanceMatrix.needsUpdate=!0}return A(),n.userData.step=(v,_)=>{if(!n.visible||v<=0)return!1;if(_){let{x:w,y:T,z:C}=_.position;if(Math.hypot(Ua(0,l1(w)-s-23),Ua(0,T-2),Ua(0,l1(C)-r-23))>181)return!1}return p+=Yv(.17,v),A(),!0},n}var mM=Math.PI*2,{sin:gM,cos:xM,max:vM,min:_M}=Math,e8=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t8="#c4c7c3";var $i="#26313a",h1="#b5a596",n8="#726e69";function Vm(i,e,t=1){for(let n of i.children){let s=n.material,r=s.name;r.includes("neon")&&(s.emissiveIntensity=e?2.42*t:.1),r.includes("glass")&&(s.roughness=.22,s.metalness=.48,(r==="warmglass"||r==="lightglass")&&(s.emissive.set(r==="warmglass"?16758381:11525887),s.emissiveIntensity=e?.68:.062))}return i}function i8(i,e,t,n,s,r){let o=i.box,a=i.cyl,c=i.beam;a(e,3.96,t,.076,.133,7.92,$i,12);for(let[u,d,g]of[[.35,.24,.71],[.74,.18,.11],[.87,.15,.14],[2.62,.12,.08],[7.63,.12,.18],[7.91,.17,.087]])a(e,u,t,d,d*1.06,g,$i,12);for(let u=0;u<8;u++){let d=u*.786;c([e,.22+u*.95,t],[e,.32+u*.95,t],.253-u*.011,.252-u*.011,"#37434b")}let l=[e,7.61,t];for(let u=1;u<=10;u++){let d=[e,7.61+.77*Math.sin(u*.208),t+3.51*(1-Math.cos(u*.157))];c(l,d,.092,.13,"#4c5053"),l=d}if(c([e,7.03,t],[e,8.31,t+2],.065,.081,$i),o(e,8.26,t+3.61,.49,.27,1.29,"#626d6c"),o(e,8.116,t+3.67,.425,.047,1.06,"neon#ffe8bd"),!r)return;let h=n.length*.133+.59;o(e,4.72,t+.095,h,.429,.069,"#dee5d8"),o(e,4.72,t+.138,h-.042,.388,.054,"#144037"),i.text(n,e,4.72,t+.179,h-.193,.235,"#e5e7cb"),o(e,4.083,t+.13,1.082,.363,.053,"#e9ede5"),o(e,4.083,t+.166,1.002,.275,.052,"#262626"),i.text("ONE WAY",e,4.083,t+.212,.869,.163,"#eeeeee");let f=e+s*.456;o(f,5.85,t+.074,.376,1.24,.312,"#ad6c1b"),o(f,5.85,t+.228,.338,1.208,.059,$i),c([e,5.62,t],[f,5.62,t],.086,.155,$i);for(let u=-1;u<2;u++){let d=5.85+u*.387;a(f,d,t+.27,.153,.147,.081,$i,16,Math.PI/2),a(f,d,t+.329,.12,.122,.04,u<0?"neon#49ffc4":u?"#5a221f":"#54381a",16,Math.PI/2),o(f,d+.153,t+.372,.304,.057,.205,$i)}o(f,2.92,t,.57,.638,.298,"#a16d28"),o(f,2.92,t+.154,.514,.576,.058,"#141922");for(let u of[-2,-1,0,1])o(f+.06*u,2.98+.027*Math.cos(u),t+.2,.048,.28,.042,"neon#ffa252");o(f-.022,2.867,t+.201,.254,.137,.034,"neon#ff942e")}function s8(i,e,t){let n=i.cyl,s="#7c2820";n(e,.362,t,.143,.179,.723,$i,12);for(let r of[.082,.178,.609,.78])n(e,r,t,.204,.211,.056,s,12);n(e,.849,t,.073,.18,.17,"#aba9a0",12),n(e,.938,t,.047,.059,.098,$i,6),n(e,.466,t,.085,.089,.512,$i,12,0,Math.PI/2),n(e,.462,t+.156,.112,.114,.238,s,12,Math.PI/2)}function Gm(i,e){let{id:t,w:n,d:s,h:r}=i,o=new On,a=Ql(),c=Ql(!0),l=a.box,h=a.cyl,f=s/2,u=n/2,d=t===4||t===19,g=[5,17,18,19,20].includes(t),x=e8(967*t+7),m=new On,p=wm(x);l(0,-1.01,0,8390,.557,8390,"#292933"),l(0,-.449,0,295,.38,245+s,n8),l(0,-.1375,0,264,.275,s+12.24,h1),l(0,-.1425,f+23.12,271,.238,9.4,h1),d&&l(0,-.138,f+26,262,.274,44,h1),g&&l(0,-.162,f+102,335,.264,154,"#364231");for(let C=-55;C<=55;C++)if(l(C*2.37,.003,f+3.024,.011,.006,6.13,"#72665f"),l(C*2.37,-.105,f+6.118,2.345,.225,.206,"#a29e8e"),l(C*2.37,-.111,f+18.43,2.335,.169,.162,"#96958b"),!d)for(let E of[9.039,12.127,15.275])l(C*2.37,-.249,f+E,1.287,.012,.091,E===12.127?"#e2be7e":"#cbc9bf");for(let C of[1.55,3.27,4.84,5.92])l(0,.003,f+C,263,.006,.012,"#7d7168");for(let C of[-1,1]){let E=u+(C===1&&t===3?63:10+3*x());for(let b=0;b<3;b++){let S=18+Math.floor(x()*7),B=g?17+x()*14:24+x()*26;i1(c,C*(E+S/2),f-.51-x()*2.1,S,B,73+t*18+C*6+b),E+=S+.48}for(let b=0;b<3;b++){let S=C*(13.3+b*25.1);c.group(S,0,-f-18,0,()=>i1(c,0,0,24.9,18+16*x(),t*327+b+C*7))}if(!d){for(let b=0;b<11;b++)l(C*(u+5.1),-.242,f+6.67+b*1.07,3.62,.011,.51,"#e6ddcb");l(C*(u+2.12),-.244,f+12.24,.267,.018,11.61,"#e6ddcb")}for(let b=0;b<4;b++){let S=C*(u+(t===3&&C===1?23:2.1)+b*23.11);if(i8(a,S,f+5.38,i.avenue,C,b===0),s8(a,S+C*3.31,f+5.48),b>0||g){let B=S+C*11.6;p.tree(B,f+4.92,5.9+4*x(),.03,b>1),l(B,.026,f+4.94,1.72,.065,1.42,$i);for(let N=-4;N<=4;N++)l(B+N*.163,.068,f+4.93,.057,.024,1.29,"#48525a")}if(g)for(let B=0;B<4;B++)p.tree(C*(13+b*21+x()*22),f+27+B*12,6+10*x(),-.01,!0)}if(g||d)for(let b=0;b<7;b++){let S=C*(u*.53+b*3);l(S,.404,f+4.47,2.82,.809,.961,"#85705a"),p.hedge(S,f+4.46,.792,2.62,.839,.78,12)}}if(t===4){for(let C=0;C<=26;C++)l(0,.003,f+2.14*C,150,.005,.029,"#6e665f");for(let C of[-1,1])for(let E=0;E<8;E++){let b=C*15,S=f+10+E*4.85;h(b,2.78,S,.047,.079,5.5,t8,9),h(b,.23,S,.133,.195,.49,$i,10),l(b+C*.618,4.8,S,1.162,.663,.034,["#8f4429","#253f82","#ad8063","#bf3333"][E%4]),a.ball(b,5.61,S,.119,.119,.119,"gold")}}bm(a,i,e),p.out(m);let A=Vm(a.end(),e,.654),v=Vm(c.end(),e,.38);Tm(v,e);let _=new z(n,r,s),w=Fm(_,t,e),T=Om(_,t,e);return o.add(A,v,m,w,T),{group:o,people:T,traffic:w}}function km(i,e){let t=new At({side:Xn,fog:!1,depthWrite:!1,uniforms:{dark:{value:i?1:0},twilight:{value:e?1:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.)).xyww;}",fragmentShader:`varying vec3 ray;
 uniform float dark,twilight;
 float hash(vec2 v){vec3 a=fract(v.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float value(vec2 uv){
  vec2 a=floor(uv),f=smoothstep(vec2(0.),vec2(1.),fract(uv));
  return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
 }
 void main(){
  vec3 v=normalize(ray),moon=normalize(vec3(-.44,.269,-1.));
  float h=max(.0,v.y),a=dot(moon,v);
  float horizon=exp(-h*7.2);
  vec3 top=mix(vec3(.052,.216,.517),mix(vec3(.0018,.004,.012),vec3(.012,.045,.171),twilight),dark);
  vec3 rim=mix(vec3(1.,.90,.746),mix(vec3(.025,.045,.085),vec3(.631,.218,.183),twilight),dark);
  vec3 sky=mix(top,rim,horizon)+vec3(.036,.014,.002)*exp(-abs(v.y)*37.)*dark+vec3(.015,.04,.095)*pow(max(0.,a),6.)*(1.-horizon)*.644;
  vec2 q=(v.xz+.41)/(.08+h);
  float amp=.5,n=0.;
  for(int i=0;i<6;i++){n+=amp*value(q);amp*=.52;q=mat2(1.814,.879,-.879,1.814)*q;}
  float cloud=smoothstep(.39,.81,n)*smoothstep(0.,.16,h);
  sky=mix(sky,mix(vec3(1.4),vec3(.022,.037,.070),dark),cloud*.43);
  vec2 stars=v.xy*1100.;
  float dotstar=pow(hash(floor(stars)),153.)*(1.-smoothstep(.024,.25,length(fract(stars)-.5)));
  sky+=vec3(.41,.58,.79)*dotstar*dark*(1.-twilight)*smoothstep(.046,.25,h)*(1.-cloud);
  if(v.y<0.){
    vec2 skyPlane=v.xz/(-v.y+.016);
    vec2 lb=skyPlane*153.;
    float ground=value(skyPlane*3.81);
    float stripe=pow(max(0.,cos(skyPlane.x*53.4)),18.);
    float fire=pow(hash(floor(lb)),18.)*smoothstep(.3,.86,ground);
    vec3 city=vec3(.023,.035,.064)+vec3(.72,.43,.18)*(.047*stripe+.65*fire+.021*ground);
    sky=mix(sky,city,dark*(1.-twilight)*smoothstep(0.,.076,-v.y));
  }
  sky+=vec3(.36,.45,.71)*(.14*pow(max(0.,a),85.)+1.68*smoothstep(.99996,.999976,a))*(1.-.78*cloud);
  gl_FragColor=vec4(sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),n=new Xt(new jr(4370,48,24),t);return n.renderOrder=-10,n.userData.skipAO=!0,n.name="Horizon",n}var Xf;function r8(i){if(Xf)return Xf;let e=1024,t=2048,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d",{alpha:!1});s.setTransform(1/12,0,0,1/12,512,1024);for(let[a,c]of[[i.land,"#ff0000"],[i.parks,"#ffff00"]]){s.beginPath();for(let l of a){s.moveTo(l[0],l[1]);for(let h=2;h<l.length;h+=2)s.lineTo(l[h],l[h+1]);s.closePath()}s.fillStyle=c,s.fill("evenodd")}let r=s.getImageData(0,0,e,t).data,o=new Xr(n);return o.flipY=!1,o.generateMipmaps=!1,o.minFilter=Dt,Xf={texture:o,buildable:(a,c)=>{if(a<-4910||a>6020||c<-11700||c>11700)return!0;let l=4*(Math.floor(c/12+1024)*e+Math.floor(a/12+512));return r[l]>127&&r[l+1]<115}},Xf}function Hm(i,e,t){let n=r8(e),s=[],r=[],o=[],a=[],c=[],l=[],h=i.angle*Math.PI/180,f=Math.cos(h),u=Math.sin(h),d=i.d/2,g=i.w/2,x=(R,V)=>[(R-i.x)*f-(V-i.z)*u,(R-i.x)*u+(V-i.z)*f],m=0,p=0,A=0,v=0;function _(R,V,W,L,P,q,F=0,M=0){c.push(m,p,A,v),s.push(R,V,W),r.push(L,P,q),o.push(F,M)}let w=R=>a.push(R,R+1,R+2,R,R+2,R+3);function T(R,V,W,L,P,q){let[F,M]=R,[I,y]=V,D=Math.hypot(F-I,M-y);if(D<.15)return;let k=P*(M-y)/D*.5,X=P*(I-F)/D*.5,Y=s.length/3;_(F+k,L,M+X,q,W,1,0,0),_(F-k,L,M-X,q,W,1,0,1),_(I-k,L,y-X,q,W,1,D,1),_(I+k,L,y+X,q,W,1,D,0),w(Y)}let C=s.length/3;for(let[R,V]of[[-4350,-4350],[4350,-4350],[4350,4350],[-4350,4350]])_(R,-.59,V,0,4,1,R,V);w(C);for(let R of e?.roads||[]){let V=R[0];for(let W=1;W<R.length-2;W+=2){let L=x(R[W],R[W+1]),P=x(R[W+2],R[W+3]);Math.hypot(...L)>2600||Math.hypot(...L)<g*.81||T(L,P,2,-.53,V===3?14:V===2?11:7.7,Math.abs(L[0])%1)}}for(let R of e?.lots||[]){let K=function(re,oe,ie,fe=1){let G=P.map(ee=>new ue(F+(ee.x-F)*ie,M+(ee.y-M)*ie)),$=vs.triangulateShape(G,[]),te=s.length/3;for(let ee of G)_(ee.x,oe,ee.y,D,0,1,ee.x,ee.y);for(let ee of $)a.push(te+ee[0],te+ee[1],te+ee[2]);for(let ee=0;ee<G.length;ee++){let se=G[ee],me=G[(ee+1)%G.length],ge=s.length/3,ve=se.distanceTo(me),Ue=Math.max(1,Math.round(ve/(D<.43?2.18:3.02))),ke=Math.max(1,Math.round((oe-re)/3.48)),H=.39+.61*Math.abs(me.y-se.y)/(ve||1);_(se.x,re,se.y,D,fe,H,0,0),_(se.x,oe,se.y,D,fe,H,0,ke),_(me.x,oe,me.y,D,fe,H,Ue,ke),_(me.x,re,me.y,D,fe,H,Ue,0),w(ge)}},[V,W]=x(R[1],R[2]),L=Math.hypot(V,W);if(L>2860||R[0]<19&&L>737||R[0]<39&&L>1540||R[0]<66&&L>2290)continue;let P=[],q=!1,F=0,M=0;for(let re=1;re<R.length;re+=2){let[oe,ie]=x(R[re],R[re+1]);Math.abs(oe)<g+39&&Math.abs(ie)<d+25&&(q=!0),i.id===3&&ie>d-24&&ie<155&&oe>-4&&oe<159&&(q=!0),ie>d-1&&ie<d+Math.max(84,i.w*1.25)&&Math.abs(oe)<Math.max(30,g*1.08)&&(q=!0),P.push(new ue(oe,ie)),F+=oe,M+=ie}let I=P.length;if(q||I<3)continue;F/=I,M/=I;let y=R[0],D=Math.abs((R[1]*103+R[2]*197)%1543)/1543;M>d&&M<i.h*2.45+d&&Math.abs(F)<g*.91+M*.414&&(y=Math.min(y,6+.132*M+Math.abs(F)*.22)),m=F,p=M,v=y+6,A=P.reduce((re,oe)=>Math.max(re,Math.hypot(oe.x-F,oe.y-M)),0);let k=y>88,X=L<658,Y=y>161,he=k&&D<.65;if(he?(K(-.55,y*.35,1),K(y*.35,y*.72,.83),K(y*.72,y,.69)):K(-.55,y,1),X||Y){let re=he?.69:1;if(y>12&&L<548&&K(y-.67,y+.25,re*1.014,3),y>19&&(K(y+.23,y+1.19+D*2.7,.226,3),D>.49&&K(y+1.16+D*2.7,y+1.38+D*2.7,.24,3)),Y&&D>.58&&(K(y+2.5,y+7.45,.154,3),K(y+7,y+21.5,.013,3),(M<0||Math.abs(F)>g+M*.5)&&l.push(F,y+21.5,M)),y>11&&L<435&&A>13){let oe=P,ie=P[1].clone().sub(P[0]).normalize(),fe=new ue(-ie.y,ie.x);for(let G=0;G<(A>24?3:1);G++){let $=A*.265*re,te=(G-1)*2.57;P=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([ee,se])=>new ue(F,M).addScaledVector(ie,$+ee*1.67).addScaledVector(fe,te+se*.93)),K(y,y+1.21,.999,3)}P=oe}}}A=0;let E=78581,b=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;for(let R=0;R<5350;R++){let V=Math.PI*2*b(),W=1090+b()*3060,L=Math.cos(V)*W,P=Math.sin(V)*W;if(!n.buildable(i.x+f*L+u*P,i.z-u*L+f*P))continue;let q=27+b()*87,F=9+Math.pow(b(),3)*(W<2300?75:131),M=b(),I=s.length/3;for(let[y,D,k,X]of[[-q/2,-3,0,0],[-q/2,F,0,1],[q/2,F,1,1],[q/2,-3,1,0]])_(L-y*Math.sin(V),D,P+y*Math.cos(V),M,1,.56,k*Math.floor(q/2.85),X*Math.floor(F/3.51));w(I)}let S=new Mt;S.setAttribute("lot",new vt(c,4)),S.setAttribute("position",new vt(s,3)),S.setAttribute("room",new vt(r,3)),S.setAttribute("uv",new vt(o,2)),S.setIndex(a);let B=new At({side:fn,uniforms:{district:{value:n.texture},origin:{value:[i.x,i.z,f,u]},night:{value:+t},clearance:{value:location.search.includes("fixedshots")?0:Math.min(56,g*.84+11)}},vertexShader:`
 uniform float clearance;attribute vec4 lot;varying vec3 rnd;attribute vec3 room;varying vec2 st;varying float dist,alt,cap;varying vec3 worldP;
 void main(){cap=lot.w-6.;worldP=position;rnd=room;st=uv;alt=position.y;dist=length(cameraPosition-position);
 // Cull entire context lots between the orbiting viewer and the landmark.
 // A shared footprint bound keeps the whole lot together at the clipping edge.
 vec3 world=position;
 if(lot.z>0. && clearance>0.){
  float reach=max(length(cameraPosition.xz),.01);
  vec2 axis=cameraPosition.xz/reach;
  float forward=dot(lot.xy,axis);
  float side=abs(dot(lot.xy,vec2(-axis.y,axis.x)));
  float edge=lot.z+8.;
  float sight=max(0.,forward-edge)/reach;
  if(forward>0. && forward<reach+edge && side<edge+clearance && lot.w>cameraPosition.y*sight*.64){
    float bound=cameraPosition.y*sight*.61;
    if(bound<1.2){gl_Position=vec4(2.,2.,2.,1.);return;}
    float amt=1.-smoothstep(clearance*.36+lot.z*.37,edge+clearance,side);
    world.y*=mix(1.,max(.009,bound/lot.w),amt);
    alt=world.y;
  }
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);}`,fragmentShader:`
 varying vec3 rnd;varying vec2 st;varying float dist,alt,cap;varying vec3 worldP;uniform float night;uniform sampler2D district;uniform vec4 origin;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
 if(rnd.y>3.5||rnd.y>1.5&&rnd.y<2.5){
  vec2 p=worldP.xz;
  vec2 pos=origin.xy+mat2(origin.z,-origin.w,origin.w,origin.z)*p;
  vec2 uv=pos/vec2(12288.,24576.)+.5;
  vec2 banks=texture2D(district,uv).rg;
  float road=1.-step(3.5,rnd.y);
  if(road>.5&&banks.x<.58)discard;
  float ripples=hash(floor(pos*vec2(.6,2.41)));
  float sodium=hash(floor(vec2(pos.x*.061+pos.y*.039,pos.y*.0015)));
  float tide=.5+.5*cos(pos.x*.082+pos.y*.04+ripples*.44);
  vec3 glint=mix(vec3(.412,.618,.976),vec3(.985,.521,.186),sodium);
  float shimmer=(.07+.93*ripples)*tide*pow(sodium,3.2);
  vec3 water=vec3(.011,.024,.041)+glint*(.016+.172*shimmer);
  vec3 land=vec3(.018,.021,.031)+vec3(.026,.022,.019)*hash(floor(pos/8.));
  land=mix(land,vec3(.011,.026,.019)*(.44+ripples),banks.y);
  vec3 base=mix(water,land,smoothstep(.32,.74,banks.x));
  base+=vec3(.82,.614,.315)*max(0.,1.-abs(banks.x-.5)*2.)*(.18+.28*ripples);
  if(road>.5){
   float pool=pow(max(0.,cos(st.x*.247+rnd.x*6.)),5.);
   float car=step(.7,hash(floor(st*vec2(.129,3.))))*pow(max(0.,cos(st.x*1.08)),16.);
   float edge=1.-smoothstep(.04,.16,abs(abs(st.y-.5)-.423));
   base=vec3(.031,.032,.04)+vec3(.93,.49,.151)*(edge*.062+pool*(.037+.66*edge))+car*vec3(.82,.395,.195);
  }
  base=mix(mix(vec3(.043,.127,.175),vec3(.23,.201,.171),banks.x),base,night);
  float haze=1.-exp(-length(worldP-cameraPosition)*.000752);
  gl_FragColor=vec4(mix(base,mix(vec3(.58,.65,.76),vec3(.025,.042,.075),night),haze),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  return;
 }
 vec2 cell=floor(st),local=fract(st),f=abs(local-.5),aa=clamp(fwidth(st)*.47,.004,.44);
 float key=rnd.x;
 float suite=hash(vec2(floor(st.x*.23),cell.y)+key*91.);
 float row=hash(vec2(cell.y,key*236.));
 float q=hash(cell+key*231.);
 float modern=step(.63,key);
 float office=step(.26,key);
 float windowW=mix(.315,.453,office);
 float windowH=mix(.31,.376,modern);
 float recess=1.-smoothstep(windowW-.005-aa.x,windowW+.011+aa.x,f.x);
 float story=1.-smoothstep(windowH-.01-aa.y,windowH+.022+aa.y,f.y);
 float windows=recess*story;
 float span=length(worldP-cameraPosition);
 vec3 look=(worldP-cameraPosition)/max(.01,span);
 vec3 stone=mix(vec3(.41,.318,.28),vec3(.32,.406,.54),key);
 float shade=.77+.12*cos(worldP.x*.219+worldP.z*.095)+.13*cos(worldP.x*.04-worldP.z*.14);
 vec3 wall=stone*(.47+.35*key)*rnd.z*(1.-.155*row)*shade;
 wall*=mix(1.,.111,night)*(1.-windows*.73);
 float tint=fract(key*31.61+.165*row+.075*q);
 vec3 lamp=mix(vec3(.61,.798,1.08),vec3(1.07,.64,.317),smoothstep(.14,.88,tint));
 float occ=smoothstep(.597,.647,.294*q+.375*suite+.331*row+.014*modern);
 float pane=1.-smoothstep(.013,.029+aa.x,min(f.x,abs(f.x-.302)));
 float frame=1.-smoothstep(.017,.028+aa.y,abs(f.y-.18));
 float bright=.63+.43*hash(floor(st*vec2(6.,3.)));
 float blind=smoothstep(.04,.42,local.y+q*.53);
 vec2 room=fract(st+vec2((look.x+look.z)*.535,look.y*.46));
 float strip=smoothstep(.62,.80,room.y)*(1.-smoothstep(.79,.98,room.y))*smoothstep(.07,.18,room.x)*(1.-smoothstep(.8,.99,room.x));
 float nearfield=1.-smoothstep(.067,.38,aa.x);
 float venetian=step(.74,q)*smoothstep(.79*suite,.83+.17*suite,local.y);
 float figure=smoothstep(.53,.57,hash(floor(vec2(st.x*4.+look.x*1.89,st.y))))*(1.-smoothstep(.15,.5,room.y));
 float light=mix(.75,(1.-.79*pane)*(1.-.65*frame)*bright*blind*(1.-.62*venetian)*(1.-.6*figure)*(1.+1.83*strip),nearfield);
 float curtain=hash(vec2(floor(st.x*1.9),key*633.));
 float bounce=smoothstep(.12,.95,sin(worldP.x*.11+worldP.z*.079+look.x*3.66));
 vec3 sheen=vec3(.007,.013,.023)*(.32+modern)*(.41+1.15*bounce+.58*curtain);
 float shine=.095+suite*.311+q*q*.41+.45*strip;
 wall+=windows*night*(lamp*light*occ*shine+sheen);
 // Reflected avenue light and isolated perimeter lighting at parapets.
 float skyLine=1.-smoothstep(.03,.395+fwidth(alt),abs(alt-cap+.3));
 float flood=exp(-abs(cap-alt)*.09)*step(.88,fract(key*4.16));
 wall+=night*(vec3(.13,.058,.021)*exp(-alt*.058)*(.5+pow(max(0.,cos((worldP.x+worldP.z)*.22)),3.))+
  mix(vec3(.157,.229,.363),vec3(.373,.243,.13),tint)*(skyLine*step(.83,key)+flood*.337));
 if(rnd.y<.5||rnd.y>2.5){
  float rpanel=hash(floor(st*.5)),grain=hash(floor(st*16.));
  float ledge=1.-smoothstep(.02,.12+fwidth(st.y),min(f.x,f.y));
  float rim=step(2.5,rnd.y);
  float pitch=.46+.27*key+.14*rpanel+.14*grain-.09*ledge;
  wall=mix(vec3(.24,.248,.26),vec3(.032,.047,.073),night)*pitch*(1.-.27*rim);
  wall+=vec3(.105,.122,.15)*rim*skyLine*(1.-.42*night);
 }
 vec3 fog=mix(vec3(.58,.65,.76),vec3(.025,.042,.075),night);
 float mist=1.-exp(-max(0.,dist-25.)*.000645);
 gl_FragColor=vec4(mix(wall,fog,mist),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),N=new Xt(S,B);if(N.userData.skipAO=!0,N.name="NYC skyline",t&&l.length){let R=new Mt;R.setAttribute("position",new vt(l,3)),N.add(new al(R,new na({size:2.45,color:16730163,transparent:!0,opacity:.96})))}return N}var It=(...i)=>new z(...i),xi=()=>performance.now(),wo=location.search.includes("studio"),bn,ms,Bt,Bs,es=!1,p1=0,li=!0,Ao=0,Zf=!0,Ur=0,lc,zn=null,Wi=!1,ar=0,ai=7,Lt,or,Ri,Co,gi=new Set,m1=[],f1=[],Zm=0,u1=0,qa=!1,g1=!matchMedia("(prefers-reduced-motion: reduce)").matches,gn=new zr,We=new xn(42,1,.135,4950),Ci=new Tl,Is=new Al,Wm=new ue,zm=new Cl,La=()=>{li=!0},Fs=$t.clamp,x1=new ue,cc=()=>ai===7||ai===1,Km,To=!0,ac=g1,Ke=null,Ei=null,Ym;function o8(i){Km=i}function a8(i){if(bn)return;Bs=i,bn=new uf({canvas:Bs,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:wo}),bn.toneMapping=ha,bn.shadowMap.enabled=!0,bn.shadowMap.autoUpdate=!1,bn.shadowMap.type=ch,Ci.castShadow=!0,Ci.shadow.mapSize.setScalar(wo?4096:innerWidth<820?1536:2048),gn.add(Ci,Ci.target,Is),Bt=new mf(We,i),Bt.enableDamping=!1,Bt.rotateSpeed=.697,Bt.minDistance=.66,Bt.zoomToCursor=!0,Bt.screenSpacePanning=!0,Bt.addEventListener("start",()=>{Ei=null,zn=null,Wi=!1,Ur=xi()+140}),Bt.addEventListener("change",La),i.addEventListener("pointerdown",n=>{if(Ke){if(Ke.aim||n.button>0)return;n.preventDefault(),i.setPointerCapture(n.pointerId),Ke.aim={id:n.pointerId,x:n.clientX,y:n.clientY}}ar++,Ur=xi()+140}),i.addEventListener("pointermove",n=>{let s=Ke?.aim;if(!s||n.pointerId!==s.id)return;let r=We.fov*46e-6;Ke.yaw-=(n.clientX-s.x)*r,Ke.pitch=Fs(Ke.pitch-(n.clientY-s.y)*r,-1.37,1.5),s.x=n.clientX,s.y=n.clientY,La()});for(let n of["pointercancel","pointerup","lostpointercapture"])i.addEventListener(n,s=>{Ke?.aim?.id===s.pointerId&&(Ke.aim=null)});i.addEventListener("wheel",n=>{Ke&&(n.preventDefault(),t2(Math.exp(-Fs(n.deltaY,-160,160)*.00175)))},{passive:!1}),i.addEventListener("lostpointercapture",()=>{ar=Math.max(0,ar-1),Ur=xi()+118,li=!0}),i.addEventListener("wheel",()=>{Ur=xi()+135,li=!0},{passive:!0}),i.addEventListener("dblclick",n=>Xm(n.clientX,n.clientY));let e,t;i.addEventListener("pointerdown",n=>t=n),i.addEventListener("pointerup",n=>{n.pointerType!=="touch"||!t||Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY)>8||(e&&xi()-e.t<318&&Math.hypot(e.x-n.clientX,e.y-n.clientY)<30?(Xm(n.clientX,n.clientY),e=null):e={t:xi(),x:n.clientX,y:n.clientY})}),window.addEventListener("blur",()=>{gi.clear(),ar=0,M1(0,0),Ke&&(Ke.aim=null)}),window.addEventListener("keydown",n=>{!es||n.metaKey||n.ctrlKey||n.altKey||document.querySelector("dialog[open]")||n.target.matches?.("input,textarea,[contenteditable=true]")||!/^[wasdqe]$/i.test(n.key)&&!(Ke&&/^(Shift|ArrowLeft|ArrowRight|ArrowUp|ArrowDown)$/.test(n.key))||(n.key.startsWith("Arrow")&&n.preventDefault(),gi.add(n.key.toLowerCase()),Ei=null,zn=null,Wi=!1)}),window.addEventListener("keyup",n=>gi.delete(n.key.toLowerCase())),ms=kp(bn,gn,We),Ol.onStart=(n,s,r)=>u1=r,Ol.onProgress=(n,s,r)=>{u1=r,Zm=s},Vp(La),"ResizeObserver"in window?(Ym=new ResizeObserver(d1),Ym.observe(Bs)):window.addEventListener("resize",d1)}function v1(i=7){return f1=[i,2,3,4,6].map(e=>Up(e,La)),Promise.all(f1)}async function l8(){await Promise.all(f1);for(let i=0;i<150&&u1>Zm;i++)await new Promise(e=>setTimeout(e,60))}function d1(){if(!es||!Bs?.clientWidth||!Bs.clientHeight)return;let i=We.aspect;Jm(),Ei&&!Ke&&i!==We.aspect&&y1(Ei,!1)}function Jm(){let i=Bs.clientWidth||innerWidth,e=Bs.clientHeight||innerHeight;We.aspect=i/e,We.updateProjectionMatrix();let t=wo?1:Math.min(1.65,devicePixelRatio);bn.getPixelRatio()!==t&&bn.setPixelRatio(t),(Bs.width!==Math.floor(i*t)||Bs.height!==Math.floor(e*t))&&bn.setSize(i,e,!1),ms?.resize(i,e),La()}function c8(){if(lc?.dispose(),lc=null,Gd(),!or)return;let i=new Set;or.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&i.add(e.material),e.isSkinnedMesh&&e.skeleton.dispose()}),m1.push(...i),gn.remove(or)}var bo=new Map;function h8(i){!bn||i===Lt?.id||!nc[i-1]||bo.has(i)||(bo.size>1&&bo.delete(bo.keys().next().value),bo.set(i,Qd(i)))}function jm(i){c8(),Lt=nc[i-1],or=new On;let e=cc(),t=ai===1,n=ai===5,s=bo.get(i)||Qd(i);bo.delete(i);let r=s.userData.size;Mp(s,i),Ri=Gm(Lt,e),Ri.subject=s;let{group:o,traffic:a}=Ri,c=km(e,t);c.rotation.y=Lt.angle*Math.PI/180,or.add(s,o,c);let l=Hm(Lt,Km,e);or.add(l),Ri.far=l,l.visible=o.visible=To,c.visible=!n&&!t,gn.background=c.visible?null:As[ai],gn.backgroundRotation.y=n?2.568:1.54,gn.backgroundIntensity=n?.49:.23,Gp(s,o,i,e),Zp(s,o);let h=Lt.h,f=Lt.w/2,u=Lt.d/2;if(e){let x={3:[[1,4.78,u+3.65,16762216,44],[18,4.72,u+3.6,16768941,68],[29,4.87,u+2.32,16761735,86],[33.1,8.54,u-6,2640895,90],[28.2,17.3,u+2.95,16720401,35],[21,10,u+3,2375423,72]],4:[[0,14,u+3,16759904,180],[0,4,u+3.6,16768944,107],[-8,6,u+2,16763014,94],[8,6,u+2,16763014,94],[-15,6,u+7,16760952,115],[15,6,u+7,16760952,115]],11:[[20.54,8.9,u+3.6,16761225,113],[20.54,2.65,u+2.65,16770750,32],[14,2.1,u+1.9,16759920,22],[27,2.1,u+1.9,16759920,22],[-3,4,u+2,16761970,68]],19:[[0,10,u-1.77,16761972,78],[0,3.2,u-1,16767146,49],[-8.9,5.41,u-1,16762753,146],[8.9,5.41,u-1,16762753,146],[-16,5.5,u+7,16765317,119],[16,5.5,u+7,16765317,119]]}[i]||Lt.wash||[[-f*.71,3.26,u+1.86,16760438,34],[f*.71,3.26,u+1.86,16764546,34],[Lt.focus[0],Lt.focus[1],Lt.focus[2]+1.64,Lt.tint,26],[0,2.05,u+2.53,16760944,25],[-f*.81,h*.67,u+2.11,Lt.tint,41],[f*.81,h*.67,u+2.11,Lt.tint,41]];for(let[m,p,A,v,_]of x){let w=new la(v,_*(i===3?.72:i===4||i===11||i===19?.68:1.12),18,2);w.position.set(m,p,A),or.add(w)}for(let m of[-1,1]){let p=new la(16763782,132,22,2);p.position.set(m*(f+2.12),7.86,u+8.74),or.add(p)}}gn.add(or),gn.environment=As[ai],gn.environmentRotation.y=1.87,gn.environmentIntensity=e?t?.31:.189:.69,gn.fog=new ea(e?t?7819626:2437706:11586518,e?599e-6:79e-5),Is.color.set(e?10143231:13626879),Is.groundColor.set(e?12224403:16764568),Is.intensity=e?t?.688:.193:1.12,Ci.color.set(e?t?16756084:11324159:16768427),Ci.intensity=e?t?1.46:.417:4.6;let d=Math.max(Lt.w,h,Lt.d,46)*1.43;Ci.target.position.set(0,h*.34,0),Ci.position.set(-1.07*d,h*.34+d*.77,1.1*d),bn.toneMappingExposure=e?t?.98:.937:1,n?(gn.environmentRotation.y=gn.backgroundRotation.y,gn.environmentIntensity=.303,gn.fog=new ea(13541248,89e-5),Is.color.set(11127551),Is.groundColor.set(16764827),Is.intensity=.91,Ci.color.set(16756843),Ci.intensity=5.75,Ci.position.set(Math.cos(-1.94)*d*1.85,h*.34+d*.2,Math.sin(-1.94)*d*1.85)):t&&(gn.environmentRotation.y=gn.backgroundRotation.y,gn.environmentIntensity=.185,gn.fog.color.set(6516361),Is.color.set(9876462),Is.groundColor.set(14920866),Is.intensity=.6,Ci.color.set(16763033),Ci.intensity=.84,bn.toneMappingExposure=1.01),Kp(Ci,r,d),bn.shadowMap.needsUpdate=!0,ms?.moon(ai===7),Qm(),Bt.maxDistance=Math.max(450,3.18*r.length()),Bt.enabled=!Ke,li=!0,Ur=xi()+310,qa=!0,Ao=xi(),clearTimeout(Co),wo||(Co=setTimeout(hc,620))}function hc(){if(!es)return;if(!wo&&(ar||xi()<Ur||zn)){Co=setTimeout(hc,440);return}if(!bn.extensions.has("EXT_color_buffer_float"))return;let{subject:i,traffic:e}=Ri;e.visible=!1;try{lc?.dispose(),lc=Jp(bn,gn,i,i.userData.size,e,Hp,!0)}finally{e.visible=!0}bn.shadowMap.needsUpdate=!0,li=!0}var f8=[null,[71,261,174,0,256,0],[-88,341,221,0,362,0],[69,9,114,14,17.5,53],[-12,4.1,116,0,10,81],[31,88,77,0,82,0],[-12,3.24,59,0,8.18,29.4],[12,3.5,58,0,7.1,30],[-22,186,62,0,178,0],[16,3.85,62,4,7.4,32.5],[21,129,62,0,130.4,11],[11.2,3.1,43.28,20.54,6.1,20],[-40,256,113,0,250,0],[-11,3.1,51,0,7.12,24],[17,4.62,72,0,8.48,36.52],[25,6.7,81,0,10,38],[-11,2.71,50,0,6.44,27],[39,85,106,0,76,5],[-46,90,118,0,75,5],[-9,7.73,96,0,10.3,31],[20,7.1,119,0,18,49]],u8=[0,.345,-.43,.79,-.296,-.39,.32,-.35,.42,-.415,.315,.41,-.37,.39,-.216,.39,-.381,.21,-.225,-.142,.237];function Kf(i="overview"){let{id:e,w:t,h:n,d:s,focus:r}=Lt,o=s/2,a=We.aspect,c=u8[e],l=a<.83,h=e===17||e===18,f=1/(2*Math.tan(We.fov*Math.PI/360)),u=Math.max(38,n*(l?1.67:h?1.55:n<170?1.44:1.315),(t+5)*1.115/a)*f;if(i==="cinema"){let[x,m,p,A,v,_]=f8[e],w=It(A,v,_),T=It(x,m,p);if(l){let C=([1,2,5,8,12].includes(e)?e<3?1.303:1.16:e===3?.841:e===10?2.48:1.22)*Math.max(.88,.463/a);T.x=A+(T.x-A)*C,T.z=_+(T.z-_)*C,e===3&&(T.set(85.4,8.15,133.4),w.set(13.35,16.55,54)),(e===19||e===20)&&(T.z+=e===19?8:50,T.x*=.715),(e===17||e===18)&&(T.z+=69),e===8&&(T.x*=.65,T.z+=20),e===10&&(T.z+=4),e===12&&(T.z+=14),e===20&&(T.z-=42)}return[T,w]}if(i==="detail"){if(e===3)return l?[It(54,4.3,103),It(27,8.8,54)]:[It(48,4.3,76),It(26,7.8,54)];let x=It(...r),p=[0,116,157,19,24,26,15,13,39,16,44,10,15,19,19,15,12,16,16,26,26][e]*f/Math.min(1.08,a*.86),A=r[1]>65;return A&&(x.z*=.38),e===1&&(x.y=260),e===2&&(x.y=364),[x.clone().add(It((e===10?.135:c)*p,A?e===1?-2:e===2?6:-4:-Math.min(x.y*.48,4),p+(A?14:0))),x]}if(i==="street"){if(e===2)return[It(-5,2.64,o+(l?43:37)),It(0,11.74,o)];if(e===3)return[It(57,3.6,95),It(15,14,52)];let x=e===11?20.54:e===9?6:0;return[It(x+c*14,1.69,o+(l?37:24)),It(x,e===19?8.9:6.3,o)]}if(i==="roof"){let x=Math.max(t,s)*(l?1.12:.83);return e>=19?[It(x*1.25,n+x*.63,x+.16*n),It(0,n*.58,0)]:e===3?[It(102,68,125),It(6,20,30)]:[It(x*1.25,n+x*.57,x+(l?.253:.16)*n),It(0,n*(e===2?.802:.86),0)]}if(e===3)return l?[It(93,9.3,140),It(15,17,51)]:[It(71,6.1,108),It(11,15.3,53)];let d=e>=19;if(d&&l)return[It(c*u*.25,6.7,o+(e===19?86:156)),It(0,n*.414,o-6)];let g=It(0,n*(d?.375:l?.406:.492),d?o-4:h?6:0);return[It(c*u*(l?.71:1),d?Math.min(26,n*.484):n*(l?.421:.647),u+(d?o:h?12:0)),g]}function _1(i,e,t){Wi=!1,!t||!g1?(zn=null,We.position.copy(i),Bt.target.copy(e),Bt.update()):zn={p:We.position.clone(),q:Bt.target.clone(),eye:i,tgt:e,start:xi()},li=!0}function y1(i,e=!0){Ke&&(Na(!1),e=!1),Ei=i,_1(...Kf(i),e)}function d8(){return e2(!Wi)}function Qm(){ms?.ground(Ri.group,Lt.id,Zf?cc()?1.11:ai===5?.74:.35:0)}function p8(){return Zf=!Zf,Qm(),li=!0,Zf}function Xm(i,e){if(!es||Ke)return;let t=Bs.getBoundingClientRect();Wm.set(2*(i-t.x)/t.width-1,1-2*(e-t.y)/t.height),zm.setFromCamera(Wm,We);let n=zm.intersectObject(Ri.subject,!0)[0];if(!n)return;let s=n.point.clone().sub(We.position);Ei=null,_1(n.point.clone().addScaledVector(s.normalize(),-Math.max(2.4,Math.min(10,n.distance*.38))),n.point,!0)}function m8(i,e="overview",t=ai){Ke&&Na(!1);let n=Lt?.id!==i||t!==ai;ai=t,es=!0,ar=0,Wi=!1,gi.clear(),Jm(),n?(jm(i),v1(ai)):(li=!0,qa=!0,Ao=xi(),!wo&&!lc&&(Co=setTimeout(hc,580))),e&&y1(e,!1),wo||(cancelAnimationFrame(p1),$m(xi()))}function g8(){Ke&&Na(!1),es=!1,zn=null,cancelAnimationFrame(p1),gi.clear(),Wi=!1,ar=0,clearTimeout(Co)}function $m(i){if(!es||(p1=requestAnimationFrame($m),document.hidden||document.querySelector("dialog[open]")))return;let e=Math.min(.085,Math.max(0,(i-Ao)/1e3)),t=ar||gi.size||x1.lengthSq()||zn||Wi||i<Ur;if(!(!li&&!t&&(!ac||!To||i-Ao<(innerWidth<800?64:40)))){if(Ao=i,zn){let n=Math.min(1,Math.max(0,(i-zn.start)/780)),s=n*n*(3-2*n);We.position.lerpVectors(zn.p,zn.eye,s),Bt.target.lerpVectors(zn.q,zn.tgt,s),n===1&&(zn=null)}if(Wi&&We.position.sub(Bt.target).applyAxisAngle(It(0,1,0),e*.145).add(Bt.target),Ke)n2(e);else if(gi.size){let n=We.getWorldDirection(It());n.y=0,n.normalize();let s=n.clone().cross(We.up),r=n.multiplyScalar(+gi.has("w")-gi.has("s")).addScaledVector(s,+gi.has("d")-gi.has("a"));r.y=+gi.has("e")-gi.has("q"),r.multiplyScalar(e*Math.max(4.77,We.position.y*.36)),We.position.add(r),Bt.target.add(r)}Ke||(We.position.y=Math.max(.75,We.position.y),Bt.target.y=Math.max(.22,Bt.target.y),Bt.update(),We.position.y<.75&&(We.position.y=.75,We.lookAt(Bt.target))),ac&&To&&(Ri.people.userData.step?.(e,We),Ri.traffic.userData.step?.(e,We)),li=!1,qa&&ms?.prepare(),ms?qa||t?ms.present(cc(),!qa):ms.render(cc(),ac&&To):bn.render(gn,We),t&&(li=!0),qa=!1;for(let n of m1.splice(0))n.dispose()}}function x8(i,e,t,n,s=0){We.position.fromArray(i),We.fov=t,We.updateProjectionMatrix();let r=It(...e);We.lookAt(r),We.updateMatrixWorld(),Ri.people.userData.step?.(n,We),Ri.traffic.userData.step?.(n,We);for(let o of m1.splice(0))o.dispose();ms?.lens(We.position.distanceTo(r),s),ms?ms.render(cc(),!0):bn.render(gn,We)}function v8(i){return![0,1,5,7].includes(i)||!es||ai===i||(ai=i,v1(i),jm(Lt.id)),ai}function _8(i){return To=!!i,Ri&&(Ri.far.visible=Ri.group.visible=To,bn.shadowMap.needsUpdate=!0,clearTimeout(Co),es&&(Co=setTimeout(hc,190)),li=!0),To}function y8(i){return ac=!!i,Ao=xi(),li=!0,ac}function e2(i){return i&&Ke&&Na(!1),Wi=!!i,Wi&&(zn=null,Ei=null,Ao=xi()),Wi}function t2(i){if(!(!es||!Number.isFinite(i)||i<=0)){if(Ke)We.fov=Fs(We.fov/i,26,82),We.updateProjectionMatrix();else{Ei=null,zn=null;let e=We.position.clone().sub(Bt.target);e.setLength(Fs(e.length()/i,Bt.minDistance,Bt.maxDistance)),We.position.copy(e.add(Bt.target)),Bt.update()}Ur=xi()+94,li=!0}}function M1(i,e){x1.set(Ke?i:0,Ke?e:0).clampLength(0,1),La()}function Na(i){if(!es||!!Ke==!!i)return!!Ke;if(gi.clear(),Wi=!1,zn=null,ar=0,!i){let h=Ke;return Ke=null,M1(0,0),Bt.enabled=!0,We.fov=h.fov,We.updateProjectionMatrix(),Ei=h.preset,_1(...Ei?Kf(Ei):[h.eye,h.target],!1),!1}let{id:e,w:t,d:n,h:s,focus:r}=Lt,o=Fs(r[0],-t/2+2,t/2-2),a=e===3?18:o>3?-9:10,c=e===3?24:20.5,l=Math.atan2(Math.min(s*.33,e===3?11:8)-1.7,Math.hypot(a,c));return Ke={eye:We.position.clone(),target:Bt.target.clone(),preset:Ei,fov:We.fov,aim:null,phase:0,yaw:Math.atan2(a,c),pitch:l,x:o+a,z:n/2+c},Bt.enabled=!1,Ei=null,We.fov=We.aspect<.8?71:63,We.updateProjectionMatrix(),n2(0),li=!0,!0}var Pr=new ue;function n2(i){let e=d=>+gi.has(d);Ke.yaw+=i*1.34*(e("arrowleft")-e("arrowright")),Ke.pitch=Fs(Ke.pitch+i*1.11*(e("arrowup")-e("arrowdown")),-1.37,1.5);let t=Math.sin(Ke.yaw),n=Math.cos(Ke.yaw);Pr.set(e("d")-e("a"),e("w")-e("s")).add(x1).clampLength(0,1);let s=e("shift")?5.25:2.26;Pr.multiplyScalar(s);let r=Lt.w*.5,o=Lt.d*.5,a=Ke.x+i*(n*Pr.x-t*Pr.y),c=Ke.z-i*(t*Pr.x+n*Pr.y),l=Lt.id===3?1.7:1.06;Math.abs(a)<r+l&&Math.abs(c)<o+l&&(Math.abs(Ke.x)>=r+l?a=Math.sign(Ke.x)*(r+l):c=Math.sign(Ke.z)*(o+l));let h=c>o+.5?24:7.9;Ke.x=Fs(a,-r-h,r+h),Ke.z=Fs(c,-o-15,o+25);let f=Lt.id===4||Lt.id===19?0:$t.smoothstep(Ke.z-o,6.02,6.42)*(1-$t.smoothstep(Ke.z-o,18.1,18.58));Ke.phase+=Pr.length()*i*3.47;let u=g1?Math.min(.036,Pr.length()*.012):0;We.position.set(Ke.x,1.72-.238*f+u*Math.sin(2*Ke.phase),Ke.z),We.rotation.set(Ke.pitch,Ke.yaw,u*.055*Math.cos(Ke.phase),"YXZ"),Bt.target.set(0,0,-12).applyQuaternion(We.quaternion).add(We.position)}var M8=["cinema","street","detail"],S8=["cinema","roof","detail"],b8=["overview","street","cinema"];function A8(i){if(!es)return;Ke&&Na(!1),i=Fs(i,0,1),Wi=!1,zn=null,Ei=null;let e=Math.min(2,Math.floor(i*3)),t=i*3-e,n=Lt.id===3||Lt.id>=19?S8:Lt.focus[1]>65?M8:b8,[s,r]=Kf(n[e]),o=(e===1?-1:1)*(t-.5)*(We.aspect<.86?.105:.247),a=s.sub(r),c=Fs(a.length()*.05,.58,9);a.applyAxisAngle(It(0,1,0),o).multiplyScalar(1.09-.14*t),We.position.copy(a.add(r)),We.position.y=Math.max(1.32,We.position.y+c*(e===1?1-t:t)),Bt.target.copy(r),Bt.update(),li=!0}return p2(T8);})();
