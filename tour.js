var NYC3D=(()=>{var Af=Object.defineProperty;var gm=Object.getOwnPropertyDescriptor;var xm=Object.getOwnPropertyNames;var vm=Object.prototype.hasOwnProperty;var _m=(i,e)=>{for(var t in e)Af(i,t,{get:e[t],enumerable:!0})},ym=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of xm(e))!vm.call(i,s)&&s!==t&&Af(i,s,{get:()=>e[s],enumerable:!(n=gm(e,s))||n.enumerable});return i};var Mm=i=>ym(Af({},"__esModule",{value:!0}),i);var y6={};_m(y6,{cinema:()=>_6,closeView:()=>v6,init:()=>c6,loaded:()=>h6,openView:()=>x6,pose:()=>lm,preload:()=>sm,prime:()=>u6,probeNow:()=>Sf,shot:()=>om,stops:()=>Ul,toggleSpin:()=>m6,toggleWet:()=>g6,useGeography:()=>l6});var $s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wp=0,mu=1,Cp=2;var gu=1,Oc=2,is=3,ki=0,Cn=1,Wt=2,nn=0,Ar=1,rl=2,xu=3,vu=4,Vc=5,ui=100,Ep=101,Rp=102,Ip=103,Bp=104,Pr=200,Fp=201,Pp=202,Up=203,pc=204,mc=205,ol=206,Dp=207,al=208,qp=209,Lp=210,Np=211,Op=212,Vp=213,Gp=214,Gc=0,kc=1,Hc=2,Tr=3,Wc=4,zc=5,Yc=6,Xc=7,_u=0,kp=1,Hp=2,Cs=0,Zc=1,Kc=2,Jc=3,No=4,jc=5,Qc=6,$c=7,$f="attached",Wp="detached",Ur=300,Dr=301,qr=302,Oo=303,eh=304,ll=306,yn=1e3,$i=1001,gc=1002,tn=1003,zp=1004;var cl=1005;var Tt=1006,th=1007;var on=1008;var xi=1009,yu=1010,Mu=1011,Vo=1012,nh=1013,tr=1014,Sn=1015,vt=1016,ih=1017,sh=1018,nr=1020,Su=35902,bu=35899,Au=1021,Tu=1022,an=1023,So=1026,ir=1027,rh=1028,oh=1029,wu=1030,ah=1031;var lh=1033,hl=33776,fl=33777,ul=33778,dl=33779,ch=35840,hh=35841,fh=35842,uh=35843,dh=36196,ph=37492,mh=37496,gh=37808,xh=37809,vh=37810,_h=37811,yh=37812,Mh=37813,Sh=37814,bh=37815,Ah=37816,Th=37817,wh=37818,Ch=37819,Eh=37820,Rh=37821,Ih=36492,Bh=36494,Fh=36495,Ph=36283,Uh=36284,Dh=36285,qh=36286;var Aa=2300,xc=2301,dc=2302,eu=2400,tu=2401,nu=2402;var Yp=3200,Xp=3201;var Lh=0,Zp=1,Es="",Yn="srgb",Hi="srgb-linear",Ta="linear",Mt="srgb";var Sr=7680;var iu=519,Kp=512,Jp=513,jp=514,Cu=515,Qp=516,$p=517,e1=518,t1=519,su=35044,Lr=35048;var Eu="300 es",Gi=2e3,wa=2001;var ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,ya=Math.PI/180,bo=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Ru(i,e){return(i%e+e)%e}function Sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ma(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return Ma(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(Ru(i,e*2)-e)}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Im(i){return i*(.5-Math.random())}function Bm(i){i!==void 0&&(Hd=i);let e=Hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fm(i){return i*ya}function Pm(i){return i*bo}function Um(i){return(i&i-1)===0&&i!==0}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _o(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:ya,RAD2DEG:bo,generateUUID:sr,clamp:$e,euclideanModulo:Ru,mapLinear:Sm,inverseLerp:bm,lerp:Ma,damp:Am,pingpong:Tm,smoothstep:wm,smootherstep:Cm,randInt:Em,randFloat:Rm,randFloatSpread:Im,seededRandom:Bm,degToRad:Fm,radToDeg:Pm,isPowerOfTwo:Um,ceilPowerOfTwo:Dm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Lm,normalize:zn,denormalize:_o},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),C=Math.atan2(R,p*S);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}let y=a*S;if(c=c*m+u*y,l=l*m+d*y,h=h*m+g*y,f=f*m+x*y,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*d-l*u,e[t+1]=c*g+h*u+l*f-a*d,e[t+2]=l*g+h*d+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tf.copy(this).projectOnVector(e),this.sub(Tf)}reflect(e){return this.sub(Tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tf=new k,Wd=new wn,Je=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],v=s[4],y=s[7],R=s[2],C=s[5],E=s[8];return r[0]=o*x+a*S+c*R,r[3]=o*m+a*v+c*C,r[6]=o*p+a*y+c*E,r[1]=l*x+h*S+f*R,r[4]=l*m+h*v+f*C,r[7]=l*p+h*y+f*E,r[2]=u*x+d*S+g*R,r[5]=u*m+d*v+g*C,r[8]=u*p+d*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wf.makeScale(e,t)),this}rotate(e){return this.premultiply(wf.makeRotation(-e)),this}translate(e,t){return this.premultiply(wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wf=new Je;function Iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n1(){let i=Ao("canvas");return i.style.display="block",i}var zd={};function To(i){i in zd||(zd[i]=!0,console.warn(i))}function i1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:e,whitePoint:n,transfer:Ta,toXYZ:Yd,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Yd,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var ct=Nm();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var so,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{so===void 0&&(so=Ao("canvas")),so.width=e.width,so.height=e.height;let s=so.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=so}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cf(s[o].image)):r.push(Cf(s[o]))}else r=Cf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,Ef=new k,Ln=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,r=Tt,o=on,a=an,c=xi,l=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=sr(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ur)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Ur;Ln.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,R=(p+1)/2,C=(h+u)/4,E=(f+x)/4,F=(g+m)/4;return v>y&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=E/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=F/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=F/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kl.copy(n.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Hl.subVectors(this.max,ua),ro.subVectors(e.a,ua),oo.subVectors(e.b,ua),ao.subVectors(e.c,ua),Vs.subVectors(oo,ro),Gs.subVectors(ao,oo),vr.subVectors(ro,ao);let t=[0,-Vs.z,Vs.y,0,-Gs.z,Gs.y,0,-vr.z,vr.y,Vs.z,0,-Vs.x,Gs.z,0,-Gs.x,vr.z,0,-vr.x,-Vs.y,Vs.x,0,-Gs.y,Gs.x,0,-vr.y,vr.x,0];return!Rf(t,ro,oo,ao,Hl)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,ro,oo,ao,Hl))?!1:(Wl.crossVectors(Vs,Gs),t=[Wl.x,Wl.y,Wl.z],Rf(t,ro,oo,ao,Hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new k,new k,new k,new k,new k,new k,new k,new k],Ni=new k,kl=new di,ro=new k,oo=new k,ao=new k,Vs=new k,Gs=new k,vr=new k,ua=new k,Hl=new k,Wl=new k,_r=new k;function Rf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_r.fromArray(i,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),c=e.dot(_r),l=t.dot(_r),h=n.dot(_r);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Gm=new di,da=new k,If=new k,Wi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(If.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(If)),this.expandByPoint(da.copy(e.center).sub(If))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ms=new k,Bf=new k,zl=new k,ks=new k,Ff=new k,Yl=new k,Pf=new k,Ss=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bf.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),ks.copy(this.origin).sub(Bf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=ks.dot(this.direction),c=-ks.dot(zl),l=ks.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bf).addScaledVector(zl,u),d}intersectSphere(e,t){ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){Ff.subVectors(t,e),Yl.subVectors(n,e),Pf.crossVectors(Ff,Yl);let o=this.direction.dot(Pf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,e);let c=a*this.direction.dot(Yl.crossVectors(ks,Yl));if(c<0)return null;let l=a*this.direction.dot(Ff.cross(ks));if(l<0||c+l>o)return null;let h=-a*ks.dot(Pf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;t[0]=u+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Hm)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Hs.crossVectors(n,hi),Hs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Hs.crossVectors(n,hi)),Hs.normalize(),Xl.crossVectors(hi,Hs),s[0]=Hs.x,s[4]=Xl.x,s[8]=hi.x,s[1]=Hs.y,s[5]=Xl.y,s[9]=hi.y,s[2]=Hs.z,s[6]=Xl.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],v=n[7],y=n[11],R=n[15],C=s[0],E=s[4],F=s[8],b=s[12],M=s[1],I=s[5],D=s[9],P=s[13],O=s[2],N=s[6],T=s[10],_=s[14],A=s[3],w=s[7],B=s[11],L=s[15];return r[0]=o*C+a*M+c*O+l*A,r[4]=o*E+a*I+c*N+l*w,r[8]=o*F+a*D+c*T+l*B,r[12]=o*b+a*P+c*_+l*L,r[1]=h*C+f*M+u*O+d*A,r[5]=h*E+f*I+u*N+d*w,r[9]=h*F+f*D+u*T+d*B,r[13]=h*b+f*P+u*_+d*L,r[2]=g*C+x*M+m*O+p*A,r[6]=g*E+x*I+m*N+p*w,r[10]=g*F+x*D+m*T+p*B,r[14]=g*b+x*P+m*_+p*L,r[3]=S*C+v*M+y*O+R*A,r[7]=S*E+v*I+y*N+R*w,r[11]=S*F+v*D+y*T+R*B,r[15]=S*b+v*P+y*_+R*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+x*(+t*c*d-t*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*f+t*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=f*m*l-x*u*l+x*c*d-a*m*d-f*c*p+a*u*p,v=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,y=h*x*l-g*f*l+g*a*d-o*x*d-h*a*p+o*f*p,R=g*f*c-h*x*c-g*a*u+o*x*u+h*a*m-o*f*m,C=t*S+n*v+s*y+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return e[0]=S*E,e[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*E,e[4]=v*E,e[5]=(h*m*r-g*u*r+g*s*d-t*m*d-h*s*p+t*u*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*d+t*c*d)*E,e[8]=y*E,e[9]=(g*f*r-h*x*r-g*n*d+t*x*d+h*n*p-t*f*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*d-t*a*d)*E,e[12]=R*E,e[13]=(h*x*s-g*f*s+g*n*u-t*x*u-h*n*m+t*f*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*u+t*a*u)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,S=c*l,v=c*h,y=c*f,R=n.x,C=n.y,E=n.z;return s[0]=(1-(x+p))*R,s[1]=(d+y)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(u+p))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(g+v)*E,s[9]=(m-S)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lo.set(s[0],s[1],s[2]).length(),o=lo.set(s[4],s[5],s[6]).length(),a=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Oi.copy(this);let l=1/r,h=1/o,f=1/a;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,t.setFromRotationMatrix(Oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gi,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Gi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===wa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gi,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Gi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===wa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lo=new k,Oi=new Ue,km=new k(0,0,0),Hm=new k(1,1,1),Hs=new k,Xl=new k,hi=new k,Zd=new Ue,Kd=new wn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,Jd=new k,co=new wn,gs=new Ue,Zl=new k,pa=new k,zm=new k,Ym=new wn,jd=new k(1,0,0),Qd=new k(0,1,0),$d=new k(0,0,1),ep={type:"added"},Xm={type:"removed"},ho={type:"childadded",child:null},Uf={type:"childremoved",child:null},Mn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new pi,n=new wn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Je}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zl.copy(e):Zl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(pa,Zl,this.up):gs.lookAt(Zl,pa,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),co.setFromRotationMatrix(gs),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new k(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new k,xs=new k,Df=new k,vs=new k,fo=new k,uo=new k,tp=new k,qf=new k,Lf=new k,Nf=new k,Of=new tt,Vf=new tt,Gf=new tt,Ys=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vi.subVectors(s,t),xs.subVectors(n,t),Df.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(xs),c=Vi.dot(Df),l=xs.dot(xs),h=xs.dot(Df),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(o,vs.y),c.addScaledVector(a,vs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Of.setScalar(0),Vf.setScalar(0),Gf.setScalar(0),Of.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Of,r.x),o.addScaledVector(Vf,r.y),o.addScaledVector(Gf,r.z),o}static isFrontFacing(e,t,n,s){return Vi.subVectors(n,t),xs.subVectors(e,t),Vi.cross(xs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Vi.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,n),uo.subVectors(r,n),qf.subVectors(e,n);let c=fo.dot(qf),l=uo.dot(qf);if(c<=0&&l<=0)return t.copy(n);Lf.subVectors(e,s);let h=fo.dot(Lf),f=uo.dot(Lf);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(fo,o);Nf.subVectors(e,r);let d=fo.dot(Nf),g=uo.dot(Nf);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(uo,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return tp.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(tp,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(fo,o).addScaledVector(uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function kf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ru(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kf(o,r,e+1/3),this.g=kf(o,r,e),this.b=kf(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){let n=s1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return ct.workingToColorSpace(Dn.copy(this),e),Math.round($e(Dn.r*255,0,255))*65536+Math.round($e(Dn.g*255,0,255))*256+Math.round($e(Dn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Yn){ct.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(Kl);let n=Ma(Ws.h,Kl.h,t),s=Ma(Ws.s,Kl.s,t),r=Ma(Ws.l,Kl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Be;Be.NAMES=s1;var Zm=0,ns=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Ar,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zi=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ys=Km();function Km(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Jm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=$e(i,-65504,65504),ys.floatView[0]=i;let e=ys.uint32View[0],t=e>>23&511;return ys.baseTable[t]+((e&8388607)>>ys.shiftTable[t])}function jm(i){let e=i>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[e]+(i&1023)]+ys.exponentTable[e],ys.floatView[0]}var Yi=class{static toHalfFloat(e){return Jm(e)}static fromHalfFloat(e){return jm(e)}},en=new k,Jl=new he,Qm=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_o(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_o(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_o(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_o(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_o(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array),s=zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}};var Ea=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=0,Ei=new Ue,Hf=new Mn,po=new k,fi=new di,ma=new di,vn=new k,xt=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Iu(e)?Ra:Ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(fi.min,ma.min),fi.expandByPoint(vn),vn.addVectors(fi.max,ma.max),fi.expandByPoint(vn)):(fi.expandByPoint(ma.min),fi.expandByPoint(ma.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)vn.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(e,l),vn.add(po)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new k,c[F]=new k;let l=new k,h=new k,f=new k,u=new he,d=new he,g=new he,x=new k,m=new k;function p(F,b,M){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,F),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[F].add(x),a[b].add(x),a[M].add(x),c[F].add(m),c[b].add(m),c[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,b=S.length;F<b;++F){let M=S[F],I=M.start,D=M.count;for(let P=I,O=I+D;P<O;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new k,y=new k,R=new k,C=new k;function E(F){R.fromBufferAttribute(s,F),C.copy(R);let b=a[F];v.copy(b),v.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(C,b);let I=y.dot(c[F])<0?-1:1;o.setXYZW(F,v.x,v.y,v.z,I)}for(let F=0,b=S.length;F<b;++F){let M=S[F],I=M.start,D=M.count;for(let P=I,O=I+D;P<O;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Bt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},np=new Ue,yr=new Ss,jl=new Wi,ip=new k,Ql=new k,$l=new k,ec=new k,Wf=new k,tc=new k,sp=new k,nc=new k,Ft=class extends Mn{constructor(e=new xt,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Wf.fromBufferAttribute(f,e),o?tc.addScaledVector(Wf,h):tc.addScaledVector(Wf.sub(t),h))}t.add(tc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(jl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(jl,ip)===null||yr.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),yr.copy(e.ray).applyMatrix4(np),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,R=v;y<R;y+=3){let C=a.getX(y),E=a.getX(y+1),F=a.getX(y+2);s=ic(this,p,e,n,l,h,f,C,E,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=ic(this,o,e,n,l,h,f,S,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,R=v;y<R;y+=3){let C=y,E=y+1,F=y+2;s=ic(this,p,e,n,l,h,f,C,E,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,v=m+1,y=m+2;s=ic(this,o,e,n,l,h,f,S,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function eg(i,e,t,n,s,r,o,a){let c;if(e.side===Cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ki,a),c===null)return null;nc.copy(a),nc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nc);return l<t.near||l>t.far?null:{distance:l,point:nc.clone(),object:i}}function ic(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ql),i.getVertexPosition(c,$l),i.getVertexPosition(l,ec);let h=eg(i,e,t,n,Ql,$l,ec,sp);if(h){let f=new k;Ys.getBarycoord(sp,Ql,$l,ec,f),s&&(h.uv=Ys.getInterpolatedAttribute(s,a,c,l,f,new he)),r&&(h.uv1=Ys.getInterpolatedAttribute(r,a,c,l,f,new he)),o&&(h.normal=Ys.getInterpolatedAttribute(o,a,c,l,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new k,materialIndex:0};Ys.getNormal(Ql,$l,ec,u.normal),h.face=u,h.barycoord=f}return h}var Xs=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function g(x,m,p,S,v,y,R,C,E,F,b){let M=y/E,I=R/F,D=y/2,P=R/2,O=C/2,N=E+1,T=F+1,_=0,A=0,w=new k;for(let B=0;B<T;B++){let L=B*I-P;for(let H=0;H<N;H++){let W=H*M-D;w[x]=W*S,w[m]=L*v,w[p]=O,l.push(w.x,w.y,w.z),w[x]=0,w[m]=0,w[p]=C>0?1:-1,h.push(w.x,w.y,w.z),f.push(H/E),f.push(1-B/F),_+=1}}for(let B=0;B<F;B++)for(let L=0;L<E;L++){let H=u+L+N*B,W=u+L+N*(B+1),j=u+(L+1)+N*(B+1),oe=u+(L+1)+N*B;c.push(H,W,oe),c.push(W,j,oe),A+=6}a.addGroup(d,A,b),d+=A,u+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let s in n)e[s]=n[s]}return e}function tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Xn={clone:Nr,merge:On},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ia=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new k,rp=new he,op=new he,Yt=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,rp,op),t.subVectors(op,rp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=-90,go=1,Zs=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new Yt(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new Yt(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new Yt(mo,go,e,t);a.layers=this.layers,this.add(a);let c=new Yt(mo,go,e,t);c.layers=this.layers,this.add(c);let l=new Yt(mo,go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Ln{constructor(e=[],t=Dr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ks=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:nn});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===on&&(t.minFilter=Tt),new Zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_n=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ap=new k,lp=new tt,cp=new tt,rg=new k,hp=new Ue,sc=new k,zf=new Wi,fp=new Ue,Yf=new Ss,Cr=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$f,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zf.copy(this.boundingSphere),zf.applyMatrix4(s),e.ray.intersectsSphere(zf)!==!1&&(fp.copy(s).invert(),Yf.copy(e.ray).applyMatrix4(fp),!(this.boundingBox!==null&&Yf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lp.fromBufferAttribute(s.attributes.skinIndex,e),cp.fromBufferAttribute(s.attributes.skinWeight,e),ap.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=cp.getComponent(r);if(o!==0){let a=lp.getComponent(r);hp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(rg.copy(ap).applyMatrix4(hp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ro=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends Ln{constructor(e=null,t=1,n=1,s,r,o,a,c,l=tn,h=tn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new Ue,og=new Ue,Pa=class i{constructor(e=[],t=[]){this.uuid=sr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:og;up.multiplyMatrices(a,t[r]),up.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nn(t,e,e,an,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ro),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},bs=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new Ue,dp=new Ue,rc=[],pp=new di,ag=new Ue,ga=new Ft,xa=new Wi,As=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),pp.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),xa.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),e.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),dp.multiplyMatrices(n,xo),ga.matrixWorld=dp,ga.raycast(e,rc);for(let o=0,a=rc.length;o<a;o++){let c=rc[o];c.instanceId=r,c.object=this,t.push(c)}rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(s*this.count),s,this.count,rh,Sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xf=new k,lg=new k,cg=new Je,qn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xf.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cg.getNormalMatrix(e),s=this.coplanarPoint(Xf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mr=new Wi,hg=new he(.5,.5),oc=new k,Js=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],v=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-o,d-h,p-g,R-S).normalize(),s[1].setComponents(l+o,d+h,p+g,R+S).normalize(),s[2].setComponents(l+a,d+f,p+x,R+v).normalize(),s[3].setComponents(l-a,d-f,p-x,R-v).normalize(),n)s[4].setComponents(c,u,m,y).normalize(),s[5].setComponents(l-c,d-u,p-m,R-y).normalize();else if(s[4].setComponents(l-c,d-u,p-m,R-y).normalize(),t===Gi)s[5].setComponents(l+c,d+u,p+m,R+y).normalize();else if(t===wa)s[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);let t=hg.distanceTo(e.center);return Mr.radius=.7071067811865476+t,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Io=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mp=new Ue,ru=new Ss,ac=new Wi,lc=new k,Ua=class extends Mn{constructor(e=new xt,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;mp.copy(s).invert(),ru.copy(e.ray).applyMatrix4(mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=l.getX(g);lc.fromBufferAttribute(f,m),gp(lc,m,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)lc.fromBufferAttribute(f,g),gp(lc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gp(i,e,t,n,s,r,o){let a=ru.distanceSqToPoint(i);if(a<t){let c=new k;ru.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends Ln{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Er=class extends Ln{constructor(e,t,n=tr,s,r,o,a=tn,c=tn,l,h=So,f=1){if(h!==So&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qa=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var La=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function S(){let y=new k,R=new k,C=0,E=(t-e)/n;for(let F=0;F<=r;F++){let b=[],M=F/r,I=M*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,O=P*c+a,N=Math.sin(O),T=Math.cos(O);R.x=I*N,R.y=-M*n+m,R.z=I*T,f.push(R.x,R.y,R.z),y.set(N,E,T).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-M),b.push(g++)}x.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){let M=x[b][F],I=x[b+1][F],D=x[b+1][F+1],P=x[b][F+1];(e>0||b!==0)&&(h.push(M,I,P),C+=3),(t>0||b!==r-1)&&(h.push(I,D,P),C+=3)}l.addGroup(p,C,0),p+=C}function v(y){let R=g,C=new he,E=new k,F=0,b=y===!0?e:t,M=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let O=D/s*c+a,N=Math.cos(O),T=Math.sin(O);E.x=b*T,E.y=m*M,E.z=b*N,f.push(E.x,E.y,E.z),u.push(0,M,0),C.x=N*.5+.5,C.y=T*.5*M+.5,d.push(C.x,C.y),g++}for(let D=0;D<s;D++){let P=R+D,O=I+D;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),F+=3}l.addGroup(p,F,y===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new Ue;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($e(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bo=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends Bo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var cc=new k,Zf=new Fu,Kf=new Fu,Jf=new Fu,Fo=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(cc.subVectors(s[0],s[1]).add(s[0]),l=cc);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zf.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),Kf.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),Jf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Kf.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Jf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Zf.calc(c),Kf.calc(c),Jf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function fg(i,e){let t=1-i;return t*t*e}function ug(i,e){return 2*(1-i)*i*e}function dg(i,e){return i*i*e}function Sa(i,e,t,n){return fg(i,e)+ug(i,t)+dg(i,n)}function pg(i,e){let t=1-i;return t*t*t*e}function mg(i,e){let t=1-i;return 3*t*t*i*e}function gg(i,e){return 3*(1-i)*i*i*e}function xg(i,e){return i*i*i*e}function ba(i,e,t,n,s){return pg(i,e)+mg(i,t)+gg(i,n)+xg(i,s)}var Na=class extends mi{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ba(e,s.x,r.x,o.x,a.x),ba(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends mi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ba(e,s.x,r.x,o.x,a.x),ba(e,s.y,r.y,o.y,a.y),ba(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends mi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends mi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends mi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Sa(e,s.x,r.x,o.x),Sa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends mi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Sa(e,s.x,r.x,o.x),Sa(e,s.y,r.y,o.y),Sa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(xp(a,c.x,l.x,h.x,f.x),xp(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},ou=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Fo,CubicBezierCurve:Na,CubicBezierCurve3:Sc,EllipseCurve:Bo,LineCurve:Oa,LineCurve3:bc,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ac,SplineCurve:Ga}),Tc=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ou[s.type]().fromJSON(s))}return this}},Po=class extends Tc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oa(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Va(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Na(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Bo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},br=class extends Po{constructor(e){super(e),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Po().fromJSON(s))}return this}};function vg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=r1(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=bg(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return ka(r,o,t,a,c,l,0),o}function r1(i,e,t,n,s){let r;if(s===Ug(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=vp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=vp(o/n|0,i[o],i[o+1],r);return r&&Uo(r,r.next)&&(Wa(r),r=r.next),r}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Uo(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ka(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Eg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?yg(i,n,s,r):_g(i)){e.push(c.i,i.i,l.i),Wa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Mg(Rr(i),e),ka(i,e,t,n,s,r,2)):o===2&&Sg(i,e,t,n,s,r):ka(Rr(i),e,t,n,s,r,1);break}}}function _g(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&_a(s,a,r,c,o,l,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),g=Math.min(h,f,u),x=Math.max(a,c,l),m=Math.max(h,f,u),p=au(d,g,e,t,n),S=au(x,m,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=S;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&_a(a,h,c,f,l,u,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&_a(a,h,c,f,l,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&_a(a,h,c,f,l,u,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&_a(a,h,c,f,l,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Uo(n,s)&&a1(n,t,t.next,s)&&Ha(n,s)&&Ha(s,n)&&(e.push(n.i,t.i,s.i),Wa(t),Wa(t.next),t=i=s),t=t.next}while(t!==i);return Rr(t)}function Sg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bg(o,a)){let c=l1(o,a);o=Rr(o,o.next),c=Rr(c,c.next),ka(o,e,t,n,s,r,0),ka(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=r1(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ig(l))}s.sort(Ag);for(let r=0;r<s.length;r++)t=Tg(s[r],t);return t}function Ag(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Tg(i,e){let t=wg(i,e);if(!t)return e;let n=l1(t,i);return Rr(n,n.next),Rr(t,t.next)}function wg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Uo(i,t))return t;do{if(Uo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&o1(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ha(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Cg(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Cg(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Eg(i,e,t,n){let s=i;do s.z===0&&(s.z=au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rg(s)}function Rg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ig(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function o1(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _a(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&o1(i,e,t,n,s,r,o,a)}function Bg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fg(i,e)&&(Ha(i,e)&&Ha(e,i)&&Pg(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Uo(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Uo(i,e){return i.x===e.x&&i.y===e.y}function a1(i,e,t,n){let s=fc(Ot(i,e,t)),r=fc(Ot(i,e,n)),o=fc(Ot(t,n,i)),a=fc(Ot(t,n,e));return!!(s!==r&&o!==a||s===0&&hc(i,t,e)||r===0&&hc(i,n,e)||o===0&&hc(t,i,n)||a===0&&hc(t,e,n))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function Fg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&a1(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ha(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function Pg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function l1(i,e){let t=lu(i.i,i.x,i.y),n=lu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vp(i,e,t,n){let s=lu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cu=class{static triangulate(e,t,n=2){return vg(e,t,n)}},es=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_p(e),yp(n,e);let o=e.length;t.forEach(_p);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,yp(n,t[c]);let a=cu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function _p(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var za=class i extends xt{constructor(e=new br([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Dg,v,y=!1,R,C,E,F;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,R=p.computeFrenetFrames(h,!1),C=new k,E=new k,F=new k),u||(m=0,d=0,g=0,x=0);let b=a.extractPoints(l),M=b.shape,I=b.holes;if(!es.isClockWise(M)){M=M.reverse();for(let re=0,le=I.length;re<le;re++){let ce=I[re];es.isClockWise(ce)&&(I[re]=ce.reverse())}}function P(re){let ce=10000000000000001e-36,se=re[0];for(let xe=1;xe<=re.length;xe++){let de=xe%re.length,Se=re[de],Oe=Se.x-se.x,Ge=Se.y-se.y,V=Oe*Oe+Ge*Ge,U=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(se.x),Math.abs(se.y)),X=ce*U*U;if(V<=X){re.splice(de,1),xe--;continue}se=Se}}P(M),I.forEach(P);let O=I.length,N=M;for(let re=0;re<O;re++){let le=I[re];M=M.concat(le)}function T(re,le,ce){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(le,ce)}let _=M.length;function A(re,le,ce){let se,xe,de,Se=re.x-le.x,Oe=re.y-le.y,Ge=ce.x-re.x,V=ce.y-re.y,U=Se*Se+Oe*Oe,X=Se*V-Oe*Ge;if(Math.abs(X)>Number.EPSILON){let te=Math.sqrt(U),fe=Math.sqrt(Ge*Ge+V*V),$=le.x-Oe/te,Ee=le.y+Se/te,pe=ce.x-V/fe,Te=ce.y+Ge/fe,Ie=((pe-$)*V-(Te-Ee)*Ge)/(Se*V-Oe*Ge);se=$+Se*Ie-re.x,xe=Ee+Oe*Ie-re.y;let me=se*se+xe*xe;if(me<=2)return new he(se,xe);de=Math.sqrt(me/2)}else{let te=!1;Se>Number.EPSILON?Ge>Number.EPSILON&&(te=!0):Se<-Number.EPSILON?Ge<-Number.EPSILON&&(te=!0):Math.sign(Oe)===Math.sign(V)&&(te=!0),te?(se=-Oe,xe=Se,de=Math.sqrt(U)):(se=Se,xe=Oe,de=Math.sqrt(U/2))}return new he(se/de,xe/de)}let w=[];for(let re=0,le=N.length,ce=le-1,se=re+1;re<le;re++,ce++,se++)ce===le&&(ce=0),se===le&&(se=0),w[re]=A(N[re],N[ce],N[se]);let B=[],L,H=w.concat();for(let re=0,le=O;re<le;re++){let ce=I[re];L=[];for(let se=0,xe=ce.length,de=xe-1,Se=se+1;se<xe;se++,de++,Se++)de===xe&&(de=0),Se===xe&&(Se=0),L[se]=A(ce[se],ce[de],ce[Se]);B.push(L),H=H.concat(L)}let W;if(m===0)W=es.triangulateShape(N,I);else{let re=[],le=[];for(let ce=0;ce<m;ce++){let se=ce/m,xe=d*Math.cos(se*Math.PI/2),de=g*Math.sin(se*Math.PI/2)+x;for(let Se=0,Oe=N.length;Se<Oe;Se++){let Ge=T(N[Se],w[Se],de);ie(Ge.x,Ge.y,-xe),se===0&&re.push(Ge)}for(let Se=0,Oe=O;Se<Oe;Se++){let Ge=I[Se];L=B[Se];let V=[];for(let U=0,X=Ge.length;U<X;U++){let te=T(Ge[U],L[U],de);ie(te.x,te.y,-xe),se===0&&V.push(te)}se===0&&le.push(V)}}W=es.triangulateShape(re,le)}let j=W.length,oe=g+x;for(let re=0;re<_;re++){let le=u?T(M[re],H[re],oe):M[re];y?(E.copy(R.normals[0]).multiplyScalar(le.x),C.copy(R.binormals[0]).multiplyScalar(le.y),F.copy(v[0]).add(E).add(C),ie(F.x,F.y,F.z)):ie(le.x,le.y,0)}for(let re=1;re<=h;re++)for(let le=0;le<_;le++){let ce=u?T(M[le],H[le],oe):M[le];y?(E.copy(R.normals[re]).multiplyScalar(ce.x),C.copy(R.binormals[re]).multiplyScalar(ce.y),F.copy(v[re]).add(E).add(C),ie(F.x,F.y,F.z)):ie(ce.x,ce.y,f/h*re)}for(let re=m-1;re>=0;re--){let le=re/m,ce=d*Math.cos(le*Math.PI/2),se=g*Math.sin(le*Math.PI/2)+x;for(let xe=0,de=N.length;xe<de;xe++){let Se=T(N[xe],w[xe],se);ie(Se.x,Se.y,f+ce)}for(let xe=0,de=I.length;xe<de;xe++){let Se=I[xe];L=B[xe];for(let Oe=0,Ge=Se.length;Oe<Ge;Oe++){let V=T(Se[Oe],L[Oe],se);y?ie(V.x,V.y+v[h-1].y,v[h-1].x+ce):ie(V.x,V.y,f+ce)}}}Y(),J();function Y(){let re=s.length/3;if(u){let le=0,ce=_*le;for(let se=0;se<j;se++){let xe=W[se];ae(xe[2]+ce,xe[1]+ce,xe[0]+ce)}le=h+m*2,ce=_*le;for(let se=0;se<j;se++){let xe=W[se];ae(xe[0]+ce,xe[1]+ce,xe[2]+ce)}}else{for(let le=0;le<j;le++){let ce=W[le];ae(ce[2],ce[1],ce[0])}for(let le=0;le<j;le++){let ce=W[le];ae(ce[0]+_*h,ce[1]+_*h,ce[2]+_*h)}}n.addGroup(re,s.length/3-re,0)}function J(){let re=s.length/3,le=0;Q(N,le),le+=N.length;for(let ce=0,se=I.length;ce<se;ce++){let xe=I[ce];Q(xe,le),le+=xe.length}n.addGroup(re,s.length/3-re,1)}function Q(re,le){let ce=re.length;for(;--ce>=0;){let se=ce,xe=ce-1;xe<0&&(xe=re.length-1);for(let de=0,Se=h+m*2;de<Se;de++){let Oe=_*de,Ge=_*(de+1),V=le+se+Oe,U=le+xe+Oe,X=le+xe+Ge,te=le+se+Ge;ye(V,U,X,te)}}}function ie(re,le,ce){c.push(re),c.push(le),c.push(ce)}function ae(re,le,ce){_e(re),_e(le),_e(ce);let se=s.length/3,xe=S.generateTopUV(n,s,se-3,se-2,se-1);G(xe[0]),G(xe[1]),G(xe[2])}function ye(re,le,ce,se){_e(re),_e(le),_e(se),_e(le),_e(ce),_e(se);let xe=s.length/3,de=S.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);G(de[0]),G(de[1]),G(de[3]),G(de[1]),G(de[2]),G(de[3])}function _e(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function G(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ou[s.type]().fromJSON(s)),new i(n,e.options)}},Dg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-f),new he(u,1-g),new he(x,1-p)]:[new he(a,1-c),new he(h,1-f),new he(d,1-g),new he(m,1-p)]}};function qg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*u-o;for(let v=0;v<l;v++){let y=v*f-r;g.push(y,-S,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let v=S+l*p,y=S+l*(p+1),R=S+1+l*(p+1),C=S+1+l*p;d.push(v,y,C),d.push(y,R,C)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new k,u=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let C=R/t;f.x=-e*Math.cos(s+C*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(s+C*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(C+y,1-v),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=h[p][S+1],y=h[p][S],R=h[p+1][S],C=h[p+1][S+1];(p!==0||o>0)&&d.push(v,y,C),(p!==n-1||c<Math.PI)&&d.push(y,R,C)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ya=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xa=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Za=class extends ns{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var wc=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends Br{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=e,a=2*t-n;break;case nu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tu:o=e,c=2*n-t;break;case nu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,S=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+S*o[l+R]+v*o[c+R]+y*o[f+R];return r}},Rc=class extends Br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Ic=class extends Br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uc(t,this.TimeBufferType),this.values=uc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uc(e.times,Array),values:uc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Lg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=xc;var js=class extends gi{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Aa;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="color";var Fc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="number";var Pc=class extends Br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ka=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends gi{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Aa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Dc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pl=new Dc,ws=class{constructor(e){this.manager=e!==void 0?e:pl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},hu=class extends Error{constructor(e,t){super(e),this.response=t}},Ja=class extends ws{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mo.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:s});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=_s[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,x=0,m=new ReadableStream({start(p){S();function S(){f.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let C=0,E=h.length;C<E;C++){let F=h[C];F.onProgress&&F.onProgress(R)}p.enqueue(y),S()}},v=>{p.error(v)})}}});return new Response(m)}else throw new hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Mo.add(`file:${e}`,l);let h=_s[e];delete _s[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=_s[e];if(h===void 0)throw this.manager.itemError(e),l;delete _s[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vo=new WeakMap,qc=class extends ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=vo.get(o);f===void 0&&(f=[],vo.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Ao("img");function c(){h(),t&&t(this);let f=vo.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}vo.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),Mo.remove(`image:${e}`);let u=vo.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}vo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ja=class extends ws{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Nn,a=new Ja(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:$i,o.wrapT=l.wrapT!==void 0?l.wrapT:$i,o.magFilter=l.magFilter!==void 0?l.magFilter:Tt,o.minFilter=l.minFilter!==void 0?l.minFilter:Tt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=on),l.mipmapCount===1&&(o.minFilter=Tt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},Qa=class extends ws{constructor(e){super(e)}load(e,t,n,s){let r=new Ln,o=new qc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Do=class extends Mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$a=class extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jf=new Ue,Mp=new k,Sp=new k,Lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),jf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bp=new Ue,va=new k,Qf=new k,fu=class extends Lc{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),va.setFromMatrixPosition(e.matrixWorld),n.position.copy(va),Qf.copy(n.position),Qf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qf),n.updateMatrixWorld(),s.makeTranslation(-va.x,-va.y,-va.z),bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp,n.coordinateSystem,n.reversedDepth)}},qo=class extends Do{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fr=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Lc{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},el=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},tl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Pu="\\[\\]\\.:\\/",Ng=new RegExp("["+Pu+"]","g"),Uu="[^"+Pu+"]",Og="[^"+Pu.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),Gg=/(WCOD+)?/.source.replace("WCOD",Og),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),Wg=new RegExp("^"+Vg+Gg+kg+Hg+"$"),zg=["material","materials","bones","map"],du=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=du;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S6=new Float32Array(1);var Ap=new Ue,nl=class{constructor(e,t,n=0,s=1/0){this.ray=new Ss(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ap.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ap),this}intersectObject(e,t=!0,n=[]){return pu(e,this,n,t),n.sort(Tp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)pu(e[s],this,n,t);return n.sort(Tp),n}};function Tp(i,e){return i.distance-e.distance}function pu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)pu(r[o],e,t,!0)}}var Lo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var il=class{constructor(){this.type="ShapePath",this.color=new Be,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Po,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let S=[];for(let v=0,y=p.length;v<y;v++){let R=p[v],C=new br;C.curves=R.curves,S.push(C)}return S}function n(p,S){let v=S.length,y=!1;for(let R=v-1,C=0;C<v;R=C++){let E=S[R],F=S[C],b=F.x-E.x,M=F.y-E.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(E=S[C],b=-b,F=S[R],M=-M),p.y<E.y||p.y>F.y)continue;if(p.y===E.y){if(p.x===E.x)return!0}else{let I=M*(p.x-E.x)-b*(p.y-E.y);if(I===0)return!0;if(I<0)continue;y=!y}}else{if(p.y!==E.y)continue;if(F.x<=p.x&&p.x<=E.x||E.x<=p.x&&p.x<=F.x)return!0}}return y}let s=es.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new br,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=e?!h:h;let f=[],u=[],d=[],g=0,x;u[g]=void 0,d[g]=[];for(let p=0,S=r.length;p<S;p++)a=r[p],x=a.getPoints(),o=s(x),o=e?!o:o,o?(!h&&u[g]&&g++,u[g]={s:new br,p:x},u[g].s.curves=a.curves,h&&g++,d[g]=[]):d[g].push({h:a,p:x[0]});if(!u[0])return t(r);if(u.length>1){let p=!1,S=0;for(let v=0,y=u.length;v<y;v++)f[v]=[];for(let v=0,y=u.length;v<y;v++){let R=d[v];for(let C=0;C<R.length;C++){let E=R[C],F=!0;for(let b=0;b<u.length;b++)n(E.p,u[b].p)&&(v!==b&&S++,F?(F=!1,f[b].push(E)):p=!0);F&&f[v].push(E)}}S>0&&p===!1&&(d=f)}let m;for(let p=0,S=u.length;p<S;p++){c=u[p].s,l.push(c),m=d[p];for(let v=0,y=m.length;v<y;v++)c.holes.push(m[v].h)}return l}},sl=class extends ts{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Du(i,e,t,n){let s=Yg(n);switch(t){case Au:return i*e;case rh:return i*e/s.components*s.byteLength;case oh:return i*e/s.components*s.byteLength;case wu:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case Tu:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case lh:return i*e*4/s.components*s.byteLength;case hl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case uh:return Math.max(i,16)*Math.max(e,8)/4;case ch:case fh:return Math.max(i,8)*Math.max(e,8)/2;case dh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Bh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yg(i){switch(i){case xi:case yu:return{byteLength:1,components:1};case Vo:case Mu:case vt:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case tr:case nh:case Sn:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function F1(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t2=`#ifdef USE_AOMAP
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
#endif`,n2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i2=`#ifdef USE_BATCHING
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
#endif`,s2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l2=`#ifdef USE_IRIDESCENCE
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
#endif`,c2=`#ifdef USE_BUMPMAP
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
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v2=`#define PI 3.141592653589793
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
} // validated`,_2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y2=`vec3 transformedNormal = objectNormal;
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
#endif`,M2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T2="gl_FragColor = linearToOutputTexel( gl_FragColor );",w2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C2=`#ifdef USE_ENVMAP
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
#endif`,E2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R2=`#ifdef USE_ENVMAP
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
#endif`,I2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q2=`#ifdef USE_GRADIENTMAP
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
}`,L2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V2=`uniform bool receiveShadow;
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
#endif`,G2=`#ifdef USE_ENVMAP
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
#endif`,k2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y2=`PhysicalMaterial material;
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
#endif`,X2=`struct PhysicalMaterial {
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
}`,Z2=`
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
#endif`,K2=`#if defined( RE_IndirectDiffuse )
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
#endif`,J2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s3=`#if defined( USE_POINTS_UV )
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
#endif`,r3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h3=`#ifdef USE_MORPHTARGETS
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
#endif`,f3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x3=`#ifdef USE_NORMALMAP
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
#endif`,v3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P3=`float getShadowMask() {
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
}`,U3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D3=`#ifdef USE_SKINNING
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
#endif`,q3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,N3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k3=`#ifdef USE_TRANSMISSION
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
#endif`,H3=`#ifdef USE_TRANSMISSION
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K3=`uniform sampler2D t2D;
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
}`,J3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e4=`#include <common>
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
}`,t4=`#if DEPTH_PACKING == 3200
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
}`,n4=`#define DISTANCE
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
}`,i4=`#define DISTANCE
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
}`,s4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o4=`uniform float scale;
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
}`,a4=`uniform vec3 diffuse;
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
}`,l4=`#include <common>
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
}`,c4=`uniform vec3 diffuse;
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
}`,h4=`#define LAMBERT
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
}`,f4=`#define LAMBERT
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
}`,u4=`#define MATCAP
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
}`,d4=`#define MATCAP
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
}`,p4=`#define NORMAL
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
}`,m4=`#define NORMAL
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
}`,g4=`#define PHONG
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
}`,x4=`#define PHONG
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
}`,v4=`#define STANDARD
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
}`,_4=`#define STANDARD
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
}`,y4=`#define TOON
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
}`,M4=`#define TOON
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
}`,S4=`uniform float size;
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
}`,b4=`uniform vec3 diffuse;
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
}`,A4=`#include <common>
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
}`,T4=`uniform vec3 color;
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
}`,w4=`uniform float rotation;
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
}`,C4=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Kg,alphahash_pars_fragment:Jg,alphamap_fragment:jg,alphamap_pars_fragment:Qg,alphatest_fragment:$g,alphatest_pars_fragment:e2,aomap_fragment:t2,aomap_pars_fragment:n2,batching_pars_vertex:i2,batching_vertex:s2,begin_vertex:r2,beginnormal_vertex:o2,bsdfs:a2,iridescence_fragment:l2,bumpmap_pars_fragment:c2,clipping_planes_fragment:h2,clipping_planes_pars_fragment:f2,clipping_planes_pars_vertex:u2,clipping_planes_vertex:d2,color_fragment:p2,color_pars_fragment:m2,color_pars_vertex:g2,color_vertex:x2,common:v2,cube_uv_reflection_fragment:_2,defaultnormal_vertex:y2,displacementmap_pars_vertex:M2,displacementmap_vertex:S2,emissivemap_fragment:b2,emissivemap_pars_fragment:A2,colorspace_fragment:T2,colorspace_pars_fragment:w2,envmap_fragment:C2,envmap_common_pars_fragment:E2,envmap_pars_fragment:R2,envmap_pars_vertex:I2,envmap_physical_pars_fragment:G2,envmap_vertex:B2,fog_vertex:F2,fog_pars_vertex:P2,fog_fragment:U2,fog_pars_fragment:D2,gradientmap_pars_fragment:q2,lightmap_pars_fragment:L2,lights_lambert_fragment:N2,lights_lambert_pars_fragment:O2,lights_pars_begin:V2,lights_toon_fragment:k2,lights_toon_pars_fragment:H2,lights_phong_fragment:W2,lights_phong_pars_fragment:z2,lights_physical_fragment:Y2,lights_physical_pars_fragment:X2,lights_fragment_begin:Z2,lights_fragment_maps:K2,lights_fragment_end:J2,logdepthbuf_fragment:j2,logdepthbuf_pars_fragment:Q2,logdepthbuf_pars_vertex:$2,logdepthbuf_vertex:e3,map_fragment:t3,map_pars_fragment:n3,map_particle_fragment:i3,map_particle_pars_fragment:s3,metalnessmap_fragment:r3,metalnessmap_pars_fragment:o3,morphinstance_vertex:a3,morphcolor_vertex:l3,morphnormal_vertex:c3,morphtarget_pars_vertex:h3,morphtarget_vertex:f3,normal_fragment_begin:u3,normal_fragment_maps:d3,normal_pars_fragment:p3,normal_pars_vertex:m3,normal_vertex:g3,normalmap_pars_fragment:x3,clearcoat_normal_fragment_begin:v3,clearcoat_normal_fragment_maps:_3,clearcoat_pars_fragment:y3,iridescence_pars_fragment:M3,opaque_fragment:S3,packing:b3,premultiplied_alpha_fragment:A3,project_vertex:T3,dithering_fragment:w3,dithering_pars_fragment:C3,roughnessmap_fragment:E3,roughnessmap_pars_fragment:R3,shadowmap_pars_fragment:I3,shadowmap_pars_vertex:B3,shadowmap_vertex:F3,shadowmask_pars_fragment:P3,skinbase_vertex:U3,skinning_pars_vertex:D3,skinning_vertex:q3,skinnormal_vertex:L3,specularmap_fragment:N3,specularmap_pars_fragment:O3,tonemapping_fragment:V3,tonemapping_pars_fragment:G3,transmission_fragment:k3,transmission_pars_fragment:H3,uv_pars_fragment:W3,uv_pars_vertex:z3,uv_vertex:Y3,worldpos_vertex:X3,background_vert:Z3,background_frag:K3,backgroundCube_vert:J3,backgroundCube_frag:j3,cube_vert:Q3,cube_frag:$3,depth_vert:e4,depth_frag:t4,distanceRGBA_vert:n4,distanceRGBA_frag:i4,equirect_vert:s4,equirect_frag:r4,linedashed_vert:o4,linedashed_frag:a4,meshbasic_vert:l4,meshbasic_frag:c4,meshlambert_vert:h4,meshlambert_frag:f4,meshmatcap_vert:u4,meshmatcap_frag:d4,meshnormal_vert:p4,meshnormal_frag:m4,meshphong_vert:g4,meshphong_frag:x4,meshphysical_vert:v4,meshphysical_frag:_4,meshtoon_vert:y4,meshtoon_frag:M4,points_vert:S4,points_frag:b4,shadow_vert:A4,shadow_frag:T4,sprite_vert:w4,sprite_frag:C4},Ce={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ss={basic:{uniforms:On([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:On([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:On([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:On([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:On([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:On([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:On([Ce.points,Ce.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:On([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:On([Ce.common,Ce.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:On([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:On([Ce.sprite,Ce.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:On([Ce.common,Ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:On([Ce.lights,Ce.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ss.physical={uniforms:On([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Nh={r:0,b:0,g:0},Or=new pi,E4=new Ue;function R4(i,e,t,n,s,r,o){let a=new Be(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,R=g(v);R===null?p(a,c):R&&R.isColor&&(p(R,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===ll)?(h===void 0&&(h=new Ft(new Xs(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Nr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Or.copy(y.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E4.makeRotationFromEuler(Or)),h.material.toneMapped=ct.getTransfer(R.colorSpace)!==Mt,(f!==R||u!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=R,u=R.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ft(new Ts(2,2),new ut({name:"BackgroundMaterial",uniforms:Nr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(R.colorSpace)!==Mt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=R,u=R.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Nh,Bu(i)),n.buffers.color.setClear(Nh.r,Nh.g,Nh.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:S}}function I4(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,I,D,P,O){let N=!1,T=f(P,D,I);r!==T&&(r=T,l(r.object)),N=d(M,P,D,O),N&&g(M,P,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(M,I,D,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,D){let P=D.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let N=O[I.id];N===void 0&&(N={},O[I.id]=N);let T=N[P];return T===void 0&&(T=u(c()),N[P]=T),T}function u(M){let I=[],D=[],P=[];for(let O=0;O<t;O++)I[O]=0,D[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,I,D,P){let O=r.attributes,N=I.attributes,T=0,_=D.getAttributes();for(let A in _)if(_[A].location>=0){let B=O[A],L=N[A];if(L===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(L=M.instanceColor)),B===void 0||B.attribute!==L||L&&B.data!==L.data)return!0;T++}return r.attributesNum!==T||r.index!==P}function g(M,I,D,P){let O={},N=I.attributes,T=0,_=D.getAttributes();for(let A in _)if(_[A].location>=0){let B=N[A];B===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));let L={};L.attribute=B,B&&B.data&&(L.data=B.data),O[A]=L,T++}r.attributes=O,r.attributesNum=T,r.index=P}function x(){let M=r.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let D=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;D[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),O[M]!==I&&(i.vertexAttribDivisor(M,I),O[M]=I)}function S(){let M=r.newAttributes,I=r.enabledAttributes;for(let D=0,P=I.length;D<P;D++)I[D]!==M[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function v(M,I,D,P,O,N,T){T===!0?i.vertexAttribIPointer(M,I,D,O,N):i.vertexAttribPointer(M,I,D,P,O,N)}function y(M,I,D,P){x();let O=P.attributes,N=D.getAttributes(),T=I.defaultAttributeValues;for(let _ in N){let A=N[_];if(A.location>=0){let w=O[_];if(w===void 0&&(_==="instanceMatrix"&&M.instanceMatrix&&(w=M.instanceMatrix),_==="instanceColor"&&M.instanceColor&&(w=M.instanceColor)),w!==void 0){let B=w.normalized,L=w.itemSize,H=e.get(w);if(H===void 0)continue;let W=H.buffer,j=H.type,oe=H.bytesPerElement,Y=j===i.INT||j===i.UNSIGNED_INT||w.gpuType===nh;if(w.isInterleavedBufferAttribute){let J=w.data,Q=J.stride,ie=w.offset;if(J.isInstancedInterleavedBuffer){for(let ae=0;ae<A.locationSize;ae++)p(A.location+ae,J.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<A.locationSize;ae++)m(A.location+ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ae=0;ae<A.locationSize;ae++)v(A.location+ae,L/A.locationSize,j,B,Q*oe,(ie+L/A.locationSize*ae)*oe,Y)}else{if(w.isInstancedBufferAttribute){for(let J=0;J<A.locationSize;J++)p(A.location+J,w.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let J=0;J<A.locationSize;J++)m(A.location+J);i.bindBuffer(i.ARRAY_BUFFER,W);for(let J=0;J<A.locationSize;J++)v(A.location+J,L/A.locationSize,j,B,L*oe,L/A.locationSize*J*oe,Y)}}else if(T!==void 0){let B=T[_];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(A.location,B);break;case 3:i.vertexAttrib3fv(A.location,B);break;case 4:i.vertexAttrib4fv(A.location,B);break;default:i.vertexAttrib1fv(A.location,B)}}}}S()}function R(){F();for(let M in n){let I=n[M];for(let D in I){let P=I[D];for(let O in P)h(P[O].object),delete P[O];delete I[D]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let D in I){let P=I[D];for(let O in P)h(P[O].object),delete P[O];delete I[D]}delete n[M.id]}function E(M){for(let I in n){let D=n[I];if(D[M.id]===void 0)continue;let P=D[M.id];for(let O in P)h(P[O].object),delete P[O];delete D[M.id]}}function F(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function B4(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function F4(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==an&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let F=E===vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Sn&&!F)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function P4(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,v=S*4,y=p.clippingState||null;c.value=y,y=h(g,u,v,d);for(let R=0;R!==v;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function U4(i){let e=new WeakMap;function t(o,a){return a===Oo?o.mapping=Dr:a===eh&&(o.mapping=qr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oo||a===eh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ks(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ko=4,c1=[.125,.215,.35,.446,.526,.582],kr=20,qu=new Fr,h1=new Be,Lu=null,Nu=0,Ou=0,Vu=!1,Gr=(1+Math.sqrt(5))/2,Go=1/Gr,f1=[new k(-Gr,Go,0),new k(Gr,Go,0),new k(-Go,0,Gr),new k(Go,0,Gr),new k(0,Gr,-Go),new k(0,Gr,Go),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],D4=new k,Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=D4}=r;Lu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lu,Nu,Ou),this._renderer.xr.enabled=Vu,e.scissorTest=!1,Oh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:vt,format:an,colorSpace:Hi,depthBuffer:!1},s=u1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u1(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q4(r)),this._blurMaterial=L4(r,e,t)}return s}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,qu)}_sceneToCubeUV(e,t,n,s,r){let c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(h1),f.toneMapping=Cs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new zi({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),m=new Ft(new Xs,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(h1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let R=this._cubeSize;Oh(s,y*R,v>2?R:0,R,R),f.setRenderTarget(s),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Dr||e.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=p1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Oh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,qu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=f1[(s-r-1)%f1.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ft(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*kr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):kr;m>kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kr}`);let p=[],S=0;for(let E=0;E<kr;++E){let F=E/x,b=Math.exp(-F*F/2);p.push(b),E===0?S+=b:E<m&&(S+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let y=this._sizeLods[s],R=3*y*(s>v-ko?s-v+ko:0),C=4*(this._cubeSize-y);Oh(t,R,C,3*y,2*y),c.setRenderTarget(t),c.render(f,qu)}};function q4(i){let e=[],t=[],n=[],s=i,r=i-ko+1+c1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ko?c=c1[o-i+ko-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let E=C%3*2/3-1,F=C>2?0:-1,b=[E,F,0,E+2/3,F,0,E+2/3,F+1,0,E,F,0,E+2/3,F+1,0,E,F+1,0];S.set(b,x*g*C),v.set(u,m*g*C);let M=[C,C,C,C,C,C];y.set(M,p*g*C)}let R=new xt;R.setAttribute("position",new Bt(S,x)),R.setAttribute("uv",new Bt(v,m)),R.setAttribute("faceIndex",new Bt(y,p)),e.push(R),s>ko&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function u1(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=ll,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function L4(i,e,t){let n=new Float32Array(kr),s=new k(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function d1(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function p1(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Ju(){return`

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
	`}function N4(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oo||c===eh,h=c===Dr||c===qr;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Wo(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Wo(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function O4(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&To("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function V4(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let v=0,y=S.length;v<y;v+=3){let R=S[v+0],C=S[v+1],E=S[v+2];u.push(R,C,C,E,E,R)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let R=v+0,C=v+1,E=v+2;u.push(R,C,C,E,E,R)}}else return;let m=new(Iu(u)?Ra:Ea)(u,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function G4(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function k4(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function H4(i,e,t){let n=new WeakMap,s=new tt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*R*4*f),E=new Ca(C,y,R,f);E.type=Sn,E.needsUpdate=!0;let F=v*4;for(let M=0;M<f;M++){let I=m[M],D=p[M],P=S[M],O=y*R*4*M;for(let N=0;N<I.count;N++){let T=N*F;d===!0&&(s.fromBufferAttribute(I,N),C[O+T+0]=s.x,C[O+T+1]=s.y,C[O+T+2]=s.z,C[O+T+3]=0),g===!0&&(s.fromBufferAttribute(D,N),C[O+T+4]=s.x,C[O+T+5]=s.y,C[O+T+6]=s.z,C[O+T+7]=0),x===!0&&(s.fromBufferAttribute(P,N),C[O+T+8]=s.x,C[O+T+9]=s.y,C[O+T+10]=s.z,C[O+T+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new he(y,R)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function W4(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var P1=new Ln,m1=new Er(1,1),U1=new Ca,D1=new yc,q1=new Ba,g1=[],x1=[],v1=new Float32Array(16),_1=new Float32Array(9),y1=new Float32Array(4);function zo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=g1[s];if(r===void 0&&(r=new Float32Array(s),g1[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kh(i,e){let t=x1[e];t===void 0&&(t=new Int32Array(e),x1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z4(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function X4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Z4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function K4(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;y1.set(n),i.uniformMatrix2fv(this.addr,!1,y1),cn(t,n)}}function J4(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;_1.set(n),i.uniformMatrix3fv(this.addr,!1,_1),cn(t,n)}}function j4(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;v1.set(n),i.uniformMatrix4fv(this.addr,!1,v1),cn(t,n)}}function Q4(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function e5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function t5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function n5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function s5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function r5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function o5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(m1.compareFunction=Cu,r=m1):r=P1,t.setTexture2D(e||r,s)}function a5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||D1,s)}function l5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||q1,s)}function c5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||U1,s)}function h5(i){switch(i){case 5126:return z4;case 35664:return Y4;case 35665:return X4;case 35666:return Z4;case 35674:return K4;case 35675:return J4;case 35676:return j4;case 5124:case 35670:return Q4;case 35667:case 35671:return $4;case 35668:case 35672:return e5;case 35669:case 35673:return t5;case 5125:return n5;case 36294:return i5;case 36295:return s5;case 36296:return r5;case 35678:case 36198:case 36298:case 36306:case 35682:return o5;case 35679:case 36299:case 36307:return a5;case 35680:case 36300:case 36308:case 36293:return l5;case 36289:case 36303:case 36311:case 36292:return c5}}function f5(i,e){i.uniform1fv(this.addr,e)}function u5(i,e){let t=zo(e,this.size,2);i.uniform2fv(this.addr,t)}function d5(i,e){let t=zo(e,this.size,3);i.uniform3fv(this.addr,t)}function p5(i,e){let t=zo(e,this.size,4);i.uniform4fv(this.addr,t)}function m5(i,e){let t=zo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g5(i,e){let t=zo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x5(i,e){let t=zo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v5(i,e){i.uniform1iv(this.addr,e)}function _5(i,e){i.uniform2iv(this.addr,e)}function y5(i,e){i.uniform3iv(this.addr,e)}function M5(i,e){i.uniform4iv(this.addr,e)}function S5(i,e){i.uniform1uiv(this.addr,e)}function b5(i,e){i.uniform2uiv(this.addr,e)}function A5(i,e){i.uniform3uiv(this.addr,e)}function T5(i,e){i.uniform4uiv(this.addr,e)}function w5(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||P1,r[o])}function C5(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||D1,r[o])}function E5(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||q1,r[o])}function R5(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||U1,r[o])}function I5(i){switch(i){case 5126:return f5;case 35664:return u5;case 35665:return d5;case 35666:return p5;case 35674:return m5;case 35675:return g5;case 35676:return x5;case 5124:case 35670:return v5;case 35667:case 35671:return _5;case 35668:case 35672:return y5;case 35669:case 35673:return M5;case 5125:return S5;case 36294:return b5;case 36295:return A5;case 36296:return T5;case 35678:case 36198:case 36298:case 36306:case 35682:return w5;case 35679:case 36299:case 36307:return C5;case 35680:case 36300:case 36308:case 36293:return E5;case 36289:case 36303:case 36311:case 36292:return R5}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h5(t.type)}},Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I5(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function M1(i,e){i.seq.push(e),i.map[e.id]=e}function B5(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),o=Gu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){M1(t,l===void 0?new ku(a,i,e):new Hu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Wu(a),M1(t,f)),t=f}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);B5(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function S1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F5=37297,P5=0;function U5(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var b1=new Je;function D5(i){ct._getMatrix(b1,ct.workingColorSpace,i);let e=`mat3( ${b1.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function A1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+U5(i.getShaderSource(e),a)}else return r}function q5(i,e){let t=D5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L5(i,e){let t;switch(e){case Zc:t="Linear";break;case Kc:t="Reinhard";break;case Jc:t="Cineon";break;case No:t="ACESFilmic";break;case Qc:t="AgX";break;case $c:t="Neutral";break;case jc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new k;function N5(){ct.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function V5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ml(i){return i!==""}function T1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k5=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(k5,W5)}var H5=new Map;function W5(i,e){let t=et[e];if(t===void 0){let n=H5.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zu(t)}var z5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C1(i){return i.replace(z5,Y5)}function Y5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function X5(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===is&&(e="SHADOWMAP_TYPE_VSM"),e}function Z5(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dr:case qr:e="ENVMAP_TYPE_CUBE";break;case ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K5(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qr:e="ENVMAP_MODE_REFRACTION";break}return e}function J5(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case kp:e="ENVMAP_BLENDING_MIX";break;case Hp:e="ENVMAP_BLENDING_ADD";break}return e}function j5(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q5(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=X5(t),l=Z5(t),h=K5(t),f=J5(t),u=j5(t),d=O5(t),g=V5(r),x=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ml).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ml).join(`
`),p.length>0&&(p+=`
`)):(m=[E1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),p=[E1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?et.tonemapping_pars_fragment:"",t.toneMapping!==Cs?L5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,q5("linearToOutputTexel",t.outputColorSpace),N5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ml).join(`
`)),o=zu(o),o=T1(o,t),o=w1(o,t),a=zu(a),a=T1(a,t),a=w1(a,t),o=C1(o),a=C1(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,y=S+p+a,R=S1(s,s.VERTEX_SHADER,v),C=S1(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(C)||"",N=D.trim(),T=P.trim(),_=O.trim(),A=!0,w=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,C);else{let B=A1(s,R,"vertex"),L=A1(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+B+`
`+L)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(T===""||_==="")&&(w=!1);w&&(I.diagnostics={runnable:A,programLog:N,vertexShader:{log:T,prefix:m},fragmentShader:{log:_,prefix:p}})}s.deleteShader(R),s.deleteShader(C),F=new Ho(s,x),b=G5(s,x)}let F;this.getUniforms=function(){return F===void 0&&E(this),F};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,F5)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P5++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var $5=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xu(e),t.set(e,n)),n}},Xu=class{constructor(e){this.id=$5++,this.code=e,this.usedTimes=0}};function ex(i,e,t,n,s,r,o){let a=new Co,c=new Yu,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,D,P){let O=D.fog,N=P.geometry,T=b.isMeshStandardMaterial?D.environment:null,_=(b.isMeshStandardMaterial?t:e).get(b.envMap||T),A=_&&_.mapping===ll?_.image.height:null,w=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let B=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,L=B!==void 0?B.length:0,H=0;N.morphAttributes.position!==void 0&&(H=1),N.morphAttributes.normal!==void 0&&(H=2),N.morphAttributes.color!==void 0&&(H=3);let W,j,oe,Y;if(w){let ft=ss[w];W=ft.vertexShader,j=ft.fragmentShader}else W=b.vertexShader,j=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let J=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ie=P.isInstancedMesh===!0,ae=P.isBatchedMesh===!0,ye=!!b.map,_e=!!b.matcap,G=!!_,re=!!b.aoMap,le=!!b.lightMap,ce=!!b.bumpMap,se=!!b.normalMap,xe=!!b.displacementMap,de=!!b.emissiveMap,Se=!!b.metalnessMap,Oe=!!b.roughnessMap,Ge=b.anisotropy>0,V=b.clearcoat>0,U=b.dispersion>0,X=b.iridescence>0,te=b.sheen>0,fe=b.transmission>0,$=Ge&&!!b.anisotropyMap,Ee=V&&!!b.clearcoatMap,pe=V&&!!b.clearcoatNormalMap,Te=V&&!!b.clearcoatRoughnessMap,Ie=X&&!!b.iridescenceMap,me=X&&!!b.iridescenceThicknessMap,we=te&&!!b.sheenColorMap,Ve=te&&!!b.sheenRoughnessMap,qe=!!b.specularMap,Ae=!!b.specularColorMap,ke=!!b.specularIntensityMap,z=fe&&!!b.transmissionMap,ge=fe&&!!b.thicknessMap,be=!!b.gradientMap,Fe=!!b.alphaMap,ve=b.alphaTest>0,ue=!!b.alphaHash,De=!!b.extensions,Ke=Cs;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let St={shaderID:w,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:j,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ae,batchingColor:ae&&P._colorsTexture!==null,instancing:ie,instancingColor:ie&&P.instanceColor!==null,instancingMorph:ie&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Hi,alphaToCoverage:!!b.alphaToCoverage,map:ye,matcap:_e,envMap:G,envMapMode:G&&_.mapping,envMapCubeUVHeight:A,aoMap:re,lightMap:le,bumpMap:ce,normalMap:se,displacementMap:u&&xe,emissiveMap:de,normalMapObjectSpace:se&&b.normalMapType===Zp,normalMapTangentSpace:se&&b.normalMapType===Lh,metalnessMap:Se,roughnessMap:Oe,anisotropy:Ge,anisotropyMap:$,clearcoat:V,clearcoatMap:Ee,clearcoatNormalMap:pe,clearcoatRoughnessMap:Te,dispersion:U,iridescence:X,iridescenceMap:Ie,iridescenceThicknessMap:me,sheen:te,sheenColorMap:we,sheenRoughnessMap:Ve,specularMap:qe,specularColorMap:Ae,specularIntensityMap:ke,transmission:fe,transmissionMap:z,thicknessMap:ge,gradientMap:be,opaque:b.transparent===!1&&b.blending===Ar&&b.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ve,alphaHash:ue,combine:b.combine,mapUv:ye&&x(b.map.channel),aoMapUv:re&&x(b.aoMap.channel),lightMapUv:le&&x(b.lightMap.channel),bumpMapUv:ce&&x(b.bumpMap.channel),normalMapUv:se&&x(b.normalMap.channel),displacementMapUv:xe&&x(b.displacementMap.channel),emissiveMapUv:de&&x(b.emissiveMap.channel),metalnessMapUv:Se&&x(b.metalnessMap.channel),roughnessMapUv:Oe&&x(b.roughnessMap.channel),anisotropyMapUv:$&&x(b.anisotropyMap.channel),clearcoatMapUv:Ee&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(b.sheenRoughnessMap.channel),specularMapUv:qe&&x(b.specularMap.channel),specularColorMapUv:Ae&&x(b.specularColorMap.channel),specularIntensityMapUv:ke&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:ge&&x(b.thicknessMap.channel),alphaMapUv:Fe&&x(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(se||Ge),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(ye||Fe),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:H,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:ye&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===Cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(S(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function S(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],I;if(M){let D=ss[M];I=Xn.clone(D.uniforms)}else I=b.uniforms;return I}function R(b,M){let I;for(let D=0,P=h.length;D<P;D++){let O=h[D];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new Q5(i,M,b,r),h.push(I)),I}function C(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:F}}function tx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function R1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function I1(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,g,x,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||nx),n.length>1&&n.sort(u||R1),s.length>1&&s.sort(u||R1)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ix(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new I1,i.set(n,[o])):s>=r.length?(o=new I1,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Be};break;case"SpotLight":t={position:new k,direction:new k,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ox=0;function ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lx(i){let e=new sx,t=rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new Ue,o=new Ue;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,v=0,y=0,R=0,C=0,E=0;l.sort(ax);for(let b=0,M=l.length;b<M;b++){let I=l[b],D=I.color,P=I.intensity,O=I.distance,N=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*P,f+=D.g*P,u+=D.b*P;else if(I.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(I.sh.coefficients[T],P);E++}else if(I.isDirectionalLight){let T=e.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let _=I.shadow,A=t.get(I);A.shadowIntensity=_.intensity,A.shadowBias=_.bias,A.shadowNormalBias=_.normalBias,A.shadowRadius=_.radius,A.shadowMapSize=_.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=T,d++}else if(I.isSpotLight){let T=e.get(I);T.position.setFromMatrixPosition(I.matrixWorld),T.color.copy(D).multiplyScalar(P),T.distance=O,T.coneCos=Math.cos(I.angle),T.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),T.decay=I.decay,n.spot[x]=T;let _=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,_.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=_.matrix,I.castShadow){let A=t.get(I);A.shadowIntensity=_.intensity,A.shadowBias=_.bias,A.shadowNormalBias=_.normalBias,A.shadowRadius=_.radius,A.shadowMapSize=_.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=N,y++}x++}else if(I.isRectAreaLight){let T=e.get(I);T.color.copy(D).multiplyScalar(P),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=T,m++}else if(I.isPointLight){let T=e.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),T.distance=I.distance,T.decay=I.decay,I.castShadow){let _=I.shadow,A=t.get(I);A.shadowIntensity=_.intensity,A.shadowBias=_.bias,A.shadowNormalBias=_.normalBias,A.shadowRadius=_.radius,A.shadowMapSize=_.mapSize,A.shadowCameraNear=_.camera.near,A.shadowCameraFar=_.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=T,g++}else if(I.isHemisphereLight){let T=e.get(I);T.skyColor.copy(I.color).multiplyScalar(P),T.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[p]=T,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==S||F.numPointShadows!==v||F.numSpotShadows!==y||F.numSpotMaps!==R||F.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,F.directionalLength=d,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=S,F.numPointShadows=v,F.numSpotShadows=y,F.numSpotMaps=R,F.numLightProbes=E,n.version=ox++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function B1(i){let e=new lx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new B1(i),e.set(s,[a])):r>=o.length?(a=new B1(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`;function ux(i,e,t){let n=new Js,s=new he,r=new he,o=new tt,a=new wc({depthPacking:Xp}),c=new Cc,l={},h=t.maxTextureSize,f={[ki]:Cn,[Cn]:ki,[Wt]:Wt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:hx,fragmentShader:fx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let p=this.type;this.render=function(C,E,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(nn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=p!==is&&this.type===is,O=p===is&&this.type!==is;for(let N=0,T=C.length;N<T;N++){let _=C[N],A=_.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",_,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let w=A.getFrameExtents();if(s.multiply(w),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/w.x),s.x=r.x*w.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/w.y),s.y=r.y*w.y,A.mapSize.y=r.y)),A.map===null||P===!0||O===!0){let L=this.type!==is?{minFilter:tn,magFilter:tn}:{};A.map!==null&&A.map.dispose(),A.map=new qt(s.x,s.y,L),A.map.texture.name=_.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let B=A.getViewportCount();for(let L=0;L<B;L++){let H=A.getViewport(L);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),D.viewport(o),A.updateMatrices(_,L),n=A.getFrustum(),y(E,F,A.camera,_,this.type)}A.isPointLightShadow!==!0&&this.type===is&&S(A,F),A.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,I)};function S(C,E){let F=e.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qt(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,F,u,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,F,d,x,null)}function v(C,E,F,b){let M=null,I=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)M=I;else if(M=F.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,P=E.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let N=O[P];N===void 0&&(N=M.clone(),O[P]=N,E.addEventListener("dispose",R)),M=N}if(M.visible=E.visible,M.wireframe=E.wireframe,b===is?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=F}return M}function y(C,E,F,b,M){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===is)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let P=e.update(C),O=C.material;if(Array.isArray(O)){let N=P.groups;for(let T=0,_=N.length;T<_;T++){let A=N[T],w=O[A.materialIndex];if(w&&w.visible){let B=v(C,w,b,M);C.onBeforeShadow(i,C,E,F,P,B,A),i.renderBufferDirect(F,null,P,B,C,A),C.onAfterShadow(i,C,E,F,P,B,A)}}}else if(O.visible){let N=v(C,O,b,M);C.onBeforeShadow(i,C,E,F,P,N,null),i.renderBufferDirect(F,null,P,N,C,null),C.onAfterShadow(i,C,E,F,P,N,null)}}let D=C.children;for(let P=0,O=D.length;P<O;P++)y(D[P],E,F,b,M)}function R(C){C.target.removeEventListener("dispose",R);for(let F in l){let b=l[F],M=C.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var dx={[Gc]:kc,[Hc]:Yc,[Wc]:Xc,[Tr]:zc,[kc]:Gc,[Yc]:Hc,[Xc]:Wc,[zc]:Tr};function px(i,e){function t(){let z=!1,ge=new tt,be=null,Fe=new tt(0,0,0,0);return{setMask:function(ve){be!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),be=ve)},setLocked:function(ve){z=ve},setClear:function(ve,ue,De,Ke,St){St===!0&&(ve*=Ke,ue*=Ke,De*=Ke),ge.set(ve,ue,De,Ke),Fe.equals(ge)===!1&&(i.clearColor(ve,ue,De,Ke),Fe.copy(ge))},reset:function(){z=!1,be=null,Fe.set(-1,0,0,0)}}}function n(){let z=!1,ge=!1,be=null,Fe=null,ve=null;return{setReversed:function(ue){if(ge!==ue){let De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ge=ue;let Ke=ve;ve=null,this.setClear(Ke)}},getReversed:function(){return ge},setTest:function(ue){ue?J(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ue){be!==ue&&!z&&(i.depthMask(ue),be=ue)},setFunc:function(ue){if(ge&&(ue=dx[ue]),Fe!==ue){switch(ue){case Gc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ue}},setLocked:function(ue){z=ue},setClear:function(ue){ve!==ue&&(ge&&(ue=1-ue),i.clearDepth(ue),ve=ue)},reset:function(){z=!1,be=null,Fe=null,ve=null,ge=!1}}}function s(){let z=!1,ge=null,be=null,Fe=null,ve=null,ue=null,De=null,Ke=null,St=null;return{setTest:function(ft){z||(ft?J(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(ft){ge!==ft&&!z&&(i.stencilMask(ft),ge=ft)},setFunc:function(ft,ai,jn){(be!==ft||Fe!==ai||ve!==jn)&&(i.stencilFunc(ft,ai,jn),be=ft,Fe=ai,ve=jn)},setOp:function(ft,ai,jn){(ue!==ft||De!==ai||Ke!==jn)&&(i.stencilOp(ft,ai,jn),ue=ft,De=ai,Ke=jn)},setLocked:function(ft){z=ft},setClear:function(ft){St!==ft&&(i.clearStencil(ft),St=ft)},reset:function(){z=!1,ge=null,be=null,Fe=null,ve=null,ue=null,De=null,Ke=null,St=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,R=null,C=null,E=new Be(0,0,0),F=0,b=!1,M=null,I=null,D=null,P=null,O=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,_=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(_=parseFloat(/^WebGL (\d)/.exec(A)[1]),T=_>=1):A.indexOf("OpenGL ES")!==-1&&(_=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),T=_>=2);let w=null,B={},L=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),W=new tt().fromArray(L),j=new tt().fromArray(H);function oe(z,ge,be,Fe){let ve=new Uint8Array(4),ue=i.createTexture();i.bindTexture(z,ue),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<be;De++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ge+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ue}let Y={};Y[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Tr),ce(!1),se(mu),J(i.CULL_FACE),re(nn);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Q(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ie(z,ge){return f[z]!==ge?(i.bindFramebuffer(z,ge),f[z]=ge,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ge),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ae(z,ge){let be=d,Fe=!1;if(z){be=u.get(ge),be===void 0&&(be=[],u.set(ge,be));let ve=z.textures;if(be.length!==ve.length||be[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,De=ve.length;ue<De;ue++)be[ue]=i.COLOR_ATTACHMENT0+ue;be.length=ve.length,Fe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(be)}function ye(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let _e={[ui]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};_e[Ip]=i.MIN,_e[Bp]=i.MAX;let G={[Pr]:i.ZERO,[Fp]:i.ONE,[Pp]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[al]:i.DST_COLOR,[ol]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function re(z,ge,be,Fe,ve,ue,De,Ke,St,ft){if(z===nn){x===!0&&(Q(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),z!==Vc){if(z!==m||ft!==b){if((p!==ui||y!==ui)&&(i.blendEquation(i.FUNC_ADD),p=ui,y=ui),ft)switch(z){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,v=null,R=null,C=null,E.set(0,0,0),F=0,m=z,b=ft}return}ve=ve||ge,ue=ue||be,De=De||Fe,(ge!==p||ve!==y)&&(i.blendEquationSeparate(_e[ge],_e[ve]),p=ge,y=ve),(be!==S||Fe!==v||ue!==R||De!==C)&&(i.blendFuncSeparate(G[be],G[Fe],G[ue],G[De]),S=be,v=Fe,R=ue,C=De),(Ke.equals(E)===!1||St!==F)&&(i.blendColor(Ke.r,Ke.g,Ke.b,St),E.copy(Ke),F=St),m=z,b=!1}function le(z,ge){z.side===Wt?Q(i.CULL_FACE):J(i.CULL_FACE);let be=z.side===Cn;ge&&(be=!be),ce(be),z.blending===Ar&&z.transparent===!1?re(nn):re(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Fe=z.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function se(z){z!==wp?(J(i.CULL_FACE),z!==I&&(z===mu?i.cullFace(i.BACK):z===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),I=z}function xe(z){z!==D&&(T&&i.lineWidth(z),D=z)}function de(z,ge,be){z?(J(i.POLYGON_OFFSET_FILL),(P!==ge||O!==be)&&(i.polygonOffset(ge,be),P=ge,O=be)):Q(i.POLYGON_OFFSET_FILL)}function Se(z){z?J(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function Oe(z){z===void 0&&(z=i.TEXTURE0+N-1),w!==z&&(i.activeTexture(z),w=z)}function Ge(z,ge,be){be===void 0&&(w===null?be=i.TEXTURE0+N-1:be=w);let Fe=B[be];Fe===void 0&&(Fe={type:void 0,texture:void 0},B[be]=Fe),(Fe.type!==z||Fe.texture!==ge)&&(w!==be&&(i.activeTexture(be),w=be),i.bindTexture(z,ge||Y[z]),Fe.type=z,Fe.texture=ge)}function V(){let z=B[w];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(z){W.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),W.copy(z))}function Ve(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function qe(z,ge){let be=l.get(ge);be===void 0&&(be=new WeakMap,l.set(ge,be));let Fe=be.get(z);Fe===void 0&&(Fe=i.getUniformBlockIndex(ge,z.name),be.set(z,Fe))}function Ae(z,ge){let Fe=l.get(ge).get(z);c.get(ge)!==Fe&&(i.uniformBlockBinding(ge,Fe,z.__bindingPointIndex),c.set(ge,Fe))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},w=null,B={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,R=null,C=null,E=new Be(0,0,0),F=0,b=!1,M=null,I=null,D=null,P=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:Q,bindFramebuffer:ie,drawBuffers:ae,useProgram:ye,setBlending:re,setMaterial:le,setFlipSided:ce,setCullFace:se,setLineWidth:xe,setPolygonOffset:de,setScissorTest:Se,activeTexture:Oe,bindTexture:Ge,unbindTexture:V,compressedTexImage2D:U,compressedTexImage3D:X,texImage2D:Ie,texImage3D:me,updateUBOMapping:qe,uniformBlockBinding:Ae,texStorage2D:pe,texStorage3D:Te,texSubImage2D:te,texSubImage3D:fe,compressedTexSubImage2D:$,compressedTexSubImage3D:Ee,scissor:we,viewport:Ve,reset:ke}}function mx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(V,U){return d?new OffscreenCanvas(V,U):Ao("canvas")}function x(V,U,X){let te=1,fe=Ge(V);if((fe.width>X||fe.height>X)&&(te=X/Math.max(fe.width,fe.height)),te<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let $=Math.floor(te*fe.width),Ee=Math.floor(te*fe.height);f===void 0&&(f=g($,Ee));let pe=U?g($,Ee):f;return pe.width=$,pe.height=Ee,pe.getContext("2d").drawImage(V,0,0,$,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+$+"x"+Ee+")."),pe}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),V;return V}function m(V){return V.generateMipmaps}function p(V){i.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(V,U,X,te,fe=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let $=U;if(U===i.RED&&(X===i.FLOAT&&($=i.R32F),X===i.HALF_FLOAT&&($=i.R16F),X===i.UNSIGNED_BYTE&&($=i.R8)),U===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.R8UI),X===i.UNSIGNED_SHORT&&($=i.R16UI),X===i.UNSIGNED_INT&&($=i.R32UI),X===i.BYTE&&($=i.R8I),X===i.SHORT&&($=i.R16I),X===i.INT&&($=i.R32I)),U===i.RG&&(X===i.FLOAT&&($=i.RG32F),X===i.HALF_FLOAT&&($=i.RG16F),X===i.UNSIGNED_BYTE&&($=i.RG8)),U===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.RG8UI),X===i.UNSIGNED_SHORT&&($=i.RG16UI),X===i.UNSIGNED_INT&&($=i.RG32UI),X===i.BYTE&&($=i.RG8I),X===i.SHORT&&($=i.RG16I),X===i.INT&&($=i.RG32I)),U===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.RGB8UI),X===i.UNSIGNED_SHORT&&($=i.RGB16UI),X===i.UNSIGNED_INT&&($=i.RGB32UI),X===i.BYTE&&($=i.RGB8I),X===i.SHORT&&($=i.RGB16I),X===i.INT&&($=i.RGB32I)),U===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.RGBA8UI),X===i.UNSIGNED_SHORT&&($=i.RGBA16UI),X===i.UNSIGNED_INT&&($=i.RGBA32UI),X===i.BYTE&&($=i.RGBA8I),X===i.SHORT&&($=i.RGBA16I),X===i.INT&&($=i.RGBA32I)),U===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),U===i.RGBA){let Ee=fe?Ta:ct.getTransfer(te);X===i.FLOAT&&($=i.RGBA32F),X===i.HALF_FLOAT&&($=i.RGBA16F),X===i.UNSIGNED_BYTE&&($=Ee===Mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(V,U){let X;return V?U===null||U===tr||U===nr?X=i.DEPTH24_STENCIL8:U===Sn?X=i.DEPTH32F_STENCIL8:U===Vo&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===tr||U===nr?X=i.DEPTH_COMPONENT24:U===Sn?X=i.DEPTH_COMPONENT32F:U===Vo&&(X=i.DEPTH_COMPONENT16),X}function R(V,U){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==tn&&V.minFilter!==Tt?Math.log2(Math.max(U.width,U.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?U.mipmaps.length:1}function C(V){let U=V.target;U.removeEventListener("dispose",C),F(U),U.isVideoTexture&&h.delete(U)}function E(V){let U=V.target;U.removeEventListener("dispose",E),M(U)}function F(V){let U=n.get(V);if(U.__webglInit===void 0)return;let X=V.source,te=u.get(X);if(te){let fe=te[U.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&b(V),Object.keys(te).length===0&&u.delete(X)}n.remove(V)}function b(V){let U=n.get(V);i.deleteTexture(U.__webglTexture);let X=V.source,te=u.get(X);delete te[U.__cacheKey],o.memory.textures--}function M(V){let U=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(U.__webglFramebuffer[te]))for(let fe=0;fe<U.__webglFramebuffer[te].length;fe++)i.deleteFramebuffer(U.__webglFramebuffer[te][fe]);else i.deleteFramebuffer(U.__webglFramebuffer[te]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[te])}else{if(Array.isArray(U.__webglFramebuffer))for(let te=0;te<U.__webglFramebuffer.length;te++)i.deleteFramebuffer(U.__webglFramebuffer[te]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let te=0;te<U.__webglColorRenderbuffer.length;te++)U.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[te]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let X=V.textures;for(let te=0,fe=X.length;te<fe;te++){let $=n.get(X[te]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(X[te])}n.remove(V)}let I=0;function D(){I=0}function P(){let V=I;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),I+=1,V}function O(V){let U=[];return U.push(V.wrapS),U.push(V.wrapT),U.push(V.wrapR||0),U.push(V.magFilter),U.push(V.minFilter),U.push(V.anisotropy),U.push(V.internalFormat),U.push(V.format),U.push(V.type),U.push(V.generateMipmaps),U.push(V.premultiplyAlpha),U.push(V.flipY),U.push(V.unpackAlignment),U.push(V.colorSpace),U.join()}function N(V,U){let X=n.get(V);if(V.isVideoTexture&&Se(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&X.__version!==V.version){let te=V.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,V,U);return}}else V.isExternalTexture&&(X.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+U)}function T(V,U){let X=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&X.__version!==V.version){Y(X,V,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+U)}function _(V,U){let X=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&X.__version!==V.version){Y(X,V,U);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+U)}function A(V,U){let X=n.get(V);if(V.version>0&&X.__version!==V.version){J(X,V,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+U)}let w={[yn]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},B={[tn]:i.NEAREST,[zp]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[on]:i.LINEAR_MIPMAP_LINEAR},L={[Kp]:i.NEVER,[t1]:i.ALWAYS,[Jp]:i.LESS,[Cu]:i.LEQUAL,[jp]:i.EQUAL,[e1]:i.GEQUAL,[Qp]:i.GREATER,[$p]:i.NOTEQUAL};function H(V,U){if(U.type===Sn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Tt||U.magFilter===th||U.magFilter===cl||U.magFilter===on||U.minFilter===Tt||U.minFilter===th||U.minFilter===cl||U.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,w[U.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,w[U.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,w[U.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,B[U.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,B[U.minFilter]),U.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,L[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===tn||U.minFilter!==cl&&U.minFilter!==on||U.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function W(V,U){let X=!1;V.__webglInit===void 0&&(V.__webglInit=!0,U.addEventListener("dispose",C));let te=U.source,fe=u.get(te);fe===void 0&&(fe={},u.set(te,fe));let $=O(U);if($!==V.__cacheKey){fe[$]===void 0&&(fe[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),fe[$].usedTimes++;let Ee=fe[V.__cacheKey];Ee!==void 0&&(fe[V.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(U)),V.__cacheKey=$,V.__webglTexture=fe[$].texture}return X}function j(V,U,X){return Math.floor(Math.floor(V/X)/U)}function oe(V,U,X,te){let $=V.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,X,te,U.data);else{$.sort((me,we)=>me.start-we.start);let Ee=0;for(let me=1;me<$.length;me++){let we=$[Ee],Ve=$[me],qe=we.start+we.count,Ae=j(Ve.start,U.width,4),ke=j(we.start,U.width,4);Ve.start<=qe+1&&Ae===ke&&j(Ve.start+Ve.count-1,U.width,4)===Ae?we.count=Math.max(we.count,Ve.start+Ve.count-we.start):(++Ee,$[Ee]=Ve)}$.length=Ee+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let me=0,we=$.length;me<we;me++){let Ve=$[me],qe=Math.floor(Ve.start/4),Ae=Math.ceil(Ve.count/4),ke=qe%U.width,z=Math.floor(qe/U.width),ge=Ae,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,ke,z,ge,be,X,te,U.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function Y(V,U,X){let te=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(te=i.TEXTURE_3D);let fe=W(V,U),$=U.source;t.bindTexture(te,V.__webglTexture,i.TEXTURE0+X);let Ee=n.get($);if($.version!==Ee.__version||fe===!0){t.activeTexture(i.TEXTURE0+X);let pe=ct.getPrimaries(ct.workingColorSpace),Te=U.colorSpace===Es?null:ct.getPrimaries(U.colorSpace),Ie=U.colorSpace===Es||pe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let me=x(U.image,!1,s.maxTextureSize);me=Oe(U,me);let we=r.convert(U.format,U.colorSpace),Ve=r.convert(U.type),qe=v(U.internalFormat,we,Ve,U.colorSpace,U.isVideoTexture);H(te,U);let Ae,ke=U.mipmaps,z=U.isVideoTexture!==!0,ge=Ee.__version===void 0||fe===!0,be=$.dataReady,Fe=R(U,me);if(U.isDepthTexture)qe=y(U.format===ir,U.type),ge&&(z?t.texStorage2D(i.TEXTURE_2D,1,qe,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,qe,me.width,me.height,0,we,Ve,null));else if(U.isDataTexture)if(ke.length>0){z&&ge&&t.texStorage2D(i.TEXTURE_2D,Fe,qe,ke[0].width,ke[0].height);for(let ve=0,ue=ke.length;ve<ue;ve++)Ae=ke[ve],z?be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ae.width,Ae.height,we,Ve,Ae.data):t.texImage2D(i.TEXTURE_2D,ve,qe,Ae.width,Ae.height,0,we,Ve,Ae.data);U.generateMipmaps=!1}else z?(ge&&t.texStorage2D(i.TEXTURE_2D,Fe,qe,me.width,me.height),be&&oe(U,me,we,Ve)):t.texImage2D(i.TEXTURE_2D,0,qe,me.width,me.height,0,we,Ve,me.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){z&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,qe,ke[0].width,ke[0].height,me.depth);for(let ve=0,ue=ke.length;ve<ue;ve++)if(Ae=ke[ve],U.format!==an)if(we!==null)if(z){if(be)if(U.layerUpdates.size>0){let De=Du(Ae.width,Ae.height,U.format,U.type);for(let Ke of U.layerUpdates){let St=Ae.data.subarray(Ke*De/Ae.data.BYTES_PER_ELEMENT,(Ke+1)*De/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Ke,Ae.width,Ae.height,1,we,St)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Ae.width,Ae.height,me.depth,we,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,qe,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Ae.width,Ae.height,me.depth,we,Ve,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,qe,Ae.width,Ae.height,me.depth,0,we,Ve,Ae.data)}else{z&&ge&&t.texStorage2D(i.TEXTURE_2D,Fe,qe,ke[0].width,ke[0].height);for(let ve=0,ue=ke.length;ve<ue;ve++)Ae=ke[ve],U.format!==an?we!==null?z?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,qe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ae.width,Ae.height,we,Ve,Ae.data):t.texImage2D(i.TEXTURE_2D,ve,qe,Ae.width,Ae.height,0,we,Ve,Ae.data)}else if(U.isDataArrayTexture)if(z){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,qe,me.width,me.height,me.depth),be)if(U.layerUpdates.size>0){let ve=Du(me.width,me.height,U.format,U.type);for(let ue of U.layerUpdates){let De=me.data.subarray(ue*ve/me.data.BYTES_PER_ELEMENT,(ue+1)*ve/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,we,Ve,De)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,we,Ve,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,me.width,me.height,me.depth,0,we,Ve,me.data);else if(U.isData3DTexture)z?(ge&&t.texStorage3D(i.TEXTURE_3D,Fe,qe,me.width,me.height,me.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,we,Ve,me.data)):t.texImage3D(i.TEXTURE_3D,0,qe,me.width,me.height,me.depth,0,we,Ve,me.data);else if(U.isFramebufferTexture){if(ge)if(z)t.texStorage2D(i.TEXTURE_2D,Fe,qe,me.width,me.height);else{let ve=me.width,ue=me.height;for(let De=0;De<Fe;De++)t.texImage2D(i.TEXTURE_2D,De,qe,ve,ue,0,we,Ve,null),ve>>=1,ue>>=1}}else if(ke.length>0){if(z&&ge){let ve=Ge(ke[0]);t.texStorage2D(i.TEXTURE_2D,Fe,qe,ve.width,ve.height)}for(let ve=0,ue=ke.length;ve<ue;ve++)Ae=ke[ve],z?be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,we,Ve,Ae):t.texImage2D(i.TEXTURE_2D,ve,qe,we,Ve,Ae);U.generateMipmaps=!1}else if(z){if(ge){let ve=Ge(me);t.texStorage2D(i.TEXTURE_2D,Fe,qe,ve.width,ve.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ve,me)}else t.texImage2D(i.TEXTURE_2D,0,qe,we,Ve,me);m(U)&&p(te),Ee.__version=$.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version}function J(V,U,X){if(U.image.length!==6)return;let te=W(V,U),fe=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+X);let $=n.get(fe);if(fe.version!==$.__version||te===!0){t.activeTexture(i.TEXTURE0+X);let Ee=ct.getPrimaries(ct.workingColorSpace),pe=U.colorSpace===Es?null:ct.getPrimaries(U.colorSpace),Te=U.colorSpace===Es||Ee===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ie=U.isCompressedTexture||U.image[0].isCompressedTexture,me=U.image[0]&&U.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!Ie&&!me?we[ue]=x(U.image[ue],!0,s.maxCubemapSize):we[ue]=me?U.image[ue].image:U.image[ue],we[ue]=Oe(U,we[ue]);let Ve=we[0],qe=r.convert(U.format,U.colorSpace),Ae=r.convert(U.type),ke=v(U.internalFormat,qe,Ae,U.colorSpace),z=U.isVideoTexture!==!0,ge=$.__version===void 0||te===!0,be=fe.dataReady,Fe=R(U,Ve);H(i.TEXTURE_CUBE_MAP,U);let ve;if(Ie){z&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ke,Ve.width,Ve.height);for(let ue=0;ue<6;ue++){ve=we[ue].mipmaps;for(let De=0;De<ve.length;De++){let Ke=ve[De];U.format!==an?qe!==null?z?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,0,0,Ke.width,Ke.height,qe,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,ke,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,0,0,Ke.width,Ke.height,qe,Ae,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,ke,Ke.width,Ke.height,0,qe,Ae,Ke.data)}}}else{if(ve=U.mipmaps,z&&ge){ve.length>0&&Fe++;let ue=Ge(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ke,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,qe,Ae,we[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ke,we[ue].width,we[ue].height,0,qe,Ae,we[ue].data);for(let De=0;De<ve.length;De++){let St=ve[De].image[ue].image;z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,0,0,St.width,St.height,qe,Ae,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,ke,St.width,St.height,0,qe,Ae,St.data)}}else{z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,qe,Ae,we[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ke,qe,Ae,we[ue]);for(let De=0;De<ve.length;De++){let Ke=ve[De];z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,0,0,qe,Ae,Ke.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,ke,qe,Ae,Ke.image[ue])}}}m(U)&&p(i.TEXTURE_CUBE_MAP),$.__version=fe.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version}function Q(V,U,X,te,fe,$){let Ee=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),Te=v(X.internalFormat,Ee,pe,X.colorSpace),Ie=n.get(U),me=n.get(X);if(me.__renderTarget=U,!Ie.__hasExternalTextures){let we=Math.max(1,U.width>>$),Ve=Math.max(1,U.height>>$);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,$,Te,we,Ve,U.depth,0,Ee,pe,null):t.texImage2D(fe,$,Te,we,Ve,0,Ee,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),de(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,fe,me.__webglTexture,0,xe(U)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,fe,me.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(V,U,X){if(i.bindRenderbuffer(i.RENDERBUFFER,V),U.depthBuffer){let te=U.depthTexture,fe=te&&te.isDepthTexture?te.type:null,$=y(U.stencilBuffer,fe),Ee=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=xe(U);de(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,$,U.width,U.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,$,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,$,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,V)}else{let te=U.textures;for(let fe=0;fe<te.length;fe++){let $=te[fe],Ee=r.convert($.format,$.colorSpace),pe=r.convert($.type),Te=v($.internalFormat,Ee,pe,$.colorSpace),Ie=xe(U);X&&de(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Te,U.width,U.height):de(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Te,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Te,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(V,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(U.depthTexture);te.__renderTarget=U,(!te.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),N(U.depthTexture,0);let fe=te.__webglTexture,$=xe(U);if(U.depthTexture.format===So)de(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(U.depthTexture.format===ir)de(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ye(V){let U=n.get(V),X=V.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==V.depthTexture){let te=V.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),te){let fe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,te.removeEventListener("dispose",fe)};te.addEventListener("dispose",fe),U.__depthDisposeCallback=fe}U.__boundDepthTexture=te}if(V.depthTexture&&!U.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let te=V.texture.mipmaps;te&&te.length>0?ae(U.__webglFramebuffer[0],V):ae(U.__webglFramebuffer,V)}else if(X){U.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[te]),U.__webglDepthbuffer[te]===void 0)U.__webglDepthbuffer[te]=i.createRenderbuffer(),ie(U.__webglDepthbuffer[te],V,!1);else{let fe=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=U.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,$)}}else{let te=V.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),ie(U.__webglDepthbuffer,V,!1);else{let fe=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(V,U,X){let te=n.get(V);U!==void 0&&Q(te.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ye(V)}function G(V){let U=V.texture,X=n.get(V),te=n.get(U);V.addEventListener("dispose",E);let fe=V.textures,$=V.isWebGLCubeRenderTarget===!0,Ee=fe.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=U.version,o.memory.textures++),$){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(U.mipmaps&&U.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let Te=0;Te<U.mipmaps.length;Te++)X.__webglFramebuffer[pe][Te]=i.createFramebuffer()}else X.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<U.mipmaps.length;pe++)X.__webglFramebuffer[pe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let pe=0,Te=fe.length;pe<Te;pe++){let Ie=n.get(fe[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&de(V)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<fe.length;pe++){let Te=fe[pe];X.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);let Ie=r.convert(Te.format,Te.colorSpace),me=r.convert(Te.type),we=v(Te.internalFormat,Ie,me,Te.colorSpace,V.isXRRenderTarget===!0),Ve=xe(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,we,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(X.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),H(i.TEXTURE_CUBE_MAP,U);for(let pe=0;pe<6;pe++)if(U.mipmaps&&U.mipmaps.length>0)for(let Te=0;Te<U.mipmaps.length;Te++)Q(X.__webglFramebuffer[pe][Te],V,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te);else Q(X.__webglFramebuffer[pe],V,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(U)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let pe=0,Te=fe.length;pe<Te;pe++){let Ie=fe[pe],me=n.get(Ie),we=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(we=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,me.__webglTexture),H(we,Ie),Q(X.__webglFramebuffer,V,Ie,i.COLOR_ATTACHMENT0+pe,we,0),m(Ie)&&p(we)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(pe=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,te.__webglTexture),H(pe,U),U.mipmaps&&U.mipmaps.length>0)for(let Te=0;Te<U.mipmaps.length;Te++)Q(X.__webglFramebuffer[Te],V,U,i.COLOR_ATTACHMENT0,pe,Te);else Q(X.__webglFramebuffer,V,U,i.COLOR_ATTACHMENT0,pe,0);m(U)&&p(pe),t.unbindTexture()}V.depthBuffer&&ye(V)}function re(V){let U=V.textures;for(let X=0,te=U.length;X<te;X++){let fe=U[X];if(m(fe)){let $=S(V),Ee=n.get(fe).__webglTexture;t.bindTexture($,Ee),p($),t.unbindTexture()}}}let le=[],ce=[];function se(V){if(V.samples>0){if(de(V)===!1){let U=V.textures,X=V.width,te=V.height,fe=i.COLOR_BUFFER_BIT,$=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(V),pe=U.length>1;if(pe)for(let Ie=0;Ie<U.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Te=V.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ie=0;Ie<U.length;Ie++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ie]);let me=n.get(U[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,X,te,0,0,X,te,fe,i.NEAREST),c===!0&&(le.length=0,ce.length=0,le.push(i.COLOR_ATTACHMENT0+Ie),V.depthBuffer&&V.resolveDepthBuffer===!1&&(le.push($),ce.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<U.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ie]);let me=n.get(U[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let U=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function xe(V){return Math.min(s.maxSamples,V.samples)}function de(V){let U=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Se(V){let U=o.render.frame;h.get(V)!==U&&(h.set(V,U),V.update())}function Oe(V,U){let X=V.colorSpace,te=V.format,fe=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||X!==Hi&&X!==Es&&(ct.getTransfer(X)===Mt?(te!==an||fe!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),U}function Ge(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=T,this.setTexture3D=_,this.setTextureCube=A,this.rebindTextures=_e,this.setupRenderTarget=G,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=de}function gx(i,e){function t(n,s=Es){let r,o=ct.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===Vo)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===tr)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===vt)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Tu)return i.RGB;if(n===an)return i.RGBA;if(n===So)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===wu)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===hl||n===fl||n===ul||n===dl)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===fh||n===uh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===ph)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===Sh||n===bh||n===Ah||n===Th||n===wh||n===Ch||n===Eh||n===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ch)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Bh||n===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ih)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Uh||n===Dh||n===qh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:xx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Zu,p={},S=t.getContextAttributes(),v=null,y=null,R=[],C=[],E=new he,F=null,b=new Yt;b.viewport=new tt;let M=new Yt;M.viewport=new tt;let I=[b,M],D=new Nc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=R[Y];return J===void 0&&(J=new Eo,R[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=R[Y];return J===void 0&&(J=new Eo,R[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=R[Y];return J===void 0&&(J=new Eo,R[Y]=J),J.getHandSpace()};function N(Y){let J=C.indexOf(Y.inputSource);if(J===-1)return;let Q=R[J];Q!==void 0&&(Q.update(Y.inputSource,Y.frame,l||o),Q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function T(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",_);for(let Y=0;Y<R.length;Y++){let J=C[Y];J!==null&&(C[Y]=null,R[Y].disconnect(J))}P=null,O=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),d=null,u=null,f=null,s=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",T),s.addEventListener("inputsourceschange",_),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ie=null,ae=null;S.depth&&(ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=S.stencil?ir:So,ie=S.stencil?nr:tr);let ye={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new qt(u.textureWidth,u.textureHeight,{format:an,type:xi,depthTexture:new Er(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qt(d.framebufferWidth,d.framebufferHeight,{format:an,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function _(Y){for(let J=0;J<Y.removed.length;J++){let Q=Y.removed[J],ie=C.indexOf(Q);ie>=0&&(C[ie]=null,R[ie].disconnect(Q))}for(let J=0;J<Y.added.length;J++){let Q=Y.added[J],ie=C.indexOf(Q);if(ie===-1){for(let ye=0;ye<R.length;ye++)if(ye>=C.length){C.push(Q),ie=ye;break}else if(C[ye]===null){C[ye]=Q,ie=ye;break}if(ie===-1)break}let ae=R[ie];ae&&ae.connect(Q)}}let A=new k,w=new k;function B(Y,J,Q){A.setFromMatrixPosition(J.matrixWorld),w.setFromMatrixPosition(Q.matrixWorld);let ie=A.distanceTo(w),ae=J.projectionMatrix.elements,ye=Q.projectionMatrix.elements,_e=ae[14]/(ae[10]-1),G=ae[14]/(ae[10]+1),re=(ae[9]+1)/ae[5],le=(ae[9]-1)/ae[5],ce=(ae[8]-1)/ae[0],se=(ye[8]+1)/ye[0],xe=_e*ce,de=_e*se,Se=ie/(-ce+se),Oe=Se*-ce;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Oe),Y.translateZ(Se),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ae[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ge=_e+Se,V=G+Se,U=xe-Oe,X=de+(ie-Oe),te=re*G/V*Ge,fe=le*G/V*Ge;Y.projectionMatrix.makePerspective(U,X,te,fe,Ge,V),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function L(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,Q=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),D.near=M.near=b.near=J,D.far=M.far=b.far=Q,(P!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,O=D.far),D.layers.mask=Y.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let ie=Y.parent,ae=D.cameras;L(D,ie);for(let ye=0;ye<ae.length;ye++)L(ae[ye],ie);ae.length===2?B(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),H(Y,D,ie)};function H(Y,J,Q){Q===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(Q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let W=null;function j(Y,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ie=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,ie=!0);for(let G=0;G<Q.length;G++){let re=Q[G],le=null;if(d!==null)le=d.getViewport(re);else{let se=f.getViewSubImage(u,re);le=se.viewport,G===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let ce=I[G];ce===void 0&&(ce=new Yt,ce.layers.enable(G),ce.viewport=new tt,I[G]=ce),ce.matrix.fromArray(re.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(re.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(le.x,le.y,le.width,le.height),G===0&&(D.matrix.copy(ce.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ie===!0&&D.cameras.push(ce)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let G=f.getDepthInformation(Q[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let G=0;G<Q.length;G++){let re=Q[G].camera;if(re){let le=p[re];le||(le=new qa,p[re]=le);let ce=f.getCameraImage(re);le.sourceTexture=ce}}}}for(let Q=0;Q<R.length;Q++){let ie=C[Q],ae=R[Q];ie!==null&&ae!==void 0&&ae.update(ie,J,l||o)}W&&W(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let oe=new F1;oe.setAnimationLoop(j),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},Vr=new pi,_x=new Ue;function yx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,Vr.copy(y),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Vr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){let y=v.program;n.uniformBlockBinding(S,y)}function l(S,v){let y=s[S.id];y===void 0&&(g(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(S,R);let C=e.render.frame;r[S.id]!==C&&(u(S),r[S.id]=C)}function h(S){let v=f();S.__bindingPointIndex=v;let y=i.createBuffer(),R=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],y=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,E=y.length;C<E;C++){let F=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,M=F.length;b<M;b++){let I=F[b];if(d(I,C,b,R)===!0){let D=I.__offset,P=Array.isArray(I.value)?I.value:[I.value],O=0;for(let N=0;N<P.length;N++){let T=P[N],_=x(T);typeof T=="number"||typeof T=="boolean"?(I.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,D+O,I.__data)):T.isMatrix3?(I.__data[0]=T.elements[0],I.__data[1]=T.elements[1],I.__data[2]=T.elements[2],I.__data[3]=0,I.__data[4]=T.elements[3],I.__data[5]=T.elements[4],I.__data[6]=T.elements[5],I.__data[7]=0,I.__data[8]=T.elements[6],I.__data[9]=T.elements[7],I.__data[10]=T.elements[8],I.__data[11]=0):(T.toArray(I.__data,O),O+=_.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,v,y,R){let C=S.value,E=v+"_"+y;if(R[E]===void 0)return typeof C=="number"||typeof C=="boolean"?R[E]=C:R[E]=C.clone(),!0;{let F=R[E];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return R[E]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(S){let v=S.uniforms,y=0,R=16;for(let E=0,F=v.length;E<F;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,I=b.length;M<I;M++){let D=b[M],P=Array.isArray(D.value)?D.value:[D.value];for(let O=0,N=P.length;O<N;O++){let T=P[O],_=x(T),A=y%R,w=A%_.boundary,B=A+w;y+=w,B!==0&&R-B<_.storage&&(y+=R-B),D.__data=new Float32Array(_.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=_.storage}}}let C=y%R;return C>0&&(y+=R-C),S.__size=y,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Gh=class{constructor(e={}){let{canvas:t=n1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=Yn;let C=0,E=0,F=null,b=-1,M=null,I=new tt,D=new tt,P=null,O=new Be(0),N=0,T=t.width,_=t.height,A=1,w=null,B=null,L=new tt(0,0,T,_),H=new tt(0,0,T,_),W=!1,j=new Js,oe=!1,Y=!1,J=new Ue,Q=new k,ie=new tt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function _e(){return F===null?A:1}let G=n;function re(q,Z){return t.getContext(q,Z)}try{let q={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),G===null){let Z="webgl2";if(G=re(Z,q),G===null)throw re(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(q){throw console.error("THREE.WebGLRenderer: "+q.message),q}let le,ce,se,xe,de,Se,Oe,Ge,V,U,X,te,fe,$,Ee,pe,Te,Ie,me,we,Ve,qe,Ae,ke;function z(){le=new O4(G),le.init(),qe=new gx(G,le),ce=new F4(G,le,e,qe),se=new px(G,le),ce.reversedDepthBuffer&&u&&se.buffers.depth.setReversed(!0),xe=new k4(G),de=new tx,Se=new mx(G,le,se,de,ce,qe,xe),Oe=new U4(y),Ge=new N4(y),V=new Zg(G),Ae=new I4(G,V),U=new V4(G,V,xe,Ae),X=new W4(G,U,V,xe),me=new H4(G,ce,Se),pe=new P4(de),te=new ex(y,Oe,Ge,le,ce,Ae,pe),fe=new yx(y,de),$=new ix,Ee=new cx(le),Ie=new R4(y,Oe,Ge,se,X,d,c),Te=new ux(y,X,ce),ke=new Mx(G,xe,ce,se),we=new B4(G,le,xe),Ve=new G4(G,le,xe),xe.programs=te.programs,y.capabilities=ce,y.extensions=le,y.properties=de,y.renderLists=$,y.shadowMap=Te,y.state=se,y.info=xe}z();let ge=new Ku(y,G);this.xr=ge,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let q=le.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=le.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(q){q!==void 0&&(A=q,this.setSize(T,_,!1))},this.getSize=function(q){return q.set(T,_)},this.setSize=function(q,Z,ee=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=q,_=Z,t.width=Math.floor(q*A),t.height=Math.floor(Z*A),ee===!0&&(t.style.width=q+"px",t.style.height=Z+"px"),this.setViewport(0,0,q,Z)},this.getDrawingBufferSize=function(q){return q.set(T*A,_*A).floor()},this.setDrawingBufferSize=function(q,Z,ee){T=q,_=Z,A=ee,t.width=Math.floor(q*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,q,Z)},this.getCurrentViewport=function(q){return q.copy(I)},this.getViewport=function(q){return q.copy(L)},this.setViewport=function(q,Z,ee,ne){q.isVector4?L.set(q.x,q.y,q.z,q.w):L.set(q,Z,ee,ne),se.viewport(I.copy(L).multiplyScalar(A).round())},this.getScissor=function(q){return q.copy(H)},this.setScissor=function(q,Z,ee,ne){q.isVector4?H.set(q.x,q.y,q.z,q.w):H.set(q,Z,ee,ne),se.scissor(D.copy(H).multiplyScalar(A).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(q){se.setScissorTest(W=q)},this.setOpaqueSort=function(q){w=q},this.setTransparentSort=function(q){B=q},this.getClearColor=function(q){return q.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(q=!0,Z=!0,ee=!0){let ne=0;if(q){let K=!1;if(F!==null){let Me=F.texture.format;K=Me===lh||Me===ah||Me===oh}if(K){let Me=F.texture.type,Re=Me===xi||Me===tr||Me===Vo||Me===nr||Me===ih||Me===sh,Le=Ie.getClearColor(),Pe=Ie.getClearAlpha(),Xe=Le.r,Ze=Le.g,He=Le.b;Re?(g[0]=Xe,g[1]=Ze,g[2]=He,g[3]=Pe,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Xe,x[1]=Ze,x[2]=He,x[3]=Pe,G.clearBufferiv(G.COLOR,0,x))}else ne|=G.COLOR_BUFFER_BIT}Z&&(ne|=G.DEPTH_BUFFER_BIT),ee&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ie.dispose(),$.dispose(),Ee.dispose(),de.dispose(),Oe.dispose(),Ge.dispose(),X.dispose(),Ae.dispose(),ke.dispose(),te.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",jn),ge.removeEventListener("sessionend",Ti),Qi.stop()};function be(q){q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let q=xe.autoReset,Z=Te.enabled,ee=Te.autoUpdate,ne=Te.needsUpdate,K=Te.type;z(),xe.autoReset=q,Te.enabled=Z,Te.autoUpdate=ee,Te.needsUpdate=ne,Te.type=K}function ve(q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function ue(q){let Z=q.target;Z.removeEventListener("dispose",ue),De(Z)}function De(q){Ke(q),de.remove(q)}function Ke(q){let Z=de.get(q).programs;Z!==void 0&&(Z.forEach(function(ee){te.releaseProgram(ee)}),q.isShaderMaterial&&te.releaseShaderCache(q))}this.renderBufferDirect=function(q,Z,ee,ne,K,Me){Z===null&&(Z=ae);let Re=K.isMesh&&K.matrixWorld.determinant()<0,Le=hm(q,Z,ee,ne,K);se.setMaterial(ne,Re);let Pe=ee.index,Xe=1;if(ne.wireframe===!0){if(Pe=U.getWireframeAttribute(ee),Pe===void 0)return;Xe=2}let Ze=ee.drawRange,He=ee.attributes.position,lt=Ze.start*Xe,At=(Ze.start+Ze.count)*Xe;Me!==null&&(lt=Math.max(lt,Me.start*Xe),At=Math.min(At,(Me.start+Me.count)*Xe)),Pe!==null?(lt=Math.max(lt,0),At=Math.min(At,Pe.count)):He!=null&&(lt=Math.max(lt,0),At=Math.min(At,He.count));let Ht=At-lt;if(Ht<0||Ht===1/0)return;Ae.setup(K,ne,Le,ee,Pe);let Ut,Et=we;if(Pe!==null&&(Ut=V.get(Pe),Et=Ve,Et.setIndex(Ut)),K.isMesh)ne.wireframe===!0?(se.setLineWidth(ne.wireframeLinewidth*_e()),Et.setMode(G.LINES)):Et.setMode(G.TRIANGLES);else if(K.isLine){let We=ne.linewidth;We===void 0&&(We=1),se.setLineWidth(We*_e()),K.isLineSegments?Et.setMode(G.LINES):K.isLineLoop?Et.setMode(G.LINE_LOOP):Et.setMode(G.LINE_STRIP)}else K.isPoints?Et.setMode(G.POINTS):K.isSprite&&Et.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let We=K._multiDrawStarts,Lt=K._multiDrawCounts,gt=K._multiDrawCount,li=Pe?V.get(Pe).bytesPerElement:1,io=de.get(ne).currentProgram.getUniforms();for(let ci=0;ci<gt;ci++)io.setValue(G,"_gl_DrawID",ci),Et.render(We[ci]/li,Lt[ci])}else if(K.isInstancedMesh)Et.renderInstances(lt,Ht,K.count);else if(ee.isInstancedBufferGeometry){let We=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Lt=Math.min(ee.instanceCount,We);Et.renderInstances(lt,Ht,Lt)}else Et.render(lt,Ht)};function St(q,Z,ee){q.transparent===!0&&q.side===Wt&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,Gl(q,Z,ee),q.side=ki,q.needsUpdate=!0,Gl(q,Z,ee),q.side=Wt):Gl(q,Z,ee)}this.compile=function(q,Z,ee=null){ee===null&&(ee=q),p=Ee.get(ee),p.init(Z),v.push(p),ee.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),q!==ee&&q.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ne=new Set;return q.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Me=K.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let Le=Me[Re];St(Le,ee,K),ne.add(Le)}else St(Me,ee,K),ne.add(Me)}),p=v.pop(),ne},this.compileAsync=function(q,Z,ee=null){let ne=this.compile(q,Z,ee);return new Promise(K=>{function Me(){if(ne.forEach(function(Re){de.get(Re).currentProgram.isReady()&&ne.delete(Re)}),ne.size===0){K(q);return}setTimeout(Me,10)}le.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ft=null;function ai(q){ft&&ft(q)}function jn(){Qi.stop()}function Ti(){Qi.start()}let Qi=new F1;Qi.setAnimationLoop(ai),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(q){ft=q,ge.setAnimationLoop(q),q===null?Qi.stop():Qi.start()},ge.addEventListener("sessionstart",jn),ge.addEventListener("sessionend",Ti),this.render=function(q,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(Z),Z=ge.getCamera()),q.isScene===!0&&q.onBeforeRender(y,q,Z,F),p=Ee.get(q,v.length),p.init(Z),v.push(p),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(J,Gi,Z.reversedDepth),Y=this.localClippingEnabled,oe=pe.init(this.clippingPlanes,Y),m=$.get(q,S.length),m.init(),S.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Me=y.xr.getDepthSensingMesh();Me!==null&&mr(Me,Z,-1/0,y.sortObjects)}mr(q,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(w,B),ye=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ye&&Ie.addToRenderList(m,q),this.info.render.frame++,oe===!0&&pe.beginShadows();let ee=p.state.shadowsArray;Te.render(ee,q,Z),oe===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,K=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let Me=Z.cameras;if(K.length>0)for(let Re=0,Le=Me.length;Re<Le;Re++){let Pe=Me[Re];Os(ne,K,q,Pe)}ye&&Ie.render(q);for(let Re=0,Le=Me.length;Re<Le;Re++){let Pe=Me[Re];no(m,q,Pe,Pe.viewport)}}else K.length>0&&Os(ne,K,q,Z),ye&&Ie.render(q),no(m,q,Z);F!==null&&E===0&&(Se.updateMultisampleRenderTarget(F),Se.updateRenderTargetMipmap(F)),q.isScene===!0&&q.onAfterRender(y,q,Z),Ae.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],oe===!0&&pe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function mr(q,Z,ee,ne){if(q.visible===!1)return;if(q.layers.test(Z.layers)){if(q.isGroup)ee=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(Z);else if(q.isLight)p.pushLight(q),q.castShadow&&p.pushShadow(q);else if(q.isSprite){if(!q.frustumCulled||j.intersectsSprite(q)){ne&&ie.setFromMatrixPosition(q.matrixWorld).applyMatrix4(J);let Re=X.update(q),Le=q.material;Le.visible&&m.push(q,Re,Le,ee,ie.z,null)}}else if((q.isMesh||q.isLine||q.isPoints)&&(!q.frustumCulled||j.intersectsObject(q))){let Re=X.update(q),Le=q.material;if(ne&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),ie.copy(q.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ie.copy(Re.boundingSphere.center)),ie.applyMatrix4(q.matrixWorld).applyMatrix4(J)),Array.isArray(Le)){let Pe=Re.groups;for(let Xe=0,Ze=Pe.length;Xe<Ze;Xe++){let He=Pe[Xe],lt=Le[He.materialIndex];lt&&lt.visible&&m.push(q,Re,lt,ee,ie.z,He)}}else Le.visible&&m.push(q,Re,Le,ee,ie.z,null)}}let Me=q.children;for(let Re=0,Le=Me.length;Re<Le;Re++)mr(Me[Re],Z,ee,ne)}function no(q,Z,ee,ne){let K=q.opaque,Me=q.transmissive,Re=q.transparent;p.setupLightsView(ee),oe===!0&&pe.setGlobalState(y.clippingPlanes,ee),ne&&se.viewport(I.copy(ne)),K.length>0&&gr(K,Z,ee),Me.length>0&&gr(Me,Z,ee),Re.length>0&&gr(Re,Z,ee),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Os(q,Z,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new qt(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?vt:xi,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Me=p.state.transmissionRenderTarget[ne.id],Re=ne.viewport||I;Me.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),Pe=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(Me),y.getClearColor(O),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),ye&&Ie.render(ee);let Ze=y.toneMapping;y.toneMapping=Cs;let He=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),oe===!0&&pe.setGlobalState(y.clippingPlanes,ne),gr(q,ee,ne),Se.updateMultisampleRenderTarget(Me),Se.updateRenderTargetMipmap(Me),le.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let At=0,Ht=Z.length;At<Ht;At++){let Ut=Z[At],Et=Ut.object,We=Ut.geometry,Lt=Ut.material,gt=Ut.group;if(Lt.side===Wt&&Et.layers.test(ne.layers)){let li=Lt.side;Lt.side=Cn,Lt.needsUpdate=!0,ds(Et,ee,ne,We,Lt,gt),Lt.side=li,Lt.needsUpdate=!0,lt=!0}}lt===!0&&(Se.updateMultisampleRenderTarget(Me),Se.updateRenderTargetMipmap(Me))}y.setRenderTarget(Le,Pe,Xe),y.setClearColor(O,N),He!==void 0&&(ne.viewport=He),y.toneMapping=Ze}function gr(q,Z,ee){let ne=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Me=q.length;K<Me;K++){let Re=q[K],Le=Re.object,Pe=Re.geometry,Xe=Re.group,Ze=Re.material;Ze.allowOverride===!0&&ne!==null&&(Ze=ne),Le.layers.test(ee.layers)&&ds(Le,Z,ee,Pe,Ze,Xe)}}function ds(q,Z,ee,ne,K,Me){q.onBeforeRender(y,Z,ee,ne,K,Me),q.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),K.onBeforeRender(y,Z,ee,ne,q,Me),K.transparent===!0&&K.side===Wt&&K.forceSinglePass===!1?(K.side=Cn,K.needsUpdate=!0,y.renderBufferDirect(ee,Z,ne,K,q,Me),K.side=ki,K.needsUpdate=!0,y.renderBufferDirect(ee,Z,ne,K,q,Me),K.side=Wt):y.renderBufferDirect(ee,Z,ne,K,q,Me),q.onAfterRender(y,Z,ee,ne,K,Me)}function Gl(q,Z,ee){Z.isScene!==!0&&(Z=ae);let ne=de.get(q),K=p.state.lights,Me=p.state.shadowsArray,Re=K.state.version,Le=te.getParameters(q,K.state,Me,Z,ee),Pe=te.getProgramCacheKey(Le),Xe=ne.programs;ne.environment=q.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(q.isMeshStandardMaterial?Ge:Oe).get(q.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&q.envMap===null?Z.environmentRotation:q.envMapRotation,Xe===void 0&&(q.addEventListener("dispose",ue),Xe=new Map,ne.programs=Xe);let Ze=Xe.get(Pe);if(Ze!==void 0){if(ne.currentProgram===Ze&&ne.lightsStateVersion===Re)return kd(q,Le),Ze}else Le.uniforms=te.getUniforms(q),q.onBeforeCompile(Le,y),Ze=te.acquireProgram(Le,Pe),Xe.set(Pe,Ze),ne.uniforms=Le.uniforms;let He=ne.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(He.clippingPlanes=pe.uniform),kd(q,Le),ne.needsLights=um(q),ne.lightsStateVersion=Re,ne.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.lightProbe.value=K.state.probe,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.directionalShadowMap.value=K.state.directionalShadowMap,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotShadowMap.value=K.state.spotShadowMap,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMap.value=K.state.pointShadowMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),ne.currentProgram=Ze,ne.uniformsList=null,Ze}function Gd(q){if(q.uniformsList===null){let Z=q.currentProgram.getUniforms();q.uniformsList=Ho.seqWithValue(Z.seq,q.uniforms)}return q.uniformsList}function kd(q,Z){let ee=de.get(q);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.batchingColor=Z.batchingColor,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function hm(q,Z,ee,ne,K){Z.isScene!==!0&&(Z=ae),Se.resetTextureUnits();let Me=Z.fog,Re=ne.isMeshStandardMaterial?Z.environment:null,Le=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Hi,Pe=(ne.isMeshStandardMaterial?Ge:Oe).get(ne.envMap||Re),Xe=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ze=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),He=!!ee.morphAttributes.position,lt=!!ee.morphAttributes.normal,At=!!ee.morphAttributes.color,Ht=Cs;ne.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Ut=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Et=Ut!==void 0?Ut.length:0,We=de.get(ne),Lt=p.state.lights;if(oe===!0&&(Y===!0||q!==M)){let Wn=q===M&&ne.id===b;pe.setState(ne,q,Wn)}let gt=!1;ne.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Lt.state.version||We.outputColorSpace!==Le||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Pe||ne.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==Ze||We.morphTargets!==He||We.morphNormals!==lt||We.morphColors!==At||We.toneMapping!==Ht||We.morphTargetsCount!==Et)&&(gt=!0):(gt=!0,We.__version=ne.version);let li=We.currentProgram;gt===!0&&(li=Gl(ne,Z,K));let io=!1,ci=!1,fa=!1,Nt=li.getUniforms(),wi=We.uniforms;if(se.useProgram(li.program)&&(io=!0,ci=!0,fa=!0),ne.id!==b&&(b=ne.id,ci=!0),io||M!==q){se.buffers.depth.getReversed()&&q.reversedDepth!==!0&&(q._reversedDepth=!0,q.updateProjectionMatrix()),Nt.setValue(G,"projectionMatrix",q.projectionMatrix),Nt.setValue(G,"viewMatrix",q.matrixWorldInverse);let Qn=Nt.map.cameraPosition;Qn!==void 0&&Qn.setValue(G,Q.setFromMatrixPosition(q.matrixWorld)),ce.logarithmicDepthBuffer&&Nt.setValue(G,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Nt.setValue(G,"isOrthographic",q.isOrthographicCamera===!0),M!==q&&(M=q,ci=!0,fa=!0)}if(K.isSkinnedMesh){Nt.setOptional(G,K,"bindMatrix"),Nt.setOptional(G,K,"bindMatrixInverse");let Wn=K.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Nt.setValue(G,"boneTexture",Wn.boneTexture,Se))}K.isBatchedMesh&&(Nt.setOptional(G,K,"batchingTexture"),Nt.setValue(G,"batchingTexture",K._matricesTexture,Se),Nt.setOptional(G,K,"batchingIdTexture"),Nt.setValue(G,"batchingIdTexture",K._indirectTexture,Se),Nt.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Nt.setValue(G,"batchingColorTexture",K._colorsTexture,Se));let Ci=ee.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&me.update(K,ee,li),(ci||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,Nt.setValue(G,"receiveShadow",K.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(wi.envMap.value=Pe,wi.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(wi.envMapIntensity.value=Z.environmentIntensity),ci&&(Nt.setValue(G,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&fm(wi,fa),Me&&ne.fog===!0&&fe.refreshFogUniforms(wi,Me),fe.refreshMaterialUniforms(wi,ne,A,_,p.state.transmissionRenderTarget[q.id]),Ho.upload(G,Gd(We),wi,Se)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ho.upload(G,Gd(We),wi,Se),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Nt.setValue(G,"center",K.center),Nt.setValue(G,"modelViewMatrix",K.modelViewMatrix),Nt.setValue(G,"normalMatrix",K.normalMatrix),Nt.setValue(G,"modelMatrix",K.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Wn=ne.uniformsGroups;for(let Qn=0,bf=Wn.length;Qn<bf;Qn++){let xr=Wn[Qn];ke.update(xr,li),ke.bind(xr,li)}}return li}function fm(q,Z){q.ambientLightColor.needsUpdate=Z,q.lightProbe.needsUpdate=Z,q.directionalLights.needsUpdate=Z,q.directionalLightShadows.needsUpdate=Z,q.pointLights.needsUpdate=Z,q.pointLightShadows.needsUpdate=Z,q.spotLights.needsUpdate=Z,q.spotLightShadows.needsUpdate=Z,q.rectAreaLights.needsUpdate=Z,q.hemisphereLights.needsUpdate=Z}function um(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(q,Z,ee){let ne=de.get(q);ne.__autoAllocateDepthBuffer=q.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),de.get(q.texture).__webglTexture=Z,de.get(q.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(q,Z){let ee=de.get(q);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0};let dm=G.createFramebuffer();this.setRenderTarget=function(q,Z=0,ee=0){F=q,C=Z,E=ee;let ne=!0,K=null,Me=!1,Re=!1;if(q){let Pe=de.get(q);if(Pe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(G.FRAMEBUFFER,null),ne=!1;else if(Pe.__webglFramebuffer===void 0)Se.setupRenderTarget(q);else if(Pe.__hasExternalTextures)Se.rebindTextures(q,de.get(q.texture).__webglTexture,de.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let He=q.depthTexture;if(Pe.__boundDepthTexture!==He){if(He!==null&&de.has(He)&&(q.width!==He.image.width||q.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(q)}}let Xe=q.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let Ze=de.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(Ze[Z])?K=Ze[Z][ee]:K=Ze[Z],Me=!0):q.samples>0&&Se.useMultisampledRTT(q)===!1?K=de.get(q).__webglMultisampledFramebuffer:Array.isArray(Ze)?K=Ze[ee]:K=Ze,I.copy(q.viewport),D.copy(q.scissor),P=q.scissorTest}else I.copy(L).multiplyScalar(A).floor(),D.copy(H).multiplyScalar(A).floor(),P=W;if(ee!==0&&(K=dm),se.bindFramebuffer(G.FRAMEBUFFER,K)&&ne&&se.drawBuffers(q,K),se.viewport(I),se.scissor(D),se.setScissorTest(P),Me){let Pe=de.get(q.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe.__webglTexture,ee)}else if(Re){let Pe=Z;for(let Xe=0;Xe<q.textures.length;Xe++){let Ze=de.get(q.textures[Xe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xe,Ze.__webglTexture,ee,Pe)}}else if(q!==null&&ee!==0){let Pe=de.get(q.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pe.__webglTexture,ee)}b=-1},this.readRenderTargetPixels=function(q,Z,ee,ne,K,Me,Re,Le=0){if(!(q&&q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=de.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){se.bindFramebuffer(G.FRAMEBUFFER,Pe);try{let Xe=q.textures[Le],Ze=Xe.format,He=Xe.type;if(!ce.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=q.width-ne&&ee>=0&&ee<=q.height-K&&(q.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Le),G.readPixels(Z,ee,ne,K,qe.convert(Ze),qe.convert(He),Me))}finally{let Xe=F!==null?de.get(F).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(q,Z,ee,ne,K,Me,Re,Le=0){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=de.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe)if(Z>=0&&Z<=q.width-ne&&ee>=0&&ee<=q.height-K){se.bindFramebuffer(G.FRAMEBUFFER,Pe);let Xe=q.textures[Le],Ze=Xe.format,He=Xe.type;if(!ce.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,lt),G.bufferData(G.PIXEL_PACK_BUFFER,Me.byteLength,G.STREAM_READ),q.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Le),G.readPixels(Z,ee,ne,K,qe.convert(Ze),qe.convert(He),0);let At=F!==null?de.get(F).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,At);let Ht=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await i1(G,Ht,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,lt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Me),G.deleteBuffer(lt),G.deleteSync(Ht),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(q,Z=null,ee=0){let ne=Math.pow(2,-ee),K=Math.floor(q.image.width*ne),Me=Math.floor(q.image.height*ne),Re=Z!==null?Z.x:0,Le=Z!==null?Z.y:0;Se.setTexture2D(q,0),G.copyTexSubImage2D(G.TEXTURE_2D,ee,0,0,Re,Le,K,Me),se.unbindTexture()};let pm=G.createFramebuffer(),mm=G.createFramebuffer();this.copyTextureToTexture=function(q,Z,ee=null,ne=null,K=0,Me=null){Me===null&&(K!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=K,K=0):Me=0);let Re,Le,Pe,Xe,Ze,He,lt,At,Ht,Ut=q.isCompressedTexture?q.mipmaps[Me]:q.image;if(ee!==null)Re=ee.max.x-ee.min.x,Le=ee.max.y-ee.min.y,Pe=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,Ze=ee.min.y,He=ee.isBox3?ee.min.z:0;else{let Ci=Math.pow(2,-K);Re=Math.floor(Ut.width*Ci),Le=Math.floor(Ut.height*Ci),q.isDataArrayTexture?Pe=Ut.depth:q.isData3DTexture?Pe=Math.floor(Ut.depth*Ci):Pe=1,Xe=0,Ze=0,He=0}ne!==null?(lt=ne.x,At=ne.y,Ht=ne.z):(lt=0,At=0,Ht=0);let Et=qe.convert(Z.format),We=qe.convert(Z.type),Lt;Z.isData3DTexture?(Se.setTexture3D(Z,0),Lt=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Se.setTexture2DArray(Z,0),Lt=G.TEXTURE_2D_ARRAY):(Se.setTexture2D(Z,0),Lt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let gt=G.getParameter(G.UNPACK_ROW_LENGTH),li=G.getParameter(G.UNPACK_IMAGE_HEIGHT),io=G.getParameter(G.UNPACK_SKIP_PIXELS),ci=G.getParameter(G.UNPACK_SKIP_ROWS),fa=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ut.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Xe),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ze),G.pixelStorei(G.UNPACK_SKIP_IMAGES,He);let Nt=q.isDataArrayTexture||q.isData3DTexture,wi=Z.isDataArrayTexture||Z.isData3DTexture;if(q.isDepthTexture){let Ci=de.get(q),Wn=de.get(Z),Qn=de.get(Ci.__renderTarget),bf=de.get(Wn.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,Qn.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,bf.__webglFramebuffer);for(let xr=0;xr<Pe;xr++)Nt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,de.get(q).__webglTexture,K,He+xr),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,de.get(Z).__webglTexture,Me,Ht+xr)),G.blitFramebuffer(Xe,Ze,Re,Le,lt,At,Re,Le,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||q.isRenderTargetTexture||de.has(q)){let Ci=de.get(q),Wn=de.get(Z);se.bindFramebuffer(G.READ_FRAMEBUFFER,pm),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,mm);for(let Qn=0;Qn<Pe;Qn++)Nt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ci.__webglTexture,K,He+Qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ci.__webglTexture,K),wi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wn.__webglTexture,Me,Ht+Qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Wn.__webglTexture,Me),K!==0?G.blitFramebuffer(Xe,Ze,Re,Le,lt,At,Re,Le,G.COLOR_BUFFER_BIT,G.NEAREST):wi?G.copyTexSubImage3D(Lt,Me,lt,At,Ht+Qn,Xe,Ze,Re,Le):G.copyTexSubImage2D(Lt,Me,lt,At,Xe,Ze,Re,Le);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else wi?q.isDataTexture||q.isData3DTexture?G.texSubImage3D(Lt,Me,lt,At,Ht,Re,Le,Pe,Et,We,Ut.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(Lt,Me,lt,At,Ht,Re,Le,Pe,Et,Ut.data):G.texSubImage3D(Lt,Me,lt,At,Ht,Re,Le,Pe,Et,We,Ut):q.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Me,lt,At,Re,Le,Et,We,Ut.data):q.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Me,lt,At,Ut.width,Ut.height,Et,Ut.data):G.texSubImage2D(G.TEXTURE_2D,Me,lt,At,Re,Le,Et,We,Ut);G.pixelStorei(G.UNPACK_ROW_LENGTH,gt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,li),G.pixelStorei(G.UNPACK_SKIP_PIXELS,io),G.pixelStorei(G.UNPACK_SKIP_ROWS,ci),G.pixelStorei(G.UNPACK_SKIP_IMAGES,fa),Me===0&&Z.generateMipmaps&&G.generateMipmap(Lt),se.unbindTexture()},this.initRenderTarget=function(q){de.get(q).__webglFramebuffer===void 0&&Se.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?Se.setTextureCube(q,0):q.isData3DTexture?Se.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?Se.setTexture2DArray(q,0):Se.setTexture2D(q,0),se.unbindTexture()},this.resetState=function(){C=0,E=0,F=null,se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var L1={type:"change"},Qu={type:"start"},O1={type:"end"},Hh=new Ss,N1=new qn,Sx=Math.cos(70*Xt.DEG2RAD),hn=new k,ei=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ju=1e-6,Wh=class extends sl{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new wn,this._lastTargetPosition=new k,this._quat=new wn().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lo,this._sphericalDelta=new Lo,this._scale=1,this._panOffset=new k,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new k,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ax.bind(this),this._onPointerDown=bx.bind(this),this._onPointerUp=Tx.bind(this),this._onContextMenu=Fx.bind(this),this._onMouseWheel=Ex.bind(this),this._onKeyDown=Rx.bind(this),this._onTouchStart=Ix.bind(this),this._onTouchMove=Bx.bind(this),this._onMouseDown=wx.bind(this),this._onMouseMove=Cx.bind(this),this._interceptControlDown=Px.bind(this),this._interceptControlUp=Ux.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(L1),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ei:n>Math.PI&&(n-=ei),s<-Math.PI?s+=ei:s>Math.PI&&(s-=ei),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=hn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hh.origin.copy(this.object.position),Hh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hh.direction))<Sx?this.object.lookAt(this.target):(N1.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hh.intersectPlane(N1,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ju||this._lastTargetPosition.distanceToSquared(this.target)>ju?(this.dispatchEvent(L1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ax(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Tx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(O1),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case $s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case $s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Qu)}function Cx(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ex(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(O1))}function Rx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ix(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Qu)}function Bx(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function Fx(i){this.enabled!==!1&&i.preventDefault()}function Px(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rs,zh,vi=new Yt,$u={value:new Ue},gl={value:null},xl={value:new he};function V1(i,e){let t=new Map;Rs=null,xl.value.y=0,gl.value=null,i.traverse(n=>{if(!n.material?.name.includes("glass"))return;let{position:s,normal:r,edgeData:o}=n.geometry.attributes;for(let a=0;a<s.count;a++)if(s.getY(a)>0&&s.getY(a)<5.7&&r.getZ(a)>.998&&s.getZ(a)>0){let c=Math.round(s.getZ(a)*10),l=o.getZ(a)*o.getW(a);l>.42&&t.set(c,(t.get(c)||0)+l)}}),t.size&&(Rs=[...t].sort((n,s)=>s[1]-n[1])[0][0]*.1)}function ed(i,e,t,n){let s=t.position;if(xl.value.y=0,!Rs||!n.visible||s.y>16||s.z<Rs+.1||s.z-Rs>56||!i.extensions.has("EXT_color_buffer_float"))return;let r=t.getWorldDirection(new k);if(r.z>.25)return;let o=typeof __STUDIO__<"u",a=o?2100:innerWidth<750?528:1056;zh||(zh=new qt(a,o?1024:578,{type:vt,minFilter:Tt}));let c=new k(0,0,1);vi.position.copy(s),vi.position.z=2*Rs-s.z,vi.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(c),vi.lookAt(r.reflect(c).add(vi.position)),vi.far=t.far,vi.near=t.near,vi.updateMatrixWorld();let l=vi.projectionMatrix.copy(t.projectionMatrix),h=l.elements;h[0]*=.9,h[5]*=.87,$u.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l).multiply(vi.matrixWorldInverse);let f=new qn(c,-Rs-.049).applyMatrix4(vi.matrixWorldInverse),u=new tt(...f.normal.toArray(),f.constant);u.multiplyScalar(2/u.dot(new tt((Math.sign(u.x)+h[8])/h[0],(Math.sign(u.y)+h[9])/h[5],-1,(1+h[10])/h[14]))),h[2]=u.x,h[6]=u.y,h[10]=u.z+1,h[14]=u.w,vi.projectionMatrixInverse.copy(l).invert();let d=i.getRenderTarget();gl.value=null;try{i.setRenderTarget(zh),i.render(e,vi)}finally{i.setRenderTarget(d)}xl.value.set(Rs,(1-Xt.smoothstep(s.z-Rs,36,56))*(1-Xt.smoothstep(s.y,8,16))),gl.value=zh.texture}var nd={value:new Ue},id={value:null},sd={value:0},rr={matrix:nd,roadView:id,wet:sd},td=new k(0,1,0),En=new Yt,Yh;function rd(i,e,t,n,s,r){if(sd.value=0,!s||!r||!t.visible||n.position.y>120||!i.extensions.has("EXT_color_buffer_float"))return;n.updateMatrixWorld();let o=n.getWorldDirection(new k),a=n.position;if(o.y>Math.sin(Xt.degToRad(n.fov*.5)))return;if(!Yh){let g=typeof __STUDIO__<"u";Yh=new qt(g?1836:innerWidth<780?624:1096,g?848:610,{type:vt,minFilter:on,magFilter:Tt,generateMipmaps:!0})}let c=[];e.traverseVisible(g=>{(g.userData.streetFinish||g.name==="Pavement markings"||g.name==="Lamp spill"||g.name==="Tire shadows and driving lights")&&c.push(g)});for(let g of c)g.visible=!1;id.value=null,En.position.set(a.x,-a.y-.505,a.z),En.up.set(0,1,0).applyQuaternion(n.quaternion).reflect(td),En.lookAt(o.reflect(td).add(En.position)),En.far=n.far,En.near=n.near,En.updateMatrixWorld(),En.projectionMatrix.copy(n.projectionMatrix),En.projectionMatrix.elements[0]*=.88,En.projectionMatrix.elements[5]*=.78,nd.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),nd.value.multiply(En.projectionMatrix).multiply(En.matrixWorldInverse);let l=new qn(td.clone(),.246).applyMatrix4(En.matrixWorldInverse),h=new tt(...l.normal.toArray(),l.constant),f=En.projectionMatrix.elements,u=new tt((Math.sign(h.x)+f[8])/f[0],(Math.sign(h.y)+f[9])/f[5],-1,(1+f[10])/f[14]);h.multiplyScalar(2/h.dot(u)),f[2]=h.x,f[6]=h.y,f[10]=h.z+1,f[14]=h.w,En.projectionMatrixInverse.copy(En.projectionMatrix).invert();let d=i.getRenderTarget();try{i.setRenderTarget(Yh),i.render(e,En)}finally{i.setRenderTarget(d);for(let g of c)g.visible=!0}id.value=Yh.texture,sd.value=s*(1-Xt.smoothstep(a.y,60,120))}var G1=`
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
`,k1=`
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
`;var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Dx=new Fr(-1,1,1,-1,0,1),od=class extends xt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},qx=new od,Ri=class{constructor(e){this._mesh=new Ft(qx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var or=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xn.clone(e.uniforms),this.material=new ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ri(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lx=`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,W1=`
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
 }`,Nx=W1+`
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
 }`,Ox=W1+`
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
 }`,Vx=`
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
 }`,z1=`
 varying vec4 priorClip;
 uniform vec2 pixel;
 void main(){
   vec2 oldUV=priorClip.xy/max(priorClip.w,1.e-5)*.5+.5;
   vec2 delta=oldUV-gl_FragCoord.xy*pixel;
   gl_FragColor=vec4(clamp(delta,-2.,2.),priorClip.w,1./gl_FragCoord.w);
 }`;function Gx(i,e){let t=i.geometry.getAttribute("position"),n=new xt;n.setIndex(i.geometry.index.clone());let s=t.clone(),r=t.clone();n.setAttribute("position",s),n.setAttribute("earlier",r);let o=new Ue,a=new ut({uniforms:{previousWorld:{value:o},pixel:e},side:Wt,vertexShader:`uniform mat4 previousWorld;attribute vec3 earlier;varying vec4 priorClip;
  void main(){
   priorClip=previousWorld*vec4(earlier,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:z1}),c=new Ft(n,a);return c.matrixAutoUpdate=c.matrixWorldAutoUpdate=c.frustumCulled=!1,{proxy:c,prepare(){c.matrixWorld.copy(i.matrixWorld),s.array.set(t.array),s.needsUpdate=!0},remember(l){o.multiplyMatrices(l,i.matrixWorld),r.array.set(t.array),r.needsUpdate=!0},dispose(){a.dispose(),n.dispose()}}}function kx(i,e){if(i.userData.textile)return Gx(i,e);let t=i.isSkinnedMesh,n=t?i.skeleton.bones.length:i.instanceMatrix.count,s=new Nn(new Float32Array(n*16),4,n,an,Sn),r=new Ue,o=new ut({vertexShader:Vx,fragmentShader:z1,side:i.material.side,uniforms:{previousWorld:{value:r},previousPose:{value:s},pixel:e}}),a=t?new Cr(i.geometry,o):new As(i.geometry,o,n);return t?a.skeleton=i.skeleton:a.instanceMatrix.setUsage(Lr),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=a.frustumCulled=!1,{proxy:a,prepare(){a.matrixWorld.copy(i.matrixWorld),t?(a.bindMatrix.copy(i.bindMatrix),a.bindMatrixInverse.copy(i.bindMatrixInverse)):(a.count=i.count,a.instanceMatrix.array.set(i.instanceMatrix.array),a.instanceMatrix.needsUpdate=!0)},remember(c){r.multiplyMatrices(c,i.matrixWorld),t&&r.multiply(i.bindMatrixInverse);let l=t?i.skeleton.boneMatrices:i.instanceMatrix.array;s.image.data.set(l.subarray(0,n*16)),s.needsUpdate=!0},dispose(){s.dispose(),o.dispose(),t||a.dispose()}}}var H1=[[0,-1/6],[-1/4,1/6],[1/4,-7/18],[-3/8,-1/18],[1/8,5/18],[-1/8,-5/18],[3/8,1/18],[0,7/18]],ad=(i=!1)=>new qt(1,1,{type:vt,depthBuffer:i,minFilter:i?tn:Tt,magFilter:i?tn:Tt});function ld(i,e,t,n){let s=new Rn,r=new Ri,o=ad(!0),a=[ad(),ad()],c=new wr,l=new Map;c.matrixWorldAutoUpdate=!1;let h=new Be,f=new Ue,u=new Ue,d=new Ue,g=new k,x=new wn,m=new he,p=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),S={ranges:{value:n.depthTexture},motion:{value:null},hasMotion:{value:!1},inverseRange:{value:new he},pixel:{value:new he},valid:{value:!1},toPrevious:{value:new Ue},jitterDelta:{value:new he},current:{value:null},history:{value:null},resolved:{value:null},exposure:{value:0}},v=D=>new ut({uniforms:S,vertexShader:Lx,fragmentShader:D,depthTest:!1,depthWrite:!1}),y=v(Nx),R=v(Ox),C=0,E=0,F=0,b,M,I=0;return s.invalidate=()=>{C=0},s.setSize=(D,P)=>{if(!(o.width===D&&o.height===P&&S.pixel.value.x>0)){o.setSize(D,P);for(let O of a)O.setSize(D,P);S.pixel.value.set(1/D,1/P),C=0}},s.draw=(D,P,O,N,T)=>{t.updateMatrixWorld();let _=performance.now(),A=_-I,w=N?2:+O;(b!==P||w!==M||A>480||g.distanceToSquared(t.position)>625||Math.abs(x.dot(t.quaternion))<.966)&&(C=0);let B=C>0,[L,H]=B&&!p?.matches&&T?H1[C%H1.length]:[0,0],W=L*S.pixel.value.x,j=H*S.pixel.value.y;f.copy(t.projectionMatrix),t.projectionMatrix.elements[8]-=2*W,t.projectionMatrix.elements[9]-=2*j,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),S.toPrevious.value.copy(u).invert().premultiply(B?d:u),S.jitterDelta.value.set(m.x-W,m.y-j),S.inverseRange.value.set(1/t.near,1/t.far),S.valid.value=B,S.exposure.value=B&&!p?.matches?Math.min(.43,12/Math.max(1,A)):0;try{D.render()}finally{t.projectionMatrix.copy(f),t.projectionMatrixInverse.copy(f).invert()}d.copy(u),g.copy(t.position),x.copy(t.quaternion),m.set(W,j),b=P,M=w,I=_,C++},s.render=(D,P,O)=>{E++;let N=!1;e.traverseVisible(T=>{if(!(T.userData.textile||T.isSkinnedMesh||T.isInstancedMesh&&T.instanceMatrix.usage===Lr)||T.userData.skipAO||T.material.transparent||!T.layers.test(t.layers))return;let _=l.get(T);_||(_=kx(T,S.pixel),c.add(_.proxy),l.set(T,_)),_.proxy.visible=S.valid.value&&_.frame===E-1,_.frame=E,_.proxy.visible&&(N=!0,_.prepare())});for(let[T,_]of l)_.frame!==E&&(c.remove(_.proxy),_.dispose(),l.delete(T));if(N){let T=D.getClearAlpha();D.getClearColor(h),D.setRenderTarget(o);try{D.setClearColor(0,0),D.autoClear||D.clear(),D.render(c,t)}finally{D.setClearColor(h,T)}}for(let T of l.values())T.remember(u);S.hasMotion.value=N,S.motion.value=N?o.texture:null,S.current.value=O.texture,S.history.value=C?a[1-F].texture:null,r.material=y,D.setRenderTarget(a[F]),r.render(D),S.resolved.value=a[F].texture,r.material=R,D.setRenderTarget(P),r.render(D),F=1-F},s.dispose=()=>{for(let D of l.values())D.dispose();l.clear(),c.clear(),o.dispose(),a.forEach(D=>D.dispose()),y.dispose(),R.dispose(),r.dispose()},s}function Y1(i){return new or({uniforms:{tDiffuse:{value:null},rangeBuffer:{value:i},lens:{value:new tt},pixel:{value:new he}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})}function X1(i){let e=i.material;e.fragmentShader=`uniform float nightMix; uniform float filmFrame;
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
  a=mix(vec3(y),a,.945);
  float low=1.-smoothstep(.02,.58,y);
  a+=mix(vec3(.004,.012,.02),vec3(.008,.015,.033),nightMix)*low;
  a+=vec3(.012,.001,-.012)*smoothstep(.49,1.,y);
  // Roll off in the toe and shoulder instead of hard clipping dark masonry.
  a+=.085*(a-.39)*a*(1.-a);
  a=clamp(a,0.,1.);
  a*=1.-(.19+.087*nightMix)*radius-.17*radius*radius;
  float d=fract(52.982*fract(dot(gl_FragCoord.xy+vec2(filmFrame*1.549,filmFrame*.917),vec2(.06711056,.00583715))));
  a+=(d-.5)*(.008+.005*nightMix)*(.34+2.64*y*(1.-y));
  gl_FragColor=vec4(a,1.);
 `),e.uniforms.nightMix={value:0},e.uniforms.filmFrame={value:0}}var Z1=[.58,.79,1],vl=[1,.63,.31],Yo=[1,.87,.67],Xh=[1,.53,.16],Hx=[null,Z1,Yo,[1,.22,.09],Yo,Xh,Z1,vl,Xh,vl,[1,.14,.095],Yo,[.38,.91,.68],vl,Yo,Xh,vl,Xh,vl,Yo,Yo];function K1(i,e,t,n){let s=i.material,r=s.metalness>.45,o=s.name==="roof",a=e===19&&["Finish_111519","Finish_181d23","Finish_242930"].includes(s.name),c=!r&&!o&&[1,3,9,14].includes(e)&&s.color.g>s.color.r*.95;if(s.name.includes("neon")){s.emissiveIntensity=t?/e6d0ac|e6bc90/.test(s.name)?.59:s.name==="neon"?1.78:2.83:.15;return}r&&(s.roughness=.33,s.metalness=.66,s.envMapIntensity=1.1),a&&(s.roughness=.26,s.metalness=.086,s.envMapIntensity=1.42),c&&(s.roughness=.49,s.envMapIntensity=.72),s.customProgramCacheKey=()=>"wall2026",s.onBeforeCompile=l=>{let h=`varying vec3 pointM,dirM;varying vec4 faceData;
`;l.vertexShader=h+`attribute vec4 edgeData;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   pointM=position;dirM=normal;faceData=edgeData;`),Object.assign(l.uniforms,{materialInfo:{value:[+(c||a),+r,+t,+o]},sizeInfo:{value:[n.x/2,n.y,n.z/2,e===3?16:0]},isBank:{value:+(e===19)},tint:{value:Hx[e]},lampSpec:{value:[0,+(s.name==="gold"),0,0]}}),l.fragmentShader=h+`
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
     float pier=pow(.5+.5*cos((pointM.x-sizeInfo.x+.35)*1.89),5.);
     float band=exp(-abs(v-4.14)*1.55);
     float ascent=exp(-max(0.,v-3.9)*.215)*smoothstep(.2,3.9,v);
     float fringe=exp(-abs(v-sizeInfo.y*.84)*.56);
     vec3 under=vec3(.133,.18,.265)*(.41+.365*front);
     under+=vec3(1.,.54,.29)*exp(-abs(v-2.)*.65)*(.39+1.51*pier);
     under+=front*(tint*(.45*ascent+band*1.1+fringe*.34)+pier*ascent*vec3(1.2,.73,.42));
     float fraction=v/sizeInfo.y;
     float crown=smoothstep(.58,.95,fraction);
     float wash=pow(.5+.5*cos(meters.x*.68),4.)*.55+.47;
     float sill=smoothstep(.6,1.,max(0.,axis.y))*.06;
     under+=tint*wash*crown*(1.33+.94*brass)+vec3(.95,.66,.38)*exp(-max(0.,v-6.)*.055)*.24;
     under+=vec3(.32,.39,.53)*sill;
     outgoingLight+=diffuseColor.rgb*under*(1.-roof);
    }
    #include <opaque_fragment>`)}}var Zh=class extends ja{constructor(e){super(e),this.type=vt}parse(e){let o=function(F,b){switch(F){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(b||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(b||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(b||""))}},f=function(F,b,M){b=b||1024;let D=F.pos,P=-1,O=0,N="",T=String.fromCharCode.apply(null,new Uint16Array(F.subarray(D,D+128)));for(;0>(P=T.indexOf(`
`))&&O<b&&D<F.byteLength;)N+=T,O+=T.length,D+=128,T+=String.fromCharCode.apply(null,new Uint16Array(F.subarray(D,D+128)));return-1<P?(M!==!1&&(F.pos+=O+P+1),N+T.slice(0,P)):!1},u=function(F){let b=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,T;for((F.pos>=F.byteLength||!(N=f(F)))&&o(1,"no header found"),(T=N.match(b))||o(3,"bad initial token"),O.valid|=1,O.programtype=T[1],O.string+=N+`
`;N=f(F),N!==!1;){if(O.string+=N+`
`,N.charAt(0)==="#"){O.comments+=N+`
`;continue}if((T=N.match(M))&&(O.gamma=parseFloat(T[1])),(T=N.match(I))&&(O.exposure=parseFloat(T[1])),(T=N.match(D))&&(O.valid|=2,O.format=T[1]),(T=N.match(P))&&(O.valid|=4,O.height=parseInt(T[1],10),O.width=parseInt(T[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||o(3,"missing format specifier"),O.valid&4||o(3,"missing image size specifier"),O},d=function(F,b,M){let I=b;if(I<8||I>32767||F[0]!==2||F[1]!==2||F[2]&128)return new Uint8Array(F);I!==(F[2]<<8|F[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*b*M);D.length||o(4,"unable to allocate buffer space");let P=0,O=0,N=4*I,T=new Uint8Array(4),_=new Uint8Array(N),A=M;for(;A>0&&O<F.byteLength;){O+4>F.byteLength&&o(1),T[0]=F[O++],T[1]=F[O++],T[2]=F[O++],T[3]=F[O++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=I)&&o(3,"bad rgbe scanline format");let w=0,B;for(;w<N&&O<F.byteLength;){B=F[O++];let H=B>128;if(H&&(B-=128),(B===0||w+B>N)&&o(3,"bad scanline data"),H){let W=F[O++];for(let j=0;j<B;j++)_[w++]=W}else _.set(F.subarray(O,O+B),w),w+=B,O+=B}let L=I;for(let H=0;H<L;H++){let W=0;D[P]=_[H+W],W+=I,D[P+1]=_[H+W],W+=I,D[P+2]=_[H+W],W+=I,D[P+3]=_[H+W],P+=4}A--}return D},g=function(F,b,M,I){let D=F[b+3],P=Math.pow(2,D-128)/255;M[I+0]=F[b+0]*P,M[I+1]=F[b+1]*P,M[I+2]=F[b+2]*P,M[I+3]=1},x=function(F,b,M,I){let D=F[b+3],P=Math.pow(2,D-128)/255;M[I+0]=Yi.toHalfFloat(Math.min(F[b+0]*P,65504)),M[I+1]=Yi.toHalfFloat(Math.min(F[b+1]*P,65504)),M[I+2]=Yi.toHalfFloat(Math.min(F[b+2]*P,65504)),M[I+3]=Yi.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=u(m),S=p.width,v=p.height,y=d(m.subarray(m.pos),S,v),R,C,E;switch(this.type){case Sn:E=y.length/4;let F=new Float32Array(E*4);for(let M=0;M<E;M++)g(y,M*4,F,M*4);R=F,C=Sn;break;case vt:E=y.length/4;let b=new Uint16Array(E*4);for(let M=0;M<E;M++)x(y,M*4,b,M*4);R=b,C=vt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:v,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:C}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case Sn:case vt:o.colorSpace=Hi,o.minFilter=Tt,o.magFilter=Tt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};function cd(i,e){return J1(i,new Zh().parse(e))}function J1(i,{data:e,width:t,height:n}){if(![2,3,4,6].includes(i)){let{toHalfFloat:s,fromHalfFloat:r}=Yi,o=s(68),a=i===1?Float32Array.from({length:32768},(c,l)=>r(l)):null;for(let c=0;c<e.length;c+=4){let l=Math.max(e[c],e[c+1],e[c+2]);if(l>o){let h=r(l),f=(68+100*(1-Math.exp((68-h)/100)))/h;for(let u=c;u<c+3;u++)e[u]=s(r(e[u])*f)}if(a){let h=a[e[c]],f=a[e[c+1]],u=a[e[c+2]],d=h*.21+f*.72+u*.07;e[c]=s((h*.51+d*.11)*.86),e[c+1]=s(f*.57+d*.175),e[c+2]=s(u*.78+d*.57)}}}return{data:e,width:t,height:n}}var Xo;function Wx(i){let e=new DataView(i);if(e.getUint32(0)!==1380401713)throw Error("Invalid light map");let t=e.getUint16(4,!0),n=e.getUint16(6,!0),s=t*n;if(!s||s>2048*1024||i.byteLength!==8+s*4)throw Error("Invalid lighting dimensions");if(!Xo){Xo=new Uint16Array(65536);for(let a=0;a<256;a++){let c=Math.pow(2,a-128)/255;for(let l=0;l<256;l++)Xo[256*a+l]=Yi.toHalfFloat(Math.min(l*c,65504))}}let r=new Uint8Array(i,8),o=new Uint16Array(s*4);for(let a=0,c=0;a<n;a++){let l=0,h=0,f=0,u=0;for(let d=0;d<t;d++,c++)l=l+r[c]&255,h=h+r[c+s]&255,f=f+r[c+2*s]&255,u=u+r[c+3*s]&255,o[4*c]=Xo[(u<<8)+(l+h&255)],o[4*c+1]=Xo[(u<<8)+h],o[4*c+2]=Xo[(u<<8)+(f+h&255)],o[4*c+3]=15360}return{width:t,height:n,data:o}}async function j1(i,e,t){if(!t)return cd(i,e);let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(n).arrayBuffer();return J1(i,Wx(s))}var Q1=["Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgqxttWAp63NgKuy04Czut2AuMDjgK222YCzu96AsLjagIWQtYCAjbOAp7PcgMLM9YC2weqAeom0gIOk/H9ykul/VHTLf4qo/n9caZOAlaDHgJ2nzIB7hquAa3abgGhzl4BSXYCAV2+2fzdQl381TZR/OFCWfz5WnH9iaouAr7PTgJen43+fr+p/tMP7f6a1739eZIGAZ2+NgFtkhIBWYYKAXWmMgK2434CCh52Ba3GIgXeJu4A8U4uARV6agEBbnIBkfsGAo6vJgYyUsIGMkqqBh4yjgXJ3jYFscYeBdYKugH6JsoB9l+d/QFmlfzxUnX86UJV/QFWYf1tigoCtvfx/rLv+f19niYB4hsR/nqjnf6Kt639uc5OAWGCDgHZ+pICTnMOATVmBgFVyyH9Ze9d/W4LqfzJKh4A5VqCARWjCgFaB7oBJYJuBrrztgYCKrYFiaoeBb3WSgYKHooGstd2AfIOjgG92lIBpcI+Ak5m9gHuBooBeb7B/TnHvfk5w7H5SYqR/Vmepf217u39WZaZ/S1qbf4mY3X+hsfp/kpjAgLW75IBXYYqAPFaof0VivH9Rddx/L0aFgDlWpIBXfuWAL0eJgT9aqIHLy9iDr7ChiLfC8YFMWIOBZYLUgGRukIGKms2Ago26gHN9pYBud5qAnqvmf4eW1n9BYd1+RGTifkJk6X4/YeV+PF3ffj1e4n5DZu5+P1Oaf2V4wX+Ro+1/fZPif2h/0H85U6Z/RGK9fz9QhIBXhf5/NE+agEBivoBPeeyAMkuPgZii4oFcZYiCQlymgU947IA/X7eANU+VgC9FgYBKbtV/NlKrfytBkH8mOIB/PF/kfjha3H49X+F+JjuJfyQ6h38lOoh/JTuKfyY8i39FWqV/WmCAgHF2loCPou1/OlOqf0Bbs3+BnPJ/hpK6gISVzoBGYayAQ2bBgFB554Bab66BMkyUgVNrroFcapyBZYv0gEVpxIA7VqCAMUiFgG6T/n9+mfN/kKLufz1TpH8lO4l/KD2If1Nipn9+kNF/cYbMf1ZuwH9TbsR/ZX3Nf2yC0X9ogM9/XXjNf6++/n9kf9d/Tm7Mf2qM6385ToWATGShgE5rs4CatfmAaZT5gFttnYFDX5+BXXOogX6g9IBlid+AaInYgEZlroBSaKKAaXaggFlmjoCKpfV/aYTVf09rv3+Ck9V/VG27f4WSxH99j8Z/hZPIf42Zz3+mrNV/pqvQf7+/43/Gxul/pLDjf5Ol4H+fruV/k63wf2Zwj4BwfqSAdYi0gI2n3ICkwv6AYnCMgWp6moFkdJKBZHCIgbXF64Cbr9iAfpK8gHaDp4BmcI+Ao7v2f7bC8H+ut99/rbHSf5mgxn+KlL5/bHadf2dznn9sdqB/cXqlf3+FqH+Ch6d/kJKyf5WXtn+EjrZ/doSyf36Jtn95jcF/orPlf1plhIBgb5GAdIixgIadzYCdsuCApcD1gKG564CesdmAjJu7gHyMrYBmdZeAX2qGgKS05X+Hmcd/jZe9f4ePsX+EiaV/fYKgf292l3+BmOZ+eJDjfmR/2X5ffd1+eZLpfoed8X5MVoB/S1eCf2BpkH93lvl+ZIfwfj5RiH9VaqV/Zn/Ef11/0H9JWoWAQFiRgGR7tYBYdryAbYfEgFZpmYBEV4eAfKH6f1d5y39feLp/a3yvf15unn9UYpB/gZz2fmmE3X6Noet+bIbbfjdKjn40R4x+MUSLfjNHjn44S5J+TWCmfoCQ0X6cq+1+ipvhflJpuH5LZLZ+bYjbflhnk39bbqV/RV6if1Rywn9fg+Z/T2GYgFJoo4BmebGAU2KRgGiJ5H9Ma7t/QFmcfztPh399nfp+fpfnfniL035LXqZ+NEiOfjhKjX5EVZV+Y4DsfWWC7n1mg/B9aob0fTxKgn5SYJl+dIK7foyZ1X6CkdB+Y3W3fk5jqH5Xb7l+cY3ffnKV9n45T4p/RF+lf1t6zX9JWoiAhpLDgJ+o1oBmc52Ado/af1Nqqn9HWpB/f5/6fnOM235ne8F+WmuqfklYkn5yj/59Yn/pfWF+6H2Enfx9RlKCfklVhH5MWIh+Ul6PfmFtn350gbV+hJHHfoWTy35xgr1+XnGwflpwtH5gesZ+aIjffjtOgn9KYJt/Zn/Df1FdgoCGjrOAmJ2/gG10k4COntd/a3qsf1tplH9QW4F/jJ/hfn6OyX5wf7V+YG2gfk5bjH6Cm/p9fJTzfVRfjH5XY5B+W2aTfl5pl35kb51+a3alfnN/sH56h7p+fIq/fneHv35xg75+boPDfnGJz355lOJ+iKf9flFikn9md6t/hJTKf6Sy5n+uuut/nKfVf4KNt39ueZ9/X2mMf6a3936So9x+hJLIfneEt35qd6d+XWqZflRhjn5SXot+aXWifmp2o35seKV+b3uofnJ+rH52grF+eoe3fn2LvX6AjsJ+gZHHfoOUzX6El9N+iJzcfo6k536XrvV+Ul6Df1pmjH9jb5V/anWbf2x3nH9qdJd/ZW6Qf11mhn+svfl+nq3nfpGg1n6FlMh+fIq8fnSBsn5ue6p+anelfmh1on6Bj8B+gY/AfoKPwX6DkMJ+hJHDfoWTxX6Glcd+iJbKfomYzX6Lms9+jJzTfo6e1X6Qodl+k6TdfpWm4H6YqeR+mqznfp2u6X6er+p+n6/qfp6v6H6creZ+mqnifpam3X6Soth+j57Ufoyaz36Jl8t+hpTHfoSSxH6CkMJ+gY/Bfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSA2NCArWCAxMjgKRFCQgURQkIFEUJCBRFCPgURQkIFEUZCBRFCQgUVQkIFEUJCBQ1CQgUNQj4FDUJCBRFCQgUNQkIFEUJCBRFCQgURQj4FEUI+BRFCOgURRj4FEUZCBRFCPgURRj4FEUZCBRFGQgUNRj4FEUJCBRFCQgURQkIFEUJCBRFCQgURQkIFEUJCBRFCQgURQkYFEUZCBRFGQgURRkIFEUZCBRFGRgURRkIFEUZCBRFGRgURRkIFEUJGBRFGQgUVRkIFEUZGBRFGRgURRkoFFUZGBRVGRgUVRkYFFUZGBRVGRgUVSkYFFUpGBRVGRgUVRkoFFUZKBRVGSgUZRkoFGUpGBRVKSgUVRkoFFUZKBRlGSgUZSkoFGUZKBRlGSgUZSkoFFUpKBRVGSgUVSkYFFUpKBRlKSgUVSkoFFUpGBRVKSgUZSkoFFUpKBRVKSgUZRkoFGUZKBRlGSgUVRkoFGUpGBRlKSgUVRkoFFUpKBRVKRgUVRkoFFUZKBRVGSgUVRkYFGUZGBRVKRgUVRkoFFUZGBRVGRgUVRkoFFUZGBRVGSgUVRkYFFUZGBRFGRgURRkYFFUZKBRFGRgURRkYFFUZGBRFGRgURRkYFEUZGBRFGRgURRkYFEUZGBRFGQgURRkIFEUJGBRFGRgURQkIFEUZCBRFGQgURRkIFEUY+BRFCQgURQkYFDT46BQ0+OgUNPjYFDT46BQk+OgUNPjYFDT46BQk+OgUNPjoFCT46BQk+NgUNPjoFDT42BQ0+OgUJPjoFDT46BQ0+OgUNPjoFDT46BQ0+OgUNPjoFDUI6BQ1COgURQjoFEUI6BRFCPgUNPj4FDUI+BQ1CPgUNQkIFDUI+BRFCPgURQkIFEUJCBRFCPgURQkIFEUJCBRFGQgURRkIFEUZGBRFGQgURRkYFEUZGBRVGRgURRkYFFUZGBRVGRgUVRkoFGUZGBRVKSgUVSkoFGUpKBRlKSgUZSkoFGUpKBRlKSgUZSk4FHUpOBRlKTgUdSk4FHU5OBR1OUgUdTk4FHU5OBSFOUgUdTlIFHU5SBSFOUgUhTlIFIU5SBSFOVgUdUlIFIVJSBSFSUgUhUlIFIVJWBSFSVgUhUlYFIVJWBSFSVgUhUlYFIVJWBSFSVgUhUlYFHVJWBSFSVgUhUlYFIVJWBR1SVgUdUlYFHVJWBR1OUgUdTlYFGU5SBR1OUgUZTlIFGU5SBRlOUgUZTlIFGU5OBRlKTgUZSk4FGUpOBRlKTgUZSkoFGUpKBRVKSgUVSkoFFUpKBRVGSgUVRkoFFUZGBRFGRgURRkYFEUZCBRFGQgURRkIFEUJCBRFCPgURQj4FDUI+BQ1CPgURQj4FDT4+BQ1COgUNPjoFDT46BQ0+OgUNOjIFCTouBQk6LgUJOi4FCTouBQk6LgUJOi4FCTouBQU6LgUJOi4FCTouBQk6LgUFOi4FCToyBQk6MgUJOjIFCToyBQk6NgUJOjYFCT42BQk+OgUJPjoFCT42BQ0+OgUJPjoFDT46BQ0+OgUNQjoFCUI6BQ1CPgUNQj4FDUI+BQ1CPgUNQj4FDUI+BQ1CQgURQkIFEUJCBRFGQgURRkIFEUZGBRVGQgURRkYFEUZGBRVGRgUVRkYFFUZKBRVKSgUVSkoFGUpKBRlKTgUZSk4FGU5OBRlOUgUdTlIFHU5SBSFOUgUhUlIFIVJWBSVSVgUlUlYFJVJWBSVWVgUpVlYFKVZaBSlWWgUpVloFLVZaBS1aXgUtWl4FLVpeBS1aXgUtWmIFMVpiBTFaYgUxXmIFMV5mBTFeZgUxXmYFMV5mBTFeZgUxXmYFLV5mBS1eZgUtXmYFLV5mBS1eagUpXmoFKVpmBSlaZgUpWmIFKVpiBSlWYgUlVl4FJVZeBSVWXgUhVl4FJVZeBSFSVgUhUloFHVJWBR1SVgUdTlIFHU5OBR1OTgUdTk4FHUpOBRlKSgUZSkoFGUpKBRlKRgUVRkYFFUZGBRVGQgURRkIFEUY+BRFCPgURQjoFEUI6BRFCOgURPjYFET42BRE+NgUNPjYFDT4yBQ0+MgUNPjIFDToyBQ06LgUNOioFCToqBQk6KgUJOioFCToqBQk6KgUFOioFCTYqBQU2KgUFNioFBTYqBQU2KgUFNioFBTYqBQU2KgUFNi4FBTouBQU6MgUFOjIFBTo2BQk6NgUJOjoFBT46BQU+OgUJPjoFCT46BQk+OgUJPjoFCT46BQlCOgUNQj4FDUI+BQ1CPgUNQj4FDUJCBQ1CQgURRkIFEUZCBRFGRgURRkYFEUZGBRVGRgUVRkoFFUZKBRVKSgUZSkoFGUpOBR1KTgUdTk4FHU5SBR1OUgUhUlYFIVJWBSVSVgUlVloFKVZaBS1WWgUtVloFLVpaBTFaXgUxWl4FNV5iBTVeYgU5XmIFOWJmBTliZgU9YmoFPWZqBT1magVBZmoFQWZuBUFmcgVBam4FQWpyBUFqcgVBanIFQWpyBUFqcgVBanYFQWp2BUFqdgVBanYFQWp2BUFqdgU9anYFPWpyBTlqcgU5ZnIFOWZuBTlmbgU5YmoFNWJqBTViZgUxXmYFMV5iBTFaYgUtWl4FLVpaBSlWWgUpVlYFKVZWBSVSVgUlUlIFJVJOBSFOTgUhTkoFHU5KBR1KSgUdSkYFGUpGBRlKRgUZRkIFFUZCBRVCPgUVRj4FFUI6BRFCNgURQjYFEUI2BRE+NgURPjYFET4yBRE+MgUNPjIFDT4uBQ06LgUNOi4FDTouBQ06LgUNOioFDToqBQ06KgUJOioFCToqBQk6KgUJOiYFCTYqBQk2JgUFNiYFCTYmBQU2JgUFNioFBToqBQU2LgUFOi4FBToyBQk6MgUJOjIFCT4yBQk+MgUJPjIFCT42BQk+NgUJPjYFCT42BQk+NgUJPjYFDT42BQ0+OgUNPjoFDUI6BQ1CPgUNQj4FDUI+BRFCQgURRkIFEUZGBRFGRgUVRkoFFUpKBRVKSgUZSk4FGUpOBR1OUgUdTlIFHU5WBR1SVgUhUlYFJVJaBSlWWgUpVloFLVpeBTFaXgU1XmIFNV5iBTliZgU9YmoFQWZqBUFmbgVFanIFRWpyBUludgVNbnYFTXJ6BVFyfgVRcn4FUXaCBVV2ggVVdoYFWXqGBVl6hgVZeoYFWXqGBVl6hgVZeooFWXqKBVV6igVZeooFVXqKBVV6igVVeooFUXqKBVF6igVNdoYFTXaCBU12ggVJcn4FSXJ6BUluegVFbnYFQWpyBUFqcgU9Zm4FPWZuBT1magU5YmYFNV5mBTVeXgUxXl4FMVpaBS1aWgUtVlYFKVZSBSlSTgUlUk4FIU5KBSFOSgUdSkYFHUpGBRlKQgUZRkIFGUZCBRlGPgUVRjoFFUI2BRVCNgUVQjYFFUI2BRVCNgUVPjIFET4yBRE+MgURPi4FET4uBQ0+LgURPjIFET4uBRE+LgURPi4FDT4uBQ0+LgUNPi4FDToqBQ06KgUJOioFCToqBQk6KgUJOioFCToqBQk6KgUJOi4FCTouBQk6MgUJOjIFCT4yBQk+NgUJPjYFCT4yBQk+MgUJPjIFDT42BQ0+NgUNPjYFDT42BQ0+NgUNPjYFDT46BQ1COgUNQjoFEUI6BRFCPgURQj4FEUZCBRFGRgUVSkYFFUpKBRlKTgUZSk4FGU5OBR1OUgUdTlIFIVJWBSFSWgUhUloFJVZeBSlWXgUtWl4FMV5iBTFeYgU5YmYFPWJqBUFmbgVBanIFSWp2BU1uegVRcn4FVXaCBVl2hgVdeoYFXX6KBWF+jgVlgpIFaYKWBWmGlgVphpoFbYqaBXGKngVxip4FcY6iBXWOogVxjqYFcY6mBXGOogVxjqYFcY6iBXGOogVtjqIFbY6iBW2OogVpiqIFaYqiBWWKngVlhpoFYYaWBWGCkgVdfpIFWX6OBVl6igVVeoYFUXaCBU1yfgVNcnoFSW52BUVqdgVFanIFQWZuBT1mZgU5YmYFOV5iBTVeXgUxWloFMVpaBS1WUgUpUk4FJVJOBSVSSgUhTkoFIU5GBR1KRgUZSkIFGUZCBRlGQgUZRj4FGUY6BRlGNgUVRjYFFUI2BRVCNgUVQjYFFUIyBRVCMgURQjIFEUIuBRVCNgUVQjYFFUI2BRVCMgUVQjYFEUIyBRFCMgURPjIFET4yBQ0+LgUNPi4FDT4uBQ0+MgUNPjIFDT4yBQ0+MgUJPjIFDT42BQ1CNgUNQjoFDUI6BRFCOgUNQjYFDUI2BQ1CNgURQjYFEUI2BRFCNgURQjYFEUI6BRFCOgURQjoFFUI6BRFCPgUVRj4FFUY+BRVGQgUVRkIFFUpGBRlKRgUdTk4FHU5SBR1OUgUhUlYFIVJWBSFWWgUlVloFJVpeBSlaYgUtXmYFMV5mBTViagU5Ym4FPWZyBUVqdgVJbnoFTXJ+BVV2ggVZeoYFYX6KBWGCkgVpgpYFbYqaBXGKngV1jqIFeZKqBX2WrgWBmq4FhZq2BYmetgWJoroFjaK+BY2mvgWRpsIFjabCBZGmwgWRpsIFkabGBY2mxgWNpsIFjabCBYmmwgWJosIFhaK+BYWivgWBnr4FgZ66BX2atgV5lrIFdZauBXWSqgVxjqYFbYqeBWmKmgVlhpYFYYKSBV1+igVZfoYFVXqCBVF2fgVNcnoFSW52BUVqcgVBamoFQWZqBT1iZgU5YmIFNV5eBTFaWgUtVlIFKVZSBSlSTgUlUkoFJU5KBSFOSgUhTkYFHUpGBR1KRgUdSkIFHUo+BR1KPgUZSjoFGUY6BRlGOgUZRjYFGUY2BRVGNgUVQjYFHUo6BR1KOgUZRj4FGUY6BRlGOgUZRjoFFUY2BRVGNgUVRjYFFUI2BRVCNgURQjYFEUI2BRFCNgURQjoFEUI6BRFGOgUVRjoFFUY+BRVGPgUVRj4FFUY+BRVGPgUVRj4FFUY+BRVGPgUVRjoFFUY6BRVGOgUVRj4FFUY+BRVGPgUVRj4FGUY+BRlGPgUZSkIFGUpCBRlKRgUdSkYFHU5KBR1OUgUhUlYFJVZaBSVWXgUpWmIFLVpmBS1eagUxXm4FMWJuBTVmcgU9anYFQWp2BUVuegVNcn4FUXaGBVl6igVhfo4FZYKWBW2KmgVxjqIFeZKqBX2WrgWFmrYFiaK6BZGmwgWVqsYFma7OBZ2y0gWhttYFpbbaBam63gWtvuIFsb7mBbG+5gWxwuYFscLmBbHC6gWxwuoFscLqBa3C6gWtvuoFqb7mBam+4gWluuIFobreBZ222gWdstYFma7SBZWuzgWRqsoFjabGBYmiwgWFnroFfZqyBXmWrgV1kqoFcY6iBW2KngVlhpYFYYKSBV1+igVZeoYFVXZ+BVFyegVJcnYFSWpyBUVqagVBZmYFOWJiBTVeXgUxXloFMVpWBS1WUgUpVlIFKVJOBSVSTgUlUkoFJU5KBSFSRgUlTkYFIU5GBSFORgUhTkIFIU5CBSFKPgUdSj4FHUo+BR1KPgUhTkIFIU5CBSFOQgUhTkIFIU5CBR1OPgUdSkIFHUo+BR1KPgUZSj4FGUo+BRlKPgUZSkIFGUpCBRlKQgUZSkIFGU5CBRlOQgUZTkYFHU5GBR1ORgUdTkYFHU5GBR1ORgUdSkYFGUpCBRlKQgUZSkIFHUpCBR1KQgUdSkIFHUpCBR1KQgUdSkIFHUpGBR1KRgUhTkYFIU5KBSFOSgUhUk4FJVJSBSVWWgUpWl4FLVpmBTFebgU1YnIFNWZ2BTlqegU9bn4FRW6CBUlyhgVRdoYFVXqOBV1+kgVhgpYFaYqeBXGOogV5kqoFgZqyBYmiugWRpsIFmarOBaGy0gWpttoFrb7mBbXC6gW5xvIFwc76BcXS/gXN1wIFzdsKBdHbCgXV3w4F1d8SBdnjEgXZ4xYF2eMSBdXjEgXV4xIF1d8SBdHfEgXR2w4FzdsKBcXXBgXF1wIFwc7+Bb3K+gW5yvYFscbuBa3C6gWpvuIFpbreBZ221gWZstIFkarKBY2mwgWForoFgZ62BXmWrgV1kqYFbY6eBWmGlgVhgo4FXX6KBVV6ggVRdn4FTXJ2BUlucgVFam4FQWZmBT1iZgU5Yl4FNV5eBTFaWgUxWlYFLVpWBS1WUgUtVlIFKVZSBSlWTgUpVk4FKVZOBSlWSgUpUkoFJVJKBSVSSgUlUkYFIVJGBSlWTgUpVk4FKVZKBSlWSgUlUkoFJVJKBSVSSgUhUkYFIVJGBSFSRgUhUkoFIVJGBSFSSgUhUkoFIVJOBSFSTgUhUk4FIVJOBSVSTgUlUk4FJVJOBSVSTgUlUk4FJVJOBSFSSgUhUkoFIVJKBSFOSgUhTkYFIU5GBSFORgUhTkYFIU5GBSFORgUlTkoFJU5KBSVSTgUlUk4FKVJSBSlWVgUpVloFLVpeBTFeYgUxYmoFOWZyBT1qfgVBboIFRXKGBUl2igVRepIFVYKWBV2GmgVliqIFbY6mBXWSrgV9mrYFhaK+BZGmxgWZrs4FobbaBa2+4gW1wu4Fvcr2BcnS/gXR2woF2d8SBd3nGgXl7yIF7fMqBfX3MgX5+zYF/f86BgH/PgYCA0IGBgNGBgYDRgYGB0YGAgdCBgIDQgYCAz4F/f8+Bfn/OgX1+zYF8fcyBenzLgXl7yYF4esiBdnnGgXV4xIFzdsOBcnXBgXB0v4Fuc72BbHG8gWpwuYFpbreBZ221gWVrs4FjarGBYmivgWBnrYFeZaqBXGSogVtipoFZYaSBV2CigVZeoYFVXZ+BU1yegVJbnIFRWpuBUFqagU9ZmYFOWJiBTliXgU1YmIFNV5eBTFeXgUxXloFMV5aBTFeWgUxXlYFLVpWBS1aVgUtWlYFLVpSBS1aUgUtVlIFMV5aBTFeWgUxXlYFLVpWBS1aUgUtWlIFLVpSBSlaUgUpWlIFKVpSBSlaUgUpWlIFKVpWBSlaVgUpWlYFLVpWBSlaVgUpWlYFLVpWBS1aVgUpWlYFKVpWBSlaVgUpWlYFKVZSBSlWUgUpVlIFJVZOBSVWTgUpUk4FKVJKBSVSTgUlUk4FKVJOBSlWUgUpVlIFLVZSBS1WVgUtWloFMVpeBTFeYgU1YmYFOWZuBT1qdgVBbn4FRXaKBU16kgVRfpYFWYKeBWGKpgVpjq4FbZayBXWatgWBnr4FiabGBZWuzgWdstYFqbriBbXC7gXBzvoFydcGBdXfDgXh5x4F6e8mBfX3MgYB/z4GCgdGBhYPUgYaF1oGIhtiBiojagYuI24GMidyBjYrdgY2K3oGOi96BjoregY2K3oGNit2BjIrdgYuJ3IGKiNuBiIfZgYeG2IGFhdaBg4PUgYGC04GAgdGBfn/PgXx+zYF6fcuBeHvJgXd5x4F0eMSBcnbCgXB0v4Ftcr2Ba3C6gWlvuIFnbbWBZWuygWNpsIFgaK6BXmargV1kqYFbY6eBWWGkgVhgo4FWX6GBVV2ggVRdnoFTXJ2BUVubgVBam4FQWpqBUFqagU9amoFPWZmBT1mZgU5ZmIFOWZiBTliYgU1YmIFNWJeBTViXgU1Yl4FNWJaBTVeWgU5ZmIFOWZiBTlmXgU1Yl4FNWJeBTFiXgUxXl4FMV5eBTFeXgUxXl4FMWJeBTFiYgU1Yl4FMWJeBTViXgU1YmIFMWJiBTFiXgU1Yl4FNWJeBTFiXgUxXl4FMV5eBTFeWgUtXloFLV5aBS1eVgUtWlYFLVpWBS1aVgUtWlYFLVpWBS1aVgUtWlYFMVpaBTFaWgUxXl4FNV5eBTViYgU5ZmYFPWZuBUFqcgVBbnoFSXKGBU16kgVVgpoFWYamBWGOrgVpkroFcZrCBXmexgWBosoFiarOBZWy1gWhtt4FrcLqBbnK9gXF0wIF0d8OBd3nGgXp8yoF+fs2BgYHRgYWD1IGHhteBi4jbgY6L3oGQjeCBko/jgZWR5YGXkuiBmZPpgZqU64GbleyBnJXsgZyW7YGclu2Bm5XtgZuV7IGaleuBmZTqgZiT6YGVkeeBk5DlgZGO44GPjOGBjYvfgYuK3YGIiNqBhobYgYSE1YGCg9OBf4HQgXx/zYF6fcuBd3rIgXR4xIFxdsKBb3S+gWxyu4Fpb7iBZ262gWVrs4FiabCBYGiugV5mq4FcZKiBWmOmgVlhpIFXYKKBVl+hgVVeoIFUXZ+BU12egVJcnYFSXJ2BUlycgVFbnIFRW5uBUFubgVBbmoFQWpqBUFqagU9amoFPWpmBT1qZgU9ZmIFOWZiBUFubgVBbmoFPWpqBT1qZgU5amYFOWpmBTlmZgU5ZmYFOWpmBTlqZgU5amYFOWpqBTlqagU5amoFOWpqBTlqagU9amoFPWpqBT1qagU9amoFOWpmBTlqZgU5amYFOWZiBTVmYgU1YmIFNWJeBTViXgUxXl4FMV5eBTFeXgUxXl4FNWJeBTViYgU5YmIFOWZmBTlmagU9am4FQWpyBUVudgVFcn4FSXaGBU16jgVVfpYFXYqmBWGOsgVplroFcZrGBXmizgWBqtoFibLeBZW24gWhvuoFqcbyBbnO/gXF1woF0eMWBeHrIgXx9zIGAgNCBhIPUgYiG2IGMidyBkIzhgZOP5IGXkuiBm5XrgZ6X7oGhmfGBpJv0gaad9oGon/iBqqD6gauh+4GsovyBrKL8gayi/IGsovyBq6H8gaqh+4GpoPmBp5/4gaWd9oGim/OBn5nxgZyX7oGZleyBlpPqgZSR54GRj+SBjo3hgYyL3oGJiduBhYbYgYOE1IF/gdGBfH/NgXl8yYF1ecaBcnfCgW90v4FscryBaXC4gWdttYFka7KBYWmvgWBnrYFdZaqBW2SngVpipoFYYaSBV2CjgVZgooFVX6GBVF+ggVRen4FTXp+BU12egVNdnoFSXZ2BUlydgVJcnYFSXJyBUlycgVFcnIFRXJyBUVubgVBbm4FSXZ2BUl2dgVFcnIFRXJyBUFubgVBbm4FQW5uBUFubgVBbm4FQXJuBUVybgVBcm4FQXJyBUVycgVFcnIFRXJyBUVycgVFcnIFRXJyBUVycgVFcnIFRXJuBUFubgVBbm4FPWpqBT1qagU9amoFOWZmBTlmYgU1YmIFNWZiBTlmYgU5ZmYFOWZmBT1qagU9am4FQW5yBUVyegVJdn4FTXqGBVF+igVVgpYFXYaiBWGOrgVplroFcZ7GBXmm0gWBrt4FjbbmBZW+7gWdxvYFqcr+BbXTBgXB2w4F0eMaBeHvJgXx+zYGAgdGBhYXWgYmI2oGOi9+Bko/kgZeT6IGclu2BoZrxgaSd9oGooPqBraL9gVhTgIJaVIKCXFWDgl1WhYJeV4WCX1eGgl9Yh4JgWIeCYFiHgmBYh4JfWIeCXleGgl1WhYJcVoSCWlWDgllUgYJXU4CCqqL8gaeg+oGknveBoZz0gZ6Z8YGal+2Bl5TqgZOR5oGPjuKBjIzegYiJ2oGEhtaBgIPSgX1/zoF5fMqBdnrGgXJ3woFvdL+BbHK7gWlvuIFlbbSBY2qxgWBoroFdZquBW2WpgVpkp4FZY6aBWGKlgVdhpIFXYaOBVmCigVVgoYFVX6GBVV+ggVRfoIFUX5+BVF6fgVRen4FUXp+BVF6fgVNenoFTXZ6BU12dgVVfn4FUX5+BVF6fgVNenoFSXZ2BUl2dgVJdnIFSXZyBUl2dgVJdnYFTXZ2BUl6dgVNenYFTXp6BU16egVNenoFTXp6BU16egVNenoFTXp6BU16egVNdnYFTXZ6BUl2dgVJdnYFSXJyBUVycgVBbm4FPWpqBT1qagU9amoFPWpqBT1qagVBbm4FQW5yBUVydgVJdnoFTXqCBVF+igVVgpIFWYaaBWGKogVpkq4FcZq6BXmixgWBqtYFjbLiBZW+7gWhxvoFqc8GBbXXEgXB3xoFzesmBdnzLgXp+z4F/gdKBhIXXgYmJ24GOjeCBk5DlgZiU6oGemPCBo531gamh+4FXUoCCWlSCglxWhYJfWIeCYVmJgmNbi4JlXIyCZ12Ogmhej4JqX5CCal+QgmtgkYJrYJGCamCQgmpfkIJpX4+CaF6OgmZdjYJkXIyCYlqKgmBZiIJdV4aCW1aFglpVg4JYVIGCrKT/gaih+oGjnvaBn5rygZqX7YGWlOmBkpDlgY2N4IGJituBhYbXgYCD0oF8gM6BeXzJgXR6xYFxd8GBbnS9gWpxuYFmbrWBYmuxgWBpr4FeaKyBXWaqgVxlqYFbZKeBWmSmgVljpoFZYqWBWGKkgVdio4FXYaOBV2GigVdhooFWYKKBVmChgVZgoYFWYKGBVmCggVVgoIFVX6CBV2GhgVZhoIFWYKCBVWCggVRfn4FUX56BVF+egVRfnoFUX56BVV+egVVfnoFVX5+BVV+fgVVgn4FVYJ+BVWCfgVVfn4FVYJ+BVV+ggVVfoIFVX6CBVV+ggVVfn4FUX5+BVF+fgVRen4FTXp6BUl2dgVFcnIFQXJyBUFucgVFbm4FRXJuBUlycgVJdnYFTXp+BVF6ggVVfooFWYaSBWGKmgVljqYFbZauBXWeugV9psYFia7WBZG24gWdwu4Fqcr+BbXTCgW93xoFzesqBdn3NgXqA0YF9gtSBgoXYgYeJ3IGMjeGBkpHlgZiV6oGemfCBpJ72gaui/IFYU4GCXFaEgl9YiIJiWoqCZl2Ngmlfj4JrYZKCbmKUgnFkloJzZpiCdGeZgnZomoJ2aJuCd2ibgndpm4J3aJqCdmiagnVnmYJzZpiCcWWWgm9klYJsYpOCaWCRgmdejoJkXY2CYluLgmBaiYJeWIeCW1aEgllUgoKspP6BpqH5gaGd9YGcme+Bl5XqgZKR5YGNjeCBiInbgYOG1oF/gtGBe3/MgXd7x4FyeMKBbnS+gWlxuYFmbraBZGyygWJqsIFgaa6BX2isgV5nqoFdZqmBXGWogVtlqIFaZKeBWmSmgVljpYFZY6WBWWKkgVhipIFYYqSBWGKjgVhio4FYYqOBWGGigVdhooFZY6OBWWKigVhiooFYYqGBV2GggVdhoIFWYJ+BVmCfgVZgn4FXYJ+BV2GfgVdhoIFXYaCBV2GggVdhoIFXYaCBV2GggVdhoIFYYaGBWGGhgVdhoYFXYaGBV2GhgVdhoYFWYKCBVmCggVZgoIFVX6CBVF+fgVNenoFSXZ2BU12dgVNdnoFUXp6BVV6fgVZfoIFXYKKBWGKkgVljpoFbZKiBXGargV5orYFgarCBY2yzgWVut4FocLuBa3O+gW52woFyeceBdXzLgXl/0IF9g9SBgYbZgYaJ3YGLjeKBkJHngZaV7IGcmfGBop72gami/IFYVIGCXFaFgmBZiYJkXIyCaF+Qgmxik4JwZJaCdGaYgndpm4J6a56CfW2ggoBvooKCcKOChHGlgoVypYKFcqaChnKmgoVypYKEcaSCg3GkgoFvooJ+bqGCe2yegnhqnIJ1aJqCcWaXgm5klYJsYpOCaWCRgmdejoJjXIuCYFqIgl1YhYJaVoOCV1OAgqei+YGhnfSBm5nugZaV6IGQkeOBi4zdgYaI2IGBhNOBfIDNgXd8yIFzecSBb3W/gWtyu4FocLeBZW60gWNssYFiaq+BYWmugWBprIFeaKuBXmeqgV1mqYFcZqiBXGWngVtlpoFbZKaBW2SlgVtkpYFbZKWBWmSkgVpjpYFaY6SBWmOjgVtkpIFbZKOBW2OjgVpjooFaY6KBWWKhgVhioIFYYaCBWGKggVlioIFZYqCBWmKggVlioIFZYqGBWWKhgVljoYFaYqGBWmKhgVlioYFaYqKBWmKigVliooFZYqGBWWKigVliooFYYqGBWGGhgVhhoYFXYaGBVmChgVZgoIFWYKCBVl+ggVdgoIFXYKGBWGGigVpipIFbZKaBXGWogV1mqoFgaK2BYmqwgWRss4FmbraBaXG6gWxzvoFvdsKBc3nGgXd8yoF7gM+BgITUgYWI2oGJi9+BjpDkgZSU6oGamPCBoJ32gaai/IFXU4GCWlaEgl9ZiIJkXYyCaWCQgm5jlIJzZ5iCd2qcgnxtn4KAb6OChHKmgol0qYKMd6uCj3mtgpJ6r4KUe7CClXyxgpZ9sYKWfbGClnyxgpV8sIKSe6+CkHmtgox4q4KJdqmChXOmgoFxpIJ+b6GCe22fgndrnIJ0aJmCcGaWgmxjk4JpYY+CZV6MgmFbiYJeWYaCWlaCgqym/oGmofiBn5zygZmX64GTk+WBjY7fgYeK2YGChtOBfYHOgXh9yYF0esSBcHfAgWx0u4FpcbiBZ2+1gWVts4FkbLGBY2uvgWFqrYFgaayBX2irgV9oqoFeZ6mBXWeogV1mp4FdZqeBXWangV1mpoFcZaaBXGWlgVxlpYFcZaWBXmakgV1lpIFdZaOBXGSjgVxkooFbY6GBW2OggVpjoIFaY6CBW2OggVtjoIFbY6CBW2OggVtjoIFbY6CBW2OhgVtjoYFbY6GBW2OhgVxjoYFcY6GBW2OhgVtjooFbY6KBW2OigVtjooFaY6KBWmOigVpiooFZYqKBWWKigVliooFZYqKBWWKigVpiooFbY6SBXGSmgV1mp4FfZ6mBYWmsgWNrr4FlbbKBZ2+1gWpxuIFsc7yBcHbAgXR5xIF4fMmBfIDOgYGE04GGiNiBi4zegZGR5IGXluuBnpvygaSg+YGrpf+BWVWDgl1Yh4JhW4uCZ1+Pgm1jlIJzZ5iCeGucgn5voYKEcqWCiXapgo55rYKTfLCCmH+0gp2BtoKhhLmCpIa7gqeHvIKpiL2CqYm9gqmJvYKoiL2Cp4e8gqWGuoKhhLmCnYK3gpmAtIKUfrGCkHuvgot5q4KIdqmChHOmgoBwooJ7bp6Cd2qagnJnl4JtZJOCaWGPgmRejIJgW4iCXFiEglhVgYKppPqBoZ/zgZuZ7YGUlOaBj5DggYmL2YGDh9OBfoLOgXl+yYF0esSBcHe/gWx0u4FqcriBaHC2gWdvs4FlbbGBZGyvgWNrroFhaqyBYWmrgWBpqoFgaKmBX2iogV9oqIFfZ6eBX2engV9npoFeZqaBXmalgV5mpYFfZqSBX2ajgV5looFeZaKBXWShgV1koIFdZJ+BXGOfgVxkn4FdZKCBXWSfgV1kn4FdZJ+BXWSfgV1kn4FdZJ+BXWSfgV1koIFdZJ+BXWSggV1koIFdZKCBXWSggV1koYFdZKGBXGShgVxjoYFcY6GBXGOigVxjooFcY6KBXGOjgVxjo4FcY6OBXGSjgV1lpYFeZqeBYGepgWJpq4Fjaq2BZWywgWhus4FqcbeBbXO6gXB2voF0ecKBeHzHgXyAy4GBg9CBhYfWgYuM3IGRkOKBl5bpgZ+c8YGnovmBWFSAgltXhIJgWomCZF6NgmpikoJwZpaCd2qcgn5voYKEc6WCi3eqgpF8r4KYf7SCn4O4gqWHu4Krir+CsI3CgrWQxYK6ksaCvZTIgr6VyYLAlsqCwJbKgr+VyYK8lMiCuZLGgrWRxYKxjsKCrIzAgqaJvYKghrmCm4O2gpaAs4KRfa+CjHmrgod2p4KBcqKCe26egnZqmoJxZ5aCbGORgmdgjYJiXImCXlmFgllWgYKrpvuBpKD0gZ2b7YGVleWBkJHfgYqM2YGDh9KBfoLMgXl+x4F1e8OBcXi/gW11u4Fsc7mBanK2gWhws4FnbrGBZW2vgWRsrYFja6yBYmqqgWJqqYFhaamBYWmogWFop4FhaKeBYGimgWBnpoFgZ6WBYGelgWFnooFgZqGBX2WggV9kn4FeZJ6BXmSdgV1knYFdY52BXmSdgV5knoFeZJ2BXmSdgV5jnIFeY5yBXmOcgV5jnIFeY5yBXmOcgV5jnYFfZJ6BXmSegV5knoFeZJ6BXmOegV5jn4FeY5+BXWOfgV1jn4FdY6CBXWSggV5koYFeZKKBXmSjgV5lo4FeZaOBX2algWFnp4FiaamBZGqrgWVsrYFobrCBanCzgW1yt4FwdbuBdHi/gXh7xIF9f8mBgYPOgYaH04GKi9iBkI/fgZaU5YGdmuyBpaD1ga+n/oFdV4SCYluJgmdgjoJtZJOCc2iYgnptnoKCcqOCi3epgpN8roKagbSCooa5gqqKvoKyj8KCupPGgsGXyoLHms6CzZ3QgtOg04LWotWC2KPWgtqk1oLapNaC2KPVgtWi1ILRoNKCzJ3QgsebzoLBmMuCu5XIgrSSxYKtj8GCp4u9gqCGuIKZgrSCkn6vgox5qoKFdaWCf3GggnptnIJ0aZeCb2WTgmlhjoJkXomCX1qFglpXgYKtp/qBpaHygZ6b64GXleOBj5DcgYmL1YGDhs+BfYHKgXl+xYF1e8GBcni9gXB2u4FudLeBa3K0gWpwsYFob6+BZm2tgWVsq4Fka6mBZGqogWNpp4FjaaeBYmmmgWJppoFiaKWBYmikgWJopIFhZ6OBYmafgWFlnoFhZZ2BYGSbgV5jmYFeY5qBXmOagV5jmoFfZJqBX2SbgV9kmoFeY5mBXmKYgV5il4FeYpeBXmKXgV9imIFfYpiBX2KZgV9jmYFfY5qBX2OagV9jmoFeY5uBXmObgV5jnIFeYpyBXmKcgV5jnYFeY56BXmSfgV9koIFfZaKBYGajgV9mo4FhaKWBYmmmgWRqqIFma6qBZ22sgWpvr4FtcbKBcHO2gXN2uoF4er+BfH7EgYKCyoGHhtCBi4rVgZCO24GVk+CBm5jngaOe7oGspPeBW1aBgmFbh4JoYIyCb2WSgnVqmIJ8b5+ChXWkgo97q4KZgbCCooa2gqyLvIK1kcKCvpbIgsmbzILRoNCC2qTVguKp2YLprNyC76/fgvOx4YL2s+KC97Pjgvez44L0suGC8bDfguyu3YLnrNqC4KnXgtml1YLRotKCyZ/PgsGby4K4lseCsJHBgqeLvIKfhraCl4GwgpB8q4KJeKaCg3Ohgn1vnIJ2apeCcGaSgmpijYJlXomCYFqEgltXgIKtp/eBpaHvgZ6a5oGWlN6Bj4/XgYiJ0IGChMqBfYDFgXp9wYF3e72BdHi7gXF2t4FvdLOBbXGwgWpvroFobquBZmypgWVrp4FlaqWBZGmkgWRppIFkaaSBZGijgWRoooFjaKGBY2ehgWJnoIFjZZqBYmSZgWFjmIFgYpeBX2KVgV9ilYFfYpWBX2KWgV9iloFgY5aBX2KVgV5hlIFdYJKBXV+RgV5gkYFeYJKBX2CSgV9hk4FfYZOBX2GUgWBhlYFfYZWBXmGVgV5hlIFeYZaBXmGXgV5hl4FdYJaBXmGYgV5imYFfY5uBYGSdgWFmoIFiZ6KBYmijgWNppIFlaaWBZWqmgWdrqIFpbaqBbG+tgW9ysYFydLSBdne4gXt7voGAf8SBhoTKgYuJ0YGRjtaBlpLbgZuW4YGjnOiBq6PwgbSq+oFhWoOCZ1+Kgm9kkIJ3apeCf3Cegod3pYKTfauCnoOxgqmKt4K0kL6CwJbEgsucyoLXo9CC4qjVguyt2oL2st+C/7fjgoRec4OIYHWDi2F2g4xid4OMYneDjGJ3g4thdoOIYHWDhl90g4JdcoP8t+GC8rPeguqw24LirdmC2KjWgs2i0ILCm8mCt5XDgq6PvIKkiLaCm4OwgpR+q4KMeaWChnWggn5wm4J3a5aCcWeRgmtijIJkXoaCX1qCgrat+oGspfGBpJ7ogZyY34GVkdiBjYvQgYiHyoGDg8SBf3+/gXx8u4F3ebiBdHe1gXF0sYFucq6BbHCrgWltqIFobKWBZmqjgWVpooFlaaGBZWiggWVooIFlaJ+BZGeegWRnnYFjZpyBY2acgWNjlIFiYpOBYWGSgWFhkYFgYZGBYGCQgWBgkIFgYI+BYGCPgV9gj4FeX46BXV6NgV1djIFdXYuBXl2LgV5djIFeXoyBX16NgV9fjoFfX46BX1+OgV9fj4FeXo6BXl6OgV1ejoFeX5CBXl+QgV5fkYFeYJOBX2GVgWBil4FiZJqBY2acgWRnnoFlaKCBZWmhgWZpooFnaqOBaGukgWtsp4Ftb6qBcXGtgXV0sYF5eLaBfny8gYSBwoGKhsmBkYvPgZeQ1oGeltyBpZzkga6i64G3qvSBwbH+gWZdhIJuY4uCdmmSgn9vmYKJdqGCk36qgqCFsYKtjLeCupO9gsiaxILVocuC46jRgvCv2IL9tt6ChV5xg4thc4ORY3WDl2Z3g5xoeYOganqDoWt7g6Fre4Oha3uDoGp7g51peYOYZ3iDk2V2g41jdYOIYHODg15xg/u54YLxtN2C5K7Xgtamz4LJnsiCvJfAgrGPuYKoirSCoIWvgpiAqYKQeqOCh3Wegn9wmIJ4a5OCcWaNgmphiIJkXYKCvrH6gbSp8IGroeeBo5vggZqU14GUjs+BjorJgYmFw4GDgb6Bf366gXp6toF3d7GBc3SugXByqoFtb6eBa2yjgWlroYFoaZ+BZ2iegWZonYFmaJyBZWebgWVmmoFkZpmBZGWYgWNkloFjZJaBYmCOgWJfjYFiX4yBYV+MgWFei4FgXoqBYF2JgV9diYFfXIiBXlyIgV1bh4FdW4aBXVqFgV5bhoFdW4WBXluGgV5bhoFeXIeBXlyIgV5ciIFfXImBXlyJgV5biIFdW4eBXFqHgV1cioFeXYuBX16NgWBfj4FhYZGBYmKUgWNkloFkZZiBZmaagWdnnIFnaJ2BaWmegWlqn4Fra6GBbW2jgXBvpoF0caqBeHWugX15tIGDfrqBiYPAgZCIx4GXjs6Bn5XWgaib3YGwoeWBuqjtgcSw9oFoXICCbmGFgnVmi4J+bJGCiHOZgpN7ooKfhayCro20gryVvILLnMKC2qTIguusz4L7tNWChl5ug49icoOXZnSDn2l3g6ZseYOtb3uDtHF8g7hzfYO6dH6Du3V/g7p1f4O5dH6DtXJ9g69weoOobXmDoGt4g5podoOTZXWDjWNyg4ZgcIP9uNqC7a/SgtynyoLOn8OCwpi9greRt4Kui7GCpIargpuApYKRep+CiHSZgoBvk4J4aY2CcGSHgmpfgYLHtPiBu6zugbKk5oGpnt+BoZfXgZqRz4GTjMmBjYfCgYeDvYGCf7iBfXuzgXl3roF1dKmBcXGmgW9uooFtbJ+Ba2qdgWppm4FpaJqBaGeYgWdml4FmZZWBZWSUgWRjk4FjYpGBYmGPgWJhjoFiXYeBYVyGgWBchYFhW4WBYVuDgV9ag4FeWoOBXlqCgV1ZgYFcWYGBXFiAgVxYgIG4r/6AubD+gLqw/4BdWICBXViAgV1YgIFcWICBXFiAgV1YgYFcWYGBXFiBgVxYgYFcWIGBXVmDgV5ahYFfXIeBYV2KgWJfjIFkYY6BZWKRgWZjk4FnZJSBaGaWgWlnmIFqZ5mBbGmagW1qnIFwbJ+Bc2+igXdxpoF8daqBgnqxgYh/t4GPhb6BlorEgZ6Qy4Gnl9SBsJ7cgbql5IHErOuB0LT0gd29/IF1Y4OCfGiIgoVujoKPdJSCnH6fgquJq4K7k7aCzJu8gt2kw4LvrMqCgltog4xfbIOXZG+Domlzg6xtdoO2cXiDwHV6g8l4fIPQe32D1X1/g9l+gIPbf4GD23+Bg9h+gIPSe36Dynh7g8J2eoO6dHqDsXB4g6htdoOfaXSDlmVxg41hbYODXGmD86/KguOmxILVn7yCyJi2gryRsYKxi6uCpoSlgpt9noKRd5iCiHGRgn9rioJ3ZYSC3sD9gdC39IHEr+yBuqfjgbCg24GomtSBoJPNgZiOxoGRiL+Bi4O5gYZ/tIGAe6+Be3aqgXdzpYFzb6CBcW2dgW9rmoFtaZiBa2eWgWpmlIFoZZKBZ2SQgWVij4FkYY2BY2CLgWJfioFiXomBYl6IgWBagIG/sv2AvrD7gLyu+YC6rPaAuKv1gLaq84C2qvSAtqv0gLWp8oCypu+As6fvgLSo8IC1qPCAtqjwgLao8IC0p/CAs6bvgLGl7YCwpe2AsabvgLOo8oC0qfOAs6jzgLSp9IC3q/iAuq78gF9ZgIFhWoOBY1yFgWVeiIFmYIqBZ2GMgWhijoFpY4+BamSRgWtlkoFtZ5SBb2iWgXJqmIF2bZyBe3GhgYB1poGHeqyBjX+ygZSFuIGcir+BpJDFga2XzIG3ntSBwaXbgcys4oHYtOqB573zgfXH/YGCaYSCi26JgpR0joKhfpiCsomjgsWUrYLan7aC7qe8goJYYoOOXWWDmmNpg6dobYO2bnGDwnN0g853doPae3iD5X55g+2BeoP2hHyD+4Z9g/6HfoP+h36D+4Z+g/SEfIPnfniD3nx3g9Z6d4PMeHeDwHN0g7RucYOpam6DnWVqg5BfZoOFWmKD+Ku/guijt4LZm7GCzJSrgr6NpYKxhp6CpH2Wgpl3kIKPcoyChWyGgnxmgILnwfSB2bjsgc2v44HCp9uBt6HUga6azYGkk8WBnI2+gZWHuIGOgrKBiH2tgYJ4p4F9daKBeHCdgXRtmYFxapWBbmiSgW1mkIFrZI6BaWOMgWdhioFlYIiBZF6GgWJdhYFhXIOBYFuCgWBagYFgWoCBuqrugLuq7oC6qe2AuansgLen64C1pumAtKTngLKi5oCxoeSAr6DigK2e4ICtnd6Arp3egK6d3oCtnd2ArZ3egK6e34Ctnt6Aq5zdgKub3ICsnd6Arp/ggKye4ICsneCArZ/igK6f5IC0oeeAvajvgMCt9YDIsvyAZVuAgWdcgYFnXYOBaF6FgWlfhoFpYIeBa2GIgWxiiYFuZIuBcmaPgXdqk4F9bpmBg3OdgYl3o4GPfKiBl4GtgZ+Hs4GnjLmBsJK/gbqYxYHEn8uBzqXRgduu2oHruOOB+8LsgYVme4KObICClnGFgqF4i4Kzg5WCyI6eguCZpoL2oqyCh1ZZg5VbXIOkYWGDtGdlg8ZuaYPXdGyD5Xhtg/J9b4P8f2+Dg0E4hIpDOYSQRTqEkkY6hJFGOoSQRjqEi0Q5hIRBOIT9gG+D835vg+Z6boPZdmyDynFqg7prZoOrZWODnmBgg5FbXIOGVlmD+aKrguWYo4LVkZ2Cx4uZgrmEk4KsfY6CoHeIgpRwg4KKan6C/cfugey95YHftN2B0qzVgcakzYG6nMaBr5S+gaaOuIGdiLGBlYKsgY59poGHeKGBgXOcgXtvl4F2a5KBcmiPgW9li4FsY4iBamGGgWhfhIFmXoKBZFyAgcW1/YDBsvmAvq/1gLus8oC5qvCAuanvgLmp7oCzntuAs57bgLOf24C0ntuAs57agLKd2ICwm9eArprVgK2Z1ICrl9KAqZXQgKmVzoCqlM2AqJLMgKOQyoCgjsiAn43IgKKQyoChj8mAm4rFgJmKxICZisSAlojDgJmKxYCejsqAno3LgKGMyoCvlNKAvJ7dgMil5YDPq+uAzqrsgMip7IDFrPCAxq3xgMSs8YDFrPGAxq70gM+0+oBqXICBa12BgXNhhYF6Z4yBgWuQgYtyl4GTeJyBm32igaKCp4GsiKyBto6ygcKVuYHLmr2B0p2/gdqiw4Htrs6B/bfWgYdhb4KMY3KCj2VzgpBldIKtdYCCyIKJgtSFi4LxkJGCklJOg55WUIOzXVWDxWNYg8xlWIPIY1eD1WdYg/FvW4OFOy+Ejj4vhJNAMISVQDCEmkIxhJ1DMYScQzKElkIxhJBAMYSIPjCEgDwwhPB0X4Pdbl2Dymhag7liV4OtXlWDn1lTg5BUUIOCTkyD75KSgt2LjYLNhIiCvn2Dgq92f4KicHqCk2hzgohib4L+u9aB7LHOgd2oxoHQoL+Bw5m5gbeRsoGqiauBoIOlgZh+oIGQeJuBiHOWgYFukYF7aoyBdmaIgXBihIFtYIGB1bz+gNG4+oDMtPaAx7LzgMOv74DAq+yAvanpgLun5oC4peOAtaLggLGf3YCxntuAsZ7bgKCLw4CfisKAnorCgJ6KwoCficGAnonBgJ6JwICeiL+Am4e+gJqFvICXhLmAmYS5gJuFuYCZg7iAlYG2gJF/tICTgLWAlYK2gJWBtoCUgbaAlYG2gJKAtYCOfrKAjH2zgIt7soCKe7KAh3mvgIh4roCVfrKAo4W6gKmJvYCmib6AporCgKqPyYCljMeAoYvGgKKNyoCfjcuApJHQgKeU1ICrltaAuJ3dgMKk5IDTru6A6b3+gH5lhYGMbYyBl3ORgZ13lYGnfJqBtISggb6JpIHEjKeBwIungcSOq4HTlbGB25q0gdOXs4G2iqyBnH+lga2IroG8j7OB15q7gYxaZYLzf3iC13d2guV8eYKSSEGDlUhBg995eYKwanOCg0I+g99cRoOJNSWEkTclhI43JoSFNCWEjjcmhJE4JoSQOCaEkjkmhIs3JoSDNSWE8mdKg99iSYPNXUiDv1lHg7BVRoOgUESDjklBg/uHfILlf3iC1Hl1gr9xcIKqaGqCkl1kgpNeZIKIWWGC/Kq7geigtIHXmK6BypGogb2Ko4Gxg52BpX2YgZt3lIGSco+BiW2LgYJph4F7ZIOBdWGAgd+7+IDTs/GAyq7qgMWp5oDBpuOAvqTfgLig3IC0ntmAsJrVgK2Y04CqltCAqJTOgKWRy4Cjj8iAoY7GgJ6LxICfi8OAiHiqgIl4q4CJeKuAi3mrgIt5q4CLeKqAiXeqgIh3qYCHdaiAhnWngId1poCIdaWAh3WlgIZ0pICEc6OAgnKigIBxoYB/cKGAfXCfgHlunoB3bJ2AdmycgHNqmoByaZmAdGqagHVqmoBuZZWAamGPgGthjoBuYY6Aa2CMgHBij4B1ZpWAdWiYgHZqm4B4bJ2AfXCigIBzpoCEdaqAhnesgIp5r4CSfrSAm4S6gKiMw4C2ls+AxKHbgNOs54DnuPKA8r/5gPXC/oB/ZIKBfWOCgXVggIHhvP6Az7T4gNG1+oDUt/2AzbT5gMux94DTuP6Abl+CgXxlh4GTcZGBuoOfgf+cr4GKUlqC8JuygYxTXIKZV16C9p20gYRRW4KzXmCC12hkgtlqZoKCOzWDiz02g4Y9NoOUQDeDpUQ4g79KOIPQTjmDz044g8tNOIO6SjeDp0U2g5hBNYOKPjWD+3VnguNuZYLIZmKCuGFfgrBeXoKjWluCl1ZZgoxSV4KBTlSC7pSjgdmMnoHGhJmBtn2Ugah3j4GecouBlm6IgY1qhIGGZoGB/8X8gPK+9YDnt++A3bLqgNOs5IDJpt6AwKHZgLeb04Cwl86ArJTLgKiRyICljsWAoIzCgJ2Jv4CYhruAlIO5gJGBtoCPfrSAjX2xgIp7r4CHea2AhnergIZ3qoB1aJWAdmiUgHZolYB2aZWAdWiUgHVolYB1Z5WAdmeWgHRnlYB1Z5WAeGmWgHpqloB5aZaAeGiUgHRlkYBzZZGAcmWQgHBijoBuYYyAa2CKgGdeiIBiW4WAX1iDgF1XgoBdV4CAXVeAgLqs/n+5q/1/va3+f19XgIBgV4CAwa7/f2FYgIBfV4CAX1eBgF9XgIBgWIGAZFuFgGZciIBoXYmAZ12JgGdciYBpXoyAcWORgHtrmoCIdaaAk3+ygJmFuoCbiL6Am4nBgJqJwYCVhr+AkoS9gI6BuoCOgLqAjoG5gI+BuoCRgrqAk4S7gJaHwICbicKAqZDIgMSf1oDmseiA/r7zgI9ngIGbbISBpXKKgbh8koHBfpSB0ISXgeyPnYGITVKCnFNVgqZXWIKvWlmCs1tagrRcW4K1XFuCslxbgq1bWoKpWlqCp1pagqVZWYKfV1eCmFRVgpFRVIKHTlKCgUxQgveTnoHrj5yB3oqZgdSGlYHJgpKBwH2PgbV4i4GrdIeBn26DgZVpgIGLZXuBg2F4gfu87IDwtuaA4q/hgNeq3IDMpNeAw5/SgL+cz4C4mMqArpPGgKiOwYCfibyAmIW4gJWCtYCTf7KAkH2vgIx6rICIeKqAhnangIR0o4CBcaGAfW+fgHttnIB5bJqAdmqXgHVolYB1aJSAdWiUgHBjjoBwZI6AcGSPgHBkjoBwY42AcGOOgHBjjoBwYo+Ab2KOgHBjjoBzZI+AdGWPgHRlj4ByY42AbmGKgG5hioBsYIqAal6HgGlchYBmXISAYlqCgF5XgIC1qfp/sqb4f7Km9n+zpvV/sqXzf7Gk8n+0pfN/taX0f7am83+3pvN/uKf0f7an9X+2p/Z/taf2f7mp+H9gV4CAYlmCgGNahIBjWYOAY1mEgGZbhoBsX4uAdmeUgINwn4CNeaqAk3+ygJWCtoCVg7mAlIO5gJCBt4CNf7WAiXyygIl8soCJfLKAin2zgIx9s4CNf7SAkIK4gJWEuoCki8CAvpnOgOCr34D8ueuAjmR7gZdof4GhboWBs3iMgbl5joHHfpGB4omXgYJKToKTT1KCn1NUgqhWVoKsWFaCrlhXgrBZV4KwWVeCrFlWgqlYVoKnWFaCpFdVgp1UU4KVUlKCjU9QgoRMToL6kpqB7o6XgeOJlYHXhZKBzYGPgcJ9jIG5eImBrnOFgaRvgYGZan6Bj2V6gYVgdoH6uuWA8bThgOWu3IDYqNeAzaLSgMOczYC6mMiAtpXFgLCRwYCmjL2AoIi5gJiDs4CRf6+AjnytgIx6qoCJd6eAhXSkgIJzo4CAcZ+Afm+cgHtsmYB3apiAdWiVgHNnk4BxZZCAcGSOgG9jjoBvY46AdmiUgHdolIB3aJWAeGmUgHhplIB4aJSAd2iUgHZnk4B1ZpKAdGaRgHVmkIB2ZpCAdWaPgHRljoByZI2AcWONgHBjjIBvYoyAbWGLgGpgioBpX4mAZ16IgGVdhoBkW4WAZVyGgGZchoBhWYKAva3+f8Ku/X9kWICAyK/+f2ZZgYBpXIWAaV2IgGleiYBrX4qAbmKOgHBkkoBzZ5SAdmiXgHhqmYB/bp2Ah3SjgJJ7q4Ceg7WAq4y/gLqXyoDJoNOA0qbZgNaq3oDfr+OA3q/kgNWr4oDOqOCAw6TdgMmo4IDMquOAxqfggL6j3YDBpuKAzazogOa48oCGZoGBqXWNge+PnIH2kp+B4Y6fgYVNU4KPUFSC6ZChge6SoYGhVVWCzGFagttmXIL6b2CCgjkxg/xwYYKJOzGDlT4yg6ZCMoOxRTODr0Uyg6pEMoOdQTGDjj0xg4I6MIPubV6C2WhcgsZiWoKvW1eCoFZUgphTU4KNT1GCgkxOgvCQmIHdiJOBzYKPgbx7i4GsdIaBn26CgZNpfYGLZXqBg2F3gfe66IDqs+KA3q3cgNOm1oDJoNGAwJvMgLeWx4CukcKApoy9gJ6HuICZg7SAlYGwgJJ+roCPfKuAi3mpgIh3poCEdaOAgXKhgH5wnoB9bpyAem2agHhrmIB2apaAdWiVgHVolIB9bpqAfG2ZgHxtmYB8bZmAfG2ZgHxsmIB7bJeAe2uXgHlqloB4aZSAdmiTgHhokoB4aJKAd2eRgHRmkIByZY+AcmWPgHRmkIBzZY+AcWSOgHFkjoBwZI2AbWKMgGxijIBtYo2AbWKNgGtgi4BtYIuAdWSOgH1plICBa5aAgWyXgIBtmoCCcJ6AgG+egH5vnoCAcaCAf3GigIN0poCGd6mAiHirgJJ9sICag7eApou+gLaWyYDDn9OA1ardgOWz5YDwuuyA/cHzgIdmfoGNaYCBkWuCgZBrg4GTbYaBnXOLgaR3joGid46BlnKMgY1uioGed5KBsICZgcOInoHxmqqBtWNhgq1hYYK4ZWSC3nJpguZ0aoK/aGaCsmNkgux0aYKmSDmDwFA7g8xTPIPLUzyDw1E8g81UPYPRVj2D01Y9g9RXPYPLVD2DwFI8g7JOO4OkSjqDlkY5g4tDOIOAQDeD6nlrgtBwZ4K6Z2KCq2Jfgp5dXIKQV1mCg1JVguqXo4HhlKCBz4yagb+ElIGxfY+BpHaKgZpxhYGQbIGBh2d9gf7E8oDuu+qA4LPjgNWs3IDJpdaAv5/QgLaZyoCuk8SApY2+gJ6JuYCZhbaAloOzgJOBsICPfq6AjHyrgIl6qICGd6aAhHakgIN0ooCBcqCAf3GegH1vnIB7bpqAfG6agHxvnIB8b5uAfG+bgHxvm4B7bpqAem6ZgHltmIB4bJeAd2uWgHZqlYB1aZSAdWmTgHVokoB1aJKAcmaRgHFlkIBxZpCAcmaRgHFmkIBvZI+Ab2SPgG5kj4BtY46AbWSPgG9lkYBvZZKAcWWSgHdolYB+bZuAhXKggIh1o4CIdaSAh3amgId3qYCHeKqAhniqgId5q4CIeq2AjX2xgJCAtICTgreAnIi9gKWPxYCvlcuAu57UgMem3YDTruWA37XsgOu99ID4xfyAhGeCgYprhYGPboiBlXKMgZ94koGqfpeBtIWdgbqJoYG9i6SBwY6ogd6etIH7rL6BiFpigpthZoK/b26CzHRyguF8doL8hXuChEQ+g4BDPoOCRD6Dk0g/g6tPQoO7VEODw1dEg8VYRIPFWEWDyVlFg8hZRYPBV0SDvFZEg7NUQ4OpUUODnk5Cg5JKQIOGRj+D+IZ6guaAd4LTeXSCv3Fvgq5qaoKgZGaClF9jgolaYIL8qriB5p+wgdmZq4HIkKOBuYidgayBl4GgepGBlnSMgY1vh4GEaYKB+cn8gOq/84Dct+uA0a/jgMao3IC8odWAs5vPgKuVyICjkMKAnIu9gJeHuICUhLWAkYGygI1/r4CKfa2AiHuqgIV5qICDd6aAgXWkgH90oYB9cp+AfHCdgHtvnIB7b5yAdm2agHZtmoB2bJmAdWyZgHRrmIBzapeAcmmWgHJplYBxaJSAcGeTgG9mkoBvZpGAb2aRgG9mkYBuZZCAbmWQgG5lkYBuZZGAbWWQgGxkj4BsZJCAbWWRgGxkkIBsZJGAbWWSgG5mlIBwZ5WAdGqYgHhtnIB8cKCAf3OkgIB0pYCAdaeAgXapgIF3q4CCeKyAg3mtgIV7r4CIfbKAjIC2gJGDuoCYiMCAn47GgKeUzYCwmtSAuqHcgMSo5IDOr+uA2bfzgOW/+4B5Y4GBf2eFgYZriYGNcY6Bl3eUgaF9moGrhKCBtImmgb6RrYHNmraB56nDgYFbZoKMX2mCnGZugrBuc4K/dHeC0Xt8guaDgYL1iIOC/YuEgoVHQ4OOSkSDmU1Fg6FQRoOnUkeDqVNHg6pTSIOqU0iDplJHg59PRYOaTkWDk0xFg4xKRIODSEOD9YqDguKDgILRfHyCwnZ4grNwdIKkanCCl2RrgoxeZ4KDWmSC9KzBgeOjuoHSmrKBxJKsgbaLpYGpg56BnXyXgZJ1kYGJcIyBgWuHgXpmgoHmw/yA2brzgM6y6oDDq+OAuaTbgLCe1YCol86AoZLIgJqNwoCUiLyAj4S4gIyBtICJfrCAhnyugIN6q4CBeKmAf3amgH10pIB7c6KAeXGggHdvnoB2bpyAdm2bgHZtm4BwaZiAb2mXgG9oloBuaJWAbmeUgG1mk4BsZpOAa2WSgGtlkoBqZJGAaWOQgGljj4BpY4+AaWOPgGljj4BpY4+AaWOPgGljj4BoYo+AaGKPgGhij4BoY5CAaGOQgGhjkIBoY5GAaWSSgGtllIBtZ5eAcGmagHJsnYB0bqCAdm+igHZwpIB3caaAeHOngHl0qYB6daqAfHasgH54roCCerGAhn21gIuBuoCRhsCAmIzGgKCRzYComNWAsZ7cgLqk44DErOuAz7P0gNq7+4BzYYKBeWWGgYBqi4GIcJGBkXaWgZp8nYGkgqOBsIusgcCVtoHUocGB6qzKgf+10YGLYGyCmmZxgqdrdYK1cXmCxHd9gtF8gILbgIKC5oSEgvOIhoKARkSDhkhFg4lJRYOLSkWDi0pGg4pKRYOHSEWDgkZDg/qKhYLwiIWC5ISEgteAgYLKe3+CvXZ7grBweIKja3OCl2Vvgoxga4KCW2iC867IgeSmwoHVnruBx5e0gbmPrYGtiKaBoYGggZd6moGMdJOBg26NgXtoiIF0ZIOB3L/9gNC39IDFr+yAu6jkgLKh3ICqm9WAopXPgJuQyYCVi8OAj4a9gIqCuICFfrOAgnuwgH95rYB9d6qAe3WogHlzpoB3cqOAdXChgHRvn4BybZ6AcWycgHBrmoBwapmAcGqZgGlllYBpZZSAaGSTgGhkkoBnY5GAZmOQgGZikIBlYpCAZWGPgGRhjoBjYI2AY2CNgGNgjIBjYIyAZGCMgGRgjIBkYI2AZGCNgGNgjYBjYI2AY2COgGNgjoBjYI6AY2COgGNgj4BjYZCAZWKRgGZjk4BoZZaAaWaYgGtom4BsaZ2AbWqfgG5soYBvbaKAcG6kgHFvpYBycKaAdHGogHdzq4B7dq+Af3mzgIR9uICKgr6AkIfEgJiNy4CfktGAp5jYgLCf4IC5puiAwq3vgM2094BsXoCBcmKEgXlnioGBbI+BiXKWgZN5nIGegaWBrIqugbyUuIHOnb+B36XGgfOuzYGEXGqCjmBugpllcYKkanWCrm54grdxeoLAdXyCynh+gtN8f4LbfoGC4ICCguKBg4LigYOC4ICCgtt+gYLTe36CzHl9gsR3fIK7dHuCsXB5gqdsdoKeaHSClGRwgopfbIKAW2mC763Lgd+kxIHRnb2BxZa3gbmQsYGuiauBooKkgZh8noGOdpiBhXCSgX1rjIF1ZYaBbmCBgdC5+YDFsfGAu6npgLKi4YCpnNmAoZbSgJqRzICUjMaAjofBgIiDu4CEf7eAf3uygHt4roB4daqAdnOngHRxpYByb6OAcW6hgG9tn4Bua56AbWqcgGxpmoBqaJmAameXgGlmloBpZpaAY2KRgGJhkIBiYJCAYmCPgGFfjoBgX42AYF+NgF9ejYBfXoyAX16MgF5di4BeXYqAXlyKgF5cioBeXImAXlyKgF5cioBeXYqAXl2LgF5di4BeXYuAXl2MgF5djIBeXIuAXl2MgF5djYBfXo6AYF+QgGFgkYBiYZOAY2KVgGRkl4BlZZmAZmabgGZnnYBnaJ6AaGmfgGpqoIBra6KAbm2lgHFvqIB0cquAeXWwgH55tYCDfrqAiYPBgJCIx4CXjc2AnpPUgKaY24CunuGAtqXpgMCs8YDLtPqAbF6CgXNjh4F6aY2Bg2+UgY12m4GYfaOBpYWrgbONsoHClLiB0Zy+geKjxYHyq8yBgllpgopdbIKSYG6CmWNwgqBmcoKnaXSCrmx1grRud4K3b3iCuHB4grhweIK3b3iCs252gq1rdIKoaXOCoWdygpplcYKTYm+CjF9tgoVca4L6sdCB6qnJgduiw4HNmryBwJO2gbWNsIGrh6uBoYKlgZh8oIGPdpqBhnGVgX5sj4F2Z4qBb2KEgdG6/oDGsvWAu6rsgLGj5ICpnNyAoZbVgJmQzoCSi8iAjIbCgIeCvYCCfriAfXqzgHl3r4B1dKuAcnGogHBvpIBtbaKAbGuggGpqnoBpaJyAaGeagGdnmYBmZpiAZWWXgGRklYBkY5SAY2OTgGNikoBdXo6AXV2NgFxcjIBcXIuAW1yLgFtbioBaW4qAWluKgFpbiYBaWomAWVqJgFlaiIBZWYeAWVmHgFlZh4BZWYeAWVmHgFlZiIBZWoiAWVqIgFlaiYBZWomAWVqJgFlZiYBZWYmAWVqKgFlai4BaW4yAW1yNgFtdj4BcXZCAXV+SgF5flIBeYJWAX2GXgGBimIBhY5mAYmSagGRlnIBmZ5+AaWmhgGxrpYBvbqiAdHKtgHh2soB+ereAg369gImDwoCPiMiAlY3OgJyS1ICkmNuArZ7igLal64DBrfSAzbb+gG1ghIF1ZYqBfWuRgYZxl4GReJ6BnH6kgaiEqoG1i6+BwpG1gc+Xu4HcnsCB6aTFgfapyoGAV2eChlppgoxcaoKRXmuClWBsgpdhbYKYYW6CmGFugpdgbYKUX2yCkF5rgoxcaYKHWmiCglhngvisy4HtqMiB4aPEgdWdv4HJlrmBvZCzgbGKroGnhKiBnn+jgZZ6noGOdZmBhnCUgX5rj4F3Z4uBcGKGgWpegYHHs/mAvKvvgLKk54Cpnd+AoZfXgJmR0ICSi8mAi4bDgIaBvYCAfbiAfHm0gHd2r4B0c6yAcHCogG1tpIBqa6GAaGmfgGZnnIBkZpqAY2SYgGJjl4BhY5aAYWKVgGBhlIBfYJOAX2CSgF5fkYBeX5CAXV6PgFhaioBYWYmAV1mJgFdYiIBWWIeAVliHgFVXhoBVV4aAVVeGgFVXhoBVV4WAVVaFgFRWhIBUVoSAVVaEgFVWhIBVVoSAVVaFgFVWhYBVVoWAVVaGgFVWhoBVVoaAVFaGgFRWhoBUV4eAVVeIgFVXiIBVWImAVliKgFZZjIBXWo2AWFuOgFhbkIBZXJGAWl2SgFtek4BcX5WAXmCWgF9imIBiY5uAZWaegGhooYBra6WAb26qgHRyroB5drOAfnq4gIN+vYCIgsOAjofIgJWMzoCcktWApZjdgK6f5YC5p+6AxK/4gGhcgYFvYYaBd2aMgYBrkYGJcZeBk3acgZ17oYGogaaBsoargb2MsIHHkbSB0ZW4gdqavIHjnr+B7KHCgfOlxIH5p8aB/anHgf+px4H+qceB/anHgfmnxYHzpMOB7KLBgeSfv4HcnLyB05i6gcqUt4HBkLOBuIuvga6GqoGkgaWBm3yggZN3m4GLcpeBhG6SgX1qjoF3ZYqBcGGFgWpdgYHJs/qAvqzxgLSl6YCrnuGAopfZgJqR0oCTjMuAjIbFgIaBv4CAfbmAe3m0gHZ1r4BycquAb2+ogGtspIBoaqGAZmeegGNlm4BhZJmAYGKXgF5hlYBdYJOAXF+SgFxekYBbXZCAWl2PgFpcjoBZXI2AWVuNgFlbjIBYWouAU1aGgFNWhoBSVYWAUlWEgFJUhIBRVIOAUVSDgFFUg4BRVIOAUVSCgFBUgoBQU4KAUFOBgFBTgYBQU4GAUFOBgFBTgYBQU4KAUVOCgFFTgoBRU4KAUFODgFBTg4BQU4OAUFODgFBThIBQU4SAUFSFgFFUhYBRVIaAUVWHgFJViIBSVomAU1eKgFRXi4BUWIyAVVmOgFdaj4BYW5GAWl2TgFxelYBeYJiAYWObgGRlnoBoaKKAbGumgHBvq4B0cq+AeXa0gH16uYCDfr6AiILDgI+HyYCWjdCAn5PXgKiZ34CyoeiAvKjxgMiw+oBqXIGBcWGGgXlli4GBao+Bim+UgZJzmIGbeJ2Bo3yhgauApYGzhKiBu4irgcKLroHJjrCBzpGygdOTtIHWlLWB15W2gdeVtoHWlLWB05O0gc+RsoHJj7CBw4yugb2KrIG2h6qBr4OngaeApIGffKCBmHicgZBzmIGJb5SBgmuQgXtni4F1Y4iBcGCEgWpcgIHKsviAwKvxgLak6YCsnuKApJjbgJyS1ICUjM2AjYfGgIeCwICBfbqAe3m1gHZ1sIBycauAbW6ngGpro4BnaKCAZGadgGFkmoBfYpiAXWCVgFtfk4BaXZGAWVyQgFhbjoBXWo2AVlqMgFZZi4BVWYuAVViKgFVYiYBUV4iAVFeIgFRWh4BPU4KAT1KCgE5SgYBOUYGATVGAgE1RgIBNUYCAmqH/f5mh/n+Zof5/maH+f5mh/X+ZoP1/maD9f5mg/X+ZoP1/maD9f5mg/X+ZoP5/maD+f5mg/n+ZoP9/maD/f0xQgIBMUICATFCAgExQgIBMUIGATVCBgE1RgoBNUYOATVKDgE5ShIBOU4WAT1OGgFBUh4BRVYiAUlaKgFNXi4BVWI2AV1qPgFlckoBbXpWAXmCYgGFjm4BkZZ+AaGijgGxrp4Bwb6uAdHKvgHl2tIB+ermAhH6+gIqDxICRiMuAmY7SgKKU2YCrmuCAtKHogL+p8IDLsPiAbFyAgXJghIF5Y4iBgGeMgYdrkIGOb5OBlXKWgZt1mYGheJyBp3ufgax+oYGxgKOBtIKkgbeDpYG4g6WBuIOlgbeDpYG1gqSBsYCiga1/oYGofJ+Bo3qdgZ54m4GYdZmBknKWgYxvk4GFa4+Bf2iMgXlkiIF0YYWBbl6BgdO1/IDJr/WAwKnugLaj54CuneGApZfagJ2S1ICWjM2Aj4fHgIiCwYCCfruAfXm2gHd1sYBycayAbm2ngGpqo4BmZ5+AY2WcgGBimYBeYJaAXF+UgFpdkoBYW5CAVlqOgFVZjIBUWIuAU1eJgFJWiIBSVoiAUVWHgFFVhoBRVYWAUFSFgFBUhIBQU4SAT1ODgJef/X+Wnvx/lZ77f5Wd+n+UnPl/k5z5f5Oc+H+Tm/h/kpv3f5Kb93+Sm/d/kpv2f5Kb9n+SmvZ/kpr2f5Ka9n+SmvZ/kpr3f5Ka93+Smvd/kpr3f5Ka+H+Smvh/kpr4f5Ka+X+Smvl/kpv6f5Kb+n+Sm/t/kpv8f5Oc/X+TnP5/Sk+AgEpPgIBLT4GATFCCgE1Rg4BOUoWAT1OGgFBUiIBSVoqAVFeNgFZZj4BZW5KAW12VgF5gmIBiYpyAZWWfgGloo4Bta6eAcW+rgHVysIB6drSAgHq6gIZ/v4CNg8WAlInLgJyO0oCklNiArZrfgLeg5oDCp+2Aza70gNi0+4ByXYGBd2CEgX1jh4GCZoqBh2mMgYxsj4GRbpGBlXCTgZlylIGcc5aBnnSWgZ90l4GfdJeBnnSWgZxzlYGZcpSBlnGTgZNvkoGObZCBimuOgYVpjIGAZomBe2SHgXZhhIFxXoGB2bf8gNCx9oDHq/CAvqbqgLag5ICum96AppbYgJ6R0oCXjMyAkIfHgIqCwYCEfryAfnm2gHl1sYB0cayAb26ogGtqo4BnZ6CAY2ScgGBimIBdX5WAWl2TgFhbkIBWWo6AVViMgFNXioBSVomAUVWHgFBUhoBPU4WATlOEgE5Sg4BNUoKATVGCgE1RgYBMUYGATFCAgExQgICXn/5/kJn2f4+Y9X+PmPR/jpfzf42W8n+NlvF/jJbxf4yV8H+MlfB/jJXwf4yV8H+Mle9/jJXvf4yV73+Mle9/jJXvf4yV8H+MlfB/jJXwf4yV8H+MlfB/jJXxf4yV8X+LlfF/i5Xxf4uU8n+LlfJ/i5Xyf4uV83+LlfR/jJb0f4yW9X+Nl/d/jpj4f4+Z+n+Rmvx/kpv+f0pOgIBLT4KATVGDgE5ShYBQU4eAUlWKgFRXjIBWWY+AWVuSgFxdlYBfYJiAYmKcgGZln4BpaKOAbWungHJvq4B3crCAfHa0gIJ6uoCIf7+Aj4TEgJaIyoCejtCAppPWgK+Z3IC4nuKAwaTogMup7oDUrvOA3bT5gOa4/YB3XoGBe2GDgX9ihYGCZIaBhWaIgYdniYGJZ4mBimiKgYpoioGJaImBiGeJgYZmiIGDZYeBgGSGgX1ihIF5YIKBdl6AgeO5/YDbtPiA07D0gMur74DDpuqAvKLkgLSd34CtmNqApZPVgJ6Pz4CYisqAkYbFgIuBwICFfbuAf3m2gHp1sYB1cqyAcW6ogGxrpIBoZ6CAZGScgGFimIBdX5WAWl2SgFhbj4BWWY2AVFeLgFJWiYBQVIeAT1OFgE5ShIBNUYOATFGBgEtQgYBLT4CAlZ7+f5Sd/X+TnPx/k5z7f5Kb+n+Rm/l/kZr4f5CZ93+Jk+5/iZLtf4iS7H+Ikex/h5Hrf4eQ6n+GkOp/hpDpf4aQ6X+GkOl/hpDpf4aP6X+GkOl/ho/of4aP6X+Gj+l/ho/pf4aP6X+Gj+l/ho/pf4aP6X+Gj+p/ho/qf4WP6n+Fj+p/hY/qf4WP63+Fj+t/hY/rf4WP7H+GkO1/hpDtf4eR7n+IkvB/iZPxf4qU83+MlfV/jpf4f5CZ+3+Tm/5/S0+BgExQg4BOUYWAUFOHgFJViYBUV4yAV1mPgFpbkoBdXZWAYGCYgGNim4BnZZ+Aa2ijgG9rp4Bzb6uAeXKvgH52tICEeriAin69gJCDwoCXh8eAn4zNgKaR0oCuldeAtprcgL2f4YDFo+WAzKfqgNOr7oDarvGA4LL0gOW094Dqt/mA7bn7gPC6/IDxu/2A8bv9gPC6/IDvufuA67j6gOe2+IDjtPaA3bHzgNiu8IDRq+2Ay6jpgMSk5oC+oOKAt5zdgLCY2YCqlNSAo5DQgJ2My4CXiMeAkYTCgIuAvoCGfLmAgXm1gHt1sIB3cayAcm6ogG5rpIBpaKCAZWScgGJimIBeX5WAW1ySgFhaj4BWWIyAVFaKgFJVh4BQU4WATlKEgE1RgoBMUIGAlZ7/f5Sc/X+Sm/t/kZr5f5CZ93+PmPZ/jpf1f42W9H+MlvN/jJXyf4uV8X+LlPB/ipPvf4SN53+DjeZ/g4zlf4KM5X+CjOR/gYvkf4GL43+Bi+N/gIvif4CK4n+Ai+J/gIrif4CK4n+AiuJ/gIrif4CK4n+AiuJ/gIrif4CK4n+AiuN/gIrjf4CK43+AiuN/gIrjf4CK43+AiuN/gIrkf4CK5H+AiuR/gIrlf4CL5X+Bi+Z/goznf4OM6H+Ejep/hY7sf4eQ7n+IkfB/ipPzf42V9n+Pl/l/kpr8f0tOgIBMT4KATlGEgFBTh4BTVYmAVVeMgFhZj4BaW5GAXV2UgGFgmIBkYpuAaGWegGxoooBwa6aAdW+qgHpyroB/dbKAhXm2gIt9u4CRgb+Al4XDgJ6JyICkjcyAqpHQgLGU1IC3mNiAvJvbgMKe3oDHoeGAy6PjgM+l5YDRp+eA06jogNWo6IDVqOiA1KjogNKn54DQpuaAzaXkgMmj44DFoeCAwJ7egLub24C2mNiAsJXVgKuS0YCmj86AoIzKgJuIxoCVhcKAkIG+gIt+uoCGe7aAgXeygHx0roB3caqAc22ngG9qo4BrZ5+AZ2WbgGNimIBgX5WAXV2RgFpajoBXWIyAVFaJgFJUh4BQU4SATlGCgExQgYCWnf5/lJv8f5Ka+X+QmPd/jpf0f42V83+LlPF/ipPvf4mS7n+Ike1/h5Hsf4eQ63+GkOp/ho/pf4WP6H+Ejuh/f4ngf36I339+iN9/fYfef32H3X98h91/fIbdf3yG3H98htx/fIbcf3yG3H98htx/fIbcf3yG3H98htx/e4bcf3yG3H98htx/fIbcf3uG3H97hdx/e4Xcf3uF3H97hd1/e4Xdf3uF3X97hd1/e4Xdf3uF3n98ht5/fIbff3yH4H99h+B/fojif3+J43+AiuV/govmf4OM6X+Fjut/h5Duf4qS8X+MlPR/j5f4f5KZ/H9LToCATU+CgE9RhIBRU4aAU1WJgFZXi4BZWY6AW1uRgF9dk4BiYJaAZWKagGllnYBtaKCAcmukgHZuqIB7cauAgHSvgIV4s4CKe7eAkH66gJWCvoCahcKAn4jFgKSLyICpjcuArZDOgLGS0IC1lNKAt5bTgLqX1YC7mNaAvJjWgL2Z1oC8mNaAu5jVgLmX1IC3ltOAtJTRgLCS0ICskM2AqI7LgKSMyICgicaAm4bDgJeEwICSgbyAjX65gIl7toCEeLKAgHWvgHxyq4B3b6iAc2ylgG9qoYBsZ56AaGSbgGRil4BhX5SAXl2RgFtajoBYWIuAVVaJgFNUhoBRUoSAT1GCgE1PgICWnPx/k5r5f5GY9n+OlvN/jJTxf4qT73+Jke1/h5Drf4aP6n+Fjuh/hI3nf4OM5n+CjOV/govkf4GL43+AiuJ/gIrif3+J4X96hNp/eoTZf3mD2X95g9h/eILXf3iC1394gtd/eILWf3iC1n93gtZ/d4LWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HXf3eB1393gdd/d4HXf3eB1393gdd/d4HYf3iC2H94gtl/eYLaf3mD2n96hNx/e4Tdf3yF3n99h+B/f4jif4GJ5H+Di+d/hY3qf4eP7X+KkfB/jZTzf5CW93+Umft/l5z/f01PgYBPUYOAUlOGgFRUiIBXVoqAWViNgFxbkIBgXZKAY1+VgGZimIBqZJuAbmeegHJqoYB2bKWAe2+ogH9yq4CDda6AiHixgIx6tYCQfbeAlH+6gJiBvICchL+An4XBgKKHwoCkiMSAponFgKeKxoCoi8aAqIvGgKiLxoCnisWApYnFgKOIw4Chh8KAnobBgJuEv4CYgr2AlYC7gJF+uICNfLaAiXmzgIZ3sICCda6AfnKrgHpwqIB2baWAc2uigG9on4BsZpyAaGOZgGVhloBiX5OAX1yQgFxajYBZWIuAVlaIgFRUhoBRUoOAT1GBgJue/n+XnPt/lJn3f5GW9H+OlPF/jJLuf4mR7H+Hj+l/ho7of4SM5n+Di+R/gYrjf4CJ4X+AieB/f4jff36H3n99ht1/fYbdf3yF3H97hdt/e4Taf3aA1H92gNN/dX/Tf3V/0n91f9J/dH7Sf3R+0X90ftF/dH7Rf3R+0X90ftF/c37Qf3N90H9zfdB/c33Qf3N90H9zfdF/c33Rf3N90X9zfdF/c33Rf3N90X9zfdF/dH3Rf3N90X90fdJ/dH3Sf3R+0n90ftJ/dH7Tf3V+1H91f9R/dn/Vf3eA1n94gdd/eYLZf3qD2n97hNx/fYXef3+H4H+BieN/g4rlf4WM6H+Ijut/i5Hvf46T8n+RlvZ/lZn6f5mc/X9OT4GAUFGDgFNShYBVVIeAWFaJgFpYjIBdWo6AYFyRgGRek4BnYZaAamOZgG5lm4ByaJ6AdWqhgHlspIB9b6aAgHGpgINzq4CHda2AinewgI15sYCPerOAkny1gJN9toCVfreAln63gJZ/uICXf7iAln+4gJZ+t4CVfraAk322gJF8tICPe7OAjXmygIp4sICHdq6AhHSsgIFyqoB+caiAe2+mgHhto4B0aqGAcWiegG5mnIBrZJmAaGKWgGVglIBiXpGAX1yPgFxajIBaWIqAV1aHgFVUhYBSUoOAUFGBgJ2e/n+Zm/p/lZn2f5KW8n+PlO9/jJHsf4mP6n+Hjud/hYzlf4OK43+BieF/gIjff3+H3n9+htx/fYXbf3yE2n97hNl/eoPYf3mC1395gtd/eIHWf3eB1X93gNV/c3zPf3N8zn9yfM5/cnvNf3F7zX9xe81/cXvMf3F6zH9xesx/cHrMf3B6zH9wesx/cHrLf3B6zH9west/cHrMf3B6zH9wesx/cHrMf3B6zH9wesx/cHrMf3B6zH9wesx/cHrMf3B6zX9xes1/cXrNf3F7zn9xe85/cnvPf3N80H9zfNB/dH3Rf3V+0392ftR/d4DVf3iB1396gtl/e4Pbf32F3X9/ht9/gYjif4SK5H+GjOh/iY7rf4yQ7n+Pk/F/k5b0f5aY+H+am/x/T0+AgFFQgoBTUoOAVlSGgFhWiIBbV4qAXlmMgGFbjoBkXZGAZ1+TgGlhlYBtY5iAcGWagHJnnIB1aZ6AeGuggHtsooB9bqSAgG+mgIJxp4CEcqiAhXOpgIZzqoCHdKuAiHSrgIh0q4CIdKuAh3SrgIZzqoCFc6mAhHKogIJxp4CAcKaAfm+lgHxto4B5bKGAd2qggHRpnoBxZ5yAb2WagGxkmIBpYpaAZ2CTgGRekYBhXI+AX1uNgFxZi4BaV4iAWFWGgFVUhIBTUoKAUVCAgJ6e/H+am/l/l5j1f5OW8X+Qk+5/jZHrf4qP6H+HjeV/hYvjf4OJ4X+BiN9/f4bdf36F2399hNp/e4PYf3qC1395gdZ/eIHVf3eA1H93f9N/dn/Sf3V+0X91ftF/dH3Qf3N9z39wecp/cHnKf295yX9veMl/b3jIf254yH9ueMh/bnjIf253x39ud8d/bXfHf213x39td8d/bXfHf213x39td8d/bXfHf213x39td8d/bXfHf213x39td8h/bnfIf253yH9ud8h/bnfIf253yX9ueMl/b3jKf294yn9wect/cHnLf3F6zH9xes1/cnvOf3N8z390fdF/dn7Sf3d/1H95gNZ/eoHYf3yD2n9+hNx/gIbef4KI4X+FiuR/iIznf4uO6X+OkOx/kZPwf5SV83+YmPZ/nJv6f6Ce/X9SUICAVFKCgFZThIBZVYaAW1aIgF1YioBgWoyAYluOgGVdkIBnX5KAamCTgGxilYBuY5eAcWWYgHNmmoB1Z5uAdmicgHhpnYB5ap6AemqfgHtrn4B7a6CAe2uggHtroIB7a5+AemufgHlqnoB4aZ6Ad2mdgHVonIBzZ5uAcWaZgHBkmIBtY5aAa2KVgGlgk4BnX5GAZV2QgGJcjoBgWoyAXlmKgFxXiIBZVoaAV1SEgFVTg4BTUYGAo6D+f5+d+3+bm/d/mJj0f5SV8H+Rk+1/jpHqf4uO53+JjeR/horif4SJ33+Ch91/gIbbf36E2X98g9d/e4LWf3mB1X94gNN/d3/Sf3Z+0X91fdB/dH3Pf3R8zn9zfM1/cnvNf3J7zH9xest/cXrLf253xn9udsZ/bXbFf212xX9sdcR/bHXEf2x1xH9sdcR/a3XDf2t1w39rdcN/a3TDf2t0w39rdMN/a3TDf2t0w39rdMN/a3TDf2t0w39rdMR/a3TEf2t0xH9rdcR/a3XEf2x1xH9sdcV/bHXFf2x1xX9tdsZ/bXbGf252x39ud8h/b3fIf3B4yX9wecp/cXnLf3J6zX9ze85/dXzQf3Z90X94ftN/eYDVf3uB1399g9l/f4Tbf4GG3X+EiOB/horif4mM5X+Mjuh/j5Drf5KS7n+WlfF/mZf0f52a93+gnPp/pJ/9f1RRgIBWUoKAWFODgFpVhYBcVoeAXliIgGBZioBiWouAZFuNgGZdjoBoXpCAaV+RgGtgkoBsYZOAbWGUgG5ilIBvY5WAcGOVgHBjloBwY5aAcGOWgHBjloBvY5WAb2KVgG5ilIBtYZOAa2GSgGpgkoBpX5CAZ16PgGVdjoBkXI2AYlqLgGBZioBeWIiAXFeHgFpWhYBZVISAV1OCgFVSgYCmof5/o5/7f5+c+H+cmvV/mZfyf5WV73+Sk+x/j5Dpf4yO5n+KjON/h4rhf4WI3n+Dh9x/gIXaf3+E2H99gtZ/e4HUf3qA0394f9F/d37Qf3Z9z391fM5/dHvNf3N7zH9yest/cXnKf3F5yX9weMh/b3jIf293x39ud8d/bHXDf2x0wn9rdMJ/a3TCf2tzwX9qc8F/anPBf2pzwH9qc8B/anLAf2lywH9pcsB/aXLAf2lywH9pcsB/aXLAf2lywH9pcsB/aXLAf2lywH9pcsB/anLBf2pywX9qc8F/anPBf2pzwn9rc8J/a3PCf2t0w39sdMN/bHTEf211xX9tdcV/bnbGf293x39wd8h/cXjJf3J5y39zesx/dHvNf3Z8z393fdF/eX7Sf3qA1H98gdZ/foPYf4CE2n+Dhtx/hYjff4iK4X+Ki+R/jY3mf5CQ6X+Tkut/lpTuf5mW8X+dmPR/oJv2f6Od+X+nn/x/qqH/f1dSgYBYU4KAWlSDgFtVhIBdVoaAXleHgGBYiIBhWYmAYlqKgGNaioBkW4uAZVuMgGZcjIBmXI2AZlyNgGdcjYBnXI2AZlyNgGZcjYBlXIyAZVuMgGRbi4BjWoqAYlmKgGFZiYBgWIiAXleHgF1WhoBbVYWAWlSDgFhTgoBXUoGAVVGAgKih/X+lnvp/opz3f5+a9X+cmPJ/mZbvf5aU7H+Tkup/kJDnf42O5H+LjOJ/iIrff4aI3X+Ehtt/gYXZf4CD139+gtV/fIHTf3p/0n95ftB/d33Pf3Z8zX91e8x/dHvLf3N6yn9yecl/cXjIf3B4x39vd8Z/b3fGf252xX9tdsR/bXXEf2x1w39rc8B/anLAf2pyv39qcr9/aXK/f2lxvn9pcb5/aXG+f2hxvn9ocb5/aHG9f2hxvX9ocb1/aHC9f2hwvX9ocL1/aHC9f2hwvX9ocb5/aHG+f2hxvn9ocb5/aXG+f2lxvn9pcb9/aXG/f2lyv39qcsB/anLAf2tywX9rc8F/bHPCf2x0w39tdMR/bnXFf292xX9vdsZ/cXfIf3J4yX9zecp/dHrLf3V7zX93fM5/eH3Qf3p/0n98gNN/foHVf4CD13+ChNl/hIbbf4aH3X+Iid9/i4vif46N5H+Qj+Z/k5Dpf5aS63+YlO1/m5bwf56Y8n+hmvR/pJz3f6ae+X+pn/t/q6H9f66j/39YUoCAWVOBgFpTgoBbVIKAXFWDgF1VhIBdVYSAXlaFgF5WhYBeVoWAXlaFgF5WhYBeVoWAXlaFgF5WhIBdVYSAXFWEgFxVg4BbVIKAWlSCgFlTgYBYUoCArqP/f6yi/X+poPt/p5/5f6Sd93+im/V/n5nzf52Y8H+alu5/l5Tsf5WS6X+SkOd/kI7lf42N4n+Li+B/iYnef4eI3H+Ehtp/goXYf4CD1n9/gtR/fYHTf3t/0X96fs9/eH3Of3d8zX91e8t/dHrKf3N5yX9yeMh/cXjHf3B3xn9vdsV/b3bEf251w39tdcN/bXTCf2x0wn9rc8F/a3PAf2pxvn9pcb1/aXG9f2lxvX9ocLx/aHC8f2hwvH9ocLx/aHC8f2dvu39nb7t/Z2+7f2dvu39nb7t/Z2+7f2dvu39nb7t/Z2+7f2dvvH9nb7x/Z2+8f2hwvH9ocLx/aHC8f2hwvX9pcL1/aXC9f2lxvn9qcb5/anG/f2pyv39rcsB/bHPBf2xzwX9tdMJ/bnTDf291xH9wdsV/cHfGf3J3x39zeMh/dHnKf3V6y393e8x/eHzOf3p9z397f9F/fYDTf3+B1H+BgtZ/goTYf4WF2n+Hh9t/iYjdf4uK33+Ni+F/j43jf5KO5X+UkOd/lpLpf5mT63+ble1/nZbuf5+Y8H+hmfJ/o5r0f6Wc9X+nnfZ/qJ74f6qf+X+roPp/rKD7f62h+3+uovx/rqL8f6+i/X+vov1/r6L9f6+i/X+uovx/rqL8f62h+3+soft/q6D6f6qf+X+onvh/p533f6Wc9X+jm/R/opryf6CY8X+el+9/nJbtf5qU7H+Xk+p/lZHof5OQ5n+RjuR/j43if42L4H+Lit5/iYjcf4eH2n+Fhtl/g4TXf4GD1X9/gtN/foDSf3x/0H97fs9/eX3Nf3h8zH92e8t/dXrJf3R5yH9zeMd/cnjGf3F3xX9wdsR/b3bDf251w39udMJ/bXTBf2xzwX9sc8B/a3K/f2tyv39qcr5/aXC8f2lwvH9pcLx/aHC7f2hvu39ob7t/aG+6f2dvun9nb7p/Z2+6f2dvun9nbrp/Z266f2duun9nbrp/Z266f2duun9nbrp/Z2+6f2dvun9nb7p/Z2+7f2hvu39ob7t/aG+7f2hwvH9pcLx/aXC8f2lwvX9qcb1/anG+f2tyv39rcr9/bHLAf21zwX9tdMF/bnTCf291w39wdcR/cXbFf3J3xn9zeMd/dHnIf3V6yn93est/eHvMf3l8zX97fc9/fH/Qf36A0X9/gdN/gYLVf4OD1n+FhNh/hobZf4iH23+KiNx/i4nef42L33+PjOF/kY3if5OO5H+VkOV/lpHnf5iS6H+Zk+l/m5Tqf5yV7H+dlu1/n5buf6CX7n+gmO9/oZjwf6KZ8H+imfF/o5nxf6OZ8X+jmfF/o5nxf6KZ8X+imfB/oZjwf6GY73+gl+9/n5fuf56W7X+dlex/m5Trf5qT6n+Zkuh/l5Hnf5aQ5n+Uj+V/ko7jf5CN4n+PjOB/jYvff4uJ3X+JiNt/iIfaf4aG2H+Ehdd/g4PVf4GC1H+AgdJ/foDRf31/z397fs5/en3Nf3l8zH93e8p/dnrJf3V5yH90eMd/c3jGf3J3xX9xdsR/cHbDf291wn9udMF/bnTBf21zwH9sc79/bHK/f2tyvn9rcb5/anG9f2pxvX9pcLt/aXC7f2lvu39pb7p/aG+6f2hvun9ob7p/aG+6f2duuX9nbrl/Z265f2duuX9nbrl/Z265f2duuX9nbrl/Z265f2duuX9nbrl/Z266f2duun9nb7p/aG+6f2hvun9ob7t/aW+7f2lwu39pcLx/aXC8f2pwvX9qcb1/a3G+f2xyvn9scr9/bXK/f21zwH9uc8F/b3TCf291wn9wdcN/cXbEf3J3xX9zd8Z/dHjHf3V5yH92esl/eHrKf3l7y396fM1/e33Of31+z39+f9B/f4DRf4GB0n+CgtR/g4PVf4WE1n+Ghdd/iIbZf4mH2n+KiNt/jIncf42K3X+Oi95/kIvff5GM4H+SjeF/k47if5SO43+Vj+R/lY/kf5aQ5X+XkOV/l5Hmf5iR5n+YkeZ/mJHmf5iR5n+YkeZ/mJHmf5eR5n+XkeZ/lpDlf5aQ5X+Vj+R/lI/jf5OO4n+SjeJ/ko3hf5CM4H+Pi99/jovef42K3X+Lidx/iojaf4mH2X+Hhth/hoXXf4WE1n+Dg9R/goLTf4GB0n9/gNF/fn/Pf31+zn98fs1/e33Mf3l8y394e8p/d3rJf3Z5yH91ecd/dHjGf3N3xX9ydsR/cXbDf3B1wn9wdcJ/b3TBf25zwH9uc79/bXO/f2xyvn9scr5/a3G9f2txvX9qcbx/anC8f2pwu39qcLt/aXC7f2lvun9pb7p/aW+6f2hvun9ob7p/aG+5f2hvuX9obrl/aG65f2huuX9obrl/aG65f2huuX9obrl/aG65f2huuX9obrl/aG+6f2hvun9ob7p/aW+6f2lvu39pb7t/aXC7f2pwu39qcLx/a3C8f2txvX9rcb1/bHG+f2xyvn9tcr9/bnO/f25zwH9vdMF/cHTBf3B1wn9xdcN/cnbDf3N2xH9zd8V/dHjGf3V4x392ech/d3rJf3h6yn95e8p/enzLf3t9zH98fc1/fX7Of35/z39/gNB/gYDRf4KB0n+DgtN/hIPUf4WD1X+GhNZ/h4XWf4iF13+Jhth/iYfZf4qH2X+LiNp/i4jaf4yI23+Nidt/jYncf46K3H+Oitx/jordf46K3X+Pit1/j4rdf46K3X+Oit1/jordf46K3H+Oitx/jYncf42J23+MiNt/i4jaf4uI2n+Kh9l/iYfYf4iG2H+Ihdd/h4XWf4aE1X+Fg9R/hIPTf4OC0n+CgdJ/gYHRf4CA0H9+f89/fn7Of3x+zX97fcx/enzLf3l7yn95e8l/eHrIf3d5x392ecZ/dXjGf3R3xX9zd8R/cnbDf3J2w39xdcJ/cHXBf3B0wX9vdMB/bnO/f25zv39tcr5/bXK+f2xyvX9scb1/a3G8f2txvH9qcLt/a3C7f2twu39qcLt/anC7f2pwu39qcLp/am+6f2pvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/am+6f2pwu39qcLt/anC7f2pwu39rcLx/a3C8f2txvH9scb1/bHG9f2xxvX9tcr5/bXK+f25yv39uc79/b3PAf29zwH9wdMF/cHTBf3F1wn9ydcJ/cnbDf3N2xH90d8R/dHfFf3V4xn92eMZ/dnnHf3d5yH94esh/eXrJf3p7yn96fMp/e3zLf3x9zH99fc1/fX7Nf35+zn9/f89/gH/Pf4CA0H+BgNB/goHRf4KB0X+DgtJ/g4LTf4SC03+Fg9N/hYPUf4WD1H+GhNR/hoTVf4aE1X+GhNV/hoTVf4eE1X+HhNV/h4TVf4aE1X+GhNV/hoTVf4aE1H+GhNR/hYPUf4WD1H+Fg9N/hILTf4SC0n+DgtJ/g4HRf4KB0X+BgdB/gYDQf4CAz39/f85/fn7Of35+zX99fcx/fH3Mf3t8y397fMp/envJf3l7yX94esh/eHrHf3d5x392ecZ/dXjFf3V3xX90d8R/c3bDf3N2w39ydsJ/cXXCf3F1wX9wdMB/cHTAf29zv39vc79/bnO+f25yvn9tcr5/bXK9f21xvX9scbx/bHG8f2txvH9tcb1/bHG8f2xxvH9scbx/bHG8f2xxvH9rcbx/bHG7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twvH9scbx/bHG8f2xxvH9scbx/bHG8f2xxvX9tcb1/bXK9f21yvX9tcr5/bnK+f25yvn9uc79/b3O/f29zv39wc8B/cHTAf3B0wH9xdMF/cXXBf3J1wn9ydcJ/c3bDf3N2w390dsR/dHfEf3V3xH91eMV/dnjFf3Z4xn93ecZ/d3nHf3h6x394esh/eXrIf3l7yX96e8l/envKf3t8yn97fMt/fHzLf3x9y399fcx/fX3Mf319zH9+fs1/fn7Nf35+zX9/fs1/f37Of39/zn9/f85/f3/Of4B/zn+Af85/gH/Of4B/zn+Af85/gH/Of4B/zn+Af85/f3/Of39/zn9/f85/f37Nf39+zX9+fs1/fn7Nf35+zH99fcx/fX3Mf319y398fMt/fHzKf3t8yn97fMp/envJf3p7yX95esh/eXrIf3h6x394ecd/d3nGf3Z5xn92eMV/dXjFf3V3xH90d8R/dHfDf3N2w39zdsJ/cnbCf3J1wn9xdcF/cXXBf3F0wH9wdMB/cHTAf29zv39vc79/b3O+f25zvn9ucr5/bnK+f21yvX9tcr1/bXG9f29zvn9vc75/bnO+f25yvn9ucr5/bnK+f25yvn9ucr5/bnK9f25yvX9ucr1/bnK9f25yvX9ucr1/bnK9f25yvX9ucr1/bnK9f25yvn9ucr5/bnK+f25yvn9ucr5/bnK+f25yvn9vc75/b3O+f29zvn9vc79/b3O/f29zv39wc79/cHO/f3B0wH9wdMB/cHTAf3F0wH9xdMB/cXTBf3F1wX9ydcF/cnXBf3J1wn9zdcJ/c3bCf3N2w39zdsN/dHbDf3R2w390d8R/dXfEf3V3xH91d8V/dnjFf3Z4xX92eMV/dnjGf3d4xn93ecZ/d3nGf3h5x394ecd/eHnHf3h6x394esd/eXrIf3l6yH95esh/eXrIf3l6yH95esh/envIf3p7yX96e8l/envJf3p7yX96e8l/envJf3p7yX96e8l/envJf3p7yX96e8l/envIf3p7yH96esh/enrIf3l6yH95esh/eXrIf3l6x395esd/eHrHf3h5x394ecd/eHnGf3d5xn93ecZ/d3jGf3Z4xX92eMV/dnjFf3Z4xX91d8R/dXfEf3V3xH90d8N/dHbDf3R2w39zdsN/c3bCf3N2wn9ydcJ/cnXBf3J1wX9ydcF/cXXBf3F0wH9xdMB/cXTAf3B0wH9wdL9/cHO/f3Bzv39wc79/b3O/f29zv39vc75/cXXBf3F1wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F1wX9xdMF/cXXBf3F1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXCf3J1wn9ydcJ/c3XCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/dHbDf3R2w390dsN/dHbDf3R2w390dsN/dHfDf3R3w390d8N/dHfDf3R3w390d8N/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3w391d8N/dXfDf3R3w390d8N/dHbDf3R2w390dsN/dHbDf3R2w390dsJ/dHbCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/c3bCf3N1wn9zdcJ/c3XCf3J1wn9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3F1wX8=","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgq3mGCAuJpigLmbZIC5m2WAuJtkgLaZYoCyll+AsJNbgKyPVoCnik+AoIJCgJh5PoCQcTeAk3U4gJd5OoCRdDOAmXgsgJFyKoCPcCuAkW8pgI1sJYCXdSmAm3oxgJ18OYCPcjmAlnc6gJt6O4CbeDiApINGgKiFPoCxklaAtJVdgMasgIDFq4CAwql+gMGnfIDApnuAv6d8gL+nfIC/pnqAvaV3gL2iboCoi0qAmHpCgJuATYCki1qAqI5agKqMT4CdfkSAm3xGgJ1+R4CcfUaAnX5HgJ+ATICaekOArYhDgMSeY4DBnWiAu5ZggLSPV4Cuh0qAsYpJgL+fXoDGqn6As5pogKePWYCojk6Ap45NgKiOTYCki0uAm4VUgJ2JXYCznnWAsphegJd6P4CbgUuAnoRPgKOKV4CulmWArZFVgJZ4RYCcgFGAnoFQgJ+DT4Cig0+AoYNRgJ6CU4CcfEWA0KdkgNarcIDOo2OAyJtXgMeaVIDCk02Axp9YgMywg4C6nVOAwKNOgL2qa4C9rX6Ava2BgLqnb4Czm1GApo5LgJN+T4Cpj1KAo4VEgJt8PICZeTqAnoJHgKyTXYCpjE6Amn9KgK2PUYC4ml2Aw6VigMakYoDDo2aAtJVWgJ+DToDOpFuA4rNtgMycUIDDjz2AxpA/gMyXSIDUpVeAspZfgNi4YIC/s4uAuq+NgLOnf4C0p32AurCSgLuylYDCr22At59agIdtNYCceSyAg2QggOu1QX+EZiKAm345gJ+ERIC1ml6AtpxngMKnc4DOsXyA0bJ/gMmqeIC/o26AwKFngL+ZT4DRnUKAwYcpgLd/LYDAhCeA1ZQsgKmAOoDfvWmAtqZzgKyjeYCjmnOA+OGkf/nipn+flHGAp599gKSYbIDh0ZCAo4lSgMudN3+BYid/hmUkf5x5M3+IbCqApo1TgLyicIDBpHCAzJ9ngcuYVoLUoV6CuZFggbikeICsmW+Au5lagLKBLYDinDR/25Urf9mTL3+IXRuA4bJhgKmZaoGWhFGAybSCgKefhYGMiYyBhoKEgerbuYC/rX2AjHlHgH+GhoPMqlKBjXg/hNaeO37rrkB+4aM1fvLDWX+uk1KAx6x6gNm6gYCQazeC1qZTg7GNToSEZDWCw6+AgLWieIDar16Aqn0yg7F3In+0eyd/sXgkf41oMIOQbDCCjYRshKWWYYCOg2eB6enng4SHjoWIjZiFqayyg7qzhYD33IZ/uax7gJN7OYDFmTp/z5g5fsaTOX7MlDh+255If66VVIDHrn+A0riFgIuPmoSfoquEcHeChd6tgYHKtIaAuaV9gMKgXYCLWiGAyJJFfvefOH3uojB++Kszf7yRQYDXwImAm6F2gbbp8IKdoqSCn6Kpg7CxuYN5fYODYnmOgneGhIGGhUl/inksf7SGM37FkDl+yphDfolvOH+cdj1/nIVMgLSec4DGrX+A0NXng7m5uoPO0NODz8W6gsKthYC0on2AtplhgLN8PX/t16t/0oEyfdeRK36rcyF/jGoygKGQZ4CUdU+Auo1bf4xtSn+cbFF9lnRjffLHiH7RslR+wdDcgLueWH/GmEd/76dEfb1vJX3Mdih9qHk9fsikW3+Dbj+AmYFcgKmPZoCwnZuCh3Z9goh3f4KhgWuBrpl1gKaUc4CmjV2A26BIf5ZWGH6zSQx9/noafcJyH37us1V/gm9JgI5ZNX/miFB+kGRIf49oUn+Ub1t/nnVaf96LWH6RWi9+7Lhpfql8OX+QShJ+/HMSffxzEn36dhZ9tXIxfsCcXn+UgF6AootlgJ2BcYGpioWBqYiBgYJkTYGok3KAnY1xgPHDgX/kfi9+oT8HfqM7Bn6oPQZ+s04OfsGNRX+8lV5/+n4ufohMJn+bZkZ/sYRqf6+EbH+VYkN/84dBfpNIG36GPQ9+rE8QfqxNDH6oSgt+oEUJfplDCn6YRAt+3pJPfoRxVYCJc1SAlmA+gLR5WYCxcU6AoGtHgJSBZYCKfGaAg1Atf9BXEH7TVA1+1FIMftlTDH7cVw5+3l4XfuZqIX6LRBl/jEkff4tOJn+QVS5/iVEuf4tNJn+DRBt/83UmfvV1IX7zdh5+3WgXftJeEn7AUg5+vVAOfsRTD37OWRN+920dfqdOGn/fdDN//pFKf4RJIoDmeDR/qlAff/VsIH7+cBx+gDcMf4I2C3+BNQt/iTkMf4s9D3+NQRN/jkMXf5NIGn+HQxl/gkMZf4JEG3+DRBp//n8wfoRAFn+FQRR/hD4Uf4tCE3+GPxB//HAafvJnF370aBh+gzkOf409EH+WQhN/oEkWf7VYH3/DZCl/yGQof8ReI3+0Ux1/o0kYf51GFX+XQRF/jz0Pf5Q/D3+YQxF/mkQTf5lHFn+cSxp/hkAWf4I/Fn/1fC1+ikYYf/R6LH6EQBV/gT8Vf/N2J36KPxJ/hj0Sf4A5EX+QQBF/9Wsffog9EX+DOhF/jEAUf5JDFX+RQRZ/oUsaf5pJG3+yVBx/o0oaf6FKGH+pShd/lUUYf5RCFX+gRhR/hzwTf5dFFH+EPBN/kEMWf41DFn+IQRR/j0QVf5BDFX+IPhR/724lfvVzJX6APRJ/i0ATf4s/En+UQBF/lUERf44+EX+BOBF/hzsRf5A+En+MQBN/iD4Tf5ZDFH+QPxR/ij0Uf5pFFn+gSBZ/mEEUf51EFX+hSBV/jkATf4U7En+BORJ/lkQUf5JDE3+JQBN/iUIUfw==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgrkfyuA2HorgMx0K4DBcCqAuGwrgLJpK4CpZiqAo2MqgJ5hKoCaXyqAl14qgJVdKoCUXSuAk1wrgJFcKoCRWyqAklwqgJVdKoCYXiuAnWErgKJjK4CpZiuAsWkrgLptK4DEcSuAz3YrgNt7K4DkfyuA7YMrgPSGK4D1hyuA74QrgNZrGIGiVBaB/oosgNN4LIC0aiuAnmApgJFaKYCIVymAgVMpgPijUn/unlF/6JtRf+SaUX/imlJ/5JxUf+adVn/nnlZ/7aFWf/ilVn+FVyuAkFsrgJ5iLICyaiyAz3csgPuLLYCdUxeBwmQYgeRyGIGCQA2Cl0kNgpdJDYKFQQ2CjEUNgq5bGIHzhy2AvnArgJ5hKoCNWiqAgVQogPOgT3/lmEx/2ZFKf82KR3/DhEZ/wINGf76DR3+/hUl/wodLf8qNT3/PkFF/3ptWf+2jWX/8qlp/jFstgJ5jLYC5by2A8IcugK5cGIGDQg2CvVwPgv14EIKGPwiDiEAIg81iD4KWUBWBz3YngKZjJoCLViWA+Z9If+2ZRn/ql0Z/8p1If++ZRX/djj9/xoA6f65wM3+fZi5/n2Yvf5tjLX+gaDB/sXQ3f8GAP3/Jh0R/yolGf8+MR3/clEx/6ptNf4VVJ4CdXyaAz3YngJNOFIH3dg+ClkUGhIk9BYS4UweE53YXgZ9gJICJVSKA8phAf9iHOX/MfzR//Zo9f5daIICLURyA4oMsf71wJn+rZiN/yngqf7ZrJH+YWB1/rGQif79wJn/Odyh/3oErf/GOMX/9lzd/6o84f8N6M3+zcTF/v3s4f8+EOn/ojzp/hU8cgKlhH4DKciKA/ngOg99/J4C+cSaAqm4rgI1aJICCTxyAtmcff8dxIX+oYB9/hVQ0f1Nno4LieUd++4xIfspuNn6GTh1/zXgmf61gGX+8ah5/gUkZf5JOIn6YVyp+7Nh+f5teKX+ASBd/pl0bf6xiHn+rZSJ/z3wrf/WSL3+EThiAh1EZgIpWHoCXYSWAsXUvgPmoQoC/dySAj1UYgIFMF4CuYRt/i0sXf+p5Nn69yuyCZ3qZheDr9IObWjN/m182f4FLHH/Leyl/pVwZf7hnHX+GSh1/3YNQfmx8ooN5kIqEl6hqg83ha4HsfTp+zXQgf92EKn+JVByAlFocgJhbGYC7cB+AyH0kgLd0IoCzciWA1ZIxgdqIL3+RVRqA3YApf5lWGX+JRxN/p2Y3frSmioLpyIOD0cx/g8SZSITWh0l+7IIrftZ6LX6UURt+nVYXf8lyLX6RiUmD3uvchJacioTc77GCs8iigq2ocYDAbR9/65U5f6NrK4Dvmzh/glEXf714JIDMgyiAomMdgOyyaoKHWimB6JY8f4lYIoDplzp/klYdf8ZmHn6QdkyBnJt2go99ToPk6puC9cNehNSva4K5aCZ+rWgvfoROJn6iWx5+89FtgMqXRoSaiViExaqAg4mSfIKuo4uC/N+xgaVcHH6QWiV/uoQ9f8SQQH/TmDl/2JUwf6hvIn+WYB9/u5Vbg8eMR4BpjkB8wYNBf6x0NX+sayd+8pIofGuHSnzx6MeA1MmogePhtoDt7LJ/4N6nfohBFH3MaD986Z1vfLhxRnyoeECAqHk+g8S9e4LYwJKCqLOIfZa9cnuGplJ7gXE2fNSXZX2fpGt8nt1xe7fwcHuW4Wx7WYI+fJKCW33vknF+ia5XfHqVR3zAdTV+tWgmfrn7c3tmlEh8jolPfoNzYYC7pol/rrxmfI2nSXt7l0F7jHUyfNtsOnu0f158uWktfJFVJH7AeT5+6Z5XftSneX5025N9b9OCfHb0mnxXmld8iFIcfYhIF3/wv5l/gUETf4RePX20hFN8snhRfquZaX1dgT18hoRhfbJuN36sXRx+1pAqfLD2e3qAWzt/pYt6gK3Nqn5djE58k9Bte4m7YHtsrWV8kbpyfIRfQn6xelJ+w4Zaft6da37ws4F+5LGGfvr83n1Hg1N8doJHfMiDQn2iURZ/q3lVf8CNbH+sWR1/n0MPf6NYLn6MXzR+1sWRfLnRmXzmjll954hFfbVgJH2AQx19jVw1fr2IZn6MaFZ+oex3e4zrjHyJ9Zp8fdqIfG22b3zQ4458zJ5xfvW/kX6OcVp/oIJsf7CUgn+rkYN/nod8f8eqln6PWTt+mU8kfuaCOH/6ooN/95tof/KBN3/4fiJ/s2cwft2OSn7Xllx+5pxtfY9RNH6mYjx+wnhBftWBPX7YiEB+yoRIfp9pOX6GZCx9yalKfK6cRnzMt1h8kXxDffHFfX2ogV1+rotwfd+yjn2hfWh+vo1+fr2If36uamZ+jDo7foQzMX6XRTV+6YJQfvmxln6Iamt/hlxOf/GVSn67Xzl+iVUyf7d+S3+eaj1/vY5gffGsYn6RZzx/lWU1f49hMX+EWS1/6ZxNfsmHRX6qdD1+2JdVfbSBTX2jelB96rKAfLdwY3zhd3F8i1RJfcaTbH3RpH99lXNSfolZRn7qi3Z9gEY5fo5WQH74sIF9vppwfZh8YX2qimV96bN2fY9rRX/NlFB+yZJOfrODSH6mf0t+vJJifcudZX21i1l91aBgfdyjX33co1990JtbfcSTWH3ZpGN91KFkfemxan3wtm59+8F5fdecbn29gmd9y4ZofZZYQn6VU0B+nmxNfp9vUH6QZ0p+hWJJfoZfRX6EWEB+hVhAfo5lQ36kfk9+q4VTfquGU36aeEp+g2dCfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgq+Vx1+ulUdfrRSHH6yUBt+qEsafplDGX6pSxp+rU4bfqVKG36sTht+p0sbfqZLG36iSBl+pkoafqtMGn6rTRp+rk4afqxNG36rTRt+qUsbfqtMGn6tTRp+qEoZfqpLGX6pShl+pkkZfqpMGn6yUBt+wFccfsNZHX7DWh5+wloefrtRHH6wTRt+rEsafqZGGH6sSxl+r00afq5MG36vTh1+q00efqRMIH6lTSB+oUkdfp5FGn6iRhl+pUcYfqlJGn6lSRx+r1Ejfv6men5+jqSGxFwrfrlPHX7DURp+z1UafsVQGX64Shh+vU8bfs5YHn7fYyJ+4GYlfsVXIn7GVx9+vlIafrhSG36sTRx+qEsefqZIGn6fRRp+oEYbfqZJG36uUSN+kKTAhW17koKnTiF+oEUafp5DGH6bPxZ+oEMWfqVFGH6qSh1+ulUmfr1WKH68UB9+w1AafshQGn7ETRl+2VcZfuVdG37uZSN++Gomfo1IJH+asMaF4WQmfsxXHX7GWR1+wlocfrtZIH60yu+ExWItfrxWH36zUyF+oUgdfq1OIH6sTyJ+o0gdfqZKG36jSh5+a36ShJ9GGn6YQhl+oEUZfq1NHX7PbTd+64JHfuN2PH7OWR9+21wefu5lI37jXB9+YWqBhI9BGn+dRht/qVAkf6RRKH+BOBR/2F0dfr1YHX69XiV+6ohLfvOTWn7wi1F+x2Qwfr5XI37AXSt+ip+8g85fKn7KWyd+vFQffqFIHH6gUy1+hz0afrh3UH6mhm5/1K6Rf+nBqH/30Ll/2K2Lf92shn/ZpoN/lF4/f7pQHn6zTyR+ulEgfsVUHn7NVyF+7WsrfuNrLn6TpL6DsJFxf4RvVYCOeWCA2LWPf+W/n3/vw6N/uZV+f4RbRn+hb1l/67mnf4JpYYDbr5d/rIlvf45sVH+DY0p/pIRqf6pxVn+VenqAp42OgLecnoD10bJ/w59+f6uUgYCijHuAspF8f5ByYH+4m4l/t5eCf6SEcH+UdWJ/3p54frZ5WH6bmo2As7y3gJihf4CxmXR/r6+IgJmjg4Kun3KBvJ2If+/Jsn+6rJmAq6uMgMvLpYCIjmmBm39jf9esg36mh21/ypFzf9GwuYDfv8iApZCegeGykH/ryaZ/t6GOgL2lj4CEcmSA+r+QgJJyV4OBZUyD6Kx/gp99YIKegmt/lX1qf/H04H+71Yd/tMGWf96+iH7X6J9/59WMgamYaILatKN/+9bDf4F1ToKVgVKCq6SAgeTwloCHZk9/jmZNfoJrWH/bnHx/vpqWgMursYDHpKeAuYlqf556W3/bx7F/n4lwgNKvjX+6hmSBk3Nag2JxkIVyf56FqK3GhKeKdX+Xhqp/mZvHf8vamH/c1rN+lH1pfYB5SX+rkGeCjnx7gpKBi36mjYR/8qx+gtqphoKngmaBqYl3gPLFwH6DaVt/xJByfqZcO3+cgoB/w6augKiHg4CATTN/sVsrfoiAeH+Zgmh/nIJofu+yloL1wKeDkoFhgpF1ZYOfiHmDxaSQflhdo3/Yw7F9lXx4fXt8gn23rLN8uLC1e/jl1n2Wgod+mp/KfKydyn20oaWAkpWogKmy1X9/gJd/rpWYfriMdn6Qb11+1nVFfp9+b3/9zcB/kndwgNR/U376eTJ9gV5Ffph8c33GwdN89NLhftCwuYGJeXiAn46agYd2eIL+1cN9lIF1fcC3t36Nf3l9cniJfoOFkn7f4tx9jpCSf4N/i399hKF/q7LTf3J1goDW3PF/iouVf6Kno3+doLF/vq6gfo+MjH7nz7d+lYNyf5aEdH+ZhnV/7c6xfvDhxH6ykXN+tp+Ffburon2skXp/8cGcgIZuXoDZtZx/sJWBgMSmkX/m0MB+xLq1f7Crp3+in5h/oZ2Vf5mUjX+2sat/urOvf9DLzH/f2tx/6OLff9/d33/P0Nh/w8PDf8C8un+2raZ/pp6Uf5+Zi3+YkIF/ioBwf4B5a3/Pwql+4d/Jfu7cxX7Vx7t+taedf5WHgIDDqpyAnYyEgJ6NhICxn5iAjIJ/gPLf2H+EgH+A39vYf9bSy3/NxLp/1szEf+PXyn/v5Np/9+/rf/Tq6X/79/5/7ujof+Xh4n98fYKA8enjf+nd03/p2s1/3s3Bf9jHu3/GtaV/rp6Nf5+QgX+hm5N/w7esf9jIvn/o2NJ/g3dygJiLhYCViIKAj4J7gI2Cf4CLgoGAj4mLgIJ5coD16Nx/7t/Rf+3g1H/j0sB/8d7If/fo1n+DfXeA/PLof/zw53+Ae3iA/vLmf/Dj1X/56dh/g3tygP3r3X/24tR/8d7Qf+fRwH/izsB/4dHGf+vbzn/o0b9/9+Xaf/7t43+AeHWA/Onff4V6doCHfXmAiX13gIl9dYCOg3qA/ezbf/bm1n/x3cZ/7NfBf/Pjzn/469l/9ebRf/jp1H/35c5/8t7Ff/TexH/15M5//e7af4R8c4CEfHOA//Dff4J6coD15NN/8N/Of/jl1H/y3cl/7tbBf/rm13/56+F/gXhzgId+eICFfXiA/urbf/zm1X/86tt/hn11gIN7c4CJgXiAh391gIV9dICFfnWAhX10gIN7cYCEfXWAg310gIJ8c4CCe3GAg3pwgIJ5boCDe3CAiH90gIh/doCCe3KAgnpxgIJ6coD+7dx//OnVf/7t3H/97Nx//O3ef/7v4H+AeXKAgHlygIJ7dYCEfXaAhn94gIR9d4CGf3eAhn93gA==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgo1VpaANVaWgDRWloA0VpeANFaYgDRWmIAzVZiAMlSXgDFTloAyVJaAMlSWgDNVl4AzVpmANFebgDVYnYA2Wp6AOFyggDpeooA8YKOAPmOmgD1ho4A8YKGAPF+fgDxenoA8Xp2APF+egDxenYA6XJuAOVqZgDdZl4A2WJaANleWgDVWl4A0VpeAM1WYgDRWmYAyVJiALlCVgC1Ok4AtTpGALU6RgC9Pj4AwUZGAMlOUgDRWmIA2WZyAOFyigDpgqIA+ZK2AQ2u0gEZvuIBKcruAT3i/gFR9woBWf8KAVHu9gE91toBJbq6ARGemgEBioIA7XZuAOVqZgDdYmIA1VpeAOV2kgDpfp4A6X6mAOV+qgDVcqYAyWaaAMVaigDBVnoAwVJuAMlSYgDNWmYA2WZ2AOl2jgD5jq4BEarWAS3PCgFF8zoBZh9yAYpPogG2f84B4q/yAP1mAgXOl8YBhjtmAVH3FgElvtYBDZ6uAPmGkgDlcoIA5XKCAOVyhgDhcooBCbsOAQ3DIgERzzIBFdNCARHPOgD5sxYA7Z76AOmS2gDlisIA6Ya2APGOugD9msoBEbLuAS3XGgFWB1oBjkuyAOlOCgUJdjoFKaZuBVXaogV1+rIFWdaKBRWGNgXKk+oBhjt+AUHrJgEZuu4BBabWAP2aygD5mtIA/aLiAQWy+gFSM9oAsSYCBLUuEgS5MhYEtS4OBUo38gE2F74BLf+KASHnWgEd30IBJeM+ATnzUgFSE34BfkvGAOVOGgUVil4FXdq2Bao3IgYCo5IGQu/OBjLXqgXiczoFZea6BTmydgTtWhoFgku6AUoDZgEp40YBHds+AR3fTgEp93YBPheqAOl+igT1kqoE+Z6+BQGmxgUFqr4E7Y6iBN1ydgTRWk4ExUImBL02DgTFOgYE0UYWBOleMgURjm4FTdbCBaY3LgYux8YFccpOCcIqsgnmVt4JsiauCVGyLgpK89YFwlMuBUXGngUFfk4E4VIiBMk6CgTFNgoEyUIaBNFSOgTdamIFhjc6BYpbhgWWb64Fnnu6BZ5zqgWOV34Fbi9GBVIDCgU93tYFMcquBT3OngVl7rYFlibyBdZvSgYmz74FXbYuCcIejgpasx4LL1uSC6urogtPUw4K6vrCCnJ+Tgt/r7IGlus+Bj6G1gXiKoIFnfpuBY3ubgVd1oYFae6yBXYO9gevh44CEj5uBmKu6gZ+1xoGgtMOBmqy6gZGisYGKm6qBg5OigYCOmYGIkpiBmKCigba7tYHg49SBi4yAgq2rmILUy6yC7c+kguiBOoPMSAeIvoNDg5FvQoPdtHmCrY9kgoxzUYLhuIWBspNvgZF7Y4H62bqA6M+8gOjMvoDkzsaAuLS7gNDg9YB5h5KBgI+bgYGOmYF7iJOBdIGMgXB7h4FqdoCB0OPzgNzq8oB8gYGBlJeQgbe3qYHm48uBkIx6gq6kiYK+o4GCumgwg6dVHYSbazeD7LNrgrORYYKMc1CC4LmDgbSVbYGPd1yB6sqlgMqxm4C6qJyAuKWegLOlpYBtmdmAcKXygDpXgIE7WIKBO1iAgXGn9IBpnOWAYZDVgFyHx4BZgb2AXYK5gGeMwIB1m9CAibHpgFBnhYFlfJuBgpm1ga3B2IH47u2Bl4F0gvHnzoHPz7uBq62fgX+DgoHA0eCApbPEgIiYrIB1iaWAboSkgGJ/q4BmhbWAaY7GgDdWjYA6W5WAO16agDxgnIA8X5qAOVqUgDVVjIAyT4OAXpb2f1yQ7H9gkep/Z5nwfzlTgIBDXoyAUW2egGWDtoCCodWAqMr9gGt5kYF4hJiBaXuOga/P84CSrtGAcIqwgFRslYBFW4OAdaHwf2iV5n9kkuV/YpPsf2Wa+H81UYSASHPCf0t3yn9Mes9/TXzRf0x6z39Idch/RG+/f0Jqtn9AZq5/P2Sqf0JmqX9Gaq5/TXG3f1d+xn9nj9t/fKf1f0xji4Bedp6AcYiwgHuSt4B1jrGAZX2fgFRqjICJsvZ/bpTXf1t+wH9OcLF/R2mqf0NmqH9CZqt/Q2mxf0ZuuX83V5V/OFmYfzlam385W5x/OFqafzZXl380VZN/M1KOfzNRi38zUIl/NVKJfzhVjX89WpN/Q2Kcf01sqX9Zerh/Z4rKf3ic3H+HrOt/kLbzf4+18H+EqOJ/c5bPf2OEvH9VdKt/SWadf0Bdk387V41/OFSKfzZTi382VI1/N1WRf1+U+X5flfx+X5X+fl6V/n5dlP1+XJL6flqQ935ajvN+Wo7xflyP8X5fkfN+Y5b4fjVPgH85U4Z/P1mMf0VhlX9MaZ1/VHGmf1p4rH9efLB/X3ywf1t5q39VcqN/TWmaf0ZhkH8/WYh/OlOCf2ye/H5nmPd+Y5X1fmGT9X5gk/d+WonjflmJ435ZiON+WIfjfliH435XhuJ+V4bhfleG4X5Yh+F+WojiflyL5H5fjuh+Y5LtfmiY8n5tnvl+OlKAfz1VhH8/WId/QluJf0Ndin9EXYp/Q1yJf0Fahn8+V4N/d6f/fnGh+H5sm/J+Z5XsfmOR6X5gjuZ+XYzkflyK435dit9+XInfflyJ3n5cid5+XIneflyJ3n5cid5+XInffl2K335di+B+XozhfmCN435hjuR+Y5DmfmSS6H5mk+l+Z5XrfmiW7H5pl+1+apjufmqY7n5qmO1+aZfsfmmW635olep+ZpPofmWS5n5jkOR+YY7jfmCN4n5fjOF+Xovgfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgqFjaJ+ho+ifomTpX6Klql+i5WnfomTpn6JkqR+h5GjfoeQo36Hj6R+h5CnfoaPp36FjqZ+hI6nfoKNp36DjKZ+iJKofoaQpn6GkKh+hpCofoeRqn6Hkat+hY+qfoWPqH6Hkal+iJKrfoiRqn6HkKh+hY2jfoWNo36IkKZ+iZOofomPoX6Nk6J+kJelfo+VoX6WnKV+7+GVgq+3hYS8x5KEtb+MhIaDWIOan6R+iY+ifoiOpH6GjaV+gomifoOLqH6Ciqd+g42ufoOOs36CjLR+hpG7foqpgIBiimSFlNCZhY3GkYWp8a+E0v3Lf4aPsn6Diql+gYijfn+Fmn6EiZt+jI+efpyepX7CgEOE6rx1go2RlX6z0Ll/coZ6gI2UmX6jrbJ+4fHafoCDlH6BhZh+hImcfoWIn36Giah+gYWnfn+EqX5/hbV+eoa5fneAv351fsh+eIPSfsXTzn+SoPN+wMjQf4GTeIF2gb1+g5SNf2idcISC0JiCg4ihfoeLnH6Ljpd+yqhsgZJmO4SYnJZ+gYiGfnuBgX7r9ft95vD8feLr+n1zd4J+dnqHfnp9jX6DhZR+3PevhPzPhYB/gqZ+gIS0fmmZcISTjl6CZ3HcfmJu5H5fa9Z+Wmfofldl+35XZOZ+W2bZfmFsy35mb7d+WYxrg4TPmIN/hJ5+hIeXfsy7g4GCdFCCipOLfoSNhX58hoF+zuXhfcja232zxs19v9Hffcrc8X3N3/x9b3aHfnZ6iX673bCBin5Ug3p9on6q8sGBvtKhgV9s+n4pMY9/BBe9gwohx4EeLqt/EznbghU5+4EOIIOBECOXgVFl2H5bacB+anawfoF3UoKGjpp+6tmQgvf3vX+dtI9+fZVffmaBfH6o5u59j9H3fUNmgX5GaIV+isL3fYet132kwed9xdXyfW91hH6akmaCucPMfoS4mYF+jK1/JDzrfwkdq4ITH8V/LE23fyA2zn8UH9p/GCO9fzRC5341QuN+DBuOgQgTroJUZtt+gIFdgZOqsH615rx/u/bYfmuMa36P61t9YpyJfpf1uH1hlo1+aqrIfmyx2n5vtN9+aKjMflqOtn5IaYV+lK/QffXyvH+gm3CBeJOGgBEeloAXPNSACxKDgA0WpIA2W+l/LkrsfyEx7n8nOet/JjS+fyUzy38uU89/KTbjfh8wmX9MbKV/eJqef4Ogm39agH2CYIGDfmSReH5VhWh+a6iofkdviH9BaYh/P2iKf0Jrj39RhXp+mO/XfVqTkX5CZYB+U36UfrnftH9VhvR/GCezfylFsX8sOcd/KDrXfzRWjH8vSKB/MEaFfjhIiH5LYtJ+TGDNfjVanX8vQrh+KD2Of0xpkn+s4Nt+iMS4fbO0cHyVnY19cpyffYS6sX1ifJF+jcX8fnqq3H6BuPJ+RGOAf0Bfgn9bhqN+VXSefq3O93y5xLl9j7KDfWBzg31bd7Z9WJL5fShBjn4vSc1+YJb6fmeq6302P7t+Sk/lfmFzrX17kPx9SICxfj5bon09X4F9eLHofZLU4X3r3KB+mpNrf7SLYn6kiGB+xpFlfci2onwST5F9HF6xfShNgH0TVMJ9GFWrfa1vWH2CdHl9iWVUfvHYun6moZF/d2qDf6eG937Xuex9mKm9fBxclH1aw/B8Ua3PfDDA13wvyul8XbKufEugqXxYtuJ8iHVgfYpran6pfnJ+1MCSfpmPb3+Zjmt/7sSNfsGTan6LYUt+pGtefZiFiX3ayuR889LXfIlzfH3ZnIx9qHldftuwin711rB+jIJwf7Ork3+QhIR/aVeQf72K5H68ich+rpKxfuiowH3PlZx9yr26fdbKzH3fqZl9lHFpfrWPmH64h6F+xZKcfvbNvn6MfWh/uqyFf52RbX+Sf11//9Wafs6Ya37EfFh+5LaKfp5mTH7Rq4F+s4Nlfrh8W37eroJ+/teofop+aX+gl4F/opeEf5mKf3/0u9V+emKif29etn+2iPZ+uIbRftGu4361hrl+wpLBftepzX7Jk7N+2KnwfnpoqH/4wL5+inNkf5ODbH+9sYh/va+Cf5uNaH+Uh2F//tKXfoRvT3+PgFx/hXNPf4t9VX+DcFB/3pJpfot8Wn+QhGN/mI1xf7+ykH+Zj35/oJaHf6SclH+VjJd/bVmif2VYz399cqt/1aLjfmFIjX/Mlvl+4qjhfvrS/X7tv/J+8MP0fpeOhn+sn4h/pZl9f6WZe3+lmnl/r591f5B/X3+PfVt/lYZff5SEWX+RgVJ/jn9Uf5GCW3+Pell/+b2OfpB/Yn+1p4R/qJyBf46Fc3+Tin5/rKGPf6GYkX+Tio1/i3yJf+iu137bms5+a02Hf9KV1X7Wlap+5aCofoZvaX+bi3t/oJaEf6CWg3+flHx/kHtgf5SBY3+ZiWZ/m45rf5uOaX+ZjGl/m45of6WXbn+3p3p/vK1/f7irf3+wonl/kn9ef414Xn+EcV1/+9e7fvXUwn730cJ++cu+fvS8rn72uKN+g2dWf4dyWX+JeVp/i3tbf4Z0Vn+BbVN/iHBYf5B2Wn+LcVd/hm9af4hyXH+WiGR/lYhif5SJZH+WimN/l4tkf5mLZH+Yi2V/nY9qf6CSbH+djmh/oJBpf6CTbX+cj2l/oZNqf5+RaX+bjWV/m41mf56Ran+ZjGV/mIpif5aHYX+RhV5/lYhff5WIYH+WiGF/lohgf5OFX3+Qgl5/lYdgf5SFXn+XiWV/moxofw==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgowUZF/L1CQfy9Pj38tTo5/LE2NfyxOj38rTY5/K02OfyxNjn8uT5B/MFGTfzFTlH8yVJZ/MFSXfzBWnH8zWZ9/NVuffzxhpH8/ZKh/QWaqf0BlqX8+Y6Z/O2GmfzldoX84XJ9/N1uffzRXmX8wVJd/L1OYfyxPkX8sTpB/L1CRfyhMj38nS45/J0uPfylNj38lSYx/JUmMfyZJjH8mS45/J0yOfyhOkX8qUZV/LFSafy9YoH8yXad/OWWxfzxpt38+br5/PnHCfz5xxH89ccR/PG7Cfzpsvn84abh/NmWzfzNhrX8yXqd/MVujfzJaoX8uVJh/LFKVfytQk38oTI5/J1KefyZRnn8mUp9/JlKgfyVRnn8lUJt/JlCcfyVPmX8mUJp/J1KdfypWon8vXat/M2O1fzlswX9Ge9R/SIPif0yN8X9Rlv5/Kk2DgCpNg4ApS4CATY/1f0eG6H9Ae9d/O3HIfzVnun8xYbF/MF6rfzFcp38vWaN/KlSefylTnn8tYb5/LWLCfyxiwX8rYb5/Kl+8fypeu38rXrp/Kly1fylasX8rXLJ/MGK6fzdsyX8/eNp/RoTpfylLgYAuVpGANmOlgD5wtoBCdr6AQna+gD5wtoA5Z6qAMl2cgCtQioBIivJ/P3nbfzhvzH82asV/NWfAfzRlu38uYLZ/LWC5fzV26n82evR/NXnxfzV37n8zdep/MnPmfzFx438wbdl/MGrRfzFqzn82cNZ/P3/rfyRHgYAqUY2ANGCigD9zvYBPjeKAMFWEgTdekIE3XpGBMlaGgVWW7oBHgNGAN2eugCxUk4AkSIGAP4Dsfzt44n84c9t/OnXbfzZw2H8zcN5/I1CZgCVToIAlVKKAJVShgCNRnoAiT5mAIEuSgB9IjIAfRYWAIESBgCNIhYAoUJCAL1yfgDprtIBHgtOALlKBgT1qn4FSiMaBbantgXWy9oFaktKBRHOsgTNbjIFNjeOAO2+7gC9coYAoUZGAJEqIgCJHhYAkSomAI0qLgCJLkIA8fNiAP4LigEKF5YBChOSAPoDggDp61YA3csmANW2/gDRpt4A0Zq+AN2qygD92wIBKhtOAW5/ygDlikYFNgLeBZ6bkgUpwk4LE3/KC98KbiFh/o4JztvmBVIvFgT5pm4FdpPuASojYgD11wIA1abGAMmavgDVsuoA1bsGAN3TLgFFogoFYc4uBV3GJgVBqhIGPxv6Ag7XrgHqn2YB2oNGAdZ7NgHifyYCErNGAlL3hgKva+4Bng5KBgKGzganT54FthpCCk662guT28oKIjoeDp8LKgneSnYK35fqBhazAgWSFmoFSboSBhrjkgHCfzIBmmMuAbqPZgHuz7ICJvvWAiKvSgJa/4oCSu92Aha7UgHegy4Bsk7uAZYatgGKBpoBhgKOAZIGhgG+NqYB7m7aAj7PLgK3Y7YBqhJCBja26gbbb6IF6jpOCvsvFgu305IKKn6OCx/D+gZm9y4FwjZuBqNr6gIm11oBwl7mAXYKkgFV8o4Bbha+AZpK+gHObxoBJj/N/TZb+fyhMgIAnTICASpP7f0aM739Cg+F/P33Xfz55zn8+dsZ/Q3vJf0yI2H9Ym+9/NluIgERxpIBbk82APF+AgVZ/pIFqeYOCvcS+gmWPtYFDaIuBY5/dgEl5roA3X46AWJ30f0mH2n9Aecl/PHXHfz980n9AgNt/Q4blfyNLjH8lTpJ/Jk+TfyVPkn8jTI9/IkqLfyFHhX8/iP9+P4T1fkGD735GifZ+KEyEfy5Wkn84ZaR/RXrAf1mZ6n87YY+AUH6xgISz5ICjz/yAW4q/gEFqmoBip/x/SoPOfzlpq38uV5R/J02Gf0aM+35Dh/V+RYr7fiJFgH8iR4V/MGS/fjBnxH4xZ8V+MGbEfi9lwX4uYr1+LWC4fixds34sXK5+Ll2ufjJitH44bMF+QXnSfkyK6X4uUYV/OGKbf0Z3t39akdZ/dK71f3y1/H9imuB/TH/Bfz1qpn8xV41/TpDyfkJ81n45bsR+NGa5fjJitH4xYbN+MGC0fi9huH4mTpR+Jk+VfiZPln4mTpV+JU6UfiVNkn4lTJB+JUuOfiVMjX4nTY9+KlGUfi5YnX40Yah+PGy4fkZ7zH5SjeR+MFGAfzhcjn8/ZZh/QWeZfztfkX8zVYV/VpXvfkmC1n4+cb9+NmStfjBboX4tVZl+K1KUfilPkX4oTpB+J06RfkWI+n1EiPp9RIf6fUOH+n1Dhvl9Q4b4fUSG931Fh/d9Ron5fUmN/X0nSYN+Kk6Jfi5UkH4zW5p+OWOmfj9tsn5Gd79+TH/KflCF0X5RhtJ+TYHNfkh6xH5Bcbh+OmerfjRen34wV5V+LFGNfilMh34nSYJ+JkeAfkiL/H1Gifp9RYLofUSB531Eged9Q4DmfUOA5n1EgOZ9RIHnfUaD6X1Ihex9SonwfU2N9n1Rkv19KkyDfi1QiH4wVI1+M1iTfjVcl343X5t+OGGefjhhnn44YJ1+Nl2ZfjRalX4xVpB+LlKLfixOhX4qS4F+UJH7fU2M9X1KifB9SIbtfUaE6n1Lh+t9S4fqfUqH6n1Khup9SobqfUqH6n1Lh+t9TIjsfU2K7n1Oi/B9T43yfVCO9H1Rkfd9U5P6fVWV/X0rS4B+K0yAfixNgX4sTYJ+LE2CfixNgn4sTYF+K0yAfitMgH5Ulfx9UpL5fVGQ9n1PjvR9TozxfU2L731Mie19TInsfQ=="];var Yx=Q1.map((i,e)=>cd(e,Uint8Array.from(atob(i),t=>t.charCodeAt(0)).buffer)),Is=Yx.map(({data:i,width:e,height:t})=>{let n=new Nn(i,e,t,an,vt);return n.mapping=Oo,n.colorSpace=Hi,n.minFilter=n.magFilter=Tt,n.flipY=!0,n.needsUpdate=!0,n.userData.keep=!0,n}),Kh=new Map;function $1(i,e){if(Kh.has(i))return Kh.get(i);let t=fetch("sky-"+i+".bin").then(n=>{if(!n.ok)throw Error("missing environment");return n.arrayBuffer()}).then(n=>j1(i,n,!0)).then(n=>{let s=Is[i];s.dispose(),s.image=n,s.needsUpdate=!0,e()}).catch(()=>Kh.delete(i));return Kh.set(i,t),t}var _l=[],Zo={value:null},yl={value:0};function e0(i,e,t,n){_l.length||(_l=[...Is.slice(2,5),Is[6]].map(r=>{let o=r;return o.mapping=Ur,o.wrapS=yn,o.generateMipmaps=!0,o.minFilter=on,o}));let s=i.material;s.color.set(990756),s.metalness=.15,s.roughness=.16,s.emissive.set(0),s.emissiveIntensity=0,s.customProgramCacheKey=()=>"shop-glazing",s.onBeforeCompile=r=>{Object.assign(r.uniforms,{lobby:{value:_l[[3,4,5,16,17,20].includes(e)?3:0]},suite:{value:_l[1]},studio:{value:_l[2]},storeProjection:$u,storeImage:gl,storeParams:xl,cityImage:Zo,cityReady:yl,probeY:{value:t*.42},lit:{value:+n},occupancy:{value:{warmglass:1,lightglass:.58,glass:.32,darkglass:.144}[s.name]??.12},entryCenter:{value:e===3?16:0},isShop:{value:[3,4,5,16,17,20].includes(e)?2:1}});let o=`varying vec3 panelP,wallN; varying vec4 aperture;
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
   float on=step(1.-occupancy,key);
   float emission=mix(.079+.047*random,mix(.028,.78+random*1.43,on),lit);
   emission=mix(emission,mix(.105,.441+isShop*.082,lit),base);
   inside*=emission*mix(vec3(.73,.82,1.),vec3(1.,.85,.69),clamp(on+base,0.,1.));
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
   float f=mix(.47,.347,lit)+.51*pow(1.-clamp(dot(N,V),0.,1.),4.);
   vec3 reflected=mix(outgoingLight,min(outside,vec3(4.3))*vec3(.79,.95,1.07)*f+.24*totalSpecular,cityReady);
   reflected+=vec3(.027,.049,.072)*smoothstep(-.42,.33,rayR.y)*(1.-.4*lit);
   outgoingLight=reflected+(1.-f)*inside+vec3(.014,.023,.032);
   if(box)outgoingLight*=.32+.68*smoothstep(.003,.035,rim);
  }
  #include <opaque_fragment>`)}}var rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ml=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jh=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var jh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new or(rs),this.copyPass.material.blending=nn,this.clock=new tl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ml!==void 0&&(o instanceof Ml?n=!0:o instanceof Jh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qh=class extends Rn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Be}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Sl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ue},cameraProjectionMatrixInverse:{value:new Ue},cameraWorldMatrix:{value:new Ue},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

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
		}`},bl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},$h={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function t0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Xx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new k(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Nn(s,e,e);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}function Xx(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Al={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:hd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraProjectionMatrixInverse:{value:new Ue},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function hd(i,e,t){let n=Zx(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Zx(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new k(Math.cos(r),Math.sin(r),o))}return n}var ef=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,u=c-f,d=l-f,g=e-u,x=t-d,m,p;g>x?(m=1,p=0):(m=0,p=1);let S=g-m+h,v=x-p+h,y=g-1+2*h,R=x-1+2*h,C=c&255,E=l&255,F=this.perm[C+this.perm[E]]%12,b=this.perm[C+m+this.perm[E+p]]%12,M=this.perm[C+1+this.perm[E+1]]%12,I=.5-g*g-x*x;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[F],g,x));let D=.5-S*S-v*v;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[b],S,v));let P=.5-y*y-R*R;return P<0?r=0:(P*=P,r=P*P*this._dot(this.grad3[M],y,R)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),u=Math.floor(n+l),d=1/6,g=(h+f+u)*d,x=h-g,m=f-g,p=u-g,S=e-x,v=t-m,y=n-p,R,C,E,F,b,M;S>=v?v>=y?(R=1,C=0,E=0,F=1,b=1,M=0):S>=y?(R=1,C=0,E=0,F=1,b=0,M=1):(R=0,C=0,E=1,F=1,b=0,M=1):v<y?(R=0,C=0,E=1,F=0,b=1,M=1):S<y?(R=0,C=1,E=0,F=0,b=1,M=1):(R=0,C=1,E=0,F=1,b=1,M=0);let I=S-R+d,D=v-C+d,P=y-E+d,O=S-F+2*d,N=v-b+2*d,T=y-M+2*d,_=S-1+3*d,A=v-1+3*d,w=y-1+3*d,B=h&255,L=f&255,H=u&255,W=this.perm[B+this.perm[L+this.perm[H]]]%12,j=this.perm[B+R+this.perm[L+C+this.perm[H+E]]]%12,oe=this.perm[B+F+this.perm[L+b+this.perm[H+M]]]%12,Y=this.perm[B+1+this.perm[L+1+this.perm[H+1]]]%12,J=.6-S*S-v*v-y*y;J<0?s=0:(J*=J,s=J*J*this._dot3(this.grad3[W],S,v,y));let Q=.6-I*I-D*D-P*P;Q<0?r=0:(Q*=Q,r=Q*Q*this._dot3(this.grad3[j],I,D,P));let ie=.6-O*O-N*N-T*T;ie<0?o=0:(ie*=ie,o=ie*ie*this._dot3(this.grad3[oe],O,N,T));let ae=.6-_*_-A*A-w*w;return ae<0?a=0:(ae*=ae,a=ae*ae*this._dot3(this.grad3[Y],_,A,w)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,u,d,g,x=(e+t+n+s)*c,m=Math.floor(e+x),p=Math.floor(t+x),S=Math.floor(n+x),v=Math.floor(s+x),y=(m+p+S+v)*l,R=m-y,C=p-y,E=S-y,F=v-y,b=e-R,M=t-C,I=n-E,D=s-F,P=b>M?32:0,O=b>I?16:0,N=M>I?8:0,T=b>D?4:0,_=M>D?2:0,A=I>D?1:0,w=P+O+N+T+_+A,B=o[w][0]>=3?1:0,L=o[w][1]>=3?1:0,H=o[w][2]>=3?1:0,W=o[w][3]>=3?1:0,j=o[w][0]>=2?1:0,oe=o[w][1]>=2?1:0,Y=o[w][2]>=2?1:0,J=o[w][3]>=2?1:0,Q=o[w][0]>=1?1:0,ie=o[w][1]>=1?1:0,ae=o[w][2]>=1?1:0,ye=o[w][3]>=1?1:0,_e=b-B+l,G=M-L+l,re=I-H+l,le=D-W+l,ce=b-j+2*l,se=M-oe+2*l,xe=I-Y+2*l,de=D-J+2*l,Se=b-Q+3*l,Oe=M-ie+3*l,Ge=I-ae+3*l,V=D-ye+3*l,U=b-1+4*l,X=M-1+4*l,te=I-1+4*l,fe=D-1+4*l,$=m&255,Ee=p&255,pe=S&255,Te=v&255,Ie=a[$+a[Ee+a[pe+a[Te]]]]%32,me=a[$+B+a[Ee+L+a[pe+H+a[Te+W]]]]%32,we=a[$+j+a[Ee+oe+a[pe+Y+a[Te+J]]]]%32,Ve=a[$+Q+a[Ee+ie+a[pe+ae+a[Te+ye]]]]%32,qe=a[$+1+a[Ee+1+a[pe+1+a[Te+1]]]]%32,Ae=.6-b*b-M*M-I*I-D*D;Ae<0?h=0:(Ae*=Ae,h=Ae*Ae*this._dot4(r[Ie],b,M,I,D));let ke=.6-_e*_e-G*G-re*re-le*le;ke<0?f=0:(ke*=ke,f=ke*ke*this._dot4(r[me],_e,G,re,le));let z=.6-ce*ce-se*se-xe*xe-de*de;z<0?u=0:(z*=z,u=z*z*this._dot4(r[we],ce,se,xe,de));let ge=.6-Se*Se-Oe*Oe-Ge*Ge-V*V;ge<0?d=0:(ge*=ge,d=ge*ge*this._dot4(r[Ve],Se,Oe,Ge,V));let be=.6-U*U-X*X-te*te-fe*fe;return be<0?g=0:(be*=be,g=be*be*this._dot4(r[qe],U,X,te,fe)),27*(h+f+u+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Tl=class i extends Rn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=t0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new qt(this.width,this.height,{type:vt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ut({defines:Object.assign({},Sl.defines),uniforms:Xn.clone(Sl.uniforms),vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader,blending:nn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Za,this.normalMaterial.blending=nn,this.pdMaterial=new ut({defines:Object.assign({},Al.defines),uniforms:Xn.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ut({defines:Object.assign({},bl.defines),uniforms:Xn.clone(bl.uniforms),vertexShader:bl.vertexShader,fragmentShader:bl.fragmentShader,blending:nn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ut({uniforms:Xn.clone(rs.uniforms),vertexShader:rs.vertexShader,fragmentShader:rs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:al,blendDst:Pr,blendEquation:ui,blendSrcAlpha:ol,blendDstAlpha:Pr,blendEquationAlpha:ui}),this.blendMaterial=new ut({uniforms:Xn.clone($h.uniforms),vertexShader:$h.vertexShader,fragmentShader:$h.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Vc,blendSrc:al,blendDst:Pr,blendEquation:ui,blendSrcAlpha:ol,blendDstAlpha:Pr,blendEquationAlpha:ui}),this._fsQuad=new Ri(null),this._originalClearColor=new Be,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Er,this.depthTexture.format=ir,this.depthTexture.type=nr,this.normalRenderTarget=new qt(this.width,this.height,{minFilter:tn,magFilter:tn,type:vt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=hd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new ef,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new Nn(s,e,e,an,xi);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}};Tl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var wl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var tf=class extends Rn{constructor(){super(),this.uniforms=Xn.clone(wl.uniforms),this.material=new Ya({name:wl.name,uniforms:this.uniforms,vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader}),this._fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===No?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var n0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ko=class i extends Rn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:vt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new qt(r,o,{type:vt});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new qt(r,o,{type:vt});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=n0;this.highPassUniforms=Xn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xn.clone(rs.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:rs.vertexShader,fragmentShader:rs.fragmentShader,blending:rl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new zi,this._fsQuad=new Ri(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ko.BlurDirectionX=new he(1,0);Ko.BlurDirectionY=new he(0,1);var i0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new he(1/1024,1/512)}},vertexShader:`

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

		}`};var nf={},s0=Object.fromEntries(["asphalt_01","beige_wall_002","concrete_wall_005"].flatMap(i=>["diff","rough","nor_gl"].map(e=>[i+"_"+e,i+"_"+e+".jpg"]))),Kx=new Qa;function r0(i){for(let e of Object.keys(s0)){let t=Kx.load(s0[e],i);t.wrapS=t.wrapT=yn,t.anisotropy=8,t.userData.keep=!0,nf[e]=t}}function Jx(i,e,t=1){let n=i.attributes.position,s=i.attributes.normal,r=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){let a=n.getX(o),c=n.getY(o),l=n.getZ(o),h=s.getX(o),f=s.getY(o),u=s.getZ(o),d=Math.abs(f)>.72;r[o*2]=(d?a:a*u-l*h)/e,r[o*2+1]=(d?-l:c)*t/e}i.setAttribute("uv",new Bt(r,2))}function Jo(i,e,t,n,s,r=1){let o=i.material;Jx(i.geometry,t,r),o.map=nf[e+"_diff"],o.roughnessMap=nf[e+"_rough"],o.normalMap=nf[e+"_nor_gl"],o.normalScale.setScalar(n),o.color.multiplyScalar(s)}function o0(i,e,t,n){let s=i.userData.size;for(let r of i.children){let o=r.material;if(o.name.includes("glass")){e0(r,t,s.y,n);continue}o.name==="roof"?(Jo(r,"concrete_wall_005",6.7,.78,1.54),o.roughness=1.04):o.metalness<.1&&!o.emissiveIntensity&&(t===19&&["Finish_111519","Finish_181d23","Finish_242930"].includes(o.name)?Jo(r,"beige_wall_002",3.4,.141,1.21,2.1):t===8||t===18?Jo(r,"beige_wall_002",3.8,.31,1.27,3.25):(Jo(r,"beige_wall_002",4.5,.65,1.27,3.75),o.roughness=.93)),K1(r,t,n,s)}e.traverse(r=>{let o=r.material;if(!o)return;let a=o.name==="Finish_726e69";(a||o.name==="Finish_b5a596")&&(a?(Jo(r,"asphalt_01",4.85,1.08,.88),o.roughness=.81):(Jo(r,"concrete_wall_005",3.95,.67,1.2),o.roughness=.94),r.userData.streetFinish=!0,o.customProgramCacheKey=()=>a?"bitumen":"cement",o.onBeforeCompile=c=>{c.uniforms.mirrorPlane=rr.matrix,c.uniforms.roadView=rr.roadView,c.uniforms.water=rr.wet,c.uniforms.plotSize={value:[s.x*.5,s.z*.5,+n,+a]},c.vertexShader=`varying vec3 streetP;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
streetP=position;`),c.fragmentShader=G1+`uniform vec4 plotSize;varying vec3 streetP;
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
      ${k1}
      #include <opaque_fragment>`)})})}function a0(i,e,t){if(!i.extensions.has("EXT_color_buffer_float"))return null;let n=new jh(i);n.setPixelRatio(1);let s=new Qh(e,t),r=new Tl(e,t,512,512);r.updateGtaoMaterial({radius:2.35,distanceExponent:1.86,thickness:1.48,distanceFallOff:1,scale:1.51,samples:16}),r.blendIntensity=.91;let o=matchMedia("(pointer: coarse)").matches,a=location.search.includes("studio"),c=r.setSize.bind(r);r.setSize=(T,_)=>{let A=a?1:o?.55:.73;c(Math.max(1,Math.round(T*A)),Math.max(1,Math.round(_*A))),r.normalRenderTarget.setSize(T,_)};let l=r.render.bind(r);r.render=(...T)=>{let _=[];e.traverseVisible(A=>{(A.userData.skipAO||A.material?.transparent||A.name==="Horizon")&&_.push(A)});for(let A of _)A.visible=!1;try{l(...T)}finally{for(let A of _)A.visible=!0}};let h=new Ko(new he(512,512),.16,.36,1);h.highPassUniforms.smoothWidth.value=.39;let f=ld(i,e,t,r),u=new or(i0);X1(u);let d=Y1(r.depthTexture);d.uniforms.rangeBuffer.value=r.depthTexture,n.addPass(s),n.addPass(r),n.addPass(f),n.addPass(h),n.addPass(d),n.addPass(new tf),n.addPass(u);let g=0,x=!1,m=40,p=0,S=0,v,y=!0,R=0,C=0,E=0,F=1,b=0,M=null,I=0,D=0,P=0,O=[];function N(T){if(a)return;let _=performance.now(),A=_-b;if(b=_,M!==v||A>450||A<5){O.length=0,M=v,I=0;return}if(O.push(A),O.length<14)return;O.sort((H,W)=>H-W);let w=O[7],B=O[12];O.length=0,I=w<35&&B<40?I+1:0;let L=w>53?Math.max(.68,F-.16):w>41&&B>52?Math.max(.68,F-.08):I>=8?Math.min(1,F+.08):F;Math.abs(L-F)>.005&&(I=0,F=L,T.resize(C,E))}return{moon(T){x=T},ground(T,_,A){v=T,y=_!==4&&_!==19,R=A},lens(T,_){m=Math.max(1,T),p=_},prepare(){if(a)return;let T=0;if(e.traverseVisible(A=>{A.isPointLight&&T++}),this.lastLights===T)return;this.lastLights=T;let _=i.getRenderTarget();try{i.setRenderTarget(n.readBuffer),i.compile(e,t)}finally{i.setRenderTarget(_)}},present(T,_=!1){f.invalidate();let A=performance.now();(!_||!R||!y)&&(rr.wet.value=0),_?v&&y&&A-g>=150&&(rr.wet.value=0,ed(i,e,t,v),rd(i,e,v,t,R,y),g=A):g=A,h.strength=x||T?.218:.102,h.threshold=x?.61:T?.735:1.19,u.uniforms.nightMix.value=+T,d.enabled=r.enabled=f.enabled=!1;try{n.render()}finally{r.enabled=f.enabled=!0}},render(T,_=!1){v&&y&&(rr.wet.value=0,ed(i,e,t,v)),v&&rd(i,e,v,t,R,y),g=performance.now(),h.strength=x||T?.218:.102,h.threshold=x?.61:T?.735:1.19,d.enabled=p>0,d.uniforms.lens.value.set(1/t.near,1/t.far,1/m,p),u.uniforms.nightMix.value=+T,u.uniforms.filmFrame.value=p>0?S++%127:0,N(this),f.draw(n,v,T,x,_)},resize(T,_){C=T,E=_;let A=a?775e4:o?1e6:25e5,w=a?1:F*Math.min(a?1.8:o?1.5:1.65,Math.max(devicePixelRatio,a?1.38:o?1:1.24),Math.sqrt(A/(T*_))),B=Math.max(1,Math.round(T*w)),L=Math.max(1,Math.round(_*w));D===B&&P===L||(D=B,P=L,n.setSize(B,L),d.uniforms.pixel.value.set(1/B,1/L),u.uniforms.resolution.value.set(1/B,1/L))}}}function l0(i,e,t,n){let s=new Ks(innerWidth>780?512:256,{type:vt,generateMipmaps:!0,minFilter:on});rr.wet.value=0;let r=new Zs(.4,3200,s);r.position.y=n*.42;let o=[],a=[];for(let c of t.children)c.visible&&(c.isLight?(a.push([c,c.intensity]),c.intensity=0):(o.push(c),c.visible=!1));try{r.update(i,e)}finally{for(let c of o)c.visible=!0;for(let[c,l]of a)c.intensity=l}Zo.value=s.texture,yl.value=1;for(let c of t.children){let l=c.material;l?.metalness>.45&&(l.envMap=s.texture,l.envMapIntensity=.9)}return s}var fd={masonry:[1.65,1.65,.41,.17],metal:[.63,.23,.12,.14],enamel:[.26,.26,.061,.076],glass:[1.13,1.48,.027,.083],cloth:[.17,.17,.28,.107],bark:[.49,1.31,.39,.112],leaf:[.37,.42,.18,.11],earth:[3.65,3.65,.54,.125],lacquer:[.41,.41,.094,.102]};function c0(i){let e=fd[i][3],t=128,n=t*t,s=new Float32Array(n),r=new Float32Array(n),o=337061;function a(){return o=Math.imul(o,1664525)+1013904223>>>0,o/2147483648-1}let c=(d,g)=>(d&127)+((g&127)<<7),l=(d,g,x)=>d+(g-d)*x;function h(d,g,x,m){let p=Float32Array.from({length:d*g},a);function S(v,y){return p[v%d+d*(y%g)]}for(let v=0;v<t;v++)for(let y=0;y<t;y++){let R=y*d/t,C=v*g/t,E=R|0,F=C|0,b=R-E,M=C-F;b*=b*(3-2*b),M*=M*(3-2*M);let I=l(l(S(E,F),S(E+1,F),b),l(S(E,F+1),S(E+1,F+1),b),M),D=c(y,v);s[D]+=x*I,r[D]+=m*I}}if(h(6,6,.54,.48),h(23,23,.49,.27),h(128,128,.17,.16),i==="metal")h(5,100,.53,.41);else if(i==="bark")h(79,9,.73,.56);else if(i==="cloth")for(let d=0;d<t;d++)for(let g=0;g<t;g++)s[c(g,d)]+=.31*Math.cos((g+d)*Math.PI/4)+.29*Math.sin((g-d)*Math.PI/4);else h(77,77,.41,.28);let f=new Uint8Array(n*4),u=new Uint8Array(n*4);for(let d=0;d<t;d++)for(let g=0;g<t;g++){let x=c(g,d),m=4*x,p=s[c(g-1,d)]-s[c(g+1,d)],S=s[c(g,d-1)]-s[c(g,d+1)],v=127.5/Math.sqrt(1+p*p+S*S);f[m]=Math.round(127.5+p*v),f[m+1]=Math.round(127.5+S*v),f[m+2]=Math.round(127.5+v),f[m+3]=255;let y=Math.round(255*Xt.clamp(1-e+e*r[x],.4,1));u[m]=u[m+1]=u[m+2]=y,u[m+3]=255}return{normals:f,rough:u}}var ud=new Map,h0=new WeakSet,f0=new Map;function jx(i){if(ud.has(i))return ud.get(i);let[e,t,n,s]=fd[i],r=128,{normals:o,rough:a}=f0.get(i)||c0(i);f0.delete(i);function c(h,f){let u=new Nn(h,r,r);return u.name=i+" "+f,u.wrapS=u.wrapT=yn,u.repeat.set(1/e,1/t),u.magFilter=Tt,u.generateMipmaps=!0,u.minFilter=on,u.anisotropy=2,u.userData.keep=!0,u.needsUpdate=!0,u}let l={normal:c(o,"normal"),rough:c(a,"roughness"),strength:n,mean:1-s};return ud.set(i,l),l}function Qx(i,e,t){return i.isSkinnedMesh||i.userData.textile?"cloth":i.geometry.attributes.coat?"enamel":t.includes("glazing")||/glass/i.test(e.name)?"glass":/bark|trunk|branch/i.test(i.name)?"bark":/canopy|fan|grass|frond/i.test(i.name)?"leaf":t==="HollywoodHills"||i.geometry.type==="PlaneGeometry"&&e.roughness>=.97?"earth":e.metalness>.32?"metal":e.emissiveIntensity>0&&e.emissive.getHex()||e.roughness<.48?"lacquer":"masonry"}var $x=`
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
#endif`,ev=`
 #include <aomap_fragment>
 float atlasWall=max(meters,0.);
 float atlasCurb=abs(meters-6.17);
 float atlasVisibility=1.-.39*exp(-atlasWall*6.)-.24*exp(-atlasCurb*13.);
 reflectedLight.indirectDiffuse*=atlasVisibility;
 reflectedLight.indirectSpecular*=mix(atlasVisibility,1.,.38);
`;function u0(i,e){if(!e?.isMeshStandardMaterial||h0.has(e))return;h0.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey(),s=!!e.normalMap,r=!!e.roughnessMap,o=!s||!r,a=!!i.userData.streetFinish,c=i.userData.textile?`atlasUV=uv*printSize;
`:"";if(o){let l=Qx(i,e,n),h=jx(l);s||(e.normalMap=h.normal,e.normalScale.setScalar(h.strength),c+=`vNormalMapUv=(normalMapTransform*vec3(atlasUV,1.)).xy;
`,e.isMeshPhysicalMaterial&&e.clearcoat>0&&(e.clearcoatNormalMap=h.normal,e.clearcoatNormalScale.setScalar(h.strength*.57),c+=`vClearcoatNormalMapUv=(clearcoatNormalMapTransform*vec3(atlasUV,1.)).xy;
`)),r||(e.roughnessMap=h.rough,l!=="enamel"?e.roughness/=h.mean:e.userData.coatMean=h.mean,c+=`vRoughnessMapUv=(roughnessMapTransform*vec3(atlasUV,1.)).xy;
`)}e.onBeforeCompile=function(l,h){t.call(this,l,h),c&&(l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vec3 atlasAxis=abs(normal);
   vec2 atlasUV=atlasAxis.y>=max(atlasAxis.x,atlasAxis.z)?vec2(position.x,-position.z):
                atlasAxis.x>atlasAxis.z?vec2(-position.z,position.y):position.xy;
   ${c}`)),a&&(l.fragmentShader=l.fragmentShader.replace("#include <aomap_fragment>",ev)),l.fragmentShader=l.fragmentShader.replace("#include <fog_fragment>",$x)},e.customProgramCacheKey=()=>n+"|air2|"+c+"|"+Number(a),e.needsUpdate=!0}function d0(...i){i[1]?.userData.mountDetails?.(i[0]);for(let e of i)e.traverse(t=>{if(t.isMesh)if(Array.isArray(t.material))for(let n of t.material)u0(t,n);else u0(t,t.material)})}function pd(){Zo.value=null,yl.value=0}function p0(i,e,t){let n=i.position.clone().sub(i.target.position),s=n.length();n.normalize();let r=new k().crossVectors(i.up,n).normalize(),o=new k().crossVectors(n,r),a=new k(e.x*.5+17,e.y*.65+5,e.z*.5+17);function c(g){let x=Math.abs(g.x)*a.x+Math.abs(g.y)*a.y+Math.abs(g.z)*a.z;return Xt.clamp(x,t*.71,t*1.12)}let l=c(r),h=c(o),f=Math.max(t*1.18,c(n)+8),u=i.shadow,d=2*Math.max(l,h)/u.mapSize.x;Object.assign(u.camera,{left:-l,right:l,top:h,bottom:-h,near:Math.max(.1,s-f),far:s+f}),u.camera.updateProjectionMatrix(),u.normalBias=Xt.clamp(.56*d,.007,.039),u.bias=-.23*d/(u.camera.far-u.camera.near)}var dd;function m0(i,e,t,n,s,r,o){dd??=new Wo(i);let a=r(i,e,t,n.y),c=dd.fromCubemap(a.texture),l=null,h=new Set;if(a.addEventListener("dispose",()=>{for(let f of h)f.envMap===l?.texture&&(f.envMap=null,f.needsUpdate=!0);c.dispose(),l?.dispose(),Zo.value===a.texture&&pd()}),t.traverse(f=>{let u=f.material;u?.isMeshStandardMaterial&&u.metalness>.45&&(u.envMap=c.texture,u.needsUpdate=!0)}),!s.userData.environment)return a;if(o&&s.parent?.visible){let f=new Ks(128,{type:vt});try{let u=new Zs(.18,2750,f);u.position.set(0,1.47,n.z*.5+8.4),i.shadowMap.needsUpdate=!0,u.update(i,e),l=dd.fromCubemap(f.texture)}finally{f.dispose()}s.parent.traverse(u=>{let d=u.material;d?.isMeshStandardMaterial&&d.metalness>.32&&(!d.envMap||d.userData.streetProbe)&&(h.add(d),d.userData.streetProbe=!0,d.envMap=l.texture,d.envMapIntensity=.91,d.needsUpdate=!0)})}return s.userData.environment(l?.texture??c.texture),a}var os="Midtown",sf="Financial District",g0="Tribeca",x0="Upper West Side",v0=[["Chrysler Building","405 Lexington Avenue",os,-73.975366,40.751644,-119,"LEXINGTON AV","E 42 ST"],["Empire State Building","350 Fifth Avenue",os,-73.985705,40.748453,61,"5 AV","W 34 ST"],["Radio City Music Hall","1260 Sixth Avenue",os,-73.978626,40.759553,-119,"6 AV","W 50 ST"],["30 Rockefeller Plaza","30 Rockefeller Plaza",os,-73.979651,40.759166,61,"ROCKEFELLER PLZ","W 50 ST"],["American Radiator Building","40 West 40th Street",os,-73.9838,40.752786,151,"W 40 ST","6 AV"],["Daily News Building","220 East 42nd Street",os,-73.973165,40.749757,151,"E 42 ST","2 AV"],["Chanin Building","122 East 42nd Street",os,-73.976687,40.751219,151,"E 42 ST","LEXINGTON AV"],["General Electric Building","570 Lexington Avenue",os,-73.972451,40.757092,61,"LEXINGTON AV","E 51 ST"],["500 Fifth Avenue","500 Fifth Avenue",os,-73.981198,40.753933,-119,"5 AV","W 42 ST"],["New Yorker Hotel","481 Eighth Avenue",os,-73.993635,40.752739,61,"8 AV","W 34 ST"],["70 Pine Street","70 Pine Street",sf,-74.007723,40.706481,-35,"PINE ST","PEARL ST"],["40 Wall Street","40 Wall Street",sf,-74.009731,40.707024,29,"WALL ST","WILLIAM ST"],["20 Exchange Place","20 Exchange Place",sf,-74.009568,40.705473,-151,"EXCHANGE PL","WILLIAM ST"],["32 Avenue of the Americas","32 Sixth Avenue",g0,-74.004637,40.720009,-106,"6 AV","WALKER ST"],["Barclay\u2013Vesey Building","140 West Street",g0,-74.012937,40.713783,-99,"WEST ST","BARCLAY ST"],["One Wall Street","1 Wall Street",sf,-74.011788,40.707152,67,"BROADWAY","WALL ST"],["The Eldorado","300 Central Park West",x0,-73.967675,40.788353,61,"CENTRAL PARK W","W 90 ST"],["The Majestic","115 Central Park West",x0,-73.97665,40.776061,61,"CENTRAL PARK W","W 72 ST"],["Brooklyn Central Library","10 Grand Army Plaza","Brooklyn",-73.968111,40.672247,-139,"GRAND ARMY PLZ","FLATBUSH AV"],["Bronx County Courthouse","851 Grand Concourse","The Bronx",-73.923808,40.826284,67,"GRAND CONCOURSE","E 161 ST"]].map(([i,e,t,n,s,r,o,a],c)=>({name:i,address:e,area:t,lon:n,lat:s,angle:r,avenue:o,cross:a,id:c+1,x:Math.round((n+73.98)*84450),z:Math.round((40.75-s)*111050),tint:["#9edbff","#ffda86","#f64830","#ffcf89","#ffab35","#fff2c0","#ffb367","#ffb053","#f9c23a","#ff2017","#fcdfa6","#79d9a6","#eac48c","#df9462","#f6cdaa","#e9a75e","#ffb74d","#e8c99d","#efb04a","#ffe2a1"][c]}));var rf=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],s=tv(e,t,this.data);for(let r=0,o=s.length;r<o;r++)n.push(...s[r].toShapes());return n}};function tv(i,e,t){let n=Array.from(i),s=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*s,o=[],a=0,c=0;for(let l=0;l<n.length;l++){let h=n[l];if(h===`
`)a=0,c-=r;else{let f=nv(h,s,a,c,t);a+=f.offsetX,o.push(f.path)}}return o}function nv(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new il,a,c,l,h,f,u,d,g;if(r.o){let x=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,p=x.length;m<p;)switch(x[m++]){case"m":a=x[m++]*e+t,c=x[m++]*e+n,o.moveTo(a,c);break;case"l":a=x[m++]*e+t,c=x[m++]*e+n,o.lineTo(a,c);break;case"q":l=x[m++]*e+t,h=x[m++]*e+n,f=x[m++]*e+t,u=x[m++]*e+n,o.quadraticCurveTo(f,u,l,h);break;case"b":l=x[m++]*e+t,h=x[m++]*e+n,f=x[m++]*e+t,u=x[m++]*e+n,d=x[m++]*e+t,g=x[m++]*e+n,o.bezierCurveTo(f,u,d,g,l,h);break}}return{offsetX:r.ha*e,path:o}}var _0={glyphs:{\u03BF:{x_min:0,x_max:712,ha:815,o:"m 356 -25 q 96 88 192 -25 q 0 368 0 201 q 92 642 0 533 q 356 761 192 761 q 617 644 517 761 q 712 368 712 533 q 619 91 712 201 q 356 -25 520 -25 m 356 85 q 527 175 465 85 q 583 369 583 255 q 528 562 583 484 q 356 651 466 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 356 85 250 85 "},S:{x_min:0,x_max:788,ha:890,o:"m 788 291 q 662 54 788 144 q 397 -26 550 -26 q 116 68 226 -26 q 0 337 0 168 l 131 337 q 200 152 131 220 q 384 85 269 85 q 557 129 479 85 q 650 270 650 183 q 490 429 650 379 q 194 513 341 470 q 33 739 33 584 q 142 964 33 881 q 388 1041 242 1041 q 644 957 543 1041 q 756 716 756 867 l 625 716 q 561 874 625 816 q 395 933 497 933 q 243 891 309 933 q 164 759 164 841 q 325 609 164 656 q 625 526 475 568 q 788 291 788 454 "},"\xA6":{x_min:343,x_max:449,ha:792,o:"m 449 462 l 343 462 l 343 986 l 449 986 l 449 462 m 449 -242 l 343 -242 l 343 280 l 449 280 l 449 -242 "},"/":{x_min:183.25,x_max:608.328125,ha:792,o:"m 608 1041 l 266 -129 l 183 -129 l 520 1041 l 608 1041 "},\u03A4:{x_min:-.4375,x_max:777.453125,ha:839,o:"m 777 893 l 458 893 l 458 0 l 319 0 l 319 892 l 0 892 l 0 1013 l 777 1013 l 777 893 "},y:{x_min:0,x_max:684.78125,ha:771,o:"m 684 738 l 388 -83 q 311 -216 356 -167 q 173 -279 252 -279 q 97 -266 133 -279 l 97 -149 q 132 -155 109 -151 q 168 -160 155 -160 q 240 -114 213 -160 q 274 -26 248 -98 l 0 738 l 137 737 l 341 139 l 548 737 l 684 738 "},\u03A0:{x_min:0,x_max:803,ha:917,o:"m 803 0 l 667 0 l 667 886 l 140 886 l 140 0 l 0 0 l 0 1012 l 803 1012 l 803 0 "},\u0390:{x_min:-111,x_max:339,ha:361,o:"m 339 800 l 229 800 l 229 925 l 339 925 l 339 800 m -1 800 l -111 800 l -111 925 l -1 925 l -1 800 m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 737 l 167 737 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 103 239 101 q 284 112 257 104 l 284 3 m 302 1040 l 113 819 l 30 819 l 165 1040 l 302 1040 "},g:{x_min:0,x_max:686,ha:838,o:"m 686 34 q 586 -213 686 -121 q 331 -306 487 -306 q 131 -252 216 -306 q 31 -84 31 -190 l 155 -84 q 228 -174 166 -138 q 345 -207 284 -207 q 514 -109 454 -207 q 564 89 564 -27 q 461 6 521 36 q 335 -23 401 -23 q 88 100 184 -23 q 0 370 0 215 q 87 634 0 522 q 330 758 183 758 q 457 728 398 758 q 564 644 515 699 l 564 737 l 686 737 l 686 34 m 582 367 q 529 560 582 481 q 358 652 468 652 q 189 561 250 652 q 135 369 135 482 q 189 176 135 255 q 361 85 251 85 q 529 176 468 85 q 582 367 582 255 "},"\xB2":{x_min:0,x_max:442,ha:539,o:"m 442 383 l 0 383 q 91 566 0 492 q 260 668 176 617 q 354 798 354 727 q 315 875 354 845 q 227 905 277 905 q 136 869 173 905 q 99 761 99 833 l 14 761 q 82 922 14 864 q 232 974 141 974 q 379 926 316 974 q 442 797 442 878 q 351 635 442 704 q 183 539 321 611 q 92 455 92 491 l 442 455 l 442 383 "},"\u2013":{x_min:0,x_max:705.5625,ha:803,o:"m 705 334 l 0 334 l 0 410 l 705 410 l 705 334 "},\u039A:{x_min:0,x_max:819.5625,ha:893,o:"m 819 0 l 650 0 l 294 509 l 139 356 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},\u0192:{x_min:-46.265625,x_max:392,ha:513,o:"m 392 651 l 259 651 l 79 -279 l -46 -278 l 134 651 l 14 651 l 14 751 l 135 751 q 151 948 135 900 q 304 1041 185 1041 q 334 1040 319 1041 q 392 1034 348 1039 l 392 922 q 337 931 360 931 q 271 883 287 931 q 260 793 260 853 l 260 751 l 392 751 l 392 651 "},e:{x_min:0,x_max:714,ha:813,o:"m 714 326 l 140 326 q 200 157 140 227 q 359 87 260 87 q 488 130 431 87 q 561 245 545 174 l 697 245 q 577 48 670 123 q 358 -26 484 -26 q 97 85 195 -26 q 0 363 0 197 q 94 642 0 529 q 358 765 195 765 q 626 627 529 765 q 714 326 714 503 m 576 429 q 507 583 564 522 q 355 650 445 650 q 206 583 266 650 q 140 429 152 522 l 576 429 "},\u03CC:{x_min:0,x_max:712,ha:815,o:"m 356 -25 q 94 91 194 -25 q 0 368 0 202 q 92 642 0 533 q 356 761 192 761 q 617 644 517 761 q 712 368 712 533 q 619 91 712 201 q 356 -25 520 -25 m 356 85 q 527 175 465 85 q 583 369 583 255 q 528 562 583 484 q 356 651 466 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 356 85 250 85 m 576 1040 l 387 819 l 303 819 l 438 1040 l 576 1040 "},J:{x_min:0,x_max:588,ha:699,o:"m 588 279 q 287 -26 588 -26 q 58 73 126 -26 q 0 327 0 158 l 133 327 q 160 172 133 227 q 288 96 198 96 q 426 171 391 96 q 449 336 449 219 l 449 1013 l 588 1013 l 588 279 "},"\xBB":{x_min:-1,x_max:503,ha:601,o:"m 503 302 l 280 136 l 281 256 l 429 373 l 281 486 l 280 608 l 503 440 l 503 302 m 221 302 l 0 136 l 0 255 l 145 372 l 0 486 l -1 608 l 221 440 l 221 302 "},"\xA9":{x_min:-3,x_max:1008,ha:1106,o:"m 502 -7 q 123 151 263 -7 q -3 501 -3 294 q 123 851 -3 706 q 502 1011 263 1011 q 881 851 739 1011 q 1008 501 1008 708 q 883 151 1008 292 q 502 -7 744 -7 m 502 60 q 830 197 709 60 q 940 501 940 322 q 831 805 940 681 q 502 944 709 944 q 174 805 296 944 q 65 501 65 680 q 173 197 65 320 q 502 60 294 60 m 741 394 q 661 246 731 302 q 496 190 591 190 q 294 285 369 190 q 228 497 228 370 q 295 714 228 625 q 499 813 370 813 q 656 762 588 813 q 733 625 724 711 l 634 625 q 589 704 629 673 q 498 735 550 735 q 377 666 421 735 q 334 504 334 597 q 374 340 334 408 q 490 272 415 272 q 589 304 549 272 q 638 394 628 337 l 741 394 "},\u03CE:{x_min:0,x_max:922,ha:1030,o:"m 687 1040 l 498 819 l 415 819 l 549 1040 l 687 1040 m 922 339 q 856 97 922 203 q 650 -26 780 -26 q 538 9 587 -26 q 461 103 489 44 q 387 12 436 46 q 277 -22 339 -22 q 69 97 147 -22 q 0 338 0 202 q 45 551 0 444 q 161 737 84 643 l 302 737 q 175 552 219 647 q 124 336 124 446 q 155 179 124 248 q 275 88 197 88 q 375 163 341 88 q 400 294 400 219 l 400 572 l 524 572 l 524 294 q 561 135 524 192 q 643 88 591 88 q 762 182 719 88 q 797 341 797 257 q 745 555 797 450 q 619 737 705 637 l 760 737 q 874 551 835 640 q 922 339 922 444 "},"^":{x_min:193.0625,x_max:598.609375,ha:792,o:"m 598 772 l 515 772 l 395 931 l 277 772 l 193 772 l 326 1013 l 462 1013 l 598 772 "},"\xAB":{x_min:0,x_max:507.203125,ha:604,o:"m 506 136 l 284 302 l 284 440 l 506 608 l 507 485 l 360 371 l 506 255 l 506 136 m 222 136 l 0 302 l 0 440 l 222 608 l 221 486 l 73 373 l 222 256 l 222 136 "},D:{x_min:0,x_max:828,ha:935,o:"m 389 1013 q 714 867 593 1013 q 828 521 828 729 q 712 161 828 309 q 382 0 587 0 l 0 0 l 0 1013 l 389 1013 m 376 124 q 607 247 523 124 q 681 510 681 355 q 607 771 681 662 q 376 896 522 896 l 139 896 l 139 124 l 376 124 "},"\u2219":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 "},\u00FF:{x_min:0,x_max:47,ha:125,o:"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},w:{x_min:0,x_max:1009.71875,ha:1100,o:"m 1009 738 l 783 0 l 658 0 l 501 567 l 345 0 l 222 0 l 0 738 l 130 738 l 284 174 l 432 737 l 576 738 l 721 173 l 881 737 l 1009 738 "},$:{x_min:0,x_max:700,ha:793,o:"m 664 717 l 542 717 q 490 825 531 785 q 381 872 450 865 l 381 551 q 620 446 540 522 q 700 241 700 370 q 618 45 700 116 q 381 -25 536 -25 l 381 -152 l 307 -152 l 307 -25 q 81 62 162 -25 q 0 297 0 149 l 124 297 q 169 146 124 204 q 307 81 215 89 l 307 441 q 80 536 148 469 q 13 725 13 603 q 96 910 13 839 q 307 982 180 982 l 307 1077 l 381 1077 l 381 982 q 574 917 494 982 q 664 717 664 845 m 307 565 l 307 872 q 187 831 233 872 q 142 724 142 791 q 180 618 142 656 q 307 565 218 580 m 381 76 q 562 237 562 96 q 517 361 562 313 q 381 423 472 409 l 381 76 "},"\\":{x_min:-.015625,x_max:425.0625,ha:522,o:"m 425 -129 l 337 -129 l 0 1041 l 83 1041 l 425 -129 "},\u00B5:{x_min:0,x_max:697.21875,ha:747,o:"m 697 -4 q 629 -14 658 -14 q 498 97 513 -14 q 422 9 470 41 q 313 -23 374 -23 q 207 4 258 -23 q 119 81 156 32 l 119 -278 l 0 -278 l 0 738 l 124 738 l 124 343 q 165 173 124 246 q 308 83 216 83 q 452 178 402 83 q 493 359 493 255 l 493 738 l 617 738 l 617 214 q 623 136 617 160 q 673 92 637 92 q 697 96 684 92 l 697 -4 "},\u0399:{x_min:42,x_max:181,ha:297,o:"m 181 0 l 42 0 l 42 1013 l 181 1013 l 181 0 "},\u038E:{x_min:0,x_max:1144.5,ha:1214,o:"m 1144 1012 l 807 416 l 807 0 l 667 0 l 667 416 l 325 1012 l 465 1012 l 736 533 l 1004 1012 l 1144 1012 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},"\u2019":{x_min:0,x_max:139,ha:236,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 "},\u039D:{x_min:0,x_max:801,ha:915,o:"m 801 0 l 651 0 l 131 822 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 191 l 670 1013 l 801 1013 l 801 0 "},"-":{x_min:8.71875,x_max:350.390625,ha:478,o:"m 350 317 l 8 317 l 8 428 l 350 428 l 350 317 "},Q:{x_min:0,x_max:968,ha:1072,o:"m 954 5 l 887 -79 l 744 35 q 622 -11 687 2 q 483 -26 556 -26 q 127 130 262 -26 q 0 504 0 279 q 127 880 0 728 q 484 1041 262 1041 q 841 884 708 1041 q 968 507 968 735 q 933 293 968 398 q 832 104 899 188 l 954 5 m 723 191 q 802 330 777 248 q 828 499 828 412 q 744 790 828 673 q 483 922 650 922 q 228 791 322 922 q 142 505 142 673 q 227 221 142 337 q 487 91 323 91 q 632 123 566 91 l 520 215 l 587 301 l 723 191 "},\u03C2:{x_min:1,x_max:676.28125,ha:740,o:"m 676 460 l 551 460 q 498 595 542 546 q 365 651 448 651 q 199 578 263 651 q 136 401 136 505 q 266 178 136 241 q 508 106 387 142 q 640 -50 640 62 q 625 -158 640 -105 q 583 -278 611 -211 l 465 -278 q 498 -182 490 -211 q 515 -80 515 -126 q 381 12 515 -15 q 134 91 197 51 q 1 388 1 179 q 100 651 1 542 q 354 761 199 761 q 587 680 498 761 q 676 460 676 599 "},M:{x_min:0,x_max:954,ha:1067,o:"m 954 0 l 819 0 l 819 869 l 537 0 l 405 0 l 128 866 l 128 0 l 0 0 l 0 1013 l 200 1013 l 472 160 l 757 1013 l 954 1013 l 954 0 "},\u03A8:{x_min:0,x_max:1006,ha:1094,o:"m 1006 678 q 914 319 1006 429 q 571 200 814 200 l 571 0 l 433 0 l 433 200 q 92 319 194 200 q 0 678 0 429 l 0 1013 l 139 1013 l 139 679 q 191 417 139 492 q 433 326 255 326 l 433 1013 l 571 1013 l 571 326 l 580 326 q 813 423 747 326 q 868 679 868 502 l 868 1013 l 1006 1013 l 1006 678 "},C:{x_min:0,x_max:886,ha:944,o:"m 886 379 q 760 87 886 201 q 455 -26 634 -26 q 112 136 236 -26 q 0 509 0 283 q 118 882 0 737 q 469 1041 245 1041 q 748 955 630 1041 q 879 708 879 859 l 745 708 q 649 862 724 805 q 473 920 573 920 q 219 791 312 920 q 136 509 136 675 q 217 229 136 344 q 470 99 311 99 q 672 179 591 99 q 753 379 753 259 l 886 379 "},"!":{x_min:0,x_max:138,ha:236,o:"m 138 684 q 116 409 138 629 q 105 244 105 299 l 33 244 q 16 465 33 313 q 0 684 0 616 l 0 1013 l 138 1013 l 138 684 m 138 0 l 0 0 l 0 151 l 138 151 l 138 0 "},"{":{x_min:0,x_max:480.5625,ha:578,o:"m 480 -286 q 237 -213 303 -286 q 187 -45 187 -159 q 194 48 187 -15 q 201 141 201 112 q 164 264 201 225 q 0 314 118 314 l 0 417 q 164 471 119 417 q 201 605 201 514 q 199 665 201 644 q 193 772 193 769 q 241 941 193 887 q 480 1015 308 1015 l 480 915 q 336 866 375 915 q 306 742 306 828 q 310 662 306 717 q 314 577 314 606 q 288 452 314 500 q 176 365 256 391 q 289 275 257 337 q 314 143 314 226 q 313 84 314 107 q 310 -11 310 -5 q 339 -131 310 -94 q 480 -182 377 -182 l 480 -286 "},X:{x_min:-.015625,x_max:854.15625,ha:940,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 428 637 l 675 1013 l 836 1013 l 504 520 l 854 0 "},"#":{x_min:0,x_max:963.890625,ha:1061,o:"m 963 690 l 927 590 l 719 590 l 655 410 l 876 410 l 840 310 l 618 310 l 508 -3 l 393 -2 l 506 309 l 329 310 l 215 -2 l 102 -3 l 212 310 l 0 310 l 36 410 l 248 409 l 312 590 l 86 590 l 120 690 l 347 690 l 459 1006 l 573 1006 l 462 690 l 640 690 l 751 1006 l 865 1006 l 754 690 l 963 690 m 606 590 l 425 590 l 362 410 l 543 410 l 606 590 "},\u03B9:{x_min:42,x_max:284,ha:361,o:"m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 738 l 167 738 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 103 239 101 q 284 112 257 104 l 284 3 "},\u0386:{x_min:0,x_max:906.953125,ha:982,o:"m 283 1040 l 88 799 l 5 799 l 145 1040 l 283 1040 m 906 0 l 756 0 l 650 303 l 251 303 l 143 0 l 0 0 l 376 1012 l 529 1012 l 906 0 m 609 421 l 452 866 l 293 421 l 609 421 "},")":{x_min:0,x_max:318,ha:415,o:"m 318 365 q 257 25 318 191 q 87 -290 197 -141 l 0 -290 q 140 21 93 -128 q 193 360 193 189 q 141 704 193 537 q 0 1024 97 850 l 87 1024 q 257 706 197 871 q 318 365 318 542 "},\u03B5:{x_min:0,x_max:634.71875,ha:714,o:"m 634 234 q 527 38 634 110 q 300 -25 433 -25 q 98 29 183 -25 q 0 204 0 93 q 37 314 0 265 q 128 390 67 353 q 56 460 82 419 q 26 555 26 505 q 114 712 26 654 q 295 763 191 763 q 499 700 416 763 q 589 515 589 631 l 478 515 q 419 618 464 580 q 307 657 374 657 q 207 630 253 657 q 151 547 151 598 q 238 445 151 469 q 389 434 280 434 l 389 331 l 349 331 q 206 315 255 331 q 125 210 125 287 q 183 107 125 145 q 302 76 233 76 q 436 117 379 76 q 509 234 493 159 l 634 234 "},\u0394:{x_min:0,x_max:952.78125,ha:1028,o:"m 952 0 l 0 0 l 400 1013 l 551 1013 l 952 0 m 762 124 l 476 867 l 187 124 l 762 124 "},"}":{x_min:0,x_max:481,ha:578,o:"m 481 314 q 318 262 364 314 q 282 136 282 222 q 284 65 282 97 q 293 -58 293 -48 q 241 -217 293 -166 q 0 -286 174 -286 l 0 -182 q 143 -130 105 -182 q 171 -2 171 -93 q 168 81 171 22 q 165 144 165 140 q 188 275 165 229 q 306 365 220 339 q 191 455 224 391 q 165 588 165 505 q 168 681 165 624 q 171 742 171 737 q 141 865 171 827 q 0 915 102 915 l 0 1015 q 243 942 176 1015 q 293 773 293 888 q 287 675 293 741 q 282 590 282 608 q 318 466 282 505 q 481 417 364 417 l 481 314 "},"\u2030":{x_min:-3,x_max:1672,ha:1821,o:"m 846 0 q 664 76 732 0 q 603 244 603 145 q 662 412 603 344 q 846 489 729 489 q 1027 412 959 489 q 1089 244 1089 343 q 1029 76 1089 144 q 846 0 962 0 m 845 103 q 945 143 910 103 q 981 243 981 184 q 947 340 981 301 q 845 385 910 385 q 745 342 782 385 q 709 243 709 300 q 742 147 709 186 q 845 103 781 103 m 888 986 l 284 -25 l 199 -25 l 803 986 l 888 986 m 241 468 q 58 545 126 468 q -3 715 -3 615 q 56 881 -3 813 q 238 958 124 958 q 421 881 353 958 q 483 712 483 813 q 423 544 483 612 q 241 468 356 468 m 241 855 q 137 811 175 855 q 100 710 100 768 q 136 612 100 653 q 240 572 172 572 q 344 614 306 572 q 382 713 382 656 q 347 810 382 771 q 241 855 308 855 m 1428 0 q 1246 76 1314 0 q 1185 244 1185 145 q 1244 412 1185 344 q 1428 489 1311 489 q 1610 412 1542 489 q 1672 244 1672 343 q 1612 76 1672 144 q 1428 0 1545 0 m 1427 103 q 1528 143 1492 103 q 1564 243 1564 184 q 1530 340 1564 301 q 1427 385 1492 385 q 1327 342 1364 385 q 1291 243 1291 300 q 1324 147 1291 186 q 1427 103 1363 103 "},a:{x_min:0,x_max:698.609375,ha:794,o:"m 698 0 q 661 -12 679 -7 q 615 -17 643 -17 q 536 12 564 -17 q 500 96 508 41 q 384 6 456 37 q 236 -25 312 -25 q 65 31 130 -25 q 0 194 0 88 q 118 390 0 334 q 328 435 180 420 q 488 483 476 451 q 495 523 495 504 q 442 619 495 584 q 325 654 389 654 q 209 617 257 654 q 152 513 161 580 l 33 513 q 123 705 33 633 q 332 772 207 772 q 528 712 448 772 q 617 531 617 645 l 617 163 q 624 108 617 126 q 664 90 632 90 l 698 94 l 698 0 m 491 262 l 491 372 q 272 329 350 347 q 128 201 128 294 q 166 113 128 144 q 264 83 205 83 q 414 130 346 83 q 491 262 491 183 "},"\u2014":{x_min:0,x_max:941.671875,ha:1039,o:"m 941 334 l 0 334 l 0 410 l 941 410 l 941 334 "},"=":{x_min:8.71875,x_max:780.953125,ha:792,o:"m 780 510 l 8 510 l 8 606 l 780 606 l 780 510 m 780 235 l 8 235 l 8 332 l 780 332 l 780 235 "},N:{x_min:0,x_max:801,ha:914,o:"m 801 0 l 651 0 l 131 823 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 193 l 670 1013 l 801 1013 l 801 0 "},\u03C1:{x_min:0,x_max:712,ha:797,o:"m 712 369 q 620 94 712 207 q 362 -26 521 -26 q 230 2 292 -26 q 119 83 167 30 l 119 -278 l 0 -278 l 0 362 q 91 643 0 531 q 355 764 190 764 q 617 647 517 764 q 712 369 712 536 m 583 366 q 530 559 583 480 q 359 651 469 651 q 190 562 252 651 q 135 370 135 483 q 189 176 135 257 q 359 85 250 85 q 528 175 466 85 q 583 366 583 254 "},"2":{x_min:59,x_max:731,ha:792,o:"m 731 0 l 59 0 q 197 314 59 188 q 457 487 199 315 q 598 691 598 580 q 543 819 598 772 q 411 867 488 867 q 272 811 328 867 q 209 630 209 747 l 81 630 q 182 901 81 805 q 408 986 271 986 q 629 909 536 986 q 731 694 731 826 q 613 449 731 541 q 378 316 495 383 q 201 122 235 234 l 731 122 l 731 0 "},"\xAF":{x_min:0,x_max:941.671875,ha:938,o:"m 941 1033 l 0 1033 l 0 1109 l 941 1109 l 941 1033 "},Z:{x_min:0,x_max:779,ha:849,o:"m 779 0 l 0 0 l 0 113 l 621 896 l 40 896 l 40 1013 l 779 1013 l 778 887 l 171 124 l 779 124 l 779 0 "},u:{x_min:0,x_max:617,ha:729,o:"m 617 0 l 499 0 l 499 110 q 391 10 460 45 q 246 -25 322 -25 q 61 58 127 -25 q 0 258 0 136 l 0 738 l 125 738 l 125 284 q 156 148 125 202 q 273 82 197 82 q 433 165 369 82 q 493 340 493 243 l 493 738 l 617 738 l 617 0 "},k:{x_min:0,x_max:612.484375,ha:697,o:"m 612 738 l 338 465 l 608 0 l 469 0 l 251 382 l 121 251 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 402 l 456 738 l 612 738 "},\u0397:{x_min:0,x_max:803,ha:917,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},\u0391:{x_min:0,x_max:906.953125,ha:985,o:"m 906 0 l 756 0 l 650 303 l 251 303 l 143 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 609 421 l 452 866 l 293 421 l 609 421 "},s:{x_min:0,x_max:604,ha:697,o:"m 604 217 q 501 36 604 104 q 292 -23 411 -23 q 86 43 166 -23 q 0 238 0 114 l 121 237 q 175 122 121 164 q 300 85 223 85 q 415 112 363 85 q 479 207 479 147 q 361 309 479 276 q 140 372 141 370 q 21 544 21 426 q 111 708 21 647 q 298 761 190 761 q 492 705 413 761 q 583 531 583 643 l 462 531 q 412 625 462 594 q 298 657 363 657 q 199 636 242 657 q 143 558 143 608 q 262 454 143 486 q 484 394 479 397 q 604 217 604 341 "},B:{x_min:0,x_max:778,ha:876,o:"m 580 546 q 724 469 670 535 q 778 311 778 403 q 673 83 778 171 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 892 q 691 633 732 693 q 580 546 650 572 m 393 899 l 139 899 l 139 588 l 379 588 q 521 624 462 588 q 592 744 592 667 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 303 635 219 q 559 436 635 389 q 402 477 494 477 l 139 477 l 139 124 l 419 124 "},"\u2026":{x_min:0,x_max:614,ha:708,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 m 378 0 l 236 0 l 236 151 l 378 151 l 378 0 m 614 0 l 472 0 l 472 151 l 614 151 l 614 0 "},"?":{x_min:0,x_max:607,ha:704,o:"m 607 777 q 543 599 607 674 q 422 474 482 537 q 357 272 357 391 l 236 272 q 297 487 236 395 q 411 619 298 490 q 474 762 474 691 q 422 885 474 838 q 301 933 371 933 q 179 880 228 933 q 124 706 124 819 l 0 706 q 94 963 0 872 q 302 1044 177 1044 q 511 973 423 1044 q 607 777 607 895 m 370 0 l 230 0 l 230 151 l 370 151 l 370 0 "},H:{x_min:0,x_max:803,ha:915,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},\u03BD:{x_min:0,x_max:675,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 738 l 340 147 l 541 738 l 675 738 "},c:{x_min:1,x_max:701.390625,ha:775,o:"m 701 264 q 584 53 681 133 q 353 -26 487 -26 q 91 91 188 -26 q 1 370 1 201 q 92 645 1 537 q 353 761 190 761 q 572 688 479 761 q 690 493 666 615 l 556 493 q 487 606 545 562 q 356 650 428 650 q 186 563 246 650 q 134 372 134 487 q 188 179 134 258 q 359 88 250 88 q 492 136 437 88 q 566 264 548 185 l 701 264 "},"\xB6":{x_min:0,x_max:566.671875,ha:678,o:"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},\u03B2:{x_min:0,x_max:660,ha:745,o:"m 471 550 q 610 450 561 522 q 660 280 660 378 q 578 64 660 151 q 367 -22 497 -22 q 239 5 299 -22 q 126 82 178 32 l 126 -278 l 0 -278 l 0 593 q 54 903 0 801 q 318 1042 127 1042 q 519 964 436 1042 q 603 771 603 887 q 567 644 603 701 q 471 550 532 586 m 337 79 q 476 138 418 79 q 535 279 535 198 q 427 437 535 386 q 226 477 344 477 l 226 583 q 398 620 329 583 q 486 762 486 668 q 435 884 486 833 q 312 935 384 935 q 169 861 219 935 q 126 698 126 797 l 126 362 q 170 169 126 242 q 337 79 224 79 "},\u039C:{x_min:0,x_max:954,ha:1068,o:"m 954 0 l 819 0 l 819 868 l 537 0 l 405 0 l 128 865 l 128 0 l 0 0 l 0 1013 l 199 1013 l 472 158 l 758 1013 l 954 1013 l 954 0 "},\u038C:{x_min:.109375,x_max:1120,ha:1217,o:"m 1120 505 q 994 132 1120 282 q 642 -29 861 -29 q 290 130 422 -29 q 167 505 167 280 q 294 883 167 730 q 650 1046 430 1046 q 999 882 868 1046 q 1120 505 1120 730 m 977 504 q 896 784 977 669 q 644 915 804 915 q 391 785 484 915 q 307 504 307 669 q 391 224 307 339 q 644 95 486 95 q 894 224 803 95 q 977 504 977 339 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},\u0389:{x_min:0,x_max:1158,ha:1275,o:"m 1158 0 l 1022 0 l 1022 475 l 496 475 l 496 0 l 356 0 l 356 1012 l 496 1012 l 496 599 l 1022 599 l 1022 1012 l 1158 1012 l 1158 0 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},"\u2022":{x_min:0,x_max:663.890625,ha:775,o:"m 663 529 q 566 293 663 391 q 331 196 469 196 q 97 294 194 196 q 0 529 0 393 q 96 763 0 665 q 331 861 193 861 q 566 763 469 861 q 663 529 663 665 "},"\xA5":{x_min:.1875,x_max:819.546875,ha:886,o:"m 563 561 l 697 561 l 696 487 l 520 487 l 482 416 l 482 380 l 697 380 l 695 308 l 482 308 l 482 0 l 342 0 l 342 308 l 125 308 l 125 380 l 342 380 l 342 417 l 303 487 l 125 487 l 125 561 l 258 561 l 0 1013 l 140 1013 l 411 533 l 679 1013 l 819 1013 l 563 561 "},"(":{x_min:0,x_max:318.0625,ha:415,o:"m 318 -290 l 230 -290 q 61 23 122 -142 q 0 365 0 190 q 62 712 0 540 q 230 1024 119 869 l 318 1024 q 175 705 219 853 q 125 360 125 542 q 176 22 125 187 q 318 -290 223 -127 "},U:{x_min:0,x_max:796,ha:904,o:"m 796 393 q 681 93 796 212 q 386 -25 566 -25 q 101 95 208 -25 q 0 393 0 211 l 0 1013 l 138 1013 l 138 391 q 204 191 138 270 q 394 107 276 107 q 586 191 512 107 q 656 391 656 270 l 656 1013 l 796 1013 l 796 393 "},\u03B3:{x_min:.5,x_max:744.953125,ha:822,o:"m 744 737 l 463 54 l 463 -278 l 338 -278 l 338 54 l 154 495 q 104 597 124 569 q 13 651 67 651 l 0 651 l 0 751 l 39 753 q 168 711 121 753 q 242 594 207 676 l 403 208 l 617 737 l 744 737 "},\u03B1:{x_min:0,x_max:765.5625,ha:809,o:"m 765 -4 q 698 -14 726 -14 q 564 97 586 -14 q 466 7 525 40 q 337 -26 407 -26 q 88 98 186 -26 q 0 369 0 212 q 88 637 0 525 q 337 760 184 760 q 465 728 407 760 q 563 637 524 696 l 563 739 l 685 739 l 685 222 q 693 141 685 168 q 748 94 708 94 q 765 96 760 94 l 765 -4 m 584 371 q 531 562 584 485 q 360 653 470 653 q 192 566 254 653 q 135 379 135 489 q 186 181 135 261 q 358 84 247 84 q 528 176 465 84 q 584 371 584 260 "},F:{x_min:0,x_max:683.328125,ha:717,o:"m 683 888 l 140 888 l 140 583 l 613 583 l 613 458 l 140 458 l 140 0 l 0 0 l 0 1013 l 683 1013 l 683 888 "},"\xAD":{x_min:0,x_max:705.5625,ha:803,o:"m 705 334 l 0 334 l 0 410 l 705 410 l 705 334 "},":":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},\u03A7:{x_min:0,x_max:854.171875,ha:935,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 427 637 l 675 1013 l 836 1013 l 504 521 l 854 0 "},"*":{x_min:116,x_max:674,ha:792,o:"m 674 768 l 475 713 l 610 544 l 517 477 l 394 652 l 272 478 l 178 544 l 314 713 l 116 766 l 153 876 l 341 812 l 342 1013 l 446 1013 l 446 811 l 635 874 l 674 768 "},"\u2020":{x_min:0,x_max:777,ha:835,o:"m 458 804 l 777 804 l 777 683 l 458 683 l 458 0 l 319 0 l 319 681 l 0 683 l 0 804 l 319 804 l 319 1015 l 458 1013 l 458 804 "},"\xB0":{x_min:0,x_max:347,ha:444,o:"m 173 802 q 43 856 91 802 q 0 977 0 905 q 45 1101 0 1049 q 173 1153 90 1153 q 303 1098 255 1153 q 347 977 347 1049 q 303 856 347 905 q 173 802 256 802 m 173 884 q 238 910 214 884 q 262 973 262 937 q 239 1038 262 1012 q 173 1064 217 1064 q 108 1037 132 1064 q 85 973 85 1010 q 108 910 85 937 q 173 884 132 884 "},V:{x_min:0,x_max:862.71875,ha:940,o:"m 862 1013 l 505 0 l 361 0 l 0 1013 l 143 1013 l 434 165 l 718 1012 l 862 1013 "},\u039E:{x_min:0,x_max:734.71875,ha:763,o:"m 723 889 l 9 889 l 9 1013 l 723 1013 l 723 889 m 673 463 l 61 463 l 61 589 l 673 589 l 673 463 m 734 0 l 0 0 l 0 124 l 734 124 l 734 0 "},"\xA0":{x_min:0,x_max:0,ha:853},\u03AB:{x_min:.328125,x_max:819.515625,ha:889,o:"m 588 1046 l 460 1046 l 460 1189 l 588 1189 l 588 1046 m 360 1046 l 232 1046 l 232 1189 l 360 1189 l 360 1046 m 819 1012 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1012 l 140 1012 l 411 533 l 679 1012 l 819 1012 "},"0":{x_min:73,x_max:715,ha:792,o:"m 394 -29 q 153 129 242 -29 q 73 479 73 272 q 152 829 73 687 q 394 989 241 989 q 634 829 545 989 q 715 479 715 684 q 635 129 715 270 q 394 -29 546 -29 m 394 89 q 546 211 489 89 q 598 479 598 322 q 548 748 598 640 q 394 871 491 871 q 241 748 298 871 q 190 479 190 637 q 239 211 190 319 q 394 89 296 89 "},"\u201D":{x_min:0,x_max:347,ha:454,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 m 347 851 q 310 737 347 784 q 208 669 273 690 l 208 734 q 267 787 250 741 q 280 873 280 821 l 208 873 l 208 1013 l 347 1013 l 347 851 "},"@":{x_min:0,x_max:1260,ha:1357,o:"m 1098 -45 q 877 -160 1001 -117 q 633 -203 752 -203 q 155 -29 327 -203 q 0 360 0 127 q 176 802 0 616 q 687 1008 372 1008 q 1123 854 969 1008 q 1260 517 1260 718 q 1155 216 1260 341 q 868 82 1044 82 q 772 106 801 82 q 737 202 737 135 q 647 113 700 144 q 527 82 594 82 q 367 147 420 82 q 314 312 314 212 q 401 565 314 452 q 639 690 498 690 q 810 588 760 690 l 849 668 l 938 668 q 877 441 900 532 q 833 226 833 268 q 853 182 833 198 q 902 167 873 167 q 1088 272 1012 167 q 1159 512 1159 372 q 1051 793 1159 681 q 687 925 925 925 q 248 747 415 925 q 97 361 97 586 q 226 26 97 159 q 627 -122 370 -122 q 856 -87 737 -122 q 1061 8 976 -53 l 1098 -45 m 786 488 q 738 580 777 545 q 643 615 700 615 q 483 517 548 615 q 425 322 425 430 q 457 203 425 250 q 552 156 490 156 q 722 273 665 156 q 786 488 738 309 "},\u038A:{x_min:0,x_max:499,ha:613,o:"m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 m 499 0 l 360 0 l 360 1012 l 499 1012 l 499 0 "},i:{x_min:14,x_max:136,ha:275,o:"m 136 873 l 14 873 l 14 1013 l 136 1013 l 136 873 m 136 0 l 14 0 l 14 737 l 136 737 l 136 0 "},\u0392:{x_min:0,x_max:778,ha:877,o:"m 580 545 q 724 468 671 534 q 778 310 778 402 q 673 83 778 170 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 891 q 691 632 732 692 q 580 545 650 571 m 393 899 l 139 899 l 139 587 l 379 587 q 521 623 462 587 q 592 744 592 666 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 302 635 219 q 559 435 635 388 q 402 476 494 476 l 139 476 l 139 124 l 419 124 "},\u03C5:{x_min:0,x_max:617,ha:725,o:"m 617 352 q 540 94 617 199 q 308 -24 455 -24 q 76 94 161 -24 q 0 352 0 199 l 0 739 l 126 739 l 126 355 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 355 492 257 l 492 739 l 617 739 l 617 352 "},"]":{x_min:0,x_max:275,ha:372,o:"m 275 -281 l 0 -281 l 0 -187 l 151 -187 l 151 920 l 0 920 l 0 1013 l 275 1013 l 275 -281 "},m:{x_min:0,x_max:1019,ha:1128,o:"m 1019 0 l 897 0 l 897 454 q 860 591 897 536 q 739 660 816 660 q 613 586 659 660 q 573 436 573 522 l 573 0 l 447 0 l 447 455 q 412 591 447 535 q 294 657 372 657 q 165 586 213 657 q 122 437 122 521 l 122 0 l 0 0 l 0 738 l 117 738 l 117 640 q 202 730 150 697 q 316 763 254 763 q 437 730 381 763 q 525 642 494 697 q 621 731 559 700 q 753 763 682 763 q 943 694 867 763 q 1019 512 1019 625 l 1019 0 "},\u03C7:{x_min:8.328125,x_max:780.5625,ha:815,o:"m 780 -278 q 715 -294 747 -294 q 616 -257 663 -294 q 548 -175 576 -227 l 379 133 l 143 -277 l 9 -277 l 313 254 l 163 522 q 127 586 131 580 q 36 640 91 640 q 8 637 27 640 l 8 752 l 52 757 q 162 719 113 757 q 236 627 200 690 l 383 372 l 594 737 l 726 737 l 448 250 l 625 -69 q 670 -153 647 -110 q 743 -188 695 -188 q 780 -184 759 -188 l 780 -278 "},"8":{x_min:55,x_max:736,ha:792,o:"m 571 527 q 694 424 652 491 q 736 280 736 358 q 648 71 736 158 q 395 -26 551 -26 q 142 69 238 -26 q 55 279 55 157 q 96 425 55 359 q 220 527 138 491 q 120 615 153 562 q 88 726 88 668 q 171 904 88 827 q 395 986 261 986 q 618 905 529 986 q 702 727 702 830 q 670 616 702 667 q 571 527 638 565 m 394 565 q 519 610 475 565 q 563 717 563 655 q 521 823 563 781 q 392 872 474 872 q 265 824 312 872 q 224 720 224 783 q 265 613 224 656 q 394 565 312 565 m 395 91 q 545 150 488 91 q 597 280 597 204 q 546 408 597 355 q 395 465 492 465 q 244 408 299 465 q 194 280 194 356 q 244 150 194 203 q 395 91 299 91 "},\u03AF:{x_min:42,x_max:326.71875,ha:361,o:"m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 737 l 167 737 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 102 239 101 q 284 112 257 104 l 284 3 m 326 1040 l 137 819 l 54 819 l 189 1040 l 326 1040 "},\u0396:{x_min:0,x_max:779.171875,ha:850,o:"m 779 0 l 0 0 l 0 113 l 620 896 l 40 896 l 40 1013 l 779 1013 l 779 887 l 170 124 l 779 124 l 779 0 "},R:{x_min:0,x_max:781.953125,ha:907,o:"m 781 0 l 623 0 q 587 242 590 52 q 407 433 585 433 l 138 433 l 138 0 l 0 0 l 0 1013 l 396 1013 q 636 946 539 1013 q 749 731 749 868 q 711 597 749 659 q 608 502 674 534 q 718 370 696 474 q 729 207 722 352 q 781 26 736 62 l 781 0 m 373 551 q 533 594 465 551 q 614 731 614 645 q 532 859 614 815 q 373 896 465 896 l 138 896 l 138 551 l 373 551 "},o:{x_min:0,x_max:713,ha:821,o:"m 357 -25 q 94 91 194 -25 q 0 368 0 202 q 93 642 0 533 q 357 761 193 761 q 618 644 518 761 q 713 368 713 533 q 619 91 713 201 q 357 -25 521 -25 m 357 85 q 528 175 465 85 q 584 369 584 255 q 529 562 584 484 q 357 651 467 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 357 85 250 85 "},"5":{x_min:54.171875,x_max:738,ha:792,o:"m 738 314 q 626 60 738 153 q 382 -23 526 -23 q 155 47 248 -23 q 54 256 54 125 l 183 256 q 259 132 204 174 q 382 91 314 91 q 533 149 471 91 q 602 314 602 213 q 538 469 602 411 q 386 528 475 528 q 284 506 332 528 q 197 439 237 484 l 81 439 l 159 958 l 684 958 l 684 840 l 254 840 l 214 579 q 306 627 258 612 q 407 643 354 643 q 636 552 540 643 q 738 314 738 457 "},"7":{x_min:58.71875,x_max:730.953125,ha:792,o:"m 730 839 q 469 448 560 641 q 335 0 378 255 l 192 0 q 328 441 235 252 q 593 830 421 630 l 58 830 l 58 958 l 730 958 l 730 839 "},K:{x_min:0,x_max:819.46875,ha:906,o:"m 819 0 l 649 0 l 294 509 l 139 355 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},",":{x_min:0,x_max:142,ha:239,o:"m 142 -12 q 105 -132 142 -82 q 0 -205 68 -182 l 0 -138 q 57 -82 40 -124 q 70 0 70 -51 l 0 0 l 0 151 l 142 151 l 142 -12 "},d:{x_min:0,x_max:683,ha:796,o:"m 683 0 l 564 0 l 564 93 q 456 6 516 38 q 327 -25 395 -25 q 87 100 181 -25 q 0 365 0 215 q 90 639 0 525 q 343 763 187 763 q 564 647 486 763 l 564 1013 l 683 1013 l 683 0 m 582 373 q 529 562 582 484 q 361 653 468 653 q 190 561 253 653 q 135 365 135 479 q 189 175 135 254 q 358 85 251 85 q 529 178 468 85 q 582 373 582 258 "},"\xA8":{x_min:-109,x_max:247,ha:232,o:"m 247 1046 l 119 1046 l 119 1189 l 247 1189 l 247 1046 m 19 1046 l -109 1046 l -109 1189 l 19 1189 l 19 1046 "},E:{x_min:0,x_max:736.109375,ha:789,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},Y:{x_min:0,x_max:820,ha:886,o:"m 820 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 534 l 679 1012 l 820 1013 "},'"':{x_min:0,x_max:299,ha:396,o:"m 299 606 l 203 606 l 203 988 l 299 988 l 299 606 m 96 606 l 0 606 l 0 988 l 96 988 l 96 606 "},"\u2039":{x_min:17.984375,x_max:773.609375,ha:792,o:"m 773 40 l 18 376 l 17 465 l 773 799 l 773 692 l 159 420 l 773 149 l 773 40 "},"\u201E":{x_min:0,x_max:364,ha:467,o:"m 141 -12 q 104 -132 141 -82 q 0 -205 67 -182 l 0 -138 q 56 -82 40 -124 q 69 0 69 -51 l 0 0 l 0 151 l 141 151 l 141 -12 m 364 -12 q 327 -132 364 -82 q 222 -205 290 -182 l 222 -138 q 279 -82 262 -124 q 292 0 292 -51 l 222 0 l 222 151 l 364 151 l 364 -12 "},\u03B4:{x_min:1,x_max:710,ha:810,o:"m 710 360 q 616 87 710 196 q 356 -28 518 -28 q 99 82 197 -28 q 1 356 1 192 q 100 606 1 509 q 355 703 199 703 q 180 829 288 754 q 70 903 124 866 l 70 1012 l 643 1012 l 643 901 l 258 901 q 462 763 422 794 q 636 592 577 677 q 710 360 710 485 m 584 365 q 552 501 584 447 q 451 602 521 555 q 372 611 411 611 q 197 541 258 611 q 136 355 136 472 q 190 171 136 245 q 358 85 252 85 q 528 173 465 85 q 584 365 584 252 "},\u03AD:{x_min:0,x_max:634.71875,ha:714,o:"m 634 234 q 527 38 634 110 q 300 -25 433 -25 q 98 29 183 -25 q 0 204 0 93 q 37 313 0 265 q 128 390 67 352 q 56 459 82 419 q 26 555 26 505 q 114 712 26 654 q 295 763 191 763 q 499 700 416 763 q 589 515 589 631 l 478 515 q 419 618 464 580 q 307 657 374 657 q 207 630 253 657 q 151 547 151 598 q 238 445 151 469 q 389 434 280 434 l 389 331 l 349 331 q 206 315 255 331 q 125 210 125 287 q 183 107 125 145 q 302 76 233 76 q 436 117 379 76 q 509 234 493 159 l 634 234 m 520 1040 l 331 819 l 248 819 l 383 1040 l 520 1040 "},\u03C9:{x_min:0,x_max:922,ha:1031,o:"m 922 339 q 856 97 922 203 q 650 -26 780 -26 q 538 9 587 -26 q 461 103 489 44 q 387 12 436 46 q 277 -22 339 -22 q 69 97 147 -22 q 0 339 0 203 q 45 551 0 444 q 161 738 84 643 l 302 738 q 175 553 219 647 q 124 336 124 446 q 155 179 124 249 q 275 88 197 88 q 375 163 341 88 q 400 294 400 219 l 400 572 l 524 572 l 524 294 q 561 135 524 192 q 643 88 591 88 q 762 182 719 88 q 797 342 797 257 q 745 556 797 450 q 619 738 705 638 l 760 738 q 874 551 835 640 q 922 339 922 444 "},"\xB4":{x_min:0,x_max:96,ha:251,o:"m 96 606 l 0 606 l 0 988 l 96 988 l 96 606 "},"\xB1":{x_min:11,x_max:781,ha:792,o:"m 781 490 l 446 490 l 446 255 l 349 255 l 349 490 l 11 490 l 11 586 l 349 586 l 349 819 l 446 819 l 446 586 l 781 586 l 781 490 m 781 21 l 11 21 l 11 115 l 781 115 l 781 21 "},"|":{x_min:343,x_max:449,ha:792,o:"m 449 462 l 343 462 l 343 986 l 449 986 l 449 462 m 449 -242 l 343 -242 l 343 280 l 449 280 l 449 -242 "},\u03CB:{x_min:0,x_max:617,ha:725,o:"m 482 800 l 372 800 l 372 925 l 482 925 l 482 800 m 239 800 l 129 800 l 129 925 l 239 925 l 239 800 m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 "},"\xA7":{x_min:0,x_max:593,ha:690,o:"m 593 425 q 554 312 593 369 q 467 233 516 254 q 537 83 537 172 q 459 -74 537 -12 q 288 -133 387 -133 q 115 -69 184 -133 q 47 96 47 -6 l 166 96 q 199 7 166 40 q 288 -26 232 -26 q 371 -5 332 -26 q 420 60 420 21 q 311 201 420 139 q 108 309 210 255 q 0 490 0 383 q 33 602 0 551 q 124 687 66 654 q 75 743 93 712 q 58 812 58 773 q 133 984 58 920 q 300 1043 201 1043 q 458 987 394 1043 q 529 814 529 925 l 411 814 q 370 908 404 877 q 289 939 336 939 q 213 911 246 939 q 180 841 180 883 q 286 720 180 779 q 484 612 480 615 q 593 425 593 534 m 467 409 q 355 544 467 473 q 196 630 228 612 q 146 587 162 609 q 124 525 124 558 q 239 387 124 462 q 398 298 369 315 q 448 345 429 316 q 467 409 467 375 "},b:{x_min:0,x_max:685,ha:783,o:"m 685 372 q 597 99 685 213 q 347 -25 501 -25 q 219 5 277 -25 q 121 93 161 36 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 634 q 214 723 157 692 q 341 754 272 754 q 591 637 493 754 q 685 372 685 526 m 554 356 q 499 550 554 470 q 328 644 437 644 q 162 556 223 644 q 108 369 108 478 q 160 176 108 256 q 330 83 221 83 q 498 169 435 83 q 554 356 554 245 "},q:{x_min:0,x_max:683,ha:876,o:"m 683 -278 l 564 -278 l 564 97 q 474 8 533 39 q 345 -23 415 -23 q 91 93 188 -23 q 0 364 0 203 q 87 635 0 522 q 337 760 184 760 q 466 727 408 760 q 564 637 523 695 l 564 737 l 683 737 l 683 -278 m 582 375 q 527 564 582 488 q 358 652 466 652 q 190 565 253 652 q 135 377 135 488 q 189 179 135 261 q 361 84 251 84 q 530 179 469 84 q 582 375 582 260 "},\u03A9:{x_min:-.171875,x_max:969.5625,ha:1068,o:"m 969 0 l 555 0 l 555 123 q 744 308 675 194 q 814 558 814 423 q 726 812 814 709 q 484 922 633 922 q 244 820 334 922 q 154 567 154 719 q 223 316 154 433 q 412 123 292 199 l 412 0 l 0 0 l 0 124 l 217 124 q 68 327 122 210 q 15 572 15 444 q 144 911 15 781 q 484 1041 274 1041 q 822 909 691 1041 q 953 569 953 777 q 899 326 953 443 q 750 124 846 210 l 969 124 l 969 0 "},\u03CD:{x_min:0,x_max:617,ha:725,o:"m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 m 535 1040 l 346 819 l 262 819 l 397 1040 l 535 1040 "},z:{x_min:-.015625,x_max:613.890625,ha:697,o:"m 613 0 l 0 0 l 0 100 l 433 630 l 20 630 l 20 738 l 594 738 l 593 636 l 163 110 l 613 110 l 613 0 "},"\u2122":{x_min:0,x_max:894,ha:1e3,o:"m 389 951 l 229 951 l 229 503 l 160 503 l 160 951 l 0 951 l 0 1011 l 389 1011 l 389 951 m 894 503 l 827 503 l 827 939 l 685 503 l 620 503 l 481 937 l 481 503 l 417 503 l 417 1011 l 517 1011 l 653 580 l 796 1010 l 894 1011 l 894 503 "},\u03AE:{x_min:.78125,x_max:697,ha:810,o:"m 697 -278 l 572 -278 l 572 454 q 540 587 572 536 q 425 650 501 650 q 271 579 337 650 q 206 420 206 509 l 206 0 l 81 0 l 81 489 q 73 588 81 562 q 0 644 56 644 l 0 741 q 68 755 38 755 q 158 721 124 755 q 200 630 193 687 q 297 726 234 692 q 434 761 359 761 q 620 692 544 761 q 697 516 697 624 l 697 -278 m 479 1040 l 290 819 l 207 819 l 341 1040 l 479 1040 "},\u0398:{x_min:0,x_max:960,ha:1056,o:"m 960 507 q 833 129 960 280 q 476 -32 698 -32 q 123 129 255 -32 q 0 507 0 280 q 123 883 0 732 q 476 1045 255 1045 q 832 883 696 1045 q 960 507 960 732 m 817 500 q 733 789 817 669 q 476 924 639 924 q 223 792 317 924 q 142 507 142 675 q 222 222 142 339 q 476 89 315 89 q 730 218 636 89 q 817 500 817 334 m 716 449 l 243 449 l 243 571 l 716 571 l 716 449 "},"\xAE":{x_min:-3,x_max:1008,ha:1106,o:"m 503 532 q 614 562 566 532 q 672 658 672 598 q 614 747 672 716 q 503 772 569 772 l 338 772 l 338 532 l 503 532 m 502 -7 q 123 151 263 -7 q -3 501 -3 294 q 123 851 -3 706 q 502 1011 263 1011 q 881 851 739 1011 q 1008 501 1008 708 q 883 151 1008 292 q 502 -7 744 -7 m 502 60 q 830 197 709 60 q 940 501 940 322 q 831 805 940 681 q 502 944 709 944 q 174 805 296 944 q 65 501 65 680 q 173 197 65 320 q 502 60 294 60 m 788 146 l 678 146 q 653 316 655 183 q 527 449 652 449 l 338 449 l 338 146 l 241 146 l 241 854 l 518 854 q 688 808 621 854 q 766 658 766 755 q 739 563 766 607 q 668 497 713 519 q 751 331 747 472 q 788 164 756 190 l 788 146 "},"~":{x_min:0,x_max:833,ha:931,o:"m 833 958 q 778 753 833 831 q 594 665 716 665 q 402 761 502 665 q 240 857 302 857 q 131 795 166 857 q 104 665 104 745 l 0 665 q 54 867 0 789 q 237 958 116 958 q 429 861 331 958 q 594 765 527 765 q 704 827 670 765 q 729 958 729 874 l 833 958 "},\u0395:{x_min:0,x_max:736.21875,ha:778,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},"\xB3":{x_min:0,x_max:450,ha:547,o:"m 450 552 q 379 413 450 464 q 220 366 313 366 q 69 414 130 366 q 0 567 0 470 l 85 567 q 126 470 85 504 q 225 437 168 437 q 320 467 280 437 q 360 552 360 498 q 318 632 360 608 q 213 657 276 657 q 195 657 203 657 q 176 657 181 657 l 176 722 q 279 733 249 722 q 334 815 334 752 q 300 881 334 856 q 220 907 267 907 q 133 875 169 907 q 97 781 97 844 l 15 781 q 78 926 15 875 q 220 972 135 972 q 364 930 303 972 q 426 817 426 888 q 344 697 426 733 q 421 642 392 681 q 450 552 450 603 "},"[":{x_min:0,x_max:273.609375,ha:371,o:"m 273 -281 l 0 -281 l 0 1013 l 273 1013 l 273 920 l 124 920 l 124 -187 l 273 -187 l 273 -281 "},L:{x_min:0,x_max:645.828125,ha:696,o:"m 645 0 l 0 0 l 0 1013 l 140 1013 l 140 126 l 645 126 l 645 0 "},\u03C3:{x_min:0,x_max:803.390625,ha:894,o:"m 803 628 l 633 628 q 713 368 713 512 q 618 93 713 204 q 357 -25 518 -25 q 94 91 194 -25 q 0 368 0 201 q 94 644 0 533 q 356 761 194 761 q 481 750 398 761 q 608 739 564 739 l 803 739 l 803 628 m 360 85 q 529 180 467 85 q 584 374 584 262 q 527 566 584 490 q 352 651 463 651 q 187 559 247 651 q 135 368 135 478 q 189 175 135 254 q 360 85 251 85 "},\u03B6:{x_min:0,x_max:573,ha:642,o:"m 573 -40 q 553 -162 573 -97 q 510 -278 543 -193 l 400 -278 q 441 -187 428 -219 q 462 -90 462 -132 q 378 -14 462 -14 q 108 45 197 -14 q 0 290 0 117 q 108 631 0 462 q 353 901 194 767 l 55 901 l 55 1012 l 561 1012 l 561 924 q 261 669 382 831 q 128 301 128 489 q 243 117 128 149 q 458 98 350 108 q 573 -40 573 80 "},\u03B8:{x_min:0,x_max:674,ha:778,o:"m 674 496 q 601 160 674 304 q 336 -26 508 -26 q 73 153 165 -26 q 0 485 0 296 q 72 840 0 683 q 343 1045 166 1045 q 605 844 516 1045 q 674 496 674 692 m 546 579 q 498 798 546 691 q 336 935 437 935 q 178 798 237 935 q 126 579 137 701 l 546 579 m 546 475 l 126 475 q 170 233 126 348 q 338 80 230 80 q 504 233 447 80 q 546 475 546 346 "},\u039F:{x_min:0,x_max:958,ha:1054,o:"m 485 1042 q 834 883 703 1042 q 958 511 958 735 q 834 136 958 287 q 481 -26 701 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 729 q 485 1042 263 1042 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 670 q 480 913 640 913 q 226 785 321 913 q 142 504 142 671 q 226 224 142 339 q 480 98 319 98 "},\u0393:{x_min:0,x_max:705.28125,ha:749,o:"m 705 886 l 140 886 l 140 0 l 0 0 l 0 1012 l 705 1012 l 705 886 "}," ":{x_min:0,x_max:0,ha:375},"%":{x_min:-3,x_max:1089,ha:1186,o:"m 845 0 q 663 76 731 0 q 602 244 602 145 q 661 412 602 344 q 845 489 728 489 q 1027 412 959 489 q 1089 244 1089 343 q 1029 76 1089 144 q 845 0 962 0 m 844 103 q 945 143 909 103 q 981 243 981 184 q 947 340 981 301 q 844 385 909 385 q 744 342 781 385 q 708 243 708 300 q 741 147 708 186 q 844 103 780 103 m 888 986 l 284 -25 l 199 -25 l 803 986 l 888 986 m 241 468 q 58 545 126 468 q -3 715 -3 615 q 56 881 -3 813 q 238 958 124 958 q 421 881 353 958 q 483 712 483 813 q 423 544 483 612 q 241 468 356 468 m 241 855 q 137 811 175 855 q 100 710 100 768 q 136 612 100 653 q 240 572 172 572 q 344 614 306 572 q 382 713 382 656 q 347 810 382 771 q 241 855 308 855 "},P:{x_min:0,x_max:726,ha:806,o:"m 424 1013 q 640 931 555 1013 q 726 719 726 850 q 637 506 726 587 q 413 426 548 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 379 889 l 140 889 l 140 548 l 372 548 q 522 589 459 548 q 593 720 593 637 q 528 845 593 801 q 379 889 463 889 "},\u0388:{x_min:0,x_max:1078.21875,ha:1118,o:"m 1078 0 l 342 0 l 342 1013 l 1067 1013 l 1067 889 l 481 889 l 481 585 l 1019 585 l 1019 467 l 481 467 l 481 125 l 1078 125 l 1078 0 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},\u038F:{x_min:.125,x_max:1136.546875,ha:1235,o:"m 1136 0 l 722 0 l 722 123 q 911 309 842 194 q 981 558 981 423 q 893 813 981 710 q 651 923 800 923 q 411 821 501 923 q 321 568 321 720 q 390 316 321 433 q 579 123 459 200 l 579 0 l 166 0 l 166 124 l 384 124 q 235 327 289 210 q 182 572 182 444 q 311 912 182 782 q 651 1042 441 1042 q 989 910 858 1042 q 1120 569 1120 778 q 1066 326 1120 443 q 917 124 1013 210 l 1136 124 l 1136 0 m 277 1040 l 83 800 l 0 800 l 140 1041 l 277 1040 "},_:{x_min:0,x_max:705.5625,ha:803,o:"m 705 -334 l 0 -334 l 0 -234 l 705 -234 l 705 -334 "},\u03AA:{x_min:-110,x_max:246,ha:275,o:"m 246 1046 l 118 1046 l 118 1189 l 246 1189 l 246 1046 m 18 1046 l -110 1046 l -110 1189 l 18 1189 l 18 1046 m 136 0 l 0 0 l 0 1012 l 136 1012 l 136 0 "},"+":{x_min:23,x_max:768,ha:792,o:"m 768 372 l 444 372 l 444 0 l 347 0 l 347 372 l 23 372 l 23 468 l 347 468 l 347 840 l 444 840 l 444 468 l 768 468 l 768 372 "},"\xBD":{x_min:0,x_max:1050,ha:1149,o:"m 1050 0 l 625 0 q 712 178 625 108 q 878 277 722 187 q 967 385 967 328 q 932 456 967 429 q 850 484 897 484 q 759 450 798 484 q 721 352 721 416 l 640 352 q 706 502 640 448 q 851 551 766 551 q 987 509 931 551 q 1050 385 1050 462 q 976 251 1050 301 q 829 179 902 215 q 717 68 740 133 l 1050 68 l 1050 0 m 834 985 l 215 -28 l 130 -28 l 750 984 l 834 985 m 224 422 l 142 422 l 142 811 l 0 811 l 0 867 q 104 889 62 867 q 164 973 157 916 l 224 973 l 224 422 "},\u03A1:{x_min:0,x_max:720,ha:783,o:"m 424 1013 q 637 933 554 1013 q 720 723 720 853 q 633 508 720 591 q 413 426 546 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 378 889 l 140 889 l 140 548 l 371 548 q 521 589 458 548 q 592 720 592 637 q 527 845 592 801 q 378 889 463 889 "},"'":{x_min:0,x_max:139,ha:236,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 "},\u00AA:{x_min:0,x_max:350,ha:397,o:"m 350 625 q 307 616 328 616 q 266 631 281 616 q 247 673 251 645 q 190 628 225 644 q 116 613 156 613 q 32 641 64 613 q 0 722 0 669 q 72 826 0 800 q 247 866 159 846 l 247 887 q 220 934 247 916 q 162 953 194 953 q 104 934 129 953 q 76 882 80 915 l 16 882 q 60 976 16 941 q 166 1011 104 1011 q 266 979 224 1011 q 308 891 308 948 l 308 706 q 311 679 308 688 q 331 670 315 670 l 350 672 l 350 625 m 247 757 l 247 811 q 136 790 175 798 q 64 726 64 773 q 83 682 64 697 q 132 667 103 667 q 207 690 174 667 q 247 757 247 718 "},"\u0385":{x_min:0,x_max:450,ha:553,o:"m 450 800 l 340 800 l 340 925 l 450 925 l 450 800 m 406 1040 l 212 800 l 129 800 l 269 1040 l 406 1040 m 110 800 l 0 800 l 0 925 l 110 925 l 110 800 "},T:{x_min:0,x_max:777,ha:835,o:"m 777 894 l 458 894 l 458 0 l 319 0 l 319 894 l 0 894 l 0 1013 l 777 1013 l 777 894 "},\u03A6:{x_min:0,x_max:915,ha:997,o:"m 527 0 l 389 0 l 389 122 q 110 231 220 122 q 0 509 0 340 q 110 785 0 677 q 389 893 220 893 l 389 1013 l 527 1013 l 527 893 q 804 786 693 893 q 915 509 915 679 q 805 231 915 341 q 527 122 696 122 l 527 0 m 527 226 q 712 310 641 226 q 779 507 779 389 q 712 705 779 627 q 527 787 641 787 l 527 226 m 389 226 l 389 787 q 205 698 275 775 q 136 505 136 620 q 206 308 136 391 q 389 226 276 226 "},"\u204B":{x_min:0,x_max:0,ha:694},j:{x_min:-77.78125,x_max:167,ha:349,o:"m 167 871 l 42 871 l 42 1013 l 167 1013 l 167 871 m 167 -80 q 121 -231 167 -184 q -26 -278 76 -278 l -77 -278 l -77 -164 l -41 -164 q 26 -143 11 -164 q 42 -65 42 -122 l 42 737 l 167 737 l 167 -80 "},\u03A3:{x_min:0,x_max:756.953125,ha:819,o:"m 756 0 l 0 0 l 0 107 l 395 523 l 22 904 l 22 1013 l 745 1013 l 745 889 l 209 889 l 566 523 l 187 125 l 756 125 l 756 0 "},"1":{x_min:215.671875,x_max:574,ha:792,o:"m 574 0 l 442 0 l 442 697 l 215 697 l 215 796 q 386 833 330 796 q 475 986 447 875 l 574 986 l 574 0 "},"\u203A":{x_min:18.0625,x_max:774,ha:792,o:"m 774 376 l 18 40 l 18 149 l 631 421 l 18 692 l 18 799 l 774 465 l 774 376 "},"<":{x_min:17.984375,x_max:773.609375,ha:792,o:"m 773 40 l 18 376 l 17 465 l 773 799 l 773 692 l 159 420 l 773 149 l 773 40 "},"\xA3":{x_min:0,x_max:704.484375,ha:801,o:"m 704 41 q 623 -10 664 5 q 543 -26 583 -26 q 359 15 501 -26 q 243 36 288 36 q 158 23 197 36 q 73 -21 119 10 l 6 76 q 125 195 90 150 q 175 331 175 262 q 147 443 175 383 l 0 443 l 0 512 l 108 512 q 43 734 43 623 q 120 929 43 854 q 358 1010 204 1010 q 579 936 487 1010 q 678 729 678 857 l 678 684 l 552 684 q 504 838 552 780 q 362 896 457 896 q 216 852 263 896 q 176 747 176 815 q 199 627 176 697 q 248 512 217 574 l 468 512 l 468 443 l 279 443 q 297 356 297 398 q 230 194 297 279 q 153 107 211 170 q 227 133 190 125 q 293 142 264 142 q 410 119 339 142 q 516 96 482 96 q 579 105 550 96 q 648 142 608 115 l 704 41 "},t:{x_min:0,x_max:367,ha:458,o:"m 367 0 q 312 -5 339 -2 q 262 -8 284 -8 q 145 28 183 -8 q 108 143 108 64 l 108 638 l 0 638 l 0 738 l 108 738 l 108 944 l 232 944 l 232 738 l 367 738 l 367 638 l 232 638 l 232 185 q 248 121 232 140 q 307 102 264 102 q 345 104 330 102 q 367 107 360 107 l 367 0 "},"\xAC":{x_min:0,x_max:706,ha:803,o:"m 706 411 l 706 158 l 630 158 l 630 335 l 0 335 l 0 411 l 706 411 "},\u03BB:{x_min:0,x_max:750,ha:803,o:"m 750 -7 q 679 -15 716 -15 q 538 59 591 -15 q 466 214 512 97 l 336 551 l 126 0 l 0 0 l 270 705 q 223 837 247 770 q 116 899 190 899 q 90 898 100 899 l 90 1004 q 152 1011 125 1011 q 298 938 244 1011 q 373 783 326 901 l 605 192 q 649 115 629 136 q 716 95 669 95 l 736 95 q 750 97 745 97 l 750 -7 "},W:{x_min:0,x_max:1263.890625,ha:1351,o:"m 1263 1013 l 995 0 l 859 0 l 627 837 l 405 0 l 265 0 l 0 1013 l 136 1013 l 342 202 l 556 1013 l 701 1013 l 921 207 l 1133 1012 l 1263 1013 "},">":{x_min:18.0625,x_max:774,ha:792,o:"m 774 376 l 18 40 l 18 149 l 631 421 l 18 692 l 18 799 l 774 465 l 774 376 "},v:{x_min:0,x_max:675.15625,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 737 l 340 147 l 541 737 l 675 738 "},\u03C4:{x_min:.28125,x_max:644.5,ha:703,o:"m 644 628 l 382 628 l 382 179 q 388 120 382 137 q 436 91 401 91 q 474 94 447 91 q 504 97 501 97 l 504 0 q 454 -9 482 -5 q 401 -14 426 -14 q 278 67 308 -14 q 260 233 260 118 l 260 628 l 0 628 l 0 739 l 644 739 l 644 628 "},\u03BE:{x_min:0,x_max:624.9375,ha:699,o:"m 624 -37 q 608 -153 624 -96 q 563 -278 593 -211 l 454 -278 q 491 -183 486 -200 q 511 -83 511 -126 q 484 -23 511 -44 q 370 1 452 1 q 323 0 354 1 q 283 -1 293 -1 q 84 76 169 -1 q 0 266 0 154 q 56 431 0 358 q 197 538 108 498 q 94 613 134 562 q 54 730 54 665 q 77 823 54 780 q 143 901 101 867 l 27 901 l 27 1012 l 576 1012 l 576 901 l 380 901 q 244 863 303 901 q 178 745 178 820 q 312 600 178 636 q 532 582 380 582 l 532 479 q 276 455 361 479 q 118 281 118 410 q 165 173 118 217 q 274 120 208 133 q 494 101 384 110 q 624 -37 624 76 "},"&":{x_min:-3,x_max:894.25,ha:992,o:"m 894 0 l 725 0 l 624 123 q 471 0 553 40 q 306 -41 390 -41 q 168 -7 231 -41 q 62 92 105 26 q 14 187 31 139 q -3 276 -3 235 q 55 433 -3 358 q 248 581 114 508 q 170 689 196 640 q 137 817 137 751 q 214 985 137 922 q 384 1041 284 1041 q 548 988 483 1041 q 622 824 622 928 q 563 666 622 739 q 431 556 516 608 l 621 326 q 649 407 639 361 q 663 493 653 426 l 781 493 q 703 229 781 352 l 894 0 m 504 818 q 468 908 504 877 q 384 940 433 940 q 293 907 331 940 q 255 818 255 875 q 289 714 255 767 q 363 628 313 678 q 477 729 446 682 q 504 818 504 771 m 556 209 l 314 499 q 179 395 223 449 q 135 283 135 341 q 146 222 135 253 q 183 158 158 192 q 333 80 241 80 q 556 209 448 80 "},\u039B:{x_min:0,x_max:862.5,ha:942,o:"m 862 0 l 719 0 l 426 847 l 143 0 l 0 0 l 356 1013 l 501 1013 l 862 0 "},I:{x_min:41,x_max:180,ha:293,o:"m 180 0 l 41 0 l 41 1013 l 180 1013 l 180 0 "},G:{x_min:0,x_max:921,ha:1011,o:"m 921 0 l 832 0 l 801 136 q 655 15 741 58 q 470 -28 568 -28 q 126 133 259 -28 q 0 499 0 284 q 125 881 0 731 q 486 1043 259 1043 q 763 957 647 1043 q 905 709 890 864 l 772 709 q 668 866 747 807 q 486 926 589 926 q 228 795 322 926 q 142 507 142 677 q 228 224 142 342 q 483 94 323 94 q 712 195 625 94 q 796 435 796 291 l 477 435 l 477 549 l 921 549 l 921 0 "},\u03B0:{x_min:0,x_max:617,ha:725,o:"m 524 800 l 414 800 l 414 925 l 524 925 l 524 800 m 183 800 l 73 800 l 73 925 l 183 925 l 183 800 m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 m 489 1040 l 300 819 l 216 819 l 351 1040 l 489 1040 "},"`":{x_min:0,x_max:138.890625,ha:236,o:"m 138 699 l 0 699 l 0 861 q 36 974 0 929 q 138 1041 72 1020 l 138 977 q 82 931 95 969 q 69 839 69 893 l 138 839 l 138 699 "},"\xB7":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 "},\u03A5:{x_min:.328125,x_max:819.515625,ha:889,o:"m 819 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 533 l 679 1013 l 819 1013 "},r:{x_min:0,x_max:355.5625,ha:432,o:"m 355 621 l 343 621 q 179 569 236 621 q 122 411 122 518 l 122 0 l 0 0 l 0 737 l 117 737 l 117 604 q 204 719 146 686 q 355 753 262 753 l 355 621 "},x:{x_min:0,x_max:675,ha:764,o:"m 675 0 l 525 0 l 331 286 l 144 0 l 0 0 l 256 379 l 12 738 l 157 737 l 336 473 l 516 738 l 661 738 l 412 380 l 675 0 "},\u03BC:{x_min:0,x_max:696.609375,ha:747,o:"m 696 -4 q 628 -14 657 -14 q 498 97 513 -14 q 422 8 470 41 q 313 -24 374 -24 q 207 3 258 -24 q 120 80 157 31 l 120 -278 l 0 -278 l 0 738 l 124 738 l 124 343 q 165 172 124 246 q 308 82 216 82 q 451 177 402 82 q 492 358 492 254 l 492 738 l 616 738 l 616 214 q 623 136 616 160 q 673 92 636 92 q 696 95 684 92 l 696 -4 "},h:{x_min:0,x_max:615,ha:724,o:"m 615 472 l 615 0 l 490 0 l 490 454 q 456 590 490 535 q 338 654 416 654 q 186 588 251 654 q 122 436 122 522 l 122 0 l 0 0 l 0 1013 l 122 1013 l 122 633 q 218 727 149 694 q 362 760 287 760 q 552 676 484 760 q 615 472 615 600 "},".":{x_min:0,x_max:142,ha:239,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},\u03C6:{x_min:-2,x_max:878,ha:974,o:"m 496 -279 l 378 -279 l 378 -17 q 101 88 204 -17 q -2 367 -2 194 q 68 626 -2 510 q 283 758 151 758 l 283 646 q 167 537 209 626 q 133 373 133 462 q 192 177 133 254 q 378 93 259 93 l 378 758 q 445 764 426 763 q 476 765 464 765 q 765 659 653 765 q 878 377 878 553 q 771 96 878 209 q 496 -17 665 -17 l 496 -279 m 496 93 l 514 93 q 687 183 623 93 q 746 380 746 265 q 691 569 746 491 q 522 658 629 658 l 496 656 l 496 93 "},";":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 m 142 -12 q 105 -132 142 -82 q 0 -206 68 -182 l 0 -138 q 58 -82 43 -123 q 68 0 68 -56 l 0 0 l 0 151 l 142 151 l 142 -12 "},f:{x_min:0,x_max:378,ha:472,o:"m 378 638 l 246 638 l 246 0 l 121 0 l 121 638 l 0 638 l 0 738 l 121 738 q 137 935 121 887 q 290 1028 171 1028 q 320 1027 305 1028 q 378 1021 334 1026 l 378 908 q 323 918 346 918 q 257 870 273 918 q 246 780 246 840 l 246 738 l 378 738 l 378 638 "},"\u201C":{x_min:1,x_max:348.21875,ha:454,o:"m 140 670 l 1 670 l 1 830 q 37 943 1 897 q 140 1011 74 990 l 140 947 q 82 900 97 940 q 68 810 68 861 l 140 810 l 140 670 m 348 670 l 209 670 l 209 830 q 245 943 209 897 q 348 1011 282 990 l 348 947 q 290 900 305 940 q 276 810 276 861 l 348 810 l 348 670 "},A:{x_min:.03125,x_max:906.953125,ha:1008,o:"m 906 0 l 756 0 l 648 303 l 251 303 l 142 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 610 421 l 452 867 l 293 421 l 610 421 "},"6":{x_min:53,x_max:739,ha:792,o:"m 739 312 q 633 62 739 162 q 400 -31 534 -31 q 162 78 257 -31 q 53 439 53 206 q 178 859 53 712 q 441 986 284 986 q 643 912 559 986 q 732 713 732 833 l 601 713 q 544 830 594 786 q 426 875 494 875 q 268 793 331 875 q 193 517 193 697 q 301 597 240 570 q 427 624 362 624 q 643 540 552 624 q 739 312 739 451 m 603 298 q 540 461 603 400 q 404 516 484 516 q 268 461 323 516 q 207 300 207 401 q 269 137 207 198 q 405 83 325 83 q 541 137 486 83 q 603 298 603 197 "},"\u2018":{x_min:1,x_max:139.890625,ha:236,o:"m 139 670 l 1 670 l 1 830 q 37 943 1 897 q 139 1011 74 990 l 139 947 q 82 900 97 940 q 68 810 68 861 l 139 810 l 139 670 "},\u03CA:{x_min:-70,x_max:283,ha:361,o:"m 283 800 l 173 800 l 173 925 l 283 925 l 283 800 m 40 800 l -70 800 l -70 925 l 40 925 l 40 800 m 283 3 q 232 -10 257 -5 q 181 -15 206 -15 q 84 26 118 -15 q 41 200 41 79 l 41 737 l 166 737 l 167 215 q 171 141 167 157 q 225 101 182 101 q 247 103 238 101 q 283 112 256 104 l 283 3 "},\u03C0:{x_min:-.21875,x_max:773.21875,ha:857,o:"m 773 -7 l 707 -11 q 575 40 607 -11 q 552 174 552 77 l 552 226 l 552 626 l 222 626 l 222 0 l 97 0 l 97 626 l 0 626 l 0 737 l 773 737 l 773 626 l 676 626 l 676 171 q 695 103 676 117 q 773 90 714 90 l 773 -7 "},\u03AC:{x_min:0,x_max:765.5625,ha:809,o:"m 765 -4 q 698 -14 726 -14 q 564 97 586 -14 q 466 7 525 40 q 337 -26 407 -26 q 88 98 186 -26 q 0 369 0 212 q 88 637 0 525 q 337 760 184 760 q 465 727 407 760 q 563 637 524 695 l 563 738 l 685 738 l 685 222 q 693 141 685 168 q 748 94 708 94 q 765 95 760 94 l 765 -4 m 584 371 q 531 562 584 485 q 360 653 470 653 q 192 566 254 653 q 135 379 135 489 q 186 181 135 261 q 358 84 247 84 q 528 176 465 84 q 584 371 584 260 m 604 1040 l 415 819 l 332 819 l 466 1040 l 604 1040 "},O:{x_min:0,x_max:958,ha:1057,o:"m 485 1041 q 834 882 702 1041 q 958 512 958 734 q 834 136 958 287 q 481 -26 702 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 728 q 485 1041 263 1041 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 669 q 480 912 640 912 q 226 784 321 912 q 142 504 142 670 q 226 224 142 339 q 480 98 319 98 "},n:{x_min:0,x_max:615,ha:724,o:"m 615 463 l 615 0 l 490 0 l 490 454 q 453 592 490 537 q 331 656 410 656 q 178 585 240 656 q 117 421 117 514 l 117 0 l 0 0 l 0 738 l 117 738 l 117 630 q 218 728 150 693 q 359 764 286 764 q 552 675 484 764 q 615 463 615 593 "},"3":{x_min:54,x_max:737,ha:792,o:"m 737 284 q 635 55 737 141 q 399 -25 541 -25 q 156 52 248 -25 q 54 308 54 140 l 185 308 q 245 147 185 202 q 395 96 302 96 q 539 140 484 96 q 602 280 602 190 q 510 429 602 390 q 324 454 451 454 l 324 565 q 487 584 441 565 q 565 719 565 617 q 515 835 565 791 q 395 879 466 879 q 255 824 307 879 q 203 661 203 769 l 78 661 q 166 909 78 822 q 387 992 250 992 q 603 921 513 992 q 701 723 701 844 q 669 607 701 656 q 578 524 637 558 q 696 434 655 499 q 737 284 737 369 "},"9":{x_min:53,x_max:739,ha:792,o:"m 739 524 q 619 94 739 241 q 362 -32 516 -32 q 150 47 242 -32 q 59 244 59 126 l 191 244 q 246 129 191 176 q 373 82 301 82 q 526 161 466 82 q 597 440 597 255 q 363 334 501 334 q 130 432 216 334 q 53 650 53 521 q 134 880 53 786 q 383 986 226 986 q 659 841 566 986 q 739 524 739 719 m 388 449 q 535 514 480 449 q 585 658 585 573 q 535 805 585 744 q 388 873 480 873 q 242 809 294 873 q 191 658 191 745 q 239 514 191 572 q 388 449 292 449 "},l:{x_min:41,x_max:166,ha:279,o:"m 166 0 l 41 0 l 41 1013 l 166 1013 l 166 0 "},"\xA4":{x_min:40.09375,x_max:728.796875,ha:825,o:"m 728 304 l 649 224 l 512 363 q 383 331 458 331 q 256 363 310 331 l 119 224 l 40 304 l 177 441 q 150 553 150 493 q 184 673 150 621 l 40 818 l 119 898 l 267 749 q 321 766 291 759 q 384 773 351 773 q 447 766 417 773 q 501 749 477 759 l 649 898 l 728 818 l 585 675 q 612 618 604 648 q 621 553 621 587 q 591 441 621 491 l 728 304 m 384 682 q 280 643 318 682 q 243 551 243 604 q 279 461 243 499 q 383 423 316 423 q 487 461 449 423 q 525 553 525 500 q 490 641 525 605 q 384 682 451 682 "},\u03BA:{x_min:0,x_max:632.328125,ha:679,o:"m 632 0 l 482 0 l 225 384 l 124 288 l 124 0 l 0 0 l 0 738 l 124 738 l 124 446 l 433 738 l 596 738 l 312 466 l 632 0 "},"4":{x_min:48,x_max:742.453125,ha:792,o:"m 742 243 l 602 243 l 602 0 l 476 0 l 476 243 l 48 243 l 48 368 l 476 958 l 602 958 l 602 354 l 742 354 l 742 243 m 476 354 l 476 792 l 162 354 l 476 354 "},p:{x_min:0,x_max:685,ha:786,o:"m 685 364 q 598 96 685 205 q 350 -23 504 -23 q 121 89 205 -23 l 121 -278 l 0 -278 l 0 738 l 121 738 l 121 633 q 220 726 159 691 q 351 761 280 761 q 598 636 504 761 q 685 364 685 522 m 557 371 q 501 560 557 481 q 330 651 437 651 q 162 559 223 651 q 108 366 108 479 q 162 177 108 254 q 333 87 224 87 q 502 178 441 87 q 557 371 557 258 "},"\u2021":{x_min:0,x_max:777,ha:835,o:"m 458 238 l 458 0 l 319 0 l 319 238 l 0 238 l 0 360 l 319 360 l 319 681 l 0 683 l 0 804 l 319 804 l 319 1015 l 458 1013 l 458 804 l 777 804 l 777 683 l 458 683 l 458 360 l 777 360 l 777 238 l 458 238 "},\u03C8:{x_min:0,x_max:808,ha:907,o:"m 465 -278 l 341 -278 l 341 -15 q 87 102 180 -15 q 0 378 0 210 l 0 739 l 133 739 l 133 379 q 182 195 133 275 q 341 98 242 98 l 341 922 l 465 922 l 465 98 q 623 195 563 98 q 675 382 675 278 l 675 742 l 808 742 l 808 381 q 720 104 808 213 q 466 -13 627 -13 l 465 -278 "},\u03B7:{x_min:.78125,x_max:697,ha:810,o:"m 697 -278 l 572 -278 l 572 454 q 540 587 572 536 q 425 650 501 650 q 271 579 337 650 q 206 420 206 509 l 206 0 l 81 0 l 81 489 q 73 588 81 562 q 0 644 56 644 l 0 741 q 68 755 38 755 q 158 720 124 755 q 200 630 193 686 q 297 726 234 692 q 434 761 359 761 q 620 692 544 761 q 697 516 697 624 l 697 -278 "}},cssFontWeight:"normal",ascender:1189,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-334,xMin:-111,yMax:1189,xMax:1672},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Regular",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr/",full_font_name:"Helvetiker",font_family_name:"Helvetiker",copyright:"Copyright (c) \u039Cagenta ltd, 2004",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"\u039Cagenta ltd:Helvetiker:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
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
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"\u039Cagenta ltd",font_sub_family_name:"Regular"},descender:-334,familyName:"Helvetiker",lineHeight:1522,underlineThickness:50};var sv=new rf(_0),rv={gold:"#e4b257",bronze:"#7c5735",glass:"#435d68",darkglass:"#233542",lightglass:"#77939a",warmglass:"#ab967a",ivory:"#ffefd1",neon:"#fff0a9",redneon:"#ff4737",tealneon:"#40ffe2",black:"#1c1e23",roof:"#817e77"},md=new Xs(1,1,1),ov=new Ir(1,22,14),av=new k(0,1,0),Hr=(...i)=>new k(...i);function lv(i,e,t,n){let s=new Float32Array(e*3),r=new Float32Array(e*3),o=n?new Float32Array(e*4):null,a=!1;if(e>=65536){let d=e;for(let g=i.length-1;g>=0&&d>65535&&!a;g--){let x=i[g].g;if(d-=x.attributes.position.count,!x.index)a=!0;else for(let m=x.index.array.length-1;m>=0;m--)if(d+x.index.array[m]>=65535){a=!0;break}}}let c=a?new Uint32Array(t):new Uint16Array(t),l=new Je,h=0,f=0;for(let d of i){let{g,m:x,w:m,h:p,d:S}=d,v=g===md,y=g.attributes.position,R=g.attributes.normal,C=y.count,E=y.itemSize===3&&R.itemSize===3&&!y.normalized&&!R.normalized&&!y.isInterleavedBufferAttribute&&!R.isInterleavedBufferAttribute&&!y.isFloat16BufferAttribute&&!R.isFloat16BufferAttribute,F=y.array,b=R.array,M=x.elements,I=l.getNormalMatrix(x).elements;for(let D=0,P=3*h;D<C;D++,P+=3){let O=D*3,N=E?F[O]:y.getX(D),T=E?F[O+1]:y.getY(D),_=E?F[O+2]:y.getZ(D);if(s[P]=M[0]*N+M[4]*T+M[8]*_+M[12],s[P+1]=M[1]*N+M[5]*T+M[9]*_+M[13],s[P+2]=M[2]*N+M[6]*T+M[10]*_+M[14],v&&D&3)r[P]=r[P-3],r[P+1]=r[P-2],r[P+2]=r[P-1];else{let A=E?b[O]:R.getX(D),w=E?b[O+1]:R.getY(D),B=E?b[O+2]:R.getZ(D),L=I[0]*A+I[3]*w+I[6]*B,H=I[1]*A+I[4]*w+I[7]*B,W=I[2]*A+I[5]*w+I[8]*B,j=1/(Math.sqrt(L*L+H*H+W*W)||1);r[P]=L*j,r[P+1]=H*j,r[P+2]=W*j}}if(o&&v)for(let D=0,P=4*h;D<24;D++,P+=4){let O=D<8?S:m,N=D>=8&&D<16?S:p;o[P]=((D&1)-.5)*O,o[P+1]=(.5-(D>>1&1))*N,o[P+2]=O,o[P+3]=N}if(g.index){let D=g.index.array;for(let P=0;P<D.length;P++)c[f++]=h+D[P]}else for(let D=0;D<C;D++)c[f++]=h+D;h+=C}let u=new xt;return u.setAttribute("position",new Bt(s,3)),u.setAttribute("normal",new Bt(r,3)),u.setIndex(new Bt(c,1)),o&&u.setAttribute("edgeData",new Bt(o,4)),u}function Cl(i=!1){let e=new Map,t=new Map,n=new Map,s=new Ue,r=0,o=Hr(),a=Hr(),c=new pi,l=new wn,h=(d,g,x)=>l.setFromEuler(c.set(d,g,x,"YXZ"));function f(d,g,x,m,p,S,v,y,R){if(!y||!Number.isFinite(g)||!Number.isFinite(x)||!Number.isFinite(m)||!Number.isFinite(p)||!Number.isFinite(S)||!Number.isFinite(v))throw new Error("Invalid geometry "+JSON.stringify([y,g,x,m,p,S,v]));let C=e.get(y);C||(C={parts:[],vertices:0,indices:0},e.set(y,C)),p=Math.abs(p),S=Math.abs(S),v=Math.abs(v);let E=new Ue().compose(o.set(g,x,m),R,a.set(p||1e-4,S||1e-4,v||1e-4)).premultiply(s);C.parts.push({g:d,m:E,w:p,h:S,d:v}),C.vertices+=d.attributes.position.count,C.indices+=d.index?d.index.array.length:d.attributes.position.count,r++}return{mesh(d,g){let{position:x,normal:m}=d.attributes;f({attributes:{position:x.clone(),normal:m.clone()},index:d.index?.clone()},0,0,0,1,1,1,g,h(0,0,0))},box(d,g,x,m,p,S,v,y=0,R=0,C=0){f(md,d,g,x,m,p,S,v,h(C,y,R))},cyl(d,g,x,m,p,S,v,y=32,R=0,C=0,E=0){let F=m+","+p+","+y,b=t.get(F);b||(b=new La(m,p,1,y),t.set(F,b)),f(b,d,g,x,1,S,1,v,h(R,E,C))},ball(d,g,x,m,p,S,v){f(ov,d,g,x,m,p,S,v,h(0,0,0))},beam(d,g,x,m,p){let S=Hr(...g).sub(Hr(...d)),v=Hr(...d).lerp(Hr(...g),.5),y=S.length();y&&f(md,v.x,v.y,v.z,x,y,m,p,new wn().setFromUnitVectors(av,S.normalize()))},text(d,g,x,m,p,S,v,y=0){if(!String(d).trim())return;let R=String(d),C=n.get(R);if(!C){let M=new za(sv.generateShapes(R,1),{depth:.03,bevelEnabled:!1,curveSegments:7});M.computeBoundingBox(),C={g:M,S:M.boundingBox.getSize(Hr())},M.center(),n.set(R,C)}let{g:E,S:F}=C,b=String(d)==="I"?Math.min(p,S*.175):p;f(E,g,x,m,b/F.x,S/F.y,Math.min(S,1),v,h(0,y,0))},group(d,g,x,m,p){let S=s;s=S.clone().multiply(new Ue().makeRotationY(m).setPosition(d,g,x)),p(),s=S},end(){let d=new _n;d.userData.pieces=r;for(let[g,x]of e){let m=lv(x.parts,x.vertices,x.indices,i),p=/glass/.test(g),S=g=="gold"||g=="bronze",v=/neon/.test(g),y=["#91999f","#c4c7c3"].includes(g),R=["#111519","#181d23","#242930"].includes(g),C=g.startsWith("neon#")?g.slice(4):rv[g]||g,E=new $n({color:C,metalness:S?.68:p?.46:.04,roughness:p?.19:S?.29:.73,emissive:v?C:0,emissiveIntensity:v?.52:0});y&&(E.metalness=.64,E.roughness=.295),R&&(E.roughness=.19,E.metalness=.085),g==="#33424c"&&(E.roughness=.105,E.metalness=.53),E.name=String(g).replace("#","Finish_");let F=new Ft(m,E);F.name=E.name,F.castShadow=!0,F.receiveShadow=!0,d.add(F)}return d}}}var jo=i=>"https://s-media.nyc.gov/agencies/lpc/lp/"+String(i).padStart(4,"0")+".pdf",vd={1:{w:61,d:59,h:319,focus:[0,250,10],year:1930,architect:"William Van Alen",source:jo(992),detail:"Follow the corner radiator caps up to the eagles on the 61st floor. Triangular windows light up the seven nested arches of stainless steel."},2:{w:57,d:129.2,h:443.2,focus:[0,324,19],year:1931,architect:"Shreve, Lamb & Harmon",source:jo(2e3),detail:"Above the 86th-floor terrace, the fluted mast was designed for docking airships. The much thinner broadcast antenna came later."},5:{w:23.5,d:30,h:103,focus:[0,87,7],year:1924,architect:"Raymond Hood and Andr\xE9 Fouilhoux",source:jo(878),detail:"The black brick was chosen to blend in with the dark windows. Gold-leaf terra cotta catches the light along the stepped parapets."},6:{w:29,d:59,h:145,focus:[0,8,29.95],year:1930,architect:"Raymond Hood and John Mead Howells",source:jo(1049),detail:"White brick piers alternate with narrow columns of dark windows. Look for the skyline and the crowd in the carved panel above the doors on 42nd Street."},7:{w:38,d:60.2,h:207,focus:[0,6,30.7],year:1929,architect:"Sloan & Robertson",source:jo(993),detail:"Bands of bronze and terra cotta wrap around the street fa\xE7ades. Their patterns suggest plants and animals, part of a larger design about evolution."},8:{w:34,d:47,h:196,focus:[0,182,10],year:1931,architect:"Cross & Cross",source:jo(1412),detail:"Look for the clock at the rounded corner on Lexington Avenue. At the crown, openwork terracotta takes the form of lightning and radio waves."}},dt=Math.PI,Ye="#c4c7c3",Kt="#91999f",Ii="#394650",af="#726f6a",Gn="#111519",as="#181d23";var _i="#d1c7b4",Xi="#e1d8c4",y0="#b89873",Vn="gold",_t="bronze",El="neon#c8e1ff",ar="neon#eaa044",Fi="neon#fff0cd";var Bi="neon#767f92",yt=i=>{i(-1),i(1)},fn=(i,e)=>{for(let t=0;t<i;t++)e(t)},Rt=(i,e,t)=>fn(i,n=>t((n-(i-1)*.5)*e,n)),Rl=(i,e,t=0)=>{let n=Math.abs(Math.sin(i*53.493+e*29.351+t*8.7)*53801.435)%1;return n<.14?"warmglass":n<.37?"lightglass":n<.72?"glass":"darkglass"};function _d(i){let e=new Map;function t(n,s,r,o,a,c,l){let h=e.get(l);h||(h=[],e.set(l,h)),r+=c*.5,h.push(n-o*.5,s-a*.5,r,n+o*.5,s-a*.5,r,n+o*.5,s+a*.5,r,n-o*.5,s+a*.5,r)}return t.finish=()=>{for(let[n,s]of e){let r=new xt,o=[];for(let a=0;a<s.length/3;a+=4)o.push(a,a+1,a+2,a+2,a+3,a);r.setIndex(o),r.setAttribute("position",new ht(s,3)),r.computeVertexNormals(),i.mesh(r,n)}},t}function lr(i,e,t){let n=new xt,s=[];for(let r=1;r<t.length-1;r++)s.push(...t[0],...t[r],...t[r+1]);n.setAttribute("position",new ht(s,3)),n.computeVertexNormals(),i.mesh(n,e)}function bn(i,e,t,n,s=0,r=0,o=0){fn(4,a=>{let c=a*dt/2,l=(a%2?t:e)/2,h=(a%2?e:t)/2;i.group(r+h*Math.sin(c),0,o+h*Math.cos(c),c,()=>n(l*2-s*2,a)),s>0&&i.group(r+(h-s/2)*Math.sin(c)+(l-s/2)*Math.cos(c),0,o+(h-s/2)*Math.cos(c)-(l-s/2)*Math.sin(c),c+dt/4,()=>n(s*Math.SQRT2,a+4))})}function In(i,e,t,n,s,r,o=0){if(!o){i.box(0,(n+s)*.5,0,e,s-n,t,r);return}let a=e/2,c=t/2,l=[[-a+o,c],[a-o,c],[a,c-o],[a,-c+o],[a-o,-c],[-a+o,-c],[-a,-c+o],[-a,c-o]],h=d=>l.map(([g,x])=>[g,d,x]),f=h(n),u=h(s);lr(i,r,u),lr(i,r,f.slice().reverse());for(let d=0;d<8;d++){let g=(d+1)%8;lr(i,r,[f[d],f[g],u[g],u[d]])}}function zt(i,e,t,n,s,r,o,a){i.beam([e,t,r],[n,s,r],o,o,a)}function gd(i,e,t,n,s,r,o,a=18){for(let c=0;c<a;c++){let l=c*dt/a,h=(c+1)*dt/a;zt(i,e+s*Math.cos(l),t+s*Math.sin(l),e+s*Math.cos(h),t+s*Math.sin(h),n,r,o)}}function Fs(i,e,t,n,s,r,o,a){i.box(e,(t+n)*.5,s,r,n-t,o,a)}function Wr(i,e,t,n,s,r,o,a){let c=i.box,l=s/o;c(e,t+r*.5,n,s,r,.28,as),Rt(o,l,h=>{c(e+h,t+r*.5,n+.158,l-.09,r-.12,.101,"warmglass"),yt(f=>{c(e+h+f*(l*.5-.022),t+r*.5,n+.242,.072,r,.139,a),c(e+h+f*.145,t+r*.425,n+.327,.035,r*.19,.085,a)}),c(e+h,t+r*.5,n+.235,.054,r,.106,a),c(e+h,t+r*.058,n+.225,l-.065,r*.114,.091,a)}),c(e,t+r-.022,n+.232,s+.058,.106,.142,a),c(e,t+r+.063,n+.182,s,.047,.11,Fi)}function Il(i,e,t,n,s,r,o,a=4){let c=i.box;bn(i,e,t,(l,h)=>{let f=r(h),u=Math.floor((l*.5-f)/a);if(!u)return;let d=(l*.5-f)/u;yt(g=>fn(u,x=>{let m=g*(f+(x+.5)*d),p=d-.54;c(m,n*.5,.043,p,n-.93,.094,Rl(h+12,x)),yt(S=>c(m+S*p*.5,n*.5,.083,.114,n-.81,.166,s)),c(m,n*.68,.105,p,.11,.12,o),c(m,n*.51,.112,.064,n-.91,.093,o),c(m,.437,.065,p+.19,.17,.134,o),c(m,n-.38,.057,p+.22,.17,.129,o)}))})}function M0(i,e,t,n,s,r){fn(4,o=>{let a=o*dt*.5;zt(i,e,t,e+Math.cos(a)*s,t+Math.sin(a)*s,n,.072,r)})}function Bs(i,e,t,n,s,r,o){i.box(e,t+r*.32,n,s,r*.64,s,o),i.cyl(e,t+r*.82,n,s*.045,s*.706,r*.36,o,4,0,0,dt/4)}function cr(i,e,t,n,s,r,o=0){In(i,e+.25,t+.25,n-.26,n+.08,s,o),In(i,e+.34,t+.34,n+.08,n+.18,r,o)}function ti(i,{w:e,d:t,y:n,t:s,n:r,m:o,edge:a,cut:c=0,spacing:l=2.7,gl:h=.54,gh:f=.61,sp:u=Ii,pier:d=0,lip:g,kind:x=0,alt:m=0}){let p=i.box,S=(s-n)/r;In(i,e,t,n,s,o,c),bn(i,e,t,(v,y)=>{let R=_d(i),C=y>3?Math.max(1,Math.round(v/l)):Math.max(2,Math.round((v-.65)/l)),E=(v-.49)/C;Rt(C,E,(F,b)=>{let M=E*h;if(u&&R(F,(s+n)*.5,.023,M+.068,s-n-.017,.055,u),d&&b>0){let I=F-.5*E;p(I,(n+s)*.5,.072,d*(b%3===0?1.3:.8),s-n,.15,a||o),x===3&&p(I,(n+s)*.5,.151,.078,s-n,.091,y0)}fn(r,I=>{let D=n+S*(I+.52);p(F,D,.092,M,S*f,.105,Rl(b+I*.02,I+Math.round(n),y)),(x!==1||I<2&&n===0)&&R(F,D+S*.055,.157,M,.061,.066,x===4?_t:a||u||o),x===2&&(p(F,D-S*.396,.079,M-.125,.09,.069,m||_t),I||p(F,n+.125,.129,M+.04,.146,.176,o)),x===3&&I%3===0&&yt(P=>zt(i,F,n+S*(I+.22),F+M*P*.47,n+S*(I+.046),.171,.089,y0)),x===4&&p(F,D,.172,.065,S*f,.081,_t)})}),R.finish(),g&&p(0,s-.14,.077,v,.18,.228,g)},c)}function xd(i,e,t,n,s,r){i.group(e,t,n,s,()=>{let o=r*.21;i.box(0,-o*.08,0,o*1.84,o*1.7,r*.6,Ye);let a=[[-.8,-.8],[-.8,.4],[-.51,.92],[0,1.17],[.51,.92],[.8,.4],[.8,-.8],[0,-1.4]],c=[[0,0,1],[.47,.24,.85],[.72,.12,.63],[.95,-.23,.31],[1,-.77,.084]],l=(h,f)=>[o*a[f][0]*c[h][2],o*(c[h][1]+a[f][1]*c[h][2]),r*c[h][0]];fn(4,h=>fn(8,f=>{let u=(f+1)%8;lr(i,f===5||f===1?Kt:Ye,[l(h+1,f),l(h+1,u),l(h,u),l(h,f)])})),yt(h=>{i.box(h*o*.621,o*.524,r*.49,.058,o*.26,o*.73,Gn,h*.11,-h*.35),i.beam([h*o*.594,o*.74,r*.66],[h*o*1.3,o*.72,r*.061],o*.32,o*.21,Ye),fn(3,f=>i.beam([h*o*.61,-o*(f*.27),r*.51],[h*o*1.34,-o*(f*.31+.27),r*.016],o*.16,o*.1,Kt))})})}function cv(i){let e=i.box;e(0,6.1,.152,11.56,12.2,.29,Gn),e(0,6.01,.322,9.26,11.38,.114,"darkglass"),Wr(i,0,0,.43,8.76,2.83,3,Ye);for(let t of[-5.41,-4.92,-4.6,4.6,4.92,5.41])e(t,6.12,.328,.136,12.26,.282,Ye);Rt(23,.392,(t,n)=>{let s=11.4-Math.floor(Math.abs(t)*1.01)*.222;Fs(i,t,2.95,s,.408,.063,.074,Ye);let r=n%2?.48:1.19;zt(i,t,3.15,t*.38,s-r,.47,.057,Ye),n%3===0&&zt(i,t,s-r,t*.17,8.1,.47,.046,Kt)});for(let t=0;t<4;t++)e(0,11.68+t*.24,.45,9.216+t*.695,.112,.23,Ye);e(0,3.2,.74,10.24,.2,1.29,Kt),e(0,3.18,1.394,10.25,.064,.07,El),e(0,3.77,.55,8.91,.856,.13,as),i.text("CHRYSLER",0,3.768,.628,4.1,.422,Ye)}function hv(i){let e=i.box,t=[[15.64,228.5],[13.92,236.7],[12.18,244.9],[10.28,253.2],[8.43,261.2],[6.46,268.5],[4.17,276.31]];t.forEach(([n,s],r)=>{let o=r?t[r-1][1]-.5:215.12,a=(c,l,h)=>[Math.sin(c)*l,s+Math.cos(c)*l,h];bn(i,n*2,n*2,()=>{e(0,(o+s)/2,-.22,n*2,s-o,.44,Ye);let c=20;fn(c,f=>{let u=dt*(f/c-.5),d=u+dt/c,g=a(u,n,0),x=a(d,n,0);lr(i,f%3?Ye:Kt,[[g[0],s-.1,0],[x[0],s-.1,0],x,g]),lr(i,Kt,[g,x,[x[0],x[1],Math.abs(x[0])-n],[g[0],g[1],Math.abs(g[0])-n]]);for(let m of[1,.973])i.beam(a(u,n*m,.044),a(d,n*m,.044),m===1?.172:.064,.144,m===1?r%2?Bi:Ye:as);i.beam([0,s,.028],a(u,n*.959,.028),.066,.075,Kt)}),yt(f=>{for(let u=0;u<3;u++)Fs(i,(n-.19-u*.331)*f,o,s+.08,.076,.134,.192,u===1?Bi:Kt)}),r||(Rt(9,2.664,(f,u)=>{let d=228.5+Math.sqrt(Math.max(0,64-f*f));for(let g=217.5;g<d-1.1;g+=3.57)e(f,g,.206,1.37,2.02,.126,"darkglass"),e(f,g,.301,1.38,.071,.088,Ye)}),gd(i,0,s,.171,9.42,.26,as),gd(i,0,s,.19,9.24,.196,Bi));let l=[11,9,9,7,7,5,3][r],h=2.76/l;Rt(l,h,(f,u)=>{let d=Math.min(5.73,n*.56)*(1-Math.abs(f)**3*.102),g=h*.389,x=a(f-g,n-d,.119),m=a(f+g,n-d,.119),p=a(f,n*.939,.119);lr(i,Gn,[x,m,p]);for(let S=1;S<4;S++){let v=S/4;i.beam([x[0]*(1-v)+p[0]*v,x[1]*(1-v)+p[1]*v,.173],[m[0]*(1-v)+p[0]*v,m[1]*(1-v)+p[1]*v,.173],.066,.058,Kt)}i.beam([(x[0]+m[0])/2,(x[1]+m[1])/2,.144],p,.059,.096,Kt);for(let[S,v]of[[x,p],[p,m],[m,x]])i.beam(S,v,.228,.221,Ii),i.beam([S[0],S[1],.252],[v[0],v[1],.252],.101,.118,Fi)})})}),i.cyl(0,285.2,0,1.07,2.58,10.18,Ye,16),i.cyl(0,303.885,0,.071,1.19,30.23,Ye,12);for(let n=0;n<4;n++){let s=dt*n*.5;i.beam([Math.sin(s)*3.26,278,Math.cos(s)*3.26],[Math.sin(s)*.34,306,Math.cos(s)*.34],.25,.23,Bi)}i.cyl(0,318.76,0,.089,.119,.47,"redneon",8)}function fv(i){let e=i.box;In(i,61,59,0,5,Gn),Il(i,61,59,5,Gn,t=>t<2?5.87:0,Ye),ti(i,{w:61,d:59,y:5,t:16,n:3,m:Xi,sp:null,spacing:3,edge:Ye}),bn(i,61,59,(t,n)=>{n<2&&cv(i)}),yt(t=>i.group(t*20.05,0,0,0,()=>ti(i,{w:20.9,d:59,y:16,t:61,n:12,m:Xi,spacing:2.88,sp:null,edge:Ye,kind:1}))),ti(i,{w:19.21,d:35,y:16,t:61,n:12,m:Xi,spacing:2.96,sp:null,edge:Ye,kind:1});for(let[t,n,s,r,o]of[[53,46,61,68.3,2],[46.7,42.38,68.3,86.7,5],[40.2,38,86.7,104.7,5],[36.52,35,104.7,115.8,3]])ti(i,{w:t,d:n,y:s,t:r,n:o,m:Xi,spacing:2.69,sp:s>=85?Kt:af,edge:Ye,pier:.38}),cr(i,t,n,r,Ye,Kt),s>=85&&bn(i,t,n,a=>{Rt(14,(a-.4)/14,(c,l)=>{let h=(a-.4)/28;yt(f=>zt(i,c,r-.44,c+f*h,r-1.3,.192,.34,Gn)),r>112&&(i.cyl(c,r-1.734,.233,.865,.865,.162,Kt,12,dt/2),i.cyl(c,r-1.734,.355,.61,.61,.094,Gn,12,dt/2),M0(i,c,r-1.734,.439,.56,Ye))})});In(i,31.42,31.42,115.8,224.2,Xi),bn(i,31.42,31.42,t=>{let n=_d(i);Rt(3,8.4,s=>{e(s,169.94,.044,7.05,107.49,.1,Kt),Rt(3,2.262,r=>{e(s+r,170.15,.113,1.65,107.88,.084,af),fn(29,o=>{let a=117.93+o*3.702;e(s+r,a,.189,1.645,2.214,.114,Rl(s,o,r)),n(s+r,a+.116,.27,1.65,.067,.052,Ye)})}),yt(r=>e(s+r*3.596,170.26,.157,.29,108.02,.408,_i))}),yt(s=>{fn(29,r=>n(13.72*s,117.74+3.7*r,.026,3.96,.822,.078,Ii)),xd(i,s*14.04,223.16,.35,s*.187,4.94),xd(i,s*15.33,115.46,2.64,s*.12,3.45)}),n.finish()}),cr(i,31.42,31.42,224.16,Ye,El),hv(i)}function uv(i){let e=i.box,t=i.cyl;In(i,57,129.2,0,5.35,as),Il(i,57,129.2,5.35,as,s=>s?0:7.1,Ye,4.83),ti(i,{w:57,d:129.2,y:5.35,t:22.6,n:4,m:_i,spacing:2.35,sp:Ii,gl:.742,pier:.21,edge:Kt}),cr(i,57,129.2,22.6,_i,af),i.group(0,0,64.6,0,()=>{e(0,11.36,.182,14.62,22.72,.337,Xi),e(0,10.11,.41,11.42,20.22,.226,Ii),e(0,11.47,.574,10.84,16.7,.237,"warmglass"),Rt(13,.817,(s,r)=>{Fs(i,s,3.1,19.85,.741,.077,.158,Ye);for(let o=0;o<4;o++)yt(a=>zt(i,s,4.2+o*3.93,s+a*.405,4.88+o*3.93,.84,.061,Ye))});for(let s of[5.82,9.62,13.46,17.35])e(0,s,.778,11.3,.186,.184,Ye);Rt(3,3.77,s=>Wr(i,s,0,.856,3.64,3.34,2,Ye)),yt(s=>{for(let r=0;r<4;r++)e((5.82+.433*r)*s,11.1,.663-.102*r,.46,22.2,.91,_i);e(5.484*s,10.13,.811,.142,20.24,.263,Ye),xd(i,s*6.68,22.54,.42,s*.4,2.17)}),e(0,3.53,1.38,11.9,.36,2.18,Kt),e(0,3.59,2.475,11.84,.069,.06,Fi),e(0,20.98,.681,11.5,1.87,.294,_i),i.text("EMPIRE STATE",0,21.062,.857,10.792,.969,Vn)}),yt(s=>i.group(s*28.5,0,0,s*dt/2,()=>yt(r=>{let o=r*34.31;e(o,2.6,.149,12.4,5.18,.25,Ii),Wr(i,o,0,.296,11.1,3.3,5,Ye),e(o,3.85,1.68,13.3,.69,3.67,Ii),e(o,3.57,3.531,13.35,.104,.089,El),i.text("EMPIRE STATE BUILDING",o,3.985,3.54,7.05,.386,Ye)})));let n=[[47.55,91.44,22.6,82.48,16],[45.29,80.2,82.48,97.48,4],[43.3,70.05,97.48,116.06,5],[41.3,58,116.06,272.15,42],[34.74,44.88,272.15,305.77,9],[26.25,30.75,305.77,320.63,4]];for(let[s,r,o,a,c]of n){let l=o>=271;In(i,s,r,o,a,l?"neon#807966":_i),bn(i,s,r,(f,u)=>{let d=_d(i),g=Math.floor((f-.211)/5.89),x=(f-.32)/g;Rt(g,x,(m,p)=>{let S=p===0||p===g-1?2:3,v=(x-.988)/S;d(m,(a+o)*.5,.047,x-.769,a-o-.03,.121,l?"#625f5c":Ii),p&&e(m-x*.5,(a+o)*.5,.15,.868,a-o,.354,l?p%2?"neon#bcb4a0":Bi:Xi),Rt(S,v,(y,R)=>{R&&d(m+y-v*.5,(a+o)*.5,.177,.13,a-o,.165,Kt),fn(c,C=>{let E=o+(C+.533)*(a-o)/c;e(m+y,E,.157,v-.151,2.172,.113,Rl(p+R*.337,C+o,u)),(l||o<50)&&d(m+y,E+.066,.217,v-.134,.062,.064,Kt)})})}),yt(m=>e((f*.5-.311)*m,(a+o)*.5,.089,.714,a-o,.28,l?Bi:Xi)),d.finish(),l&&(e(0,a-.46,.24,f,.191,.61,Bi),e(0,o+.125,.451,f,.182,.271,Fi))}),cr(i,s,r,a,Kt,l?Fi:_i)}In(i,24.4,29.1,320.72,323.36,Bi,3.62),bn(i,24.4,29.1,(s,r)=>{e(0,322,.04,s,1.47,.151,"darkglass"),Rt(Math.round(s/1.27),s/Math.round(s/1.27),o=>e(o,322,.137,.116,1.594,.147,Ye))},3.62),cr(i,24.4,29.1,323.45,Ye,Fi,3.62),bn(i,25.8,30.33,s=>{let r=Math.ceil(s/1.2);Rt(r,s/r,o=>e(o,321.36,.011,.06,1.46,.06,Ye)),e(0,322.12,0,s,.071,.071,Ye)}),t(0,327.64,0,8.29,11.201,8.32,Bi,24),t(0,349.71,0,5.45,7.51,36.75,Ii,32),fn(24,s=>{let r=s*dt/12,o=Math.sin(r),a=Math.cos(r);i.beam([7.67*o,330.94,7.67*a],[5.5*o,368.51,5.5*a],s%3===0?1.41:.35,.76,s%3===0?Bi:Ye),s%3===0&&i.beam([8.03*o,332.47,8.03*a],[5.95*o,367.84,5.95*a],.52,.49,Fi)});for(let[s,r,o,a]of[[325,11.08,.61,Ye],[330.65,8.8,.55,Fi],[332.21,8.1,1.31,Ye],[366.83,6.82,1.5,Ye],[368.36,6.61,1.48,El],[370.1,6.53,1.95,Ii],[371.45,6.43,.662,Ye],[373.1,5.79,3,"darkglass"],[374.53,6.91,.49,El],[376.21,5.83,3.01,Ye]])t(0,s,0,r,r,o,a,28);t(0,379.45,0,2.23,5.33,3.5,Bi,24),t(0,402.1,0,.71,1.68,42.2,Kt,16),t(0,433.2,0,.142,.721,20,Ye,12),fn(18,s=>{let r=382.36+s*2.272,o=3.76-s*.138;t(0,r,0,o,o,.276,s%5===0?Bi:Ye,12),fn(4,a=>e(o*.855*Math.sin(a*dt*.5),r+.98,o*.855*Math.cos(a*dt*.5),.25,1.74,.275,Ii))});for(let s of[386,411,427,442.85])t(0,s,0,s>440?.216:1.51,s>440?.219:1.51,.517,"redneon",8)}function S0(i,e){switch(i){case 1:return fv(e);case 2:return uv(e);case 5:return dv(e);case 6:return pv(e);case 7:return mv(e);case 8:return xv(e)}}function dv(i){let e=i.box,t=i.cyl,n="#29252a",s="#1e1b20",r="#373035",o="neon#bc7a22",a="neon#955f18";In(i,23.5,30,0,9.92,Gn),Il(i,23.5,30,9.85,Gn,c=>c?0:3.18,_t,4),i.group(0,0,15,0,()=>{e(0,4.12,.113,6.65,8.24,.184,as),e(0,3,.253,4.36,5.96,.196,"darkglass");for(let c=0;c<16;c++){let l=dt*c/16,h=2.112;lr(i,"warmglass",[[0,5.7,.344],[h*Math.cos(l),5.7+h*Math.sin(l),.344],[h*Math.cos(l+dt/16),5.7+h*Math.sin(l+dt/16),.344]]),zt(i,0,5.7,h*Math.cos(l),5.7+h*Math.sin(l),.387,.068,Vn)}for(let c=0;c<4;c++){let l=2.16+.186*c;gd(i,0,5.72,.4,l,.17,c%2?_t:Vn,28),yt(h=>Fs(i,l*h,0,5.72,.4,.168,.192,c%2?_t:Vn))}yt(c=>{Bs(i,c*2.95,4.15,.417,.692,4.99,Vn),e(c*2.934,2.061,.254,.499,4.172,.423,_t),e(c*2.971,1.82,.493,.265,.443,.091,Vn)}),Wr(i,0,0,.411,4.22,3.34,2,_t),e(0,3.66,.766,4.63,.56,1.28,Gn),i.text("BRYANT PARK HOTEL",0,3.682,1.427,4.078,.258,Fi),Rt(9,2.704,(c,l)=>{t(c,9.18,.234,.48,.21,.955,Vn,4,0,0,dt/4),e(c,9.62,.33,1.21,.272,.63,_t),e(c,9.284,.626,.44,.461,.121,Vn,0,dt*.25),l!==4&&M0(i,c,9.26,.743,.22,ar)})}),cr(i,23.5,30,9.875,_t,o);for(let[c,l,h,f,u,d]of[[23.5,30,9.99,15.17,1,0],[21.4,27.83,15.17,48.76,8,1.14],[20.51,24.8,48.76,69.77,5,1.74],[18.71,21.12,69.77,82.7,3,2.82],[15.68,17.64,82.7,91.3,2,2.34],[11.21,11.83,91.3,96.4,1,1.26]])ti(i,{w:c,d:l,y:h,t:f,n:u,m:n,cut:d,spacing:2.38,gl:.64,gh:.62,sp:s,pier:.352,edge:r,kind:4}),h<11||f>68?(cr(i,c,l,f,a,ar,d),bn(i,c,l,(x,m)=>{let p=Math.max(1,Math.round((x-.65)/2.38)),S=(x-.49)/p;Rt(p,S,(v,y)=>{e(v,f-.6,.218,S-.439,.798,.124,o),e(v,f-.63,.302,.478,.478,.127,_t,0,dt/4),(h>=69||y%2===0)&&e(v,f-.63,.411,.309,.309,.085,ar,0,dt/4),h>67&&(yt(R=>zt(i,v,f-.927,v+(S-.41)*.49*R,f-.27,.371,.08,Vn)),Fs(i,v-S*.5,h+.28,f-.22,.172,.168,.379,a))}),m<4&&Rt(p+1,S,(v,y)=>{let R=y===0||y===p,C=h>67?R?5.18:y%2?2.39:3.26:1.58;Bs(i,v,f-.32,.058,R?.772:.488,C,h>=48?o:Vn),R&&yt(E=>Bs(i,v+E*.416,f,.252,.217,C*.616,ar))})},d)):cr(i,c,l,f,s,r,d);In(i,6.89,7.41,96.4,100.52,a,.81),bn(i,6.89,7.41,(c,l)=>{l>3||Rt(5,c/5,h=>{Fs(i,h,96.67,99.3,.063,.621,.14,_t),Bs(i,h,99.05,.141,.639,2.44-Math.abs(h)*.164,ar)})},.81),t(0,101.64,0,.461,2.94,2.72,Vn,8)}function pv(i){let e=i.box,t="#e1dfd5",n="#49312b";In(i,29,59,0,5.53,as),Il(i,29,59,5.53,as,r=>r?0:6.79,_t);let s=(r,o,a,c,l,h)=>{i.group(0,0,a,0,()=>ti(i,{w:r,d:o,y:c,t:l,n:h,m:t,spacing:2.669,gl:.591,sp:n,edge:"#68554b",kind:2,alt:"#a14e32"}))};s(29,59,0,5.53,29.06,6),s(29,56,1.5,29.06,36.83,2),s(29,49,-2,36.83,52.15,4),s(29,46,-.5,52.15,106.76,14),s(29,38.5,3.25,106.76,129.99,6),s(28.72,30.43,1.11,129.99,141.72,3),In(i,21.83,20.17,141.72,144.46,n),e(0,144.63,0,22,.39,20.31,Xi),i.group(0,0,29.5,0,()=>{e(0,7.154,.226,13.68,14.269,.467,"#978773"),e(0,8.82,.481,10.65,10.16,.162,"#baac98"),e(0,11.785,.609,9.94,2.001,.153,"#927f66"),i.text("THE NEWS",0,11.793,.736,8.733,1.168,_t),Rt(23,.422,(r,o)=>{let a=1.197+Math.sin(o*1.79)*.9+Math.pow(1-Math.abs(r)/5,2)*2.033;e(r,6.65+a*.5,.636,.394,a,.205,"#978773"),o%3===0&&e(r,6.65+a,.636,.172,.717,.138,"#978773"),fn(3,c=>e(r,6.86+a*(c+1)*.172,.748,.221,.081,.05,af))});for(let r=0;r<2;r++)Rt(27,.352,(o,a)=>{let c=5.64+r*.554+Math.sin(a*6.91)*.153,l=.798-r*.071;i.cyl(o,c+.425,l,.149,.138,.153,"#c5b295",7,dt/2),e(o,c,l,.322,.54,.176,"#b7a188")});i.text("HE MADE SO MANY OF THEM",0,4.897,.675,7.8,.397,_t),Wr(i,0,.02,.541,10.36,3.838,4,_t),yt(r=>{e(5.82*r,6.665,.467,.906,13.287,.564,_t),e(r*5.82,6.961,.797,.609,12.382,.121,"neon#cfb683"),fn(23,o=>e(r*5.82,.5+o*.561,.876,.813,.085,.165,_t));for(let o=0;o<3;o++)e(r*(6.28+.187*o),6.91,.385,.083,13.813,.119,_t)})})}function mv(i){let e=i.box,t="#c5ad8d",n="#b3916f",s="#bb9f7b",r="#7a5734";In(i,38,60.2,0,5.13,Gn),Il(i,38,60.2,5.14,Gn,a=>a<2?5.32:0,_t,4.08),ti(i,{w:38,d:60.2,y:5.13,t:14.34,n:2,m:_i,spacing:3.89,sp:_t,pier:.42,gl:.736,gh:.737,kind:4,edge:_i}),ti(i,{w:38,d:60.2,y:14.34,t:18.97,n:1,m:s,spacing:3.89,sp:n,pier:.32,gl:.674,gh:.623,kind:4,edge:_i}),bn(i,38,60.2,(a,c)=>{let l=Math.ceil(a/1.68),h=a/l;e(0,5.31,.166,a,.957,.426,r),e(0,5.794,.247,a,.103,.423,Vn),e(0,4.865,.15,a,.193,.547,_t),e(0,14.28,.216,a,1.489,.481,n),Rt(l,h,(f,u)=>{let d=u%2?1:-1;e(f,5.33,.421,.47,.457,.134,_t,0,dt/4),e(f,14.223,.484,.842,.843,.19,s,0,dt/4),yt(g=>{zt(i,f,4.98,f+h*g*.48,5.622,.41,.083,Vn),zt(i,f,13.68,f+h*g*.489,14.472,.548,.127,Xi),zt(i,f,14.91,f+h*g*.485,14.421,.549,.125,_i)}),zt(i,f,13.94,f+d*.189,14.56,.654,.123,n),e(f,5.33,.536,.174,.171,.094,Vn,0,dt/4)}),c<=1&&(e(0,2.613,.212,10.73,5.217,.428,Gn),Wr(i,0,0,.512,8.73,3.49,3,_t),e(0,3.947,.529,9.6,.821,.195,as),i.text("CHANIN BUILDING",0,3.97,.643,7.219,.441,Vn),yt(f=>{for(let u=0;u<4;u++)Fs(i,(4.45+.202*u)*f,0,4.78,.671,.113,.217,_t);fn(6,u=>e(4.836*f,.584+u*.642,.827,.39,.387,.109,Vn,0,dt/4))}),e(0,4.596,1.143,10.81,.218,2.235,_t),e(0,4.538,2.273,10.64,.059,.127,ar))});let o={m:t,sp:n,pier:.248,spacing:2.656,gl:.611,edge:t};ti(i,{...o,w:31.2,d:53.7,y:18.97,t:63.86,n:13}),yt(a=>i.group(15.971,0,19.721*a,0,()=>{ti(i,{...o,w:6.05,d:15.88,y:18.969,t:54.25,n:10}),ti(i,{...o,w:5.26,d:14.01,y:54.25,t:62.97,n:3})}));for(let[a,c,l,h,f]of[[30.26,46.62,63.86,75.01,3],[28.47,41.36,75.01,85.33,3],[26.81,39.6,85.33,109.38,7],[23.2,35.84,109.38,183.16,22],[19.81,33.62,183.16,193.59,3]])ti(i,{...o,w:a,d:c,y:l,t:h,n:f}),bn(i,a,c,(u,d)=>{if(yt(g=>{let x=(u*.5-.541)*g;e(x,(h+l)*.5,.11,1.019,h-l,.541,s),e(x,(h+l)*.5,.421,.367,h-l,.173,_i),Bs(i,x,h-.92,.213,.913,2.57,t)}),h>=183){let g=Math.floor(u/2.36),x=(u-.55)/g;Rt(g,x,(m,p)=>{let S=3.88+(p%2===0?1.286:0),v=h-(h>190?3.331:4.669);e(m,v,.24,.75,S,.616,_i),e(m,v,.589,.183,S+.667,.265,s),yt(y=>Fs(i,m+y*.397,v-S*.47,v+S*.47,.47,.125,.49,n)),e(m,h-.636,.139,x*.63,.958,.293,_t),e(m,h-.636,.31,.385,.385,.109,s,0,dt/4)})}});In(i,18.6,30.9,193.59,196.84,n),bn(i,18.6,30.9,a=>{let c=Math.ceil(a/2.6);Rt(c,(a-.5)/c,l=>{e(l,195.67,0,1.22,4.35,1.18,t),e(l,195.99,.573,.62,4.304,.38,Xi)})}),i.cyl(0,201.857,0,.092,.267,10.286,Ye,8)}function of(i,e,t,n,s,r,o,a,c){let l=[[0,0],[o*s*.57,r*.46],[o*s*.05,r*.43],[o*s*.608,r]];for(let h=0;h<3;h++){let[f,u]=l[h],[d,g]=l[h+1];zt(i,e+f,t+u,e+d,t+g,n,c,a)}}function gv(i,e,t,n){let s=i.box;s(0,t*.5,.1,e,t,.202,"#573931"),s(0,t*.48,.251,e-.63,t-.65,.169,n?"warmglass":"darkglass"),n?(Wr(i,0,0,.467,e-1.271,3.54,3,Ye),s(0,3.856,.482,e-.316,.501,.219,Gn),i.text("570 LEXINGTON AVENUE",0,3.86,.617,e-1.11,.267,Fi)):(s(0,t*.64,.347,e-.62,.113,.117,_t),Rt(3,e/4,r=>s(r,t*.48,.344,.102,t-.65,.111,_t))),yt(r=>{for(let o=0;o<4;o++)s(r*(e*.5-.107-o*.115),t*.5,.247+o*.034,.083,t-.03,.244,_t);for(let o=0;o<4;o++)zt(i,0,t+2.112-o*.242,r*(e*.5-o*.22),t+.03-o*.202,.362+o*.036,.165,o===3?_t:"#ae7050");s(r*(e*.5-.122),t+.483,.295,.451,1.38,.331,"#af7354"),of(i,0,t-.419,.5,e*.32,1.394,r,Kt,.1)})}function xv(i){let e=i.box,t=i.cyl,n="#b37d5e",s="#8d5640",r="#ca8e5f",o="#976346",a="neon#ae7243";In(i,34,47,0,7.55,s,2.31),bn(i,34,47,(l,h)=>{if(h>3)return;let f=h===0?5:Math.round(l/5.834),u=l/f;Rt(f,u,(d,g)=>i.group(d,0,0,0,()=>gv(i,u-.294,6.38,h===0&&g===2)))},2.31);for(let[l,h,f,u,d,g]of[[34,47,7.55,47.34,11,2.31],[31.74,40.01,47.34,58.28,3,2.38],[30.71,34.39,58.28,69.11,3,2.46],[27.49,29.81,69.11,80.02,3,2.93],[24.61,26.9,80.02,91.05,3,3.29],[24.07,24.07,91.05,170.69,22,5.27],[23.96,23.96,170.69,181.11,3,5.27]])ti(i,{w:l,d:h,y:f,t:u,n:d,cut:g,m:n,sp:s,spacing:2.68,gl:.632,pier:.521,gh:.617,edge:r,kind:3}),bn(i,l,h,(x,m)=>{if(u<92&&m<4){let p=Math.floor(x/5.076);Rt(p,4.839,(S,v)=>{let y=1+5.48*(1-Math.abs(S)*2/x);Bs(i,S,u-.134,-.317,.786,y,r),yt(R=>zt(i,S,u-2,S+R*1.485,u-.35,.232,.116,o))})}yt(p=>Fs(i,p*(x*.5-.211),f,u,.136,.356,.387,o))},g);let c=2.31;t(14.69,26.036,21.19,c,c,41.728,n,28),i.group(14.69,0,21.19,dt/4,()=>{e(0,4.41,2.241,2.147,8.82,.901,s),e(0,3.97,2.727,1.81,7.805,.117,"#754035"),t(0,5.856,2.89,1.13,1.13,.378,Ye,36,dt/2),t(0,5.856,3.106,1.013,1.013,.088,Gn,36,dt/2),fn(12,l=>{let h=l*dt/6;e(.873*Math.sin(h),5.856+.873*Math.cos(h),3.193,.066,.164,.066,Fi,0,-h)}),zt(i,0,5.856,-.411,6.107,3.22,.083,Ye),zt(i,0,5.856,.625,6.221,3.219,.065,Fi),t(0,7.65,2.82,.618,.618,.293,Ii,24,dt/2),i.text("GE",0,7.65,2.989,.847,.487,Ye),yt(l=>of(i,l*.317,7.427,2.971,.93,2.065,l,Ye,.091));for(let l=0;l<4;l++)e(0,8.97+l*.198,2.572,2.175-l*.421,.206,.308,r);for(let l=0;l<10;l++){let h=10.914+l*3.616;for(let f=-2;f<=2;f++){let u=f*.263;e(Math.sin(u)*2.329,h,Math.cos(u)*2.329,.56,2.233,.097,Rl(f,l),u),e(Math.sin(u)*2.414,h,Math.cos(u)*2.414,.634,.068,.055,_t,u)}}}),In(i,17.04,17.04,181,186.71,o,4.79),bn(i,23.96,23.96,(l,h)=>{let f=h>3?3:5,u=(l-.34)/f;if(Rt(f,u,(d,g)=>{let x=Math.abs(d)<.68,m=x?194.24:191.737-Math.abs(d)*.29;e(d,177.406,.116,u*.569,5.71,.343,Gn),e(d,177.408,.351,.128,5.69,.216,r),yt(p=>{zt(i,d,181.193,d+p*u*.297,180.138,.371,.193,a),zt(i,d,183.967-Math.abs(d)*.419,d+p*u*.473,182.56-Math.abs(d)*.419,.44,.174,r),zt(i,d,183.21,d+p*u*.477,188.42,.345,.159,r)}),Bs(i,d,180.097,.155,x?1.18:.54,m-180.097,x?a:r),x||of(i,d,184.01,.543,1.53,4.564,g%2?1:-1,a,.144)}),yt(d=>{for(let g=0;g<3;g++)zt(i,0,182.979+g*.315,d*l*.442,178.53+g*.315,.61,.206,g===2?a:r);Bs(i,d*(l*.5-.275),179.33,.124,.641,h>3?10.66:13.27,a)}),h<4)for(let d=-2;d<=2;d++)i.beam([d*.472,185.54,.751],[d*1.55,187.44+Math.abs(d)*.671,1.251],.173,.276,ar)},5.27),In(i,10.86,10.86,186.7,192.37,s,3.21),bn(i,10.86,10.86,l=>{Bs(i,0,191.61,0,.754,4.39,a),yt(h=>of(i,0,187.01,.207,l*.731,6.034,h,ar,.176))},3.21)}var lf={3:{w:61,d:110,h:127,year:1932,architect:"Edward Durell Stone and the Associated Architects",focus:[29.2,7.35,53.7],source:"https://www.rockefellercenter.com/magazine/arts-culture/radio-city-music-hall/",detail:"Three projecting blades frame the theater. Follow the blue tubes around the corner, where the cursive Music Hall lettering hangs over the entrance."},4:{w:61,d:163,h:259,year:1933,architect:"Associated Architects, led by Raymond Hood",focus:[0,8.6,81.51],source:"https://www.rockefellercenter.com/leasing/30-rockefeller-plaza/",detail:"The narrow end of the tower faces Rockefeller Plaza. Look around the side to see the long limestone slab step back toward the observation decks."},9:{w:30,d:65,h:212,year:1931,architect:"Shreve, Lamb & Harmon",focus:[6,6,32.52],source:"https://hdc.org/buildings/500-fifth-avenue-building/",detail:"The Fifth Avenue wall steps back sooner than the longer fa\xE7ade on 42nd Street. Edward Amateis designed the sculpted relief above the entrance."},10:{w:60,d:59,h:146,year:1930,architect:"Sugarman & Berger",focus:[0,136,12.2],source:"https://newyorkerhotel.com/history/",detail:"The deep light courts divide the hotel into stepped wings. The rooftop letters are about 21 feet tall."},19:{w:124,d:73,h:23,year:1941,architect:"Alfred Morton Githens and Francis Keally",focus:[0,9.5,30.2],source:"https://www.bklynlibrary.org/locations/central/history",detail:"The two wings open like the pages of a book. Fifteen gold figures from American literature decorate the grille inside the curved entrance."},20:{w:102,d:102,h:48,year:1934,architect:"Max Hausle and Joseph H. Freedlander",focus:[0,10.4,50.9],source:"https://www.nyc.gov/site/dcas/business/dcasmanagedbuildings/bronx-mario-merola-building.page",detail:"Dedicated in 1934, the courthouse has a monumental portico below narrow bands of windows. Its copper and nickel panels sit between limestone piers."}},Zn=Math.PI,Pt=Zn/2,pt=[-1,1],Qe="#d6cab5",un="#dfceb0",ot="#a69f92",kn="#eee5d2",Jt="#242930",Qo="#111519",Ps="#7d5835",Bn="#c6a364",$o="#c4c7c3",An="#655c55",hr="#beab95",yd="neon#ffc276",zr="neon#ffeeb9",b0="neon#ff2716",A0="neon#096dfe",Md="neon#c48836",dn=(i,e)=>{for(let t=0;t<i;t++)e(t)},ze=(i,e,t)=>dn(i,n=>t((n-.5*(i-1))*e,n));function T0(i,e){let{w:t,d:n,h:s}=lf[i],r=n/2,o=t/2,a=e.box,c=e.group,l=e.cyl,h=e.beam,f=e.text,u=12094*i,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,g=(T=.25)=>d()<T?d()<.66?"warmglass":"lightglass":d()<.33?"glass":"darkglass";function x(T,_,A,w,B){for(let L of pt)c(T,0,_+L*w/2,L===1?0:Zn,()=>B(A,L)),c(T+L*A/2,0,_,Pt*L,()=>B(w,L*2))}function m(T,_,A,w,B,L,H=Qe){a(T,(B+L)/2,_,A,L-B,w,H),a(T,L+.02,_,A+.28,.24,w+.28,ot),a(T,L+.158,_,A-.34,.045,w-.34,"roof")}function p(T,_,A,w,B,L=.61,H=.24,W=Qe,j=!1){let oe=(A-_)/w,Y=(T-.8)/B;ze(B,Y,(J,Q)=>{a(J,(_+A)*.5,.046,Y*L+.16,A-_,.15,Jt),a(J-Y*(L*.5)-.11,(_+A)*.5,.124,.115,A-_,.22,W),L>.67&&a(J+Y*L*.5+.12,(_+A)*.5,.138,.11,A-_,.216,W),dn(w,ie=>{let ae=_+(ie+.51)*oe;a(J,ae,.131,Y*L,oe*.626,.034,g(H)),j&&(a(J,ae,.169,Y*L,.078,.08,Jt),a(J,ae-oe*.324,.182,Y*L+.15,.116,.211,ot))})})}function S(T,_,A,w,B,L,H,W,j,oe,Y,J){m(T,_,A,w,B,L,oe),x(T,_,A,w,(Q,ie)=>{if(J==="north"&&ie===2){ze(3,Q/4,ae=>a(ae,(B+L)*.5,.04,1.18,L-B,.1,Qo));return}p(Q,B+.15,L-.84,H,Math.max(2,Math.floor(Q/W)),j,Y,oe)})}function v(T,_,A,w,B,L){c(T,_,A,0,()=>{a(0,B/2,.006,w,B,.096,Qo),ze(L,w/L,H=>{a(H,B/2,.081,w/L-.126,B-.172,.07,"warmglass"),a(H,B*.5,.135,.068,B,.082,"bronze"),a(H,1.08,.145,w/L-.08,.062,.072,Bn),a(H,2.37,.144,w/L,.123,.102,Ps),a(H,.14,.162,w/L-.05,.26,.09,"bronze");for(let W of pt)a(H+W*.145,1.13,.196,.036,.67,.052,"gold")})})}function y(T,_,A,w,B){c(T,_,A,0,()=>{v(0,0,0,w,4.22,B),a(0,4.32,1.31,w+.7,.41,2.88,"bronze"),a(0,4.48,1.33,w+.8,.113,2.94,Bn),ze(B*3,w/(B*3),L=>l(L,4.1,1.85,.123,.123,.077,zr,8));for(let L of pt)h([L*w*.45,4.55,2.49],[L*w*.45,6.34,.15],.055,.055,$o)})}function R(T,_,A,w=0,B=0,L=Math.floor(T/4.12)){let H=T/L;ze(L,H,W=>{Math.abs(W-B)<w+H*.33||(a(W,(_+A)/2,.082,H-.48,A-_,.177,Qo),a(W,(_+A)/2,.177,H-.65,A-_-.32,.035,g(.55)),a(W,(_+A)/2,.206,.069,A-_,.073,"bronze"),a(W,A-.94,.21,H-.47,.077,.087,"bronze"),a(W,_,.157,H-.33,.125,.29,ot))})}function C(T,_,A,w=1){a(T,_+.74*w,A,3.68*w,1.5*w,2.68*w,"roof");for(let B of pt)l(T+B*.91*w,_+1.62*w,A,.72*w,.72*w,.25*w,Jt,14),ze(7,.166*w,L=>a(T+B*.91*w+L,_+1.77*w,A,.05*w,.066*w,1.05*w,$o))}function E(T,_,A,w,B){a(T,_,A,w,B,.682,Qe),ze(4,w/4.65,L=>a(T+L,_,A+.366,.058,B,.077,kn)),a(T,_+B/2,A,w+.22,.284,.84,un)}function F(T,_,A,w,B,L){c(T,_,A,0,()=>{let H=(W,j)=>[W*w,j*w,0];l(0,.368*w,0,.084*w,.084*w,w*.081,B,10,Pt),a(0,.158*w,0,.213*w,.258*w,.091*w,B,0,(L%3-1)*.13),a(0,-.04*w,.001,.175*w,.207*w,.076*w,B);for(let W of pt){let j=(L+W+4)%3;h(H(.086*W,.221),H(.183*W,j===1?.312:.082),.059*w,.08*w,B),h(H(.183*W,j===1?.312:.082),H(.2*W,j===1?.46:j===2?.221:-.04),.047*w,.073*w,B),h(H(.046*W,-.096),H((.047+.037*j)*W,-.459),.078*w,.074*w,B),a(.112*w*W,-.472*w,0,.113*w,.036*w,.075*w,B)}})}function b(T,_,A){for(let w=1;w<T.length;w++)h(T[w-1],T[w],_,_,A)}function M(){m(0,0,t,n,0,33.52,Qe),S(-.18,29.8,54.8,43.2,33.58,99,17,3.03,.58,Qe,.34),S(.08,29.2,48.9,37.3,99,119.3,5,3.11,.58,Qe,.33),S(-1.64,26.85,36.44,26.5,119.3,126.85,2,3.11,.58,Qe,.19),dn(6,Q=>C((Q%3-1)*8.8,33.71,-34.44+12.8*Math.floor(Q/3),1.53)),c(0,0,r,0,()=>{a(0,1,0,t,2,.21,ot),p(t,8.82,32.96,6,17,.51,.25,Qe,!0),a(0,7,.21,t,.73,.52,Qe),v(11.22,0,.048,35.6,4.5,16),c(-20.41,0,0,0,()=>R(19.7,.31,5.68)),ze(9,4.39,(Q,ie)=>{let ae=10.38+Q;a(ae,2.823,.338,.807,5.646,.86,ot),a(ae,.438,.461,.88,.873,.867,An),a(ae,5.442,.391,.956,.33,.944,Qe),ie%2&&a(ae,4.894,.837,.261,.49,.12,yd)}),a(2.15,1.75,1,4.26,3.5,2.05,Ps),a(2.15,2.12,2.065,4.03,1.62,.072,"warmglass"),ze(4,.93,Q=>a(2.15+Q,2.12,2.11,.076,1.76,.085,Bn)),a(2.15,3.68,1.11,4.52,.52,2.36,Jt),f("BOX OFFICE",2.15,3.682,2.311,3.15,.272,zr),a(30.21,2.866,.475,.79,5.708,.633,Qe)});for(let Q of pt)c(Q*o,0,0,Q*Pt,()=>{a(0,.75,.066,n,1.5,.17,ot),a(0,5.773,.081,n,.185,.246,un),a(0,32.983,.063,n,.34,.223,kn),Q===1&&(v(-40.68,.03,.074,27.47,4.42,12),ze(7,4.03,ie=>a(ie-40.12,2.89,.45,.71,5.78,.84,ot)),ze(3,10,(ie,ae)=>{let ye=-34+ie;l(ye,19.1,.194,3.72,3.72,.307,Jt,12,Pt,0,Zn/12),l(ye,19.1,.356,3.46,3.46,.061,Bn,12,Pt,0,Zn/12),l(ye,19.1,.402,3.27,3.27,.066,"#364459",12,Pt,0,Zn/12),F(ye,19.12,.566,4.42,kn,ae);for(let _e of pt)h([ye+_e*1.08,17.3,.508],[ye+_e*2.36,20.28,.508],.276,.164,Bn)})),c(37,0,0,0,()=>p(33,6.7,32.724,6,8,.556,.17,ot)),ze(8,4.29,ie=>a(ie+1,14.53,.151,.214,27.58,.421,un)),dn(4,ie=>{let ae=5.1+ie*6.19;a(.82,ae,.99,15,.31,2.02,ot),a(.82,ae+1.27,1.94,15,.078,.082,An),ze(31,.479,ye=>a(ye+.82,ae+.65,1.95,.052,1.3,.055,An));for(let ye of pt)h([-5.46,ae+6.15,.96+ye*.76],[6.57,ae,.96+ye*.76],.282,.078,An)})});c(0,0,-r,Zn,()=>p(60.4,5.44,32.72,6,15,.43,.081,ot));let T="neon#0a58ff",_="neon#ff4020",A="neon#ffb02c",w="#999a99",B="#34496a",L=[27,51.5],H=7.82,W=H*Pt;function j(Q,ie,ae=0){let ye=Math.max(0,Math.min(Pt,Q/H)),_e=H+ae;return[L[0]+Math.sin(ye)*_e+Math.min(Q,0),ie,L[1]+Math.cos(ye)*_e-Math.max(Q-W,0)]}function oe(Q,ie,ae){let ye=(ie-Q)/ae;dn(ae,_e=>{let G=Q+(_e+.5)*ye,re=Math.min(Pt,Math.max(0,G/H)),[le,,ce]=j(G,0,-.004);c(le,0,ce,re,()=>{let se=ae===1?ye:2*H*Math.tan(.5*ye/H)+.019;a(0,7.16,-.162,se,3.16,.325,w),a(0,7.598,.002,se,1.788,.049,B);for(let xe of[5.744,6.662,8.561]){a(0,xe,.049,se,.342,.102,B);for(let de of[-1,0,1])a(0,xe+.129*de,.138,se+.009,.054,.087,T)}})})}oe(-35.54,0,1),oe(0,W,36),oe(W,W+31.17,1),c(9.29,0,r,0,()=>{a(0,5.696,2,35.72,.326,4.19,Ps),ze(40,.88,Q=>ze(5,.808,ie=>a(Q,5.518,ie+2,.767,.065,.666,"neon#e6bc90")))}),c(o,0,35.95,Pt,()=>{a(0,5.696,2.08,31.29,.326,4.231,Ps),ze(35,.884,Q=>ze(5,.8,ie=>a(Q,5.518,ie+2.08,.754,.065,.656,"neon#e6bc90")))}),dn(18,Q=>{let ie=(Q+.5)*Pt/18;c(27,0,51.5,ie,()=>{a(0,5.694,3.904,.69,.324,7.79,Ps),ze(5,.787,ae=>a(0,5.518,ae+5.779,.384,.065,.666,"neon#e6bc90"))})});function Y(Q,ie,ae){c(Q,0,ie,ae,()=>{a(0,21.79,0,1.1,26.03,3.85,An),a(0,21.79,1.95,1.218,26.05,.27,w);for(let ye of pt)a(.48*ye,21.79,2.096,.082,25.95,.033,A0),c(.594*ye,0,0,Pt*ye,()=>{a(0,21.79,0,3.92,26.15,.11,w);for(let G of pt)for(let re of[0,1])a(G*(1.68+.139*re),21.78,.124,.053,26.03,.073,T);let _e="RADIOCITY";dn(9,G=>{let re=33.34-G*2.032-(G>=5?1.017:0);f(_e[G],0,re,.223,1.69,1.656,_),f(_e[G],0,re-.069,.147,1.83,1.806,Ps)}),f("MUSIC",0,13.52,.178,2.625,.771,A),f("HALL",0,12.48,.178,2.234,.763,A)});l(0,34.829,-.035,2.03,2.03,1.35,w,28,0,Pt),l(0,34.859,.094,1.979,1.979,1.384,A0,28,0,Pt),l(0,34.858,.094,1.854,1.854,1.396,w,28,0,Pt)})}Y(-7.716,57.054,0),Y(27.259,56.901,0),Y(32.254,20.838,Pt);function J(Q){let ie=Q.map(([_e,G])=>new k(_e,G,0)),ye=new Fo(ie,!1,"catmullrom",.41).getPoints(ie.length*3);for(let[_e,G,re]of[[.121,.155,Ps],[.234,.077,A]]){let le=ye.map(({x:ce,y:se})=>j(ce*1.24+.816,6.926+se*.968,_e));b(le,G,re)}}J([[-.04,.75],[0,1.1],[.19,1.31],[.46,1.29],[.42,.06],[.56,.92],[.8,1.39],[1.023,1.31],[.961,.064],[1.102,.968],[1.312,1.39],[1.521,1.318],[1.457,.244],[1.579,.04],[1.863,.286],[1.935,.817],[1.887,.151],[2.041,.018],[2.299,.14],[2.465,.8],[2.459,.209],[2.58,.102],[2.855,.361],[3.19,.867],[3.067,.921],[3.02,.821],[3.342,.241],[3.173,.054],[2.981,.203],[3.192,.036],[3.566,.153],[3.766,.828],[3.719,.193],[3.88,.04],[4.101,.221],[4.46,.788],[4.702,.692],[4.656,.534],[4.519,.768],[4.177,.689],[4.062,.339],[4.163,.073],[4.47,.046],[4.819,.212]]),J([[3.83,1.102],[3.861,1.196]]),J([[5.648,1.251],[5.826,1.15],[5.945,.142],[5.753,.025],[5.466,.227],[5.49,.416],[5.703,.595],[6.302,.597],[6.594,.784],[6.862,1.2],[6.678,1.322],[6.484,1.132],[6.424,.227],[6.28,.05],[6.113,.206],[6.295,.608],[6.768,.616],[7.087,.779],[7.26,.68],[7.076,.783],[6.847,.638],[6.754,.271],[6.856,.063],[7.073,.041],[7.321,.698],[7.274,.191],[7.418,.064],[7.824,.469],[8.027,1.178],[7.934,1.372],[7.751,1.156],[7.694,.417],[7.847,.053],[8.126,.156],[8.467,.669],[8.582,1.238],[8.457,1.378],[8.292,1.131],[8.3,.26],[8.43,.049],[8.722,.238]]);for(let[Q,ie]of[[-8.121,0],[W+8.15,Pt]]){let[ae,ye,_e]=j(Q,7.657,.213);c(ae,ye,_e,ie,()=>{ze(10,1.594,(G,re)=>{let le="RADIO CITY"[re];le!==" "&&f(le,G,0,0,1.131,1.355,_)})})}for(let[Q,ie]of[[-25.58,19.08],[W+23.71,14.96]]){let[ae,ye,_e]=j(Q,7.637,.151);c(ae,ye,_e,Q>0?Pt:0,()=>{a(0,0,0,ie,1.633,.13,Qo),f("MUSIC HALL",0,0,.113,ie-.88,1.201,A)})}for(let[Q,ie]of[[-24.525,21.346],[W+23.55,15.013]]){let[ae,ye,_e]=j(Q,6.201,.132);c(ae,ye,_e,Q>0?Pt:0,()=>{a(0,0,0,ie,.565,.124,Qo),f("RADIO CITY MUSIC HALL",0,0,.101,ie*.734,.354,zr)})}}function I(){m(0,0,t,n,0,36.44,Qe),c(0,0,r,0,()=>{a(0,.633,.064,t,1.266,.137,"#5c5752"),a(0,5.666,.189,60.9,.106,.406,ot);for(let T of pt){c(T*22.52,0,0,0,()=>{R(15.71,.684,5.48,0,0,4),p(15.71,5.751,13.24,2,6,.64,.72,Qe,!0)}),a(T*7.41,6.072,.09,4.46,12.17,.244,Jt),v(T*7.41,0,.249,4.214,4.647,2),a(T*7.41,6.495,.233,4.077,3.322,.172,"lightglass"),a(T*7.41,10.061,.238,4.011,3.41,.116,Bn),F(T*7.41,10.05,.426,2.67,ot,T);for(let _ of[5.106,10.132,12.756])E(_*T,6.51,.462,1.092,13.02);for(let _ of[5.19,10.126])a(_*T,4.746,.871,.53,4.471,.382,Ps),ze(3,.128,A=>a(_*T+A,4.751,1.091,.081,4.077,.171,zr))}p(60.44,13.43,35.81,6,23,.558,.44,Qe),a(0,6.622,.115,9.334,13.34,.292,Jt),v(0,0,.286,9.133,4.68,4),a(0,7.977,.266,8.778,6.247,.206,"lightglass"),ze(19,.447,T=>a(T,7.655,.445,.022,5.656,.084,$o)),ze(9,.507,T=>a(0,T+7.059,.438,8.995,.026,.046,$o)),a(0,12.052,.469,9.251,2.52,.188,Qe);for(let T of pt)dn(6,_=>h([T*.654,12.415-_*.185,.69],[T*(3.28+.084*_),12.221-_*.111,.631],.151,.199,Bn)),h([.37*T,11.529,.761],[1.957*T,10.746,.958],.512,.471,un),h([1.957*T,10.746,.958],[2.52*T,9.657,.989],.443,.398,un),a(2.51*T,9.667,.992,.391,.496,.317,Qe),h([T*2.53,9.641,.986],[T*3.99,7.632,.855],.073,.084,"gold");a(0,11.361,.761,1.722,1.656,.477,ot),e.ball(.087,11.552,1.131,.588,.758,.388,un),ze(9,.126,(T,_)=>h([T,11.227,1.412],[T*.657-.165,9.811+.059*Math.abs(_-4),1.106],.115,.175,kn)),a(0,11.452,1.543,.133,.285,.135,un),a(0,5.138,.494,9.393,.548,.209,ot),f("ROCKEFELLER PLAZA",0,5.132,.631,7.53,.306,kn),a(0,4.76,.783,9.661,.124,1.75,Bn)}),c(0,0,-r,Zn,()=>{R(60,.5,5.32,4.91),y(0,0,.201,9,3),p(60,6.014,35.48,8,22,.58,.35)});for(let T of pt)c(T*o,0,0,T*Pt,()=>{R(162,.461,5.311,5),y(0,0,.276,9.601,4);for(let _ of[-1,1])c(_*51.5,0,0,0,()=>p(58,6.1,35.42,8,21,.58,.41));ze(15,2.92,_=>a(_,20.18,.118,.224,27.78,.376,kn))});S(0,-67,56.3,28.7,36.5,62.3,7,3,.56,Qe,.32),S(0,-67.47,45.27,20.55,62.33,68.65,1,3,.56,Qe,.11);for(let[T,_,A,w,B,L]of[[36.5,124.48,42.21,100.12,30.44,23],[124.48,156.52,37.76,97.43,30.656,8],[156.52,189.74,34.13,95.37,29.323,9],[189.74,228.36,30.92,90.88,28.58,10],[228.36,239.56,24.3,79.68,26.85,3],[239.56,249.54,18.77,66.4,24.5,2],[249.54,255.86,10.57,54.76,23.7,1]])S(0,B,A,w,T,_,L,2.79,.585,Qe,.371);for(let T of pt){for(let _ of pt)a(T*20.974,80.48,30.44+_*49.961,1.233,87.86,1.078,kn),a(T*18.658,140.48,30.656+_*48.472,1.082,32.11,1.14,kn);c(T*15.49,0,31,Pt*T,()=>{ze(16,2.39,A=>a(A,230.762,.76,.14,6.091,.19,An)),a(0,228.665,.819,40,.22,1.72,Jt),a(0,231.265,.869,39.22,.227,.408,An),f("COMCAST",0,231.42,1.331,33.516,3.65,"neon#e6e4dd");let _=["#ffbc17","#f66a31","#c83a51","#9b4980","#2595dc","#3aab58"];dn(6,A=>{let w=(A-2.5)*.528;h([Math.sin(w)*.628,234.1,1.451],[Math.sin(w)*3,234.1+2.527*Math.cos(w),1.451],.916,.291,"neon"+_[A])})})}dn(3,T=>C(0,256.1,10+T*11,.74)),e.ball(0,257.097,39.4,1.63,1.797,1.63,kn),ze(5,4.17,T=>C(T,69,-69,.707))}function D(){m(0,0,30,65,0,16.5,Qe);for(let _ of pt)c(15*_,0,0,_*Pt,()=>{_===-1?(R(64,.311,5.226,1.87),p(64,5.617,15.989,3,18,.761,.283,Qe,!0),ze(17,3.55,A=>{a(A,5.37,.217,.796,10.735,.69,Qe);for(let w of pt)h([A,9.767,.594],[A+w*.351,10.316,.594],.148,.106,Bn)})):ze(3,14.4,A=>a(A,8.31,.104,1.494,16.205,.225,An))});c(0,0,r,0,()=>{a(0,.482,.022,29.854,.963,.1,An),c(-6.659,0,0,0,()=>{R(16.481,.546,5.481,0,0,4),p(16.371,5.763,15.552,3,5,.747,.183,Qe,!0)}),c(12.9,0,0,0,()=>{R(3.89,.541,5.481,0,0,1),p(3.736,5.763,15.552,3,1,.792,.178,Qe,!0)}),c(6,0,0,0,()=>{a(0,5.362,.154,7.599,10.73,.32,An),v(0,0,.312,6.522,4.321,3);for(let _ of pt)E(3.935*_,5.983,.358,1.223,11.964),a(3.357*_,5.305,.665,.166,10.391,.166,"bronze"),a(3.354*_,4.417,.894,.116,3.932,.144,yd);a(0,4.944,.324,6.67,1.163,.121,"bronze"),f("500",0,4.891,.437,1.931,.713,"gold"),a(0,8.18,.367,6.467,5.153,.271,ot),F(-.801,8.207,.634,3.344,Bn,2);for(let _=0;_<5;_++)a(1.036,6.77+_*.524,.665,1.498-.178*_,.536,.245,Qe);h([-1.83,6.493,.739],[-1.935,10.085,.739],.073,.069,"gold"),c(0,0,.173,0,()=>p(7.331,11.043,15.642,1,3,.656,.166))}),ze(5,3.195,_=>{a(_-6.659,5.567,.242,2.445,.861,.223,"#729690");for(let A of pt)h([_-6.659,5.214,.404],[_-6.659+A*.964,5.851,.404],.112,.127,Bn)})});let T=16.5;for(let[_,A,w,B,L]of[[64.43,-15,32.5,-32.5,13],[78.6,-15,29.71,-25.79,4],[82.11,-15,26.32,-21.94,1],[89.55,-12.5,26.32,-19.4,2],[100.12,-12.5,22.116,-18.9,3],[122.15,-9.7,22.116,-15.221,6],[180.76,-7.842,22.116,-9.884,16],[191.581,-6.354,20.663,-6.146,3],[202.35,-5.59,18.541,-5.68,3],[208.74,-4.02,16.85,-3.8,2]])S((A+14.94)*.5,(w+B)*.5,14.94-A,w-B,T,_,L,3.145,.652,hr,.33,"north"),T=_;m(5.32,5.9,13.65,16.57,208.68,211.82,ot),ze(8,1.701,_=>a(5.32+_,210.096,14.259,.995,2.187,.16,An))}function P(){m(0,0,t,n,0,14.72,Qe),x(0,0,t,n,(_,A)=>{a(0,.51,.04,_,1.011,.188,An);let w=A===-1||A===1||A===-2;if(R(_,.359,4.51,w?6.112:0),w){y(0,0,.214,11.875,4),a(0,10.316,.294,3.106,10.83,.57,Jt),f("THE NEW YORKER",0,4.416,3.036,10.248,.533,zr),ze(9,1.067,(B,L)=>f("NEWYORKER"[8-L],0,10.254+B,.653,1.314,.908,b0));for(let B of pt)a(B*1.4,10.252,.642,.094,10.614,.075,yd),E(B*5.746,6.646,.324,1.106,13.29)}for(let B of pt)c(B*(_/4+1.023),0,0,0,()=>p(_/2-3.123,5.291,14.093,3,8,.611,.66,Qe,!0))});let T=[[14.72,63.44,60,59,14,12.544],[63.44,80.06,55.19,53.39,5,12.193],[80.06,96.54,50.65,46.33,5,11.531],[96.54,109.58,45.6,40.37,4,11.2],[109.58,119.83,41.55,32.23,3,10.845],[119.83,132.192,38.852,22.532,4,0]];for(let[_,A,w,B,L,H]of T){if(!H){S(0,0,w,B,_,A,L,3.258,.506,hr,.333);continue}let W=(w-6.45)/2;m(0,-H/2,w,B-H,_,A,hr),c(0,0,-B/2,Zn,()=>p(w,_+.131,A-.86,L,Math.floor(w/3.07),.476,.33,hr)),c(0,0,B/2-H,0,()=>p(6.45,_+.121,A-.617,L,2,.49,.21,hr));for(let j of pt){let oe=j*(w-W)/2;m(oe,(B-H)/2,W,H,_,A,hr),c(oe,0,B/2,0,()=>{let Y=Math.round(W/3.35);p(W,_+.14,A-.923,L,Y,.491,.331,hr),ze(Y,W/Y,J=>{a(J,A-.597,.146,W/Y-.18,.911,.238,un),a(J,A-.565,.31,.558,.558,.178,Qe,0,Zn/4)})}),c(j*3.263,0,(B-H)/2,-Pt*j,()=>p(H,_+.214,A-.814,L,3,.42,.127,ot)),c(j*w/2,0,0,j*Pt,()=>p(B,_+.15,A-.764,L,Math.round(B/3.38),.488,.323,hr))}}m(0,0,28.541,15.641,132.113,136.287,ot);for(let _ of pt)c(0,0,_*12.034,_===1?0:Zn,()=>{ze(21,1.946,(A,w)=>{a(A,135.918,-.79,.13,7.711,.156,Jt),w%2||h([A,138.74,-.681],[A,132.12,-6.376],.134,.13,Jt)});for(let A of[133.37,136.121,138.81])a(0,A,-.526,39.264,.15,.154,Jt);ze(10,3.936,(A,w)=>{let B="NEW YORKER"[w];B!==" "&&(f(B,A,136.217,-.239,3.398,6.452,Jt),f(B,A,136.217,.063,3.128,6.232,"neon#ff1816"))})});l(.664,141,0,.08,.146,10,An,12),l(.664,145.876,0,.163,.163,.203,b0,8),ze(3,6.81,_=>C(_,136.549,0,.919))}function O(){m(0,5.62,32.02,47.96,0,22.73,Qe),m(0,-25.381,47.81,21.918,0,17.82,ot);for(let _ of pt){let A=_*Zn*.222;c(_*16,0,32.514,A,()=>{let B=59.66,L=25.614;m(_*B/2,-L/2-.01,B,L,0,19.735,ot),a(_*B/2,10.824,.11,B,17.614,.323,Qe),a(_*B/2,1.476,.063,B,2.91,.736,An),a(_*B/2,19.114,.272,B,.224,.33,kn),dn(9,H=>{let W=_*(4.41+H*6.276);a(W,10.12,.311,3.112,13.142,.198,An),ze(3,4.31,j=>{a(W,10.11+j,.429,2.682,3.008,.117,"darkglass"),a(W,10.11+j,.51,2.617,.086,.09,Jt),a(W,8.041+j,.44,2.652,.881,.087,"bronze")}),a(W,3.51,.48,3.374,.164,.792,Qe)}),c(_*B/2,0,-L,Zn,()=>p(B,3.193,17.438,4,11,.525,.187,ot,!0)),c(_*B,0,-L/2,Pt*_,()=>p(L,2.84,17.951,4,5,.618,.34,Qe,!0)),ze(4,9.147,H=>C(_*30+H,19.91,-11.39,.776))});let w=50.86;dn(21,B=>{let L=(.102+(B+.5)*.01043)*_;c(Math.sin(L)*w,0,29.947+(1-Math.cos(L))*w,-L,()=>{a(0,11.39,-2.196,.606,22.77,4.39,Qe),a(0,1.687,-.06,.551,3.373,.327,ot),a(0,22.703,.046,.548,.208,.246,kn),a(0,22.294,.017,.548,.134,.15,un),a(0,3.28,.139,.548,.17,.244,An)})}),c(_*10.31,0,29.947+1.315,-_*.205,()=>{dn(5,B=>ze(20,.453,(L,H)=>a(L,3.667+.197*B,.11,.14+d()*.285,.065,.024,ot)))})}c(0,0,-36.45,Zn,()=>p(47.16,3.788,16.499,3,12,.609,.219,ot,!0)),c(0,0,29.947,0,()=>{a(0,20.278,-.166,10.848,4.921,.752,Qe),a(0,22.709,.09,10.66,.204,.271,kn),a(0,22.294,.076,10.66,.14,.19,un),f("BROOKLYN PUBLIC LIBRARY",0,18.64,.272,10.152,.593,"#605040"),a(0,10.029,-.322,10.773,15.893,.218,"#181d23"),a(0,17.712,.244,10.426,.323,1.453,ot),ze(5,1.893,_=>l(_,17.532,.332,.117,.107,.055,zr,10)),v(0,2.164,-.182,6.989,2.892,3),ze(3,2.103,(_,A)=>{a(_,10.94,-.177,1.918,11.427,.12,"darkglass"),dn(5,w=>{let B=5.865+w*1.571;a(_,B,-.045,1.883,1.515,.138,Ps),a(_,B,.044,1.715,1.384,.061,"#181d23"),ze(11,.151,L=>a(L+_,B,.098,.037,1.317,.066,An)),a(_,B-.693,.147,1.723,.062,.101,Bn),F(_,B,.236,1.036,Md,w*3+A);for(let L of pt)h([_+L*.52,B-.315,.202],[_+L*.602,B+.374,.202],.053,.063,"gold")});for(let w of[13.21,14.748,16.877])a(_,w,.032,1.82,.193,.288,"bronze")}),ze(4,2.103,(_,A)=>{a(_,11.295,.091,.223,12.881,.438,Qo);for(let w of pt)a(_+.086*w,11.387,.328,.047,12.325,.052,Bn);if(A===1||A===2){for(let w of[.184,.313,.422])a(_,14.646,.358,.085,w*2,.086,Md,0,w*6);l(_,14.646,.391,.216,.216,.116,Md,8,Pt)}});for(let _ of pt){let A=_*4.228;l(A,9.825,.383,.926,.926,15.241,ot,36);for(let w of[2.328,17.323])l(A,w,.383,.986,.986,.286,Bn,36);dn(5,w=>{let B=3.826+w*2.885;c(A,0,.396,_*(w%2?.302:-.204),()=>{F(0,B,.991,1.994,"gold",w),ze(7,.388,(L,H)=>c(0,0,0,L,()=>{a(0,B-1.281,.946,.243,.049,.036,Bn),(H===1||H===5)&&a(0,B,.942,.115,1.932,.056,Bn,0,.138*(w%2?1:-1))}))})})}}),a(0,1.029,31.376,30.454,2.058,4.961,ot),dn(13,_=>{let A=(_+1)*.167,w=37.858-_*.411-(_>4?.591:0);a(0,.5*A,(w+29.1)*.5,30.314,A,w-29.1,Qe),a(0,A-.042,w,30.498,.078,.138,kn)});for(let _ of pt){a(_*15.728,1.363,34.855,1.756,2.742,6.719,ot),a(_*15.728,2.812,34.855,1.881,.189,6.811,Qe);for(let w of[8.31,13.77])h([_*w,1.114,37.708],[_*w,3.097,32.366],.076,.076,$o),dn(3,B=>l(_*w,1.569-B*.471,32.366+B*2.661,.039,.039,3.111-.955*B,$o,10));let A=_*15.72;l(A,5.514,35.661,.088,.133,5.275,Jt,14),a(A,7.98,35.661,1.613,.173,.154,Jt);for(let w of pt)l(A+w*.621,8.525,35.661,.157,.135,1.126,zr,9),l(A+w*.621,9.165,35.661,.03,.247,.19,Jt,9)}}function N(){m(0,0,88,88,0,45.31,Qe),m(0,0,49.24,52.44,45.31,47.82,ot),ze(5,8,T=>C(T,45.54,-32,.777)),x(0,0,88,88,T=>{a(0,2.166,.143,T,4.332,.761,ot),ze(8,.489,_=>a(0,_+2.117,.559,T,.064,.12,An)),a(0,4.291,.508,T+.295,.241,.367,un),a(0,11.587,.253,T,3.304,.492,ot);for(let _ of[9.943,13.175,41.396,43.549,44.516])a(0,_,.141,T+.166,.225,.647,kn);ze(13,6.167,(_,A)=>{a(_,27.239,.087,2.35,27.9,.232,Jt),dn(9,w=>{let B=14.631+w*3.106;a(_,B,.251,2.143,1.777,.148,g(.32)),a(_,B,.312,.057,1.849,.151,Jt),a(_,B,.372,2.287,.061,.095,Jt),w<8&&(a(_,B+1.519,.282,2.157,1.179,.159,"gold"),a(_,B+1.519,.409,.592,.592,.141,Bn,0,Zn/4))}),a(_,6.847,.327,2.142,4.848,.348,g(.33)),a(_,6.847,.56,2.196,1.026,.189,"gold"),a(_,11.5,.491,1.881,1.666,.16,"darkglass"),a(_,11.5,.627,1.959,.112,.108,Jt)}),ze(12,6.167,_=>{a(_,11.621,.542,3.247,1.783,.23,un);for(let A of pt)a(_+A*.79,11.622,.711,.901,.901,.111,Qe,0,Zn/4)}),ze(31,2.772,(_,A)=>{a(_,42.491,.172,2.63,1.821,.367,ot),a(_,42.491,.417,1.613,1.28,.22,un,0,(A%2?1:-1)*.154),h([_-.866,41.729,.569],[_+.927,43.268,.566],.239,.113,Qe)}),v(0,4.337,.779,24.134,5.171,8),a(0,15.626,2.758,29.457,4.724,5.675,Qe),a(0,13.328,2.786,29.783,.357,5.87,un),a(0,17.829,2.786,29.753,.435,5.953,kn);for(let _ of pt)a(10.748*_,15.887,5.644,6.38,3.461,.457,ot),ze(3,1.784,(A,w)=>F(10.748*_+A,15.918,5.929,2.771,un,w));f("BRONX COUNTY",0,15.975,5.636,12.019,.663,ot),f("COURT HOUSE",0,14.913,5.637,10.559,.628,ot),ze(6,5.41,_=>{l(_,8.873,4.263,.919,1.081,9.075,Qe,16),l(_,4.514,4.263,1.183,1.297,.427,un,16),l(_,12.993,4.263,1.211,1.093,.444,kn,16),ze(8,.311,A=>h([_+Math.sin(A)*1.058,4.902,4.263+Math.cos(A)*1.058],[_+Math.sin(A)*.913,12.78,4.263+Math.cos(A)*.913],.077,.082,un))}),dn(23,_=>{let A=7.063-_*.263,w=.189*(_+1);a(0,w*.5,A/2,30.862,w,A,ot),a(0,w-.038,A,30.97,.069,.127,un)});for(let _ of pt){let A=18.125*_;a(A,2.411,3.651,4.093,4.822,5.936,ot),a(A,4.863,3.651,4.297,.269,6.152,Qe),a(A,6.518,3.651,3.643,3.078,2.784,un);for(let w of pt)F(A+.841*w,6.61,5.139,2.912,Qe,w)}})}({3:M,4:I,9:D,10:P,19:O,20:N})[i]()}var Yr=i=>"https://s-media.nyc.gov/agencies/lpc/lp/"+i+".pdf",R0={11:{w:75.3,h:290.2,d:39.4,year:1932,architect:"Clinton & Russell, Holton & George",focus:[20.54,4.35,20.67],source:Yr(2441),detail:"Look between the doors for a sculpted miniature of 70 Pine itself. Above the observation floor, a glass lantern carries a stainless steel spire."},12:{w:46.3,h:282.55,d:60.1,year:1930,architect:"H. Craig Severance, Yasuo Matsui and Shreve & Lamb",focus:[0,5.8,30.8],source:"https://hdc.org/buildings/manhattan-company-building/",detail:"The pale masonry rises in steps above Wall Street. Follow the piers to the steep green pyramid above the Manhattan Company\u2019s former offices."},13:{w:58.4,h:225.9,d:49.2,year:1931,architect:"Cross & Cross",focus:[0,6,25.4],source:Yr(1941),detail:"The round arch on Exchange Place bears a row of carved coins. Look up for the enormous sculpted heads at the nineteenth floor."},14:{w:62,h:167,d:73,year:1932,architect:"Ralph Walker, Voorhees, Gmelin & Walker",focus:[0,6,37.23],source:Yr(1747),detail:"In the 1930\u201332 expansion, Walker wrapped an existing telephone exchange in folded brick piers. Two modern communications masts stand above the pale parapets."},15:{w:64,h:151.8,d:76.2,year:1926,architect:"Ralph Walker, McKenzie, Voorhees & Gmelin",focus:[0,5.28,39.05],source:Yr(1745),detail:"The New York Telephone Company commissioned this early Deco tower. Its West Street entrance has a tall ornamental grille, and open arches line Vesey Street."},16:{w:31.1,h:199.3,d:54.6,year:1931,architect:"Ralph Walker, Voorhees, Gmelin & Walker",focus:[0,6.1,28.23],source:Yr(2029),detail:"The Irving Trust tower\u2019s limestone folds like fabric. The pointed, faceted shapes are repeated above the entrance and in the windows of the crown."},17:{w:61.1,h:105.5,d:60,year:1931,architect:"Margon & Holder with Emery Roth",focus:[0,4.4,30.8],source:Yr(1521),detail:"The bronze entrance is divided into three angular portals. Across Central Park, the Eldorado is recognizable by the fins on its two rocket-shaped pinnacles."},18:{w:61,h:105.5,d:66,year:1931,architect:"Irwin S. Chanin",focus:[0,3,33.86],source:Yr(1518),detail:"Chanin called the wraparound corner windows solaria. Horizontal bands of glass meet tall vertical ribs that rise into a pair of sculpted towers."}},{cos:Si,sin:bi,PI:Qt,round:Bl,sqrt:vv,abs:Fl,max:I0,min:w0}=Math,jt="#c4c7c3",sn="#292a2b",yi="#91999f",je="bronze",Kn="gold",ta="#181d23",Ne="#dbcaaa",Pl="#785049",at="#c3b69d",Jn="#ab8059",Mi="#a69783",cf="#867464",Vt="#ebdfc9",It="#bd986d",B0="neon#ffdca0",uf="neon#eadfc1",hf="neon#c99145",Tn="neon#907451";function st(i,e){for(let t=0;t<i;t++)e(t)}function Ct(i){i(-1),i(1)}function nt(i,e,t){st(i,n=>t((n-(i-1)/2)*e,n))}function Fn(i,e,t,n){st(4,s=>{let r=Qt*s/2,o=(s%2?e:t)/2;i.group(o*bi(r),0,o*Si(r),r,()=>n(s%2?t:e,s))})}function ls(i,e,t,n,s,r,o=16){i.cyl(e,t,n,s,s,.077,r,o,Qt/2)}function fr(i,e,t,n,s,r,o,a){let c=[[-s/2,0],[0,r/2],[s/2,0],[0,-r/2]];st(4,l=>{let[h,f]=c[l],[u,d]=c[(l+1)%4];i.beam([e+h,t+f,n],[e+u,t+d,n],o,o,a)})}function Pi(i,e,t,n,s,r,o,a){nt(r,s/r,c=>Ct(l=>i.beam([e+c+l*(s/r)*.5,t-o/2,n],[e+c,t+o/2,n],.075,.094,a)))}function _v(i,e,t,n,s,r,o,a=1){if(!o&&a===1){i.box(0,n+s/2,0,e,s,t,r);return}let c=e/2,l=t/2,h=I0(o,.001),f=[[c-h,l],[-c+h,l],[-c,l-h],[-c,-l+h],[-c+h,-l],[c-h,-l],[c,-l+h],[c,l-h]],u=[],d=(x,m=0)=>{let[p,S]=f[x%8],v=m?a:1;return[p*v,n+s*m,S*v]};st(8,x=>{let m=d(x,1),p=d(x+1,1),S=d(x),v=d(x+1);u.push(...S,...m,...p,...S,...p,...v,0,n+s,0,...p,...m,0,n,0,...S,...v)});let g=new xt;g.setAttribute("position",new ht(u,3)),g.computeVertexNormals(),i.mesh(g,r),g.dispose()}function pn(i,e,t,n,s,r,o=0,a=1){_v(i,e,t,n,s,r,o,a)}function bd(i,e,t,n,s,r=10,o=yi){let a=i.box;for(let c of[.15,.86])a(e,t+c,n,s,.065,.066,o);nt(r+1,s/r,c=>a(e+c,t+.45,n,.053,.905,.058,o))}function Sd(i,e,t,n,s,r){i.box(e,t,n+.43,s,.18,1,r),bd(i,e,t,n+.91,s,8),Ct(o=>i.group(e+o*s/2,t,n+.5,Qt/2,()=>bd(i,0,0,0,.87,2)))}function ea(i,e,t,n,s,r,o,a,c){if(s<=0||r<=0||e<=0)return;let l=i.box,h=n-t,f=(t+n)/2,u=h/s,d=a.edge??w0(.54,e*.05),g=(e-2*d)/r,x=w0(2.4,g*(a.ratio||.63)),m=u*(a.rise||.605),p=a.fin||o,S=a.span||o;nt(r,g,(v,y)=>{l(v,f,.039,g*.99,h-.05,.094,S),st(s,R=>{let C=t+u*(R+.505),E=(y*19+R*29+c*13+Bl(t)*71+(y+3)*(R+4)%13)%37,F=E<3?"warmglass":E>29?"lightglass":E>10?"glass":"darkglass";l(v,C,.121,x,m,.09,F),a.split&&l(v,C,.187,.064,m,.041,sn)})}),nt(r+1,g,(v,y)=>{let R=y===r||y===0,C=R||a.stride&&y%a.stride===0,E=g-x,b=v+(R?(y===0?-1:1)*(d/2-E*.25):0),M=R?d+E*.5:E;if(l(b,f,.118,M,h+.008,.35,p),a.fold?Ct(I=>l(b+I*M*.21,f,.316,M*.55,h,.176,p,I*.529)):C&&l(b,f,.31,M*.595,h+.03,.217,a.accent||p),a.tip){let I=a.tip*(C?1:.579);l(b,n+I/2-.078,.155,M,I+.16,.56,p),l(b,n+I+.035,.154,M+.09,.132,.646,a.accent||p)}}),st(s,v=>{let y=t+u*(v+.505);l(0,y+.036,.182,e,.083,.057,a.sash||sn),l(0,y-m*.5,.167,e,.087,.167,a.sill||p),a.bands&&l(0,y-m*.5-.27,.113,e,.12,.098,a.bands)}),l(0,n-.135,.21,e+.054,.254,.491,a.cap||p),a.rail&&bd(i,0,n,0,e,r)}function it(i,e,t,n,s,r,o,a,c,l={}){let h=l.cut||0;pn(i,e,t,n,s-n,c,h),pn(i,e-.69,t-.69,s,.037,"roof",h),Fn(i,e,t,(f,u)=>{l.skip?.includes(u)||ea(i,f-2*h,n,s,r,u%2?a:o,c,l,u)}),h>0&&st(4,f=>{let u=(f+.5)*Qt/2,d=h*vv(2);i.group(Math.sign(bi(u))*(e-h)/2,0,Math.sign(Si(u))*(t-h)/2,u,()=>{d>2.25?ea(i,d,n,s,r,Bl(d/2.65),c,{...l,edge:.18},f):i.box(0,(n+s)/2,.043,d,s-n,.18,l.fin||c)})})}function Zi(i,e,t,n,s,r,o,a=je){let c=i.box;c(e,t+r*.5,n-.04,s+.12,r+.07,.18,sn),nt(o,s/o,(l,h)=>{let f=s/o,u=e+l+(h%2?-1:1)*(f/2-.174);c(e+l,t+r*.5,n+.092,f-.078,r-.104,.135,a),c(e+l,t+r*.545,n+.175,f-.218,r*.782,.059,"warmglass"),c(e+l,t+.174,n+.207,f-.167,.204,.052,a),c(u,t+1.18,n+.321,.04,.74,.052,jt);for(let d of[.814,1.554])c(u,t+d,n+.27,.063,.057,.156,a)})}function Xr(i,e,t,n,s,r=je){let o=i.box;o(e,t,n,.59,s+.22,.297,r),o(e,t,n+.19,.304,s,.152,B0);for(let a of[-1,0,1])o(e+a*.183,t,n+.29,.042,s+.025,.064,r);for(let a of[-.5,-.35,.35,.5])o(e,t+a*s,n+.219,.48,.047,.215,r)}function mn(i,e,t,n,s,r,o=4,a=je){let c=i.box;c(e,t+r/2,n,s,r,.192,a),c(e,t+r/2,n+.093,s-.2,r-.174,.11,"glass"),nt(o-1,s/o,l=>c(e+l,t+r/2,n+.166,.078,r,.098,a));for(let l of[.37,.72])c(e,t+r*l,n+.162,s,.086,.089,a);c(e,t,n+.102,s+.22,.155,.29,a)}function F0(i,e,t,n,s,r,o,a,c=0){let l=i.box;l(0,n/2,0,e,n,t,o),l(0,.547,0,e+.256,1.097,t+.253,a),Fn(i,e,t,(h,f)=>{let u=f%2?r:s,d=h/u;nt(u,d,(g,x)=>{f===0&&Fl(g)<c||(mn(i,g,1.19,.122,d*.72,n-2.17,d>4?4:2,sn),l(g,n-.57,.173,d*.8,.416,.44,at),l(g-d/2+.163,n/2,.22,.331,n,.46,o))}),l(0,n-.101,.165,h+.32,.24,.37,a)})}function Td(i,e,t,n,s,r){ls(i,e,t,n,s,sn,14),st(12,o=>{let a=o*Qt/6;i.box(e+bi(a)*s*.53,t+Si(a)*s*.53,n+.064,.092*s,s*.87,.094,r,0,-a)}),ls(i,e,t,n+.113,s*.29,r,12)}function yv(i,e,t){let n=i.box;n(e,7.95,t+.081,8.298,15.901,.48,Ne),n(e,7.83,t+.39,7.712,15.66,.219,sn);for(let r of[-1,1]){let o=e+1.88*r;st(4,a=>n(e+r*(3.53+.22*a),7.53-a*.34,t+.502+.11*a,.28,15.08-.68*a,.56,Ne)),st(4,a=>n(o,15.46-a*.23,t+.621+.063*a,3.77,.188,.25,a%2?jt:at)),st(4,a=>mn(i,o,4.67+a*2.576,t+.45,3.17,2.388,3,yi)),Zi(i,o,.45,t+.507,3.22,2.764,3,jt),n(o,3.841,t+.665,3.212,1.04,.177,sn),nt(5,.627,a=>Td(i,o+a,3.861,t+.81,.312,jt)),Xr(i,e+3.546*r,3.06,t+1.023,1.94,jt),st(7,a=>fr(i,e+3.907*r,4.86+1.14*a,t+1.053,.314,.89,.05,jt))}st(3,r=>n(e,.082+r*.15,t+1.089-r*.142,7.421,.157,1.843-r*.339,Mi)),n(e,7.7,t+.58,.676,15.397,.67,at),n(e,1.04,t+1.036,1.093,1.221,.507,Pl),n(e,1.712,t+1.117,1.24,.168,.62,Vt);let s=1.831;for(let[r,o,a]of[[1.076,.46,9],[.941,.24,9],[.843,.26,9],[.703,.23,7],[.613,.27,7],[.523,1.26,7],[.39,.279,5],[.31,.211,5],[.215,.243,3],[.161,.28,3]]){let c=t+1.122+r*.287;n(e,s+o/2,t+1.096,r,o,r*.593+.062,Ne),nt(a,r/a,l=>n(e+l,s+o/2,c+.038,.03,o,.046,Vt)),st(Bl(o/.068),l=>n(e,s+.026+l*.069,c+.014,r-.011,.023,.018,cf)),s+=o}i.cyl(e,s+.206,t+1.147,.009,.064,.436,jt,8),i.text("70",e,1.072,t+1.302,.511,.31,jt)}function Mv(i){let e=i.box,t=75.3,n=39.4;e(0,8.1,0,t,16.2,n,Ne),e(0,2.36,0,t+.18,4.72,n+.18,Pl),e(0,.374,0,t+.26,.753,n+.27,ta),Fn(i,t,n,(r,o)=>{let a=[11,5,12,5][o],c=r/a;nt(a,c,(l,h)=>{if(o===0&&h===8||o===2&&h===2){yv(i,l,0);return}let f=o===0&&h===1||o===2&&h===10||o===1&&h===2,u=c*.776;f?(Zi(i,l,.043,.185,u,3,4,jt),Pi(i,l,3.65,.35,u,6,1.08,jt)):mn(i,l,1.067,.195,u,3.087,3,yi),mn(i,l,4.66,.108,u,3.21,3,yi),e(l,8.51,.175,u,1.097,.25,yi),Pi(i,l,8.51,.352,u,5,.809,jt);for(let d=0;d<2;d++)mn(i,l,9.31+d*3.479,.108,u,2.799,3,yi);o===0?nt(3,u/3,d=>Td(i,l+d,12.341,.286,.316,at)):e(l,12.347,.18,u,.445,.28,at),e(l-c/2+.24,8.09,.23,.56,16.18,.505,at)})});let s=16.2;for(let[r,o,a,c,l,h]of[[75.3,39.4,6,30,15,Jn],[70.9,38.4,2,28,15,Jn],[65,37.6,3,26,14,It],[59,35.4,3,24,14,It],[53.2,33.4,3,21,13,It],[46.9,32.4,3,19,12,It],[41.2,30.4,3,17,12,It],[35.7,27.9,3,15,11,at],[30.8,24.6,24,13,10,at],[26.7,22.3,3,11,9,Ne],[23.1,19.8,2,9,8,Ne],[19.3,16.7,2,7,6,Ne],[15.7,14.1,2,6,5,Ne],[12.7,11.5,1,5,4,Vt]]){let f=s+a*3.653;it(i,r,o,s,f,a,c,l,h,{cut:s>190?1.38:.65,stride:3,fin:h,span:s>196?It:Mi,cap:Ne,ratio:.599,rail:s<110||s>196,tip:s>196?.85:0}),s>196&&Fn(i,r,o,u=>Ct(d=>e((u/2-2.435)*d,(s+f)*.5,.499,.169,f-s,.193,Tn))),s=f}it(i,10.7,9.81,s,249.41,2,4,4,Ne,{cut:1.147,tip:1.1,fin:Tn,cap:Tn}),pn(i,10.6,10,249.41,2.97,Ne,1.511,.786),st(4,r=>{let o=7.37-1.11*r,a=252.38+r*2.05;pn(i,o,o,a,2.05,"neon#f4d9a2",o*.208),pn(i,o+.04,o+.04,a+1.91,.14,jt,o*.208),Fn(i,o,o,c=>nt(5,o*.142,l=>e(l,a+1,.033,.089,2,.08,jt)))}),i.cyl(0,266,0,1.086,2.062,10.894,jt,12),i.cyl(0,280.721,0,.161,1.091,18.55,"neon#b7b7b5",12),st(8,r=>{let o=r*Qt/4;i.beam([1.947*bi(o),260.51,1.947*Si(o)],[.201*bi(o),286.89,.201*Si(o)],.14,.14,uf)}),i.cyl(0,290.022,0,.128,.133,.348,"redneon",8)}function P0(i,e){switch(i){case 11:return Mv(e);case 12:return wv(e);case 13:return Cv(e);case 14:return Ev(e);case 15:return Rv(e);case 16:return Iv(e);case 17:return Av(e);case 18:return Tv(e);default:throw new Error("No city model for "+i)}}function Sv(i,e){let t=i.box;t(e,4.896,.271,3.243,9.792,.366,Ne),t(e,3.542,.489,2.984,7.084,.114,sn),Zi(i,e,.052,.594,2.461,2.742,2,je),st(4,n=>{let s=1.166+.126*n,r=.788+n*.081,o=3.339+n*.092;Ct(a=>{t(e+a*s,o*.5,r,.161,o,.162,n%2?je:Kn),i.beam([e+a*s,o,r],[e+a*.588,o+.736,r],.175,.174,n%2?je:Kn)}),t(e,o+.737,r,1.303,.161,.175,n%2?je:Kn)}),Pi(i,e,3.18,.739,2.211,6,.49,je),Ct(n=>{let s=e+n*.673;t(s,5.653,.577,1.276,2.506,.23,je),t(s,5.652,.711,1.131,2.301,.049,sn),fr(i,s,5.664,.77,1.08,2.199,.069,je),fr(i,s,5.664,.772,.73,1.789,.044,Kn),Td(i,s,5.655,.829,.324,je);for(let r of[-1,1])t(s,5.668+r*1.073,.777,.241,.242,.096,Kn,0,Qt/4);t(s,8.279,.566,1.147,1.984,.182,"darkglass"),t(s,8.279,.681,.085,1.995,.064,je),t(s,8.319,.68,1.23,.082,.076,je)})}function bv(i){let e=i.box;it(i,12.3,12.6,88.08,91.72,1,4,4,Ne,{cut:1.22,fin:It,cap:Tn,rail:!0}),pn(i,10.6,10.6,91.72,3.219,It,2.077,.883),pn(i,8.44,8.44,94.94,3.81,Ne,1.742,.67),pn(i,5.5,5.5,98.74,3.71,Tn,1.143,.56),pn(i,3.01,3.01,102.45,2.066,"neon#c19b63",.729,.441),pn(i,1.303,1.303,104.516,.984,uf,.243,.193),st(4,t=>i.group(0,0,0,t*Qt/2,()=>{e(0,94.317,4.585,3.41,4.763,1.322,cf),nt(5,.622,n=>e(n,94.28,5.268,.334,4.414,.146,hf));for(let n of[-1,1])e(n*3.26,94.25,3.556,1.478,5.374,1.553,It),st(3,s=>e(n*(3.031+s*.298),94.193,4.362,.167,4.913,.113,Tn)),e(n*2.82,96.507,3.37,1.278,2.325,1.421,Ne),fr(i,n*2.788,96.669,4.086,.77,1.47,.088,Jn);st(5,n=>{let s=11.41-1.629*n,r=2.155+n*.803;e(0,91.86+s*.5,r,.932,s,.967,n===4?Tn:Ne),e(0,91.86+s*.5,r+.408,.411,s*.973,.274,n===4?hf:Tn)})}))}function Av(i){let e=i.box,t=61.1,n=60;e(0,5.082,0,t,10.164,n,Ne),e(0,27.092,0,t,33.856,n,It),e(0,.473,0,t+.326,.944,n+.351,Mi),Fn(i,t,n,(s,r)=>{r!==0&&(ea(i,s,1.095,10.165,3,21,Ne,{stride:3,fin:Ne,span:at,split:!0},r),ea(i,s,10.165,44.02,11,23,It,{edge:.721,span:Jn,fin:It,split:!0,stride:3},r),r===2&&nt(3,4.45,o=>{e(o,2.35,.417,4.42,4.7,.28,at),mn(i,o,.102,.62,3.738,3.844,7,sn)}))}),i.group(0,0,30,0,()=>{let s=-30.55;for(let[r,o]of[2,3,2,3,2,6,2,3,2,3,2].entries()){let a=r<3||r>7,c=[0,2,8,10].includes(r)?.47:.075,l=o*1.67+1,h=s+l/2;s+=l;let f=[1,4,6,9].includes(r);i.group(h,0,c,0,()=>{r===5?(nt(3,3.524,d=>Sv(i,d)),nt(4,3.524,d=>{e(d,4.84,.523,.44,9.68,.75,Ne),e(d,5.69,.982,.139,6.243,.24,at),Xr(i,d,3.468,1.025,1.622)})):(e(0,5.037,-.15,l,10.078,.355,Ne),ea(i,l,.891,10.079,3,o,Ne,{fin:Ne,span:at,edge:.429,split:!0,ratio:.698},0),nt(o,(l-.858)/o,d=>{e(d,1.407,.27,1.223,.094,.084,sn),nt(6,.197,g=>e(d+g,1.345,.237,.045,.93,.08,sn))})),Pi(i,0,9.739,.535,l,o*2,.514,Mi),e(0,10.111,.344,l,.166,.619,Vt);let u=a?50.17:44.02;e(0,(10.165+u)*.5,-.247,l,u-10.165,.523,f?Jn:It),ea(i,l,10.165,u,a?13:11,o,It,{edge:.399,split:!0,span:f?"#8e5c3e":It,fin:f?Jn:It,ratio:.705,bands:f?It:null},0),f&&Pi(i,0,u-.527,.489,l,o*2,.706,at),[0,2,8,10].includes(r)&&Sd(i,0,44.215,.472,l*.765,Ne),r===5&&Ct(d=>Sd(i,d*.859,37.861,.328,1.61,Ne))})}e(0,3.644,2.291,3.524,.549,4.252,"#183831"),e(0,3.416,2.331,3.566,.065,4.245,Kn),i.text("300",0,3.725,4.426,.654,.204,Kn),i.text("EL DORADO",0,3.528,4.426,1.598,.129,Kn),Ct(r=>i.cyl(1.647*r,1.73,4.206,.049,.068,3.46,je,10))}),it(i,60.979,51.98,44.02,50.17,2,23,20,It,{stride:3,rail:!0}),Ct(s=>i.group(s*23.2,0,26.588,0,()=>{it(i,14.7,6.824,44.02,50.17,2,6,2,It,{skip:[0,2]})})),i.group(0,0,2.1,0,()=>it(i,57.6,46.55,50.17,53.252,1,22,18,It,{rail:!0,stride:3})),Ct(s=>i.group(s*21.4,0,17.5,0,()=>{it(i,15.72,16.245,53.252,88.08,11,6,6,It,{span:Jn,fin:It,accent:Ne,ratio:.599,bands:It,stride:5,split:!0,rail:!0}),Fn(i,15.72,16.245,r=>{Ct(o=>{Sd(i,o*1.206,78.776,.375,1.932,Ne),Pi(i,o*1.206,87.587,.419,2.2,3,.58,Ne)}),nt(4,(r-1.08)/6,o=>e(o,69.88,.201,1.955,.651,.088,Jn))}),bv(i)}))}function C0(i,e,t,n,s,r,o,a,c){let l=i.box,h=(o-r)/a;Ct(f=>i.group(n+f*e/2,0,s+t/2,0,()=>{for(let u=0;u<2;u++)i.group(0,0,0,u*f*Qt/2,()=>{let d=u?3.746:6.212,g=(u?f:-f)*d/2;l(g,(r+o)/2,.623,d,o-r,.381,c),st(a,x=>{let m=r+h*(x+.5);l(g,m,.861,d+.073,h*.649,.128,"darkglass");for(let p of[-.171,.171])l(g,m+h*p,.954,d,.071,.054,sn);l(g,m-h*.39,.904,d,.075,.179,It)}),nt(u?4:8,d/(u?4:8),x=>l(g+x,(r+o)/2,.953,.085,o-r,.111,sn))})}))}function Tv(i){let e=i.box,t=61,n=66,s="#d6cfc1",r="#d9b783";it(i,t,n,0,10.749,3,22,20,s,{span:s,fin:s,stride:3,split:!0,ratio:.661}),e(0,.41,0,t+.96,.82,n+1.012,Pl),Fn(i,t,n,(o,a)=>{if(a!==2){e(0,2.975,.516,8.447,5.95,.716,Pl),e(0,2.469,.874,7.535,4.938,.315,ta);for(let c of[-2.216,0,2.216])Zi(i,c,.044,.975,2.077,3.047,2,je);mn(i,0,3.173,1.001,6.584,1.408,11,je);for(let c of[0,1,2])e(0,5.123+c*.192,.94,7.823+c*.182,.051,.122,sn);Ct(c=>Xr(i,c*3.853,2.871,.999,2.84,jt))}}),i.group(0,0,33,0,()=>{e(0,3.526,2.8,5.25,.639,4.831,"#27352f"),e(0,3.247,2.81,5.29,.069,4.844,Kn),i.text("THE MAJESTIC",0,3.555,5.232,3.345,.266,Kn),Ct(o=>i.cyl(o*2.519,1.61,5.01,.051,.058,3.22,je,10))}),it(i,t,n,10.749,44.192,10,25,22,r,{fin:r,span:Jn,stride:3,bands:It,split:!0,ratio:.692}),C0(i,t,n,0,0,10.749,44.192,10,r),it(i,59.8,62,44.192,50.88,2,24,21,r,{rail:!0,span:Jn}),it(i,57,58,50.88,57.569,2,22,18,r,{rail:!0,span:Jn}),it(i,54,48,57.569,64.258,2,20,16,r,{rail:!0,span:Jn}),e(0,65.72,11.429,13,3.023,6.1,"lightglass"),Ct(o=>e(0,67.66,11.429+o*1.509,13,.15,3.186,"lightglass",0,0,o*.291)),nt(14,.986,o=>e(o,65.911,14.55,.102,3.179,.171,je)),Ct(o=>i.group(o*17.91,0,11.381,0,()=>{it(i,17.28,24.4,64.258,100.999,11,8,9,r,{stride:3,bands:It,span:Jn,ratio:.657,rail:!0}),C0(i,17.28,24.4,0,0,64.258,100.999,11,r),e(0,102.128,5.082,13.891,2.588,13.341,s),it(i,11.55,12.29,101.08,104.13,1,5,5,s,{fin:s,span:Ne,cap:Tn}),nt(6,1.478,(a,c)=>{e(a,84.872,12.921,.722,40.612,.841,r),e(a,103.72,12.933,1.132,3.368,.861,s),e(a,104.198,13.421,.604,1.541,.116,at),e(a,104.198,13.509,.189,1.541,.121,Tn)}),nt(5,2.133,a=>{e(a,83.846,-12.931,1.638,38.887,1.68,s),st(12,c=>{let l=c*Qt/22;e(a,101.054+3.976*Si(l),-9.938-3.976*bi(l),1.577,.762,.778,s,0,0,-l)})})}))}function wv(i){let e=i.box,t=46.3,n=60.1,s="#46776e";F0(i,t,n,10.5,9,11,Ne,ta,7.4),i.group(0,0,n/2,0,()=>{e(0,5,.282,15.73,10,.188,at);for(let o of[-4.76,0,4.76])mn(i,o,3.302,.391,4.087,5.577,4,je),Zi(i,o,.092,.481,4.071,3.2,4,je);e(0,4.289,1.141,15.027,.487,1.9,ta),e(0,4.107,1.21,15.223,.06,1.961,je),i.text("40 WALL STREET",0,4.344,2.108,6.674,.307,Kn),nt(4,4.764,o=>{e(o,5.141,.646,.546,10.281,.741,Vt),Xr(i,o,2.613,1.15,1.869)}),nt(9,4.989,o=>{mn(i,o,11.523,.271,3.765,10.941,4,sn),e(o,17.341,.614,3.857,.648,.348,Ne),Pi(i,o,17.333,.893,3.516,7,.458,je)}),nt(10,4.989,o=>{e(o,16.169,.507,1.077,12.197,.914,Ne),nt(5,.171,a=>e(o+a,16.243,.994,.07,10.711,.149,at));for(let a of[10.874,22.081])e(o,a,.668,1.312,.607,1.212,Vt)})}),it(i,t,n,10.5,23.225,3,18,21,Ne,{skip:[0],stride:3,rail:!0});let r=23.225;for(let[o,a,c,l]of[[8,t,59,12],[7,43.19,55,11],[7,40.26,52,10],[7,36.49,46,9]]){let h=o*3.742;i.group(0,0,-l/2,0,()=>it(i,a,c-l,r,r+h,o,Bl(a/2.49),Bl((c-l)/2.49),Ne,{span:Mi,stride:3,cap:Vt})),Ct(f=>i.group(f*(a*.356),0,(c-l)/2,0,()=>{it(i,a*.288,l,r,r+h,o,5,4,Ne,{skip:[2],span:Mi,cap:Vt,stride:3})})),r+=h}it(i,32.2,33.7,r,226.865,25,13,13,Ne,{span:Mi,stride:3,ratio:.662,cut:1.38}),it(i,32.2,33.7,226.865,234.48,2,13,13,Ne,{fin:Vt,span:It,tip:1.964,stride:3,cut:1.38,cap:Tn}),Fn(i,32.2,33.7,o=>nt(11,(o-3)/11,a=>{e(a,229.449,.57,.397,8.064,.478,at),e(a,232.938,.842,.184,3.285,.097,hf)})),pn(i,31.75,33.05,234.48,3.053,s,2.803,.85),pn(i,27,28.09,237.527,30.474,s,2.41,.218),st(7,o=>{let a=1-o*.11169;pn(i,27.281*a,28.29*a,237.59+4.353*o,.192,"#2e554e",2.41*a),Fn(i,27*a,28.09*a,c=>nt(7,2.878*a,(l,h)=>{o>4&&h%2===0||e(l,1.562+237.59+4.353*o,-.571,I0(.49,1.526*a),1.125,.159,"darkglass",0,0,-.346)}))}),st(4,o=>i.group(0,0,0,o*Qt/2,()=>{let a=o%2?13.57:14.136;nt(11,2.18,c=>i.beam([c,237.53,a],[c*.218,268.14,a*.218],.145,.15,"#82a899"))})),i.cyl(0,269.158,0,2.184,3.427,2.354,s,8),i.cyl(0,272.293,0,.791,2.132,3.932,Tn,8),i.ball(0,274.76,0,.866,.864,.868,uf),i.cyl(0,278.997,0,.071,.163,7.106,jt,10)}function Ad(i,e,t,n,s,r,o,a=22){let c=i.box;st(a,l=>{let h=Qt*(l+.5)/a;c(e+s*Si(h),t+s*bi(h),n,s*Qt/a*1.071,r,.726,o,0,h+Qt/2)})}function E0(i,e,t,n){let s=i.box;s(e,t,n,1.49,3.491,1.093,Ne),s(e,t+.684,n+.625,1.884,1.258,.741,at),s(e,t-.299,n+.673,1.269,1.666,.64,Ne),s(e,t-.265,n+1.013,.333,.874,.5,Vt),s(e,t-.836,n+1.018,.809,.152,.248,cf),Ct(r=>{s(e+r*.426,t+.147,n+.998,.403,.166,.147,cf),s(e+r*.436,t+.371,n+1.096,.853,.206,.256,Vt,0,r*.169)}),nt(7,.245,r=>s(e+r,t+1.121,n+1.029,.175,.813,.24,Vt))}function Cv(i){let e=i.box,t=58.4,n=49.2;pn(i,t,n,0,13.4,at,4.55),pn(i,t+.33,n+.33,0,1.021,Mi,4.67),Fn(i,t,n,(s,r)=>{nt(r%2?7:9,(s-9.45)/(r%2?7:9),(o,a)=>{r===0&&Fl(o)<7.47||(mn(i,o,1.741,.183,4.416,8.959,4,yi),e(o,11.352,.216,4.763,1.088,.626,Ne),ls(i,o,11.349,.57,.642,Vt),ls(i,o,11.349,.623,.462,at),e(o,1.431,.437,4.543,.323,.651,Ne))})}),st(4,s=>{let r=s*Qt/2+Qt*.25;i.group(Math.sign(bi(r))*(t-4.55)/2,0,Math.sign(Si(r))*(n-4.55)/2,r,()=>{mn(i,0,3.349,.193,5.26,7.713,6,yi),Zi(i,0,.056,.271,5.357,3.31,4,jt),nt(4,1.366,o=>fr(i,o,4.711,.53,1.141,2.113,.096,je))})}),i.group(0,0,24.6,0,()=>{e(0,6.68,.343,13.89,13.344,.595,at),mn(i,0,1.044,.641,8.726,6.115,8,yi),ls(i,0,7.13,.821,4.519,sn,36),Ad(i,0,7.13,.881,4.86,.847,Ne),Ad(i,0,7.13,.881,4.32,.196,jt),st(12,s=>{let r=s*Qt/11,o=Si(r),a=bi(r);i.beam([0,7.13,.942],[4.227*o,7.13+4.227*a,.942],.105,.121,yi)}),st(11,s=>{let r=Qt*(.5+s)/11,o=4.9*Si(r),a=7.13+4.9*bi(r);ls(i,o,a,1.253,.571,at,24),ls(i,o,a,1.301,.498,Vt,24),ls(i,o,a,1.354,.413,at),fr(i,o,a,1.42,.513,.639,.086,Ne)}),st(5,s=>e(0,.093+s*.167,1.553-s*.152,9.221,.172,1.886-.303*s,Mi)),Zi(i,0,.858,.734,8.207,3.018,6,jt),Ct(s=>{e(s*4.931,3.568,.936,.762,7.141,.671,Ne),e(s*5.86,4.31,.91,1.24,1.833,.35,sn),i.text("20",s*5.86,4.304,1.107,.813,.546,uf)})}),it(i,58.4,49.2,13.4,65.11,14,18,15,Ne,{cut:4.55,stride:3,span:at,ratio:.514,accent:Vt}),it(i,48.9,42.72,65.11,72.462,2,15,13,Ne,{cut:3.545,span:at,tip:.518}),Fn(i,48.9,42.72,(s,r)=>{r%2===0?nt(5,6.36,o=>E0(i,o,71.316,.65)):Ct(o=>E0(i,o*5.98,71.316,.65))}),it(i,41.36,38.01,72.462,79.821,2,14,12,Ne,{cut:4.652,span:at}),i.group(0,0,-.75,.227,()=>{it(i,29.192,29.192,79.821,211.863,35,8,8,"#ded5c3",{cut:3.085,span:at,stride:4,ratio:.586}),it(i,28.77,28.77,211.863,220.781,2,8,8,Ne,{cut:3.447,span:Mi,tip:1.06}),it(i,26.436,26.436,220.781,225.9,1,8,8,Ne,{cut:3.125,span:at,cap:Tn}),Fn(i,26.436,26.436,s=>Pi(i,0,225.034,.498,s-6.24,16,.824,Mi))})}function ff(i,e,t,n,s,r,o,a){nt(o,s/o,(c,l)=>{i.box(e+c,t,n,.062,r,.086,a),st(3,h=>fr(i,e+c,t+(h-1)*r/3,n+.051,s/o*.901,r*.326,.047,a))})}function wd(i,e,t,n,s,r){let o=i.box;i.cyl(e,t+3.061,n,s+.07,s+.07,.246,r,20),i.cyl(e,t+.067,n,s+.12,s+.12,.106,r,20),i.cyl(e,t+1.539,n,.057,.06,3.064,r,8),st(4,a=>i.group(e,t,n,a*Qt/2+.368,()=>{o(0,1.547,s/2,.145,2.826,s-.078,"darkglass"),o(0,1.547,s-.033,.095,2.839,.093,r),o(0,1.286,s/2,.227,.094,s-.096,r)}))}function Ev(i){let e=i.box,t="#986347",n="#6c463a",s="#bf996e",r="#d7c6a9";F0(i,62,73,12.816,15,17,t,Pl,6.5),i.group(0,0,36.5,0,()=>{for(let a of[-1,1])Zi(i,a*4.815,.047,.456,2.416,3.164,2,je),Zi(i,a*1.759,.046,.327,3.49,3.103,2,je),wd(i,a*1.76,.023,1.585,1.269,je),Xr(i,a*6.3,3.955,.824,3.319),st(5,c=>e(a*(6.764+c*.318),5.65-c*.232,.257+c*.208,.549,11.297-c*.461,.783,c%2?n:s));e(0,3.478,1.57,12.217,.434,2.79,je),e(0,3.289,1.597,12.298,.063,2.836,B0),mn(i,0,3.67,.212,12.497,6.752,13,je),ff(i,0,6.98,.493,12.186,6.302,17,je),st(4,a=>{e(0,10.611+a*.311,.655+.27*a,13.783+.916*a,.281,.582,a%2?t:s),Pi(i,0,10.655+a*.311,.995+.27*a,13.61+.92*a,28,.185,r)}),i.text("32 AVENUE OF THE AMERICAS",0,3.519,2.988,8.671,.275,Kn)});let o={fin:t,span:n,bands:t,fold:!0,accent:s,stride:3,ratio:.558,sill:n,cap:r};it(i,62,73,12.816,71.218,13,23,25,t,{...o,cut:2.586}),i.group(0,0,32.11,0,()=>it(i,24,8.78,71.218,75.75,1,9,3,t,{...o,tip:.681})),i.group(0,0,-6,0,()=>it(i,59,60,71.218,93.331,5,20,22,t,{...o,cut:3.26})),i.group(0,0,-10.28,0,()=>it(i,54.46,45.64,93.331,108.98,3,19,15,t,{...o,cut:3.86,tip:1.142,fin:Jn})),i.group(0,0,-11.55,0,()=>it(i,42.31,35.22,108.98,122.616,3,15,12,s,{...o,fin:Jn,tip:1.026,cut:2.3})),i.group(0,0,-11.55,0,()=>it(i,35.142,23.745,122.616,129.166,1,13,8,s,{...o,fin:r,tip:1.775,cut:3.284,accent:Tn})),Ct(a=>i.group(a*13.916,0,-10.7,0,()=>{i.cyl(0,147.389,0,.529,.977,37.184,yi,12),st(5,c=>{let l=133+c*6.781;i.cyl(0,l,0,2.891,2.891,.243,yi,16),i.cyl(0,l+1.153,0,2.838,2.838,.1,jt,16),st(8,h=>{let f=h*Qt/4;i.beam([.684*bi(f),l-2.569,.684*Si(f)],[2.767*bi(f),l,2.767*Si(f)],.09,.09,jt),e(2.695*bi(f),l+.829,2.695*Si(f),.668,2.153,.181,Vt,f)})}),i.cyl(0,166.248,0,.074,.145,1.498,yi,8),i.cyl(0,166.918,0,.158,.158,.163,"redneon",8)}))}function Rv(i){let e=i.box,t=64,n=76.2,s="#b28b58",r="#7c5938",o="#d6c09a";e(0,5.793,0,t,11.586,n,s),e(0,.503,0,t+.426,1.009,n+.514,Mi),Fn(i,t,n,(c,l)=>{let h=l%2?23:19,f=c/h;l!==1?nt(h,f,(u,d)=>{(l===0||l===2)&&Fl(u)<5.011||(mn(i,u,1.16,.223,2.714,5.635,3),e(u,7.22,.391,3.106,.674,.633,o),Pi(i,u,7.27,.726,2.971,6,.418,at),mn(i,u,7.84,.166,2.215,2.88,2,sn),e(u-f/2+.121,5.771,.254,.448,11.549,.568,Ne))}):nt(11,c/11,u=>{e(u,4.89,.108,6.55,8.609,.261,sn),e(u,7.876,.265,6.727,6.072,.323,s),ls(i,u,4.88,.47,2.791,ta,28),e(u,2.473,.496,5.625,4.86,.117,ta),Ad(i,u,4.89,.754,2.927,.505,o,15),Ct(d=>e(u+2.922*d,2.444,.658,.492,4.88,.814,at)),mn(i,u,8.41,.319,4.428,2.381,3,je)}),!(l%2)&&(e(0,5.588,.29,11.63,11.178,.255,Ne),mn(i,0,3.354,.379,9.836,6.29,5,je),ff(i,0,6.494,.652,9.689,6.083,15,je),nt(9,.933,u=>st(4,d=>e(u+.172*(d%2?1:-1),4.251+1.436*d,.775,.304,.695,.137,Kn,0,d%2?.785:-.785))),Zi(i,0,.056,.481,9.721,3.142,6,je),Ct(u=>{wd(i,u*2.977,.019,1.49,1.319,je),Xr(i,u*5.571,3.991,.864,3.441)}),e(0,10.297,.698,10.72,1.186,.667,o),Pi(i,0,10.219,1.074,10.426,24,.849,at),ls(i,0,10.286,1.177,.832,at,20),i.cyl(0,10.38,1.242,.23,.413,.67,je,12),e(0,10.047,1.276,.913,.112,.59,je),i.ball(0,9.934,1.352,.105,.111,.114,je))});let a={fin:s,span:r,accent:o,cap:o,stride:3,bands:s,ratio:.589};it(i,t,n,11.586,49.854,8,19,23,s,a),it(i,55.2,51.1,49.854,82.619,7,17,15,s,{...a,tip:1.549}),Ct(c=>i.group(c*21.089,0,0,0,()=>{for(let l of[-1,1])i.group(0,0,l*(n*.5-8.016),0,()=>{it(i,12.865,9.291,49.854,77.503,6,4,3,s,{...a,tip:1.213,skip:[l===1?2:0]})})})),i.group(0,0,0,.125,()=>{it(i,35.286,32.86,82.619,138.677,12,11,10,s,{...a,stride:4}),it(i,33.541,30.937,138.677,148.422,2,11,10,s,{...a,tip:3.291,fin:o,accent:Tn}),Fn(i,33.541,30.937,c=>{Ct(l=>{e(l*(c/2-1.458),145.132,.492,2.815,12.396,.914,o),e(l*(c/2-1.458),146.893,1.013,1.634,8.823,.312,Tn),fr(i,l*(c/2-1.458),146.829,1.268,1.199,5.183,.243,at)}),Pi(i,0,148.074,.742,c-5.876,16,.871,at)})})}function Iv(i){let e=i.box,t=31.1,n=54.6;pn(i,t,n,0,12.573,Vt,2.071),pn(i,t+.271,n+.264,0,1.231,Mi,2.071),Fn(i,t,n,(o,a)=>{let c=a%2?13:7,l=(o-4.873)/c;nt(c,l,h=>{a===0&&Fl(h)<5||(mn(i,h,1.41,.182,2.457,7.52,2,je),Ct(f=>i.beam([h+1.381*f,9,.481],[h,10.597,.481],.35,.436,at)),e(h-l*.5,6.248,.347,.661,12.491,.697,Ne,Qt/4),ff(i,h,5.139,.463,2.317,6.937,3,je))})}),i.group(0,0,n/2,0,()=>{mn(i,0,1.197,.257,7.513,8.417,8,je),e(0,5.668,.393,7.299,7.279,.196,"neon#73271b"),ff(i,0,6.543,.631,7.351,6.231,11,je),Zi(i,0,.913,.544,7.46,2.862,6,je),st(5,o=>e(0,.094+o*.181,1.533-o*.164,9.872-o*.247,.182,2.651-o*.328,at)),Ct(o=>{wd(i,o*1.91,.884,1.655,1.354,je),Xr(i,o*4.462,4.252,1.751,3.187,je),st(4,a=>{let c=o*(3.913+.324*a),l=.816+a*.319;e(c,4.849,l,.368,9.698,.404,a%2?Vt:Ne),i.beam([c,9.675,l],[0,11.121+.303*a,l],.286,.419,a%2?Vt:Ne)}),i.beam([6.139*o,8.581,.49],[7.11*o,12.173,4.568],.096,.096,Kn)}),i.text("ONE WALL STREET",0,3.959,.852,5.275,.338,Kn)});let s={fold:!0,fin:Vt,span:Ne,cap:Vt,ratio:.529,sill:Ne,bands:at},r=12.573;for(let[o,a,c,l,h,f]of[[t,n,17,7,13,0],[30.95,49,4,7,11,-.55],[30.22,43,4,7,10,-.91],[29.93,38.09,3,7,9,-1.05],[28.82,33.45,4,7,8,-1.093],[26.83,29.41,12,6,7,-1.202]]){let u=r+c*3.821;i.group(0,0,f,0,()=>it(i,o,a,r,u,c,l,h,Vt,{...s,cut:2.603})),r=u}i.group(0,0,-1.202,0,()=>{it(i,25.612,27.149,r,191.87,1,5,5,Ne,{...s,cut:3.07,ratio:.766,tip:2.194,fin:Tn}),pn(i,23.777,24.762,191.87,4.523,Ne,4.192,.693),pn(i,16.57,17.033,196.393,2.906,Ne,2.988,.755),Fn(i,25.612,27.149,(o,a)=>nt(5,(o-6.14)/5,(c,l)=>{let h=195.941-Fl(l-2)*.657;Ct(f=>i.beam([c+f*(o-6.14)/10,191.556,.519],[c,h,.519],.369,.371,Tn)),e(c,h-2,.457,.263,4.528,.606,Vt),e(c,188.935,.287,.153,5.475,.189,hf)}))})}var Bv={...vd,...lf,...R0},Ul=v0.map(i=>({...i,...Bv[i.id]}));function Cd(i){let e=Cl(!0),t=Ul[i-1];(vd[i]?S0:lf[i]?T0:P0)(i,e);let n=e.end();return n.name=t.name,n.userData.id=i,n.userData.size=new k(t.w,t.h,t.d),n}var Ki="#baa58e",Fv="#1d494e",Pv="#b95248",Hn="#91999f",cs="#242930",Uv=["#756154","#956e59","#978664","#9c9385","#777979","#735551"];var Ed="neon#ffdd9d";function Rd(i,e,t,n,s,r){let o=i.box,a=i.cyl,c=i.group,l=Math.imul(r,2246822519)>>>0,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,f=[4,2,1,4,2][(r+Math.floor(r/5))%5],u=e!==0,d=u&&Math.abs(e)<52,g=Uv[Math.floor(h()*6)],x=f===1?g:Ki,m=h()<.7?"#96866f":"neon#9b6a3d",p=h()<.48?Pv:Fv,S=n*.5,v=u?22+Math.floor(h()*6):21,y=Math.max(2,Math.round((s-4.2)/3.11)),R=(s-4.19)/y,C=n>=19?6:4,E=n/C,F=M=>4.08+(M+.5)*R,b=[-1,1];c(e,0,t,0,()=>{o(0,s/2,-v/2,n,s,v,g),o(0,s+.013,-v/2,n-.28,.044,v-.29,"roof");for(let _ of b)o(_*(S-.09),s+.14,-v/2,.18,.39,v,x),o(0,s+.154,-v/2+_*(v/2-.088),n+.05,.413,.177,x);let M=n*.16*(r%2?1:-1),I=1.3+h()*1.72;o(M,s+I*.5,-v*.6,n*.41,I,5.7,g),o(M,s+I,-v*.6,n*.41+.22,.16,5.95,x);for(let _=0;_<3;_++)o(M,s+I*.6+_*.104,-v*.6+2.87,n*.24,.064,.07,cs);for(let _=0;_<3;_++){let A=(_-1)*2.43-M*.6,w=-4.3-h()*.55;if(o(A,s+.44,w,1.75,.8,1.61,"roof"),o(A,s+.57,w+.8,1.52,.4,.064,cs),a(A,s+.86,w,.57,.57,.063,cs,12),u)for(let B=-2;B<=2;B++)o(A,s+.909,w+B*.17,1.11,.036,.041,Hn)}o(-M,s+.132,-v*.34,.32,.18,v*.415,Hn);function D(_,A,w,B,L){if(o(_,A,.04,w+.13,B+.146,.125,cs),o(_,A,.116,w,B,.037,"glass"),L>0&&(o(_,A,.149,.055,B+.03,.052,Hn),o(_,A-B/2-.057,.117,w+.29,.104,.345,x)),L>1){o(_,A+B*.258,.158,w+.05,.05,.046,Hn);for(let H of b)o(_+H*(w*.5+.077),A,.095,.093,B+.17,.235,x),(f===0||f===4)&&o(_+H*w*.26,A,.147,.035,B,.043,Hn)}}for(let _ of b)c(_*S,0,-v/2,_*Math.PI/2,()=>{for(let A=0;A<y;A++){let w=F(A);for(let B=0;B<6;B++){let L=(B-2.5)*v/6;D(L,w,B===2?1.12:1.78,1.68,d?1:0)}o(0,w+.98,.076,v+.01,.115,.292,x)}o(0,3.63,.037,v,.38,.164,x),o(0,.39,.071,v,.77,.21,"roof");for(let A=-2;A<3;A++)D(A*3.7,2.06,1.8,1.72,0);u&&(o(-_*v*.28,s/2,.101,.116,s,.15,Hn),o(_*v*.43,s/2,.101,.116,s,.15,Hn))});c(0,0,-v,Math.PI,()=>{for(let _=0;_<y;_++){let A=F(_);for(let w=0;w<C;w++)D((w+.5-C/2)*E,A,1.7,1.65,u?1:0);o(0,A-.991,.08,n,.099,.25,x)}o(0,1.52,.046,3.46,3.04,.17,cs);for(let _=0;_<9;_++)o(0,.22+.31*_,.146,3.17,.235,.061,"roof");for(let _ of b)D(_*n*.29,1.89,2.8,1.92,1);o(0,3.55,.34,n,.17,.89,x)});for(let _=0;_<y;_++){let A=F(_),w=Math.min(2.12,R-.71),B=f===1,L=f===3;(f===0||f===4)&&o(0,A,.031,n-.25,w+.22,.079,f===0?Ki:p);for(let H=0;H<C;H++){let W=(H+.5-C/2)*E;if(L&&(H===0||H===C-1)){for(let[j,oe,Y]of[[.91,.08,Ki],[.789,.145,"bronze"],[.714,.198,"darkglass"]])a(W,A,oe,j,j,.075,Y,24,Math.PI/2);o(W,A,.247,.047,1.39,.035,Hn),o(W,A,.246,1.39,.047,.035,Hn)}else{let j=f===4&&(H===0||H===C-1),oe=f===2?E*.54:E*.713-(j?.69:0);D(W-(j?Math.sign(W)*.351:0),A-(B?.112:0),oe,w+(B?.224:0),d?2:1),(f===2||L)&&o(W,A+w*.5+.11,.264,oe+.58,.12,.68,x)}}if(!L&&f!==2&&(o(0,A+w/2+.121,.297,n+.18,.133,.735,x),f===0))for(let H of b)a(H*(S-.51),A+w*.5+.122,.08,.653,.653,.138,Ki,24),a(H*(S-.51),A+w*.5+.11,.08,.67,.67,.043,_===y-1?m:p,24),o(H*(S-.022),A+w*.5+.11,-1.05,.345,.136,2.27,Ki);if(B)for(let H of b){let W=H*n*.246,j=n*.47,oe=A-w*.5-.286;o(W,oe,.572,j,.204,1.43,Ki),o(W,oe+.255,1.199,j,.44,.127,g);for(let Y=0;Y<3;Y++)o(W,oe+.59+Y*.19,1.223,j,.045,.043,Hn);for(let Y=-2;Y<=2;Y++)o(W+j*Y*.246,oe+.644,1.22,.04,.719,.047,Hn);for(let Y of b)o(W+Y*(j/2-.04),oe+.49,.693,.1,.97,1.137,Ki)}(f===0||f===4)&&o(0,A+w*.5+.11,.673,n,.04,.036,_===y-1?m:p)}if(f===3)for(let _ of b){let A=_*(S-.235);a(A,(s+4.19)/2,.032,.314,.314,s-3.22,x,20);for(let w of[4.01,s+.33,s+.59])a(A,w,.032,.339,.339,.094,p,20);a(A,s+.958,.032,.317,.317,.206,m,20),a(A,s+1.099,.032,.2,.328,.101,cs,20)}if(f===2||f===4)for(let _ of f===2?[0]:b){let A=_*(S-.47);for(let w=-1;w<=1;w++){let B=s+1.28-.59*Math.abs(w);o(A+w*.29,(B+3.72)/2,.353,.275,B-3.72,.78-Math.abs(w)*.26,Ki),o(A+w*.29,(B+3.98)/2,.758-Math.abs(w)*.13,.052,B-4.55,.038,w===0?m:p)}}else{let _=n*(f===1?.68:.36);o(0,s+.44,-.46,_,1.042,1.52,g),o(0,s+1.015,-.46,_+.2,.15,1.66,Ki);for(let A=0;A<3;A++)o(0,s+.384+.195*A,.332,_*.83-.34*A,.068,.088,p)}o(0,s+.077,.16,n+.22,.176,.411,Ki),(f===1||f===3)&&o(0,s+.079,.387,n+.22,.041,.053,m),o(0,1.722,.054,n-.16,3.44,.18,cs);let P=C+1,O=n/P;for(let _=0;_<P;_++){let A=(_-C/2)*O,w=_===C/2;if(o(A,1.668,.161,O-.226,3.157,.064,"glass"),o(A,2.64,.218,O-.08,.088,.08,Hn),o(A,1.362,.234,.07,2.51,.07,Hn),o(A,.173,.225,O-.12,w?.12:.302,.138,w?Hn:cs),w)for(let B of b){o(A+B*.151,1.212,.32,.047,.731,.055,"gold");for(let L of[.89,1.55])o(A+B*.151,L,.265,.04,.04,.133,"gold")}}for(let _=0;_<=P;_++){let A=(_-P/2)*(n-.32)/P;o(A,1.7,.231,.277,3.4,.417,x),u&&(o(A,.243,.295,.326,.475,.45,"bronze"),o(A,2.21,.464,.16,.682,.171,cs),o(A,2.21,.558,.107,.567,.124,Ed))}o(0,3.548,.254,n,.542,.664,x);let N=f===0||f===3;if(N){let _=u?Math.floor(n/.34):19,A=(n-.12)/_;for(let w=0;w<_;w++){let B=(w+.5-_/2)*A,L=w%2?Ki:p;o(B,3.089,1.165,A,.084,2.11,L,0,0,.286),o(B,2.709,2.161,A,.192,.062,L)}for(let w=0;w<=P;w++){let B=(w-P/2)*(n-.32)/P;i.beam([B,2.34,.32],[B,2.75,2.15],.038,.036,Hn)}}else{o(0,3.495,1.042,n+.123,.263,2.236,x);for(let _ of[3.422,3.567])o(0,_,2.183,n+.107,.052,.056,_>3.5?m:p);for(let _=0;_<P;_++)o((_-C/2)*O,3.354,1.596,.274,.033,.213,Ed)}let T=N?.599:2.211;N||o(0,3.691,T-.11,n*.94,.177,.183,p),o(0,3.669,T,n*.337,.688,.136,cs);for(let _ of b)o(_*n*.321,3.705,T,n*.296,.042,.051,m);if(d){let _=["C A F E","B O O K S","D E L I","B A R","C O F F E E"][f];i.text(_,0,3.673,T+.094,Math.min(_.length*.326,n*.29),.393,Ed)}else for(let _ of[-1,0,1])o(0,3.668+_*.118,T+.084,n*.226-.33*Math.abs(_),.035,.036,_===0?m:Hn)})}var U0=`varying vec3 blockP,blockN;varying vec4 reveal;
`,Dv=`
uniform float duskLevel;
float bayHash(vec3 at){
 at=fract(at*.1031); at+=dot(at,at.yzx+33.33);
 return fract((at.x+at.y)*at.z);
}
`,qv=`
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
`,Lv=`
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
`;function D0(i,e){let t=Is[3],n=Is[6];for(let s of[t,n])s.mapping=Ur,s.wrapS=yn,s.generateMipmaps=!0,s.minFilter=on;for(let s of i.children){let r=s.material,o=r.name;if(o.includes("neon")){r.emissiveIntensity=e?o==="neonFinish_ffdd9d"?1.68:1.18:.12,s.castShadow=!1;continue}if(o==="darkglass"){r.roughness=.185,r.metalness=.43;continue}if(o==="glass")r.color.set(1319208),r.roughness=.194,r.metalness=.32;else if(r.metalness>.15||o==="Finish_242930")continue;if(!s.geometry.attributes.edgeData)continue;let a=o==="glass";r.customProgramCacheKey=()=>a?"block-rooms-v1":"block-stucco-v1",r.onBeforeCompile=c=>{c.uniforms.duskLevel={value:+e},a&&Object.assign(c.uniforms,{suite:{value:t},bistro:{value:n}}),c.vertexShader=U0+`attribute vec4 edgeData;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blockP=position; blockN=normal; reveal=edgeData;`),c.fragmentShader=U0+Dv+(a?`uniform sampler2D suite,bistro;
`:"")+c.fragmentShader.replace("#include <opaque_fragment>",(a?qv:Lv)+`
#include <opaque_fragment>`)}}return i}var Gt=(i,e,t)=>new k(i,e,t),ni=Gt(0,1,0),Us=Math.PI*2,Zr;function Ov(){if(Zr)return Zr;let i=5282,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");function s(o,a,c,l){n.save(),n.translate(o,a),n.rotate(c);let h=l*(.178+.144*e()),f=133+Math.floor(e()*114),u=e()<.062,d="rgb("+f+","+Math.floor(f*(u?.71:.96))+","+Math.floor(f*(u?.53:.87))+")";n.fillStyle=d,n.beginPath(),n.moveTo(0,0);let g=(e()-.5)*.33*l;n.bezierCurveTo(h,-l*.184,h+g,-l*.669,g,-l),n.bezierCurveTo(-h+g,-l*.84,-h,-l*.151,0,0),n.fill(),n.strokeStyle="rgba(58,59,35,.47)",n.lineWidth=.81,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(g*.29,-l*.37,g,-l*.91),n.stroke(),n.fillStyle="rgba(251,249,223,.23)",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(h,-l*.184,h+g,-l*.669,g,-l),n.fill(),n.restore()}function r(o,a,c,l,h,f){n.save(),n.translate(o,a),n.rotate(c);let u=(e()-.5)*l*.36;n.lineWidth=f,n.strokeStyle="#846d50",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(u,-l*.51,0,-l),n.stroke();for(let d=0;d<h;d++){let g=(d+.3)/h,x=d%2===0?1:-1,m=2*u*g*(1-g);s(m,-l*g,x*(e()*.89+.32),16+e()*18)}s(0,-l,e()*.39,19+e()*18),n.restore()}for(let o=0;o<4;o++){n.save(),n.translate(256+o%2*512,256+Math.floor(o/2)*512);let a=8+o;for(let c=0;c<a;c++){let l=c*2.4+.33*e(),h=130+e()*39;n.save(),n.rotate(l),n.scale(.92,1-.29*e()),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-h),n.lineWidth=3.47,n.strokeStyle="#66533e",n.stroke();for(let f=0;f<8;f++){let u=.13+.087*f+e()*.106;r(0,-h*u,(f%2?-1:1)*(.38+.94*e()),47+e()*64,8+Math.floor(e()*5),1.41)}r(0,-h,e()*.48,42+e()*24,10,1.5),n.restore()}n.restore()}return Zr=new Da(t),Zr.colorSpace=Yn,Zr.anisotropy=4,Zr.userData.keep=!0,Zr}function Dl(){let e=[],t=[],n=[],s=0,r=0,o=0,a,c,l,h,f;function u(p,S,v,y=1){let R=s%16384*3;return R||(a=new Float32Array(16384*3),c=new Float32Array(16384*3),l=new Float32Array(16384*3),e.push([a,c,l])),a[R]=p.x,a[R+1]=p.y,a[R+2]=p.z,c[R]=S.x,c[R+1]=S.y,c[R+2]=S.z,l[R]=v.r*y,l[R+1]=v.g*y,l[R+2]=v.b*y,s++}function d(p,S){let v=o++%16384*2;v||(h=new Float32Array(16384*2),n.push(h)),h[v]=p,h[v+1]=S}function g(p,S,v){let y=r++%16384*3;y||(f=new Uint32Array(16384*3),t.push(f)),f[y]=p,f[y+1]=S,f[y+2]=v}function x(p,S,v,y){let R=new S(v*y),C=0;for(let E of p)R.set(E.subarray(0,R.length-C),C),C+=E.length;return new Bt(R,y)}function m(p,S,v=!0){if(!s)return null;let y=new xt;for(let[C,E]of["position","normal","color"].entries())y.setAttribute(E,x(e.map(F=>F[C]),Float32Array,s,3));o&&y.setAttribute("uv",x(n,Float32Array,o,2)),y.setIndex(x(t,s>65535?Uint32Array:Uint16Array,r*3,1));let R=new Ft(y,p);return R.castShadow=v,R.receiveShadow=!0,R.name=S,R}return{vertex:u,tri:g,coord:d,get triangles(){return r},mesh:m}}var na=["#526934","#647943","#899445","#556d42","#596e41","#8c954e","#405a35","#a0a451"].map(i=>new Be(i)),Id=["#716459","#675448","#4a433a","#574e40","#a8977b"].map(i=>new Be(i));function q0(i){let e=Dl(),t=Dl(),n=Dl(),s=Dl(),r=Dl();function o(g,x,m,p,S,v=6,y=null,R=1){let C=x.clone().sub(g).normalize(),E=Math.abs(C.x)>.95?Gt(0,1,0):Gt(1,0,0),F=C.clone().cross(E).normalize(),b=C.clone().cross(F),M=[];for(let I=0;I<v;I++){let D=Us*I/v,P=F.clone().multiplyScalar(Math.cos(D)).addScaledVector(b,Math.sin(D)),O=(.87+.26*Math.sin(I*43.721))*R,N=x.clone().addScaledVector(P,p*(.935+.14*i())),T=y?y[I].p:g.clone().addScaledVector(P,m*(.935+.14*i())),_=n.vertex(T,y?y[I].n:P,S,O*.88);n.vertex(N,P,S,O),M.push({p:N,n:P});let A=I===v-1?_-2*(v-1):_+2;n.tri(_,A,A+1),n.tri(_,A+1,_+1)}return M}function a(g,x,m,p,S,v=null,y=!1){let R=Gt(x.z,0,-x.x).normalize(),C=x.clone().cross(R),E=i()*Us,F=R.clone().multiplyScalar(Math.cos(E)*m).addScaledVector(C,Math.sin(E)*m),b=x.clone().cross(F).multiplyScalar(.69+i()*.37),M=x.clone().multiplyScalar(.52).addScaledVector(ni,.78).normalize(),I=Math.floor(4*E/Us),D=I%2*.5,P=Math.floor(I/2)*.5,O=g.clone().addScaledVector(x,m*.216);if(v&&!y){let _=O.clone().sub(v),A=.0038+_.length()*.009,w=n.vertex(O,x,Id[3],.76);for(let B=0;B<3;B++){let L=Us*B/3,H=R.clone().multiplyScalar(Math.cos(L)).addScaledVector(C,Math.sin(L));n.vertex(v.clone().addScaledVector(H,A),H,Id[1],.72)}n.tri(w,w+1,w+2),n.tri(w,w+2,w+3),n.tri(w,w+3,w+1)}let N=y||!v,T=N?0:t.vertex(O,M,p,S);N||t.coord(D+.25,P+.25);for(let[_,A]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=F.clone().multiplyScalar(_).addScaledVector(b,A),B=M.clone().addScaledVector(w,.33/m).normalize(),L=.937+.21*w.y/m,H=t.vertex(g.clone().add(w),B,p,S*L);N&&_===-1&&A===-1&&(T=H),t.coord(D+(_===1?.499:.001),P+(A===1?.499:.001))}t.tri(T,T+1,T+2),t.tri(T,T+2,T+3),N||(t.tri(T,T+3,T+4),t.tri(T,T+4,T+1))}function c(g,x,m,p=-.26,S=!1){let v=Id[Math.floor(i()*4)],y=na[Math.floor(i()*5)],R=Gt(g,p,x),C=R.clone().add(Gt(.07,m*.06,.086)),E=o(R,C,m*.032,m*.021,v,8),F=C.clone().add(Gt((i()-.5)*m*.055,m*.23,i()*.21));o(C,F,m*.021,m*.016,v,8,E);let b=.828+i()*.69,M=i()*6;for(let I=0;I<7;I++){let D=M+I*2.4,P=Gt(Math.cos(D),0,Math.sin(D)),O=Gt(P.z,0,-P.x),N=F.clone().addScaledVector(P,m*(.042+i()*.079)).addScaledVector(ni,m*(.082+i()*.088)),T=R.clone().addScaledVector(ni,m*(.522+i()*.15+I*.042)).addScaledVector(P,m*b*(.209+i()*.134)*(1-I*.122)),_=o(F,N,m*.013,m*.0091,v,5);o(N,T,m*.0091,m*.0033,v,5,_,.89);let A=S?2:3;for(let w=0;w<A;w++){let B=T.clone();if(w>0){let H=w===1?-1:1;B.addScaledVector(O,H*m*(.088+.055*i())).addScaledVector(ni,-m*.062);let W=N.clone().lerp(T,.44);o(W,B,m*.006,m*.0017,v,4)}let L=y.clone().lerp(na[Math.floor(i()*7)],.37);for(let H=0;H<(S?6:10);H++){let W=Gt(i()-.5,i()-.37,i()-.5).normalize(),j=B.clone().addScaledVector(W,m*(.044+i()*(S?.076:.103))),oe=L.clone().lerp(na[Math.floor(i()*8)],.26),Y=(.74+.43*i()+W.y*.44)*(.67+I*.139);a(j,W,m*(.091+i()*.082)*(S?1.32:1),oe,Y,B,S)}}}}function l(g,x,m,p=!1){let S=Gt((i()-.5)*.87,0,(i()-.5)*.66),v=Gt(g,-.022,x),y=L=>v.clone().addScaledVector(ni,m*L).addScaledVector(S,L*(2.07-L)),R=Math.floor((g*11.43+x*17.32+m*87.31)*23571)>>>0,C=()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296,E=new Be("#afa292"),F=new Be("#624930"),b=Math.ceil(m/(p?.36:.114)),M=p?9:15,I=C()*.17+.93,D=(L,H,W,j)=>{let oe=0;for(let Y=0;Y<=M;Y++){let J=Y*Us/M,Q=Gt(Math.cos(J),.06*(1-L),Math.sin(J)).normalize(),ie=1+.021*Math.cos(J*3+L*4)+.017*Math.sin(J*5+L*9.2)+.024*Math.sin(J*7),ae=y(L).addScaledVector(Q,H*ie);ae.y+=.012*Math.sin(J*2+28*L);let ye=E.clone().lerp(F,Xt.smoothstep(L,.79,.97)),_e=e.vertex(ae,Q,ye,W*I*(.95+.05*Math.sin(J*5)));e.coord(Y/M,L*m),Y===0&&(oe=_e),Y&&j!=null&&(e.tri(j+Y-1,_e-1,_e),e.tri(j+Y-1,_e,j+Y))}return oe},P=null;for(let L=0;L<=b;L++){let H=L/b,W=.149+.195*Math.exp(-24*H)+.017*Math.sin(H*5.3)+.106*H**8,j=1-.27*Xt.smoothstep(H,.85,1);!p&&L>0&&(P=D((L-.162)/b,W+.005+C()*.004,j,P)),P=D(H,W,j*(.79+C()*.135),P)}let O=y(1),N=p?36:54,T=C()*Us,_=.92+.14*C(),A=["#496532","#5c762f","#708439","#638238","#8e9349","#476834","#789143","#506c34"].map(L=>new Be(L)),w=["#795a3d","#886336","#79522f","#ac8242"].map(L=>new Be(L));function B(L,H,W,j,oe){let Y=H.clone().sub(L).normalize(),J=Gt(Y.z,0,-Y.x).normalize(),Q=Y.clone().cross(J);for(let ie=0;ie<4;ie++){let ae=J.clone().multiplyScalar(Math.cos(ie*Us/4)).addScaledVector(Q,Math.sin(ie*Us/4)),ye=n.vertex(L.clone().addScaledVector(ae,W),ae,oe,.64);n.vertex(H.clone().addScaledVector(ae,j),ae,oe,.93);let _e=ie<3?ye+2:ye-6;n.tri(ye,_e,_e+1),n.tri(ye,_e+1,ye+1)}}for(let L=0;L<N;L++){let U=function(fe,$){let Ee=$*ce,pe=xe*fe*(1-.31*$*$),Te=ye(Se-de*fe*fe*.72);return G.clone().addScaledVector(Te,Math.cos(Ee)*pe).addScaledVector(Oe,Math.sin(Ee)*pe).addScaledVector(Ge,-.124*pe*$*$-.058*pe*Math.cos(8*$+L)).addScaledVector(ni,-.063*pe*$*$)},H=L/(N-1),W=H>.81,j=T+L*2.39997+C()*.45,oe=Gt(Math.cos(j),0,Math.sin(j)),Y=Gt(-oe.z,0,oe.x),J=1.49-2.92*H+(C()-.5)*.39,Q=W?w[L%4]:A[Math.floor(C()*8)],ie=O.clone().addScaledVector(oe,.145).addScaledVector(ni,.19-.627*H),ae=(W?.45+C()*.51:.78+.447*C())*_,ye=fe=>oe.clone().multiplyScalar(Math.cos(fe)).addScaledVector(ni,Math.sin(fe)),_e=ie.clone().addScaledVector(ye(J+.175),ae*.53),G=_e.clone().addScaledVector(ye(J-.084),ae*.47),re=Q.clone().lerp(new Be("#ad8b44"),.47);if(p)B(ie,G,.048,.017,re);else if(B(ie,_e,.077,.033,re),B(_e,G,.033,.016,re),H>.47){let fe=O.clone().addScaledVector(ni,-.45-(H-.47)*1.87);B(fe.clone().addScaledVector(oe,.14),fe.clone().addScaledVector(oe,.324).addScaledVector(ni,.28),.138,.061,w[L%4])}let le=p?13:W?20:31,ce=(W?.73:1.07)+C()*.25,se=(C()-.5)*.75,xe=_*(W?.73+C()*.45:1.05+C()*.38),de=.22+.23*C()+H*.36,Se=J-.161+(C()-.5)*.23,Oe=Y.clone().multiplyScalar(Math.cos(se)).addScaledVector(Y.clone().cross(ye(Se)),Math.sin(se)),Ge=Oe.clone().cross(ye(Se)).normalize(),V=(W?.58:1.02-.47*H)*(.84+.34*C()),X=(fe,$,Ee,pe,Te,Ie)=>{let me=s.vertex(fe,$,Ee,pe);return s.coord(Te,Ie),me},te=null;for(let fe=0;fe<le;fe++){let $=fe*2/le-1,Ee=(fe+1)*2/le-1,pe=($+Ee)/2,Te=.492+.014*Math.sin($*11+H*8),Ie=te||U(Te,$),me=U(.492+.014*Math.sin(Ee*11+H*8),Ee);te=me;let we=Ie.clone().lerp(me,.5),Ve=Ge.clone().addScaledVector(Oe,pe*.57).normalize(),qe=Ve.clone().addScaledVector(Oe,-.29).normalize(),Ae=Ve.clone().addScaledVector(Oe,.29).normalize(),ke=V*(.76+.38*C()),z=X(G,Ve,Q,ke*.48,.5,0);X(Ie,qe,Q,ke*.84,0,Te),X(me,Ae,Q,ke,1,Te),s.tri(z,z+2,z+1);let ge=1-Te,be=U(Te+.032,pe).sub(we).normalize(),Fe=(C()-.5)*.158,ve=(C()-.5)*.23,ue=xe*ge*(.789+.34*C())*(1-.23*pe*pe),De=.421+.54*H+C()*.5,Ke=Oe.clone().multiplyScalar(Fe),St=we,ft=Ve,ai=p?2:3;for(let jn=1;jn<=ai;jn++){let Ti=jn/ai,Qi=be.clone().addScaledVector(ni,-De*Ti*Ti*1.7).addScaledVector(Ke,Ti).normalize(),mr=St.clone().addScaledVector(Qi,ue/ai),no=Oe.clone().addScaledVector(Ge,Ti*ve).normalize(),Os=no.clone().cross(Qi).normalize();Os.dot(ft)<0&&Os.negate();let gr=Ie.distanceTo(me)*.5*(1-Ti**2*.97)*(.86+.17*C()),ds=X(mr.clone().addScaledVector(no,-gr),Os.clone().addScaledVector(Oe,-.225).normalize(),Q,ke*(.89+.143*Ti),0,Te+ge*Ti);X(mr.clone().addScaledVector(no,gr),Os.clone().addScaledVector(Oe,.248).normalize(),Q,ke*(1.12+.094*Ti),1,Te+ge*Ti),s.tri(ds-2,ds-1,ds),s.tri(ds-1,ds+1,ds),St=mr,ft=Os}}}}function h(g,x,m,p,S,v,y=20){for(let R=0;R<p*y;R++){let C=Gt(i()-.5,i()-.24,i()-.5).normalize(),E=Gt(g+(i()-.5)*(p-.31),m+i()*v,x+(i()-.5)*S);a(E,C,(.17+i()*.23)*(y<20?2:1),na[Math.floor(i()*8)],.64+i()*.67)}}function f(g,x,m,p,S=1){let v=na[Math.floor(i()*8)].clone().lerp(new Be("#92804e"),.09+.36*i());for(let y=0;y<14;y++){let R=y*2.4+i()*.32,C=Math.cos(R),E=Math.sin(R),F=Math.sqrt(i())*.92,b=Math.sqrt(1-F*F),M=Gt(C*F,b-.17,E*F).normalize(),I=Gt(g+C*F*p,m+.05+(b-.2)*p*S,x+E*F*p);a(I,M,p*(.39+i()*.34),v,(.42+.84*b)*(.67+i()*.62))}}function u(g,x,m,p,S,v=18,y=0,R=0){let C=m*p*v;for(let E=0;E<C;E++){let F=g+(i()-.5)*m,b=x+(i()-.5)*p;if(y||R){let A=b<x?y:R,w=Math.max(0,Math.abs(F-g)-m/2+A),B=Math.max(0,Math.abs(b-x)-p/2+A);if(w*w+B*B>A*A||F*F+(b-59.5)**2<7.41**2)continue}let M=na[Math.floor(i()*8)],I=i()*Us,D=.022+i()*.081,P=.013+i()*.031,O=Math.cos(I)*P,N=Math.sin(I)*P,T=.89+.21*Math.sin(b*1.1)+.12*Math.cos(F*2.22),_=r.vertex(Gt(F-O,S,b-N),ni,M,.53*T);r.vertex(Gt(F+O,S,b+N),ni,M,.72*T),r.vertex(Gt(F+N,S+D,b-O),ni,M,1.56*T),r.tri(_,_+1,_+2)}}function d(g){function x(p){p&&g.add(p)}let m=new $n({roughness:.934,vertexColors:!0});if(m.onBeforeCompile=p=>{p.vertexShader=`varying vec3 bpos;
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
   `)},x(n.mesh(m,"Bark")),t.triangles){let p=new $n({roughness:.74,vertexColors:!0,side:Wt,map:Ov(),alphaTest:.229,alphaToCoverage:!0});p.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`),v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vec3(.133,.142,.109);
     #if NUM_DIR_LIGHTS > 0
      float forward=max(0.,-dot(directionalLights[0].direction,normalize(vViewPosition)));
      float backscatter=.21+.56*pow(forward,5.);
      outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.133,.125,.061)*backscatter;
     #endif
     #include <opaque_fragment>`)};let S=t.mesh(p,"Evergreen canopy");S.userData.skipAO=!0,x(S)}if(e.triangles){let p=new $n({vertexColors:!0,roughness:.89});p.onBeforeCompile=S=>{S.vertexShader=`varying vec2 barkUV;
`+S.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
barkUV=uv;`),S.fragmentShader=`varying vec2 barkUV;
    float barkHash(vec2 p){
     vec3 h=fract(p.xyx*.1031);h+=dot(h,h.yzx+33.31);return fract((h.x+h.y)*h.z);
    }
    float barkNoise(vec2 p){
     vec2 v=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(barkHash(v),barkHash(v+vec2(1,0)),f.x),mix(barkHash(v+vec2(0,1)),barkHash(v+vec2(1)),f.x),f.y);
    }
    `+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
    `)},x(e.mesh(p,"Weathered palm bark"))}if(s.triangles){let p=new $n({roughness:.69,vertexColors:!0,side:Wt});p.onBeforeCompile=S=>{S.vertexShader=`varying vec2 ribUV;
`+S.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
ribUV=uv;`),S.fragmentShader=`varying vec2 ribUV;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
     #include <opaque_fragment>`)},x(s.mesh(p,"Washingtonia \u2022 pleated fans"))}r.triangles&&x(r.mesh(new $n({roughness:.86,vertexColors:!0,side:Wt}),"Grass",!1))}return{tree:c,palm:l,hedge:h,meadow:u,scrub:f,out:d}}var{sin:Ds,cos:qs,PI:oa,abs:sa,max:Vv,min:j7,sqrt:Gv}=Math,Kr=2*oa,{lerp:gn,smoothstep:ia}=Xt,ra=[1,-1],si=(i,e,t,n=0,s=0)=>[...new Be(i).toArray(),e,t,n,s],ur=si(16777215,.29,.35,.91,1),L0=si(2503747,.1,.49,.55),ii=si(13554392,.22,.83),kt=si(1382170,.46,.18),pf=si(592909,.74,.06),kv=si(2368294,.77,.02),Bd=si(11274248,.19,.22,.68,2),df=si(8782855,.23,.12,.59,3),Hv=si(14381344,.25,.22,.36,4),Fd=si(15592928,.14,.18,.51,5),Pd=si(14803672,.35,.32),Wv=si(2638697,.41,.24),mf=si(10922414,.27,.76),aa=si(4407618,.5,.64);function N0(){let i=[],e=[],t=[],n=[],s=(c,l,h,f)=>{let u=i.length/3;for(let d=0;d<=h;d++)for(let g=0;g<=l;g++)i.push(...f(g/l,d/h,g,d)),e.push(c[0],c[1],c[2]),t.push(c[3],c[4],c[5],c[6]),d&&g&&n.push(u-l-2,u-l-1,u,u-l-2,u,u-1),u++},r=(c,l,h,f,u,d,g,x=8,m=5)=>s(c,x,m,(p,S)=>{let v=(S-.5)*oa;return[l+u*qs(v)*qs(p*Kr),h+d*Ds(v),f+g*qs(v)*Ds(p*Kr)]}),o=(c,l,h,f)=>{let u=[];for(let d=0;d<=l;d++){let g=new k(...f(d/l)),m=new k(...f(d<l?(d+1)/l:(d-1)/l)).sub(g).normalize().multiplyScalar(d===l?-1:1),p=new k(0,1,0);sa(m.y)>.94&&p.set(0,0,1);let S=m.clone().cross(p).normalize(),v=m.clone().cross(S);u.push([[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].map(([y,R])=>g.clone().addScaledVector(S,y*h*.5).addScaledVector(v,R*h*.5).toArray()))}s(c,l,4,(d,g,x,m)=>u[x][m])};function a(){let c=new xt;for(let[l,h,f]of[["position",i,3],["color",e,3],["coat",t,4]])c.setAttribute(l,new ht(h,f));return c.setIndex(n),c.computeVertexNormals(),c}return{patch:s,oval:r,rail:o,end:a}}var gf=[[2.38,.91,1.391,.331,.969,1.47,-1.9,-.9,1.12,.265],[2.34,.936,1.37,.36,1.058,1.696,-2.22,-1.814,1.09,.318],[2.088,.865,1.264,.316,.932,1.456,-1.977,-1.466,.953,.205]];function O0(i){let[e,t,n,s,r,o,a,c,l,h]=gf[i],f=i===1,u=i===0,{patch:d,oval:g,rail:x,end:m}=N0(),p=s+.047,S=P=>ia(sa(P),e-.574,e+.201),v=P=>t-.134*S(P)+.013*Math.cos((sa(P)-n)*3),y=P=>r-(P>0?.221:.055)*S(P)-P*.014,R=P=>{let O=sa(sa(P)-n);return O>p?(f?.214:.168)+.059*S(P):s+Gv(Vv(0,p*p-O*O))},C=[-e,-e+.054,-e+.126,-e+.221];for(let P of[-1,1]){for(let O=0;O<=16;O++)C.push(n*P-p*qs(O*oa/16));C.push(P*n-p-.002,P*n+p+.002,P*n-p-.06,P*n+p+.06)}C.push(e-.22,e-.123,e-.05,e,-.74,-.33,0,.33,.74),C.sort((P,O)=>P-O);let E=(P,O)=>{let N=y(P),T=R(P),_=N-T,A=v(P);return[[T,A-.043],[T+.067*_,A-.013],[T+.156*_,A-.009],[T+.452*_,A-.017],[T+.755*_,A-.003],[T+.84*_,A+.001],[T+.86*_,A],[T+.982*_,A-.026],[N,A-.062],[N+.029,A-.15],[N+.053,A-.32],[N+.065,0]][O]},F=(P,O,N)=>{let T=sa(P),_=P>0?1:-1,A=v(_*e),w=.102*(1-N*N/(A*A)),B=.026*ia(O,.222,.326)-.017*ia(O,.361,.437)-.044*(1-ia(O,.196,.291)),L=.059*ia(O,y(P)-.049,y(P)+.059);return P+_*(w+B-L)*ia(T,e-.391,e)},b=(P,O,N)=>{let[T,_]=E(P,O);return[F(P,T,_),T,N*_]};for(let P of ra){d(ur,C.length-1,11,(w,B,L,H)=>b(C[L],H,P)),d(kt,C.length-1,1,(w,B,L)=>{let H=C[L],W=b(H,0,P);return[gn(W[0],H*.958,B),gn(W[1],.183,B),gn(W[2],P*(t-.304),B)]}),x(f?kt:ii,10,f?.065:.029,w=>[(2*w-1)*(n-p),f?.245:.223,P*(v((2*w-1)*(n-p))-.019)]);for(let w of ra){let B=(L,H)=>{let W=oa*L,j=n*w-(p+H)*qs(W),oe=s+(p+H)*Ds(W);return[F(j,oe,v(j)),oe,P*(v(j)+.004)]};d(f?kt:ur,16,1,(L,H)=>B(L,H*(f?.034:.022))),d(pf,16,1,(L,H)=>{let[W,j,oe]=B(L,0);return[W,j,oe-P*H*.295]}),d(pf,16,1,(L,H)=>{let[W,j,oe]=B(L,0);return[W,gn(.194,j,H),oe-P*.294]})}let O=w=>E(P*e,w),N=(w,B,L=0)=>[F(P*e,w,B)+P*L,w,B];for(let w of ra){let B=[0,.14,.27,O(10)[1],.47,O(9)[1],O(8)[1]];d(ur,6,8,(L,H,W,j)=>{let[oe,Y]=O(j),J=B[W]/B[6];if(j===8){let Q=W<=3?[11,10,0,3]:W<=5?[10,9,3,5]:[9,8,5,6];oe=gn(O(Q[0])[0],O(Q[1])[0],(B[W]-B[Q[2]])/(B[Q[3]]-B[Q[2]]))}return N(oe,Y*J*w)})}d(kt,12,1,(w,B)=>{let L=2*w-1,H=N(O(0)[0],O(0)[1]*L);return[gn(H[0],P*e*.958,B),gn(H[1],.183,B),gn(H[2],L*(t-.304),B)]});let T=(w,B,L,H,W,j=.008,oe=0,Y=0)=>d(w,8,1,(J,Q)=>{let ie=gn(H,W,J)*(1-oe*(1-Q));return N(B+(Q-.5)*L+Y*J,ie,j)}),_=r-.309,A=r-.196;if(T(f?kt:ur,.296,.121,-.725,.725,.012,.045),T(kt,.243,.056,-.701,.701,.013,.061),T(f?aa:ii,.273,.018,-.672,.672,.024,.012),P===1){T(kt,.445,.273,-.487,.487,.009,f?-.1:.11);for(let w=0;w<5;w++)T(f?ii:aa,.346+.047*w,.014,-.456,.456,.021);T(kt,_,.135,-.32,.32,.012),T(ii,_+.052,.018,-.47,.47,.021),g(ii,e+.138,_,0,.021,.038,.051)}else T(ii,A-.076,.021,-.58,.58,.015),g(ii,-e-.124,A+.021,0,.018,.037,.056),u||T(kt,.292,.079,-.687,.687,.011);for(let w of ra){let B=P===1?_:A;if(T(P===1?kt:df,B,.126,.315*w,.755*w,.019,0,.021),T(P===1?Fd:Bd,B+.036,.029,.34*w,.75*w,.023,0,.017),P===1){T(aa,B-.018,.055,.346*w,.708*w,.025);for(let H of[.417,.537,.645]){let W=N(B-.012,H,.036)[0];g(Fd,W,B-.012,w*H,.022,.024,.043)}T(kt,.389,.114,w*.56,w*.688,.014,.05),T(ii,.357,.017,w*.548,w*.706,.02)}else T(Pd,B-.018,.026,.34*w,.476*w,.022),T(Bd,B-.033,.024,.51*w,.737*w,.032,0,.022),g(ii,-e-.062,.238,w*.568,.056,.042,.075),g(pf,-e-.073,.238,w*.568,.055,.033,.064);let L=(H,W)=>{let j=P*(e-.341*H),oe=B+.02+.074*H+W*(1-.75*H);return[F(j,oe,v(j)),oe,w*(v(j)+.002)]};d(P===1?ii:df,6,1,(H,W)=>L(H,.109*(W-.5))),d(P===1?Fd:Bd,6,1,(H,W)=>{let[j,oe,Y]=L(H,.024*W+.019);return[j,oe,Y+w*.005]}),d(Hv,2,1,(H,W)=>{let[j,oe,Y]=L(.28+H*.35,.036*W-.035);return[j,oe,Y+w*.006]})}T(kt,.488,.175,-.175,.175,.032),T(Pd,.488,.148,-.154,.154,.039),T(df,.539,.012,-.068,.068,.043);for(let w=-3;w<=3;w++){let B=w*.036;T(Wv,.477,.056,B-.012,B+.011,.042),T(Pd,.467+w%2*.018,.013,B-.007,B+.009,.044)}}d(kt,1,1,(P,O)=>[(P*2-1)*e*.958,.183,(O*2-1)*(t-.304)]);let M=(P,O)=>P>0?gn(l,h,O):gn(a,c,O);function I(P,O,N){let T=gn(M(-1,O),M(1,O),P),_=Ds(oa*P),A=gn(y(T)-.018,o-.098+_*.047,O);return[T,A,N*(t-.073-.155*O+.022*Ds(O*oa)-.018*(1-_)-.106*S(T))]}let D=(P,O)=>{let[N,T,_]=I(P,1,1);return[N,T+.051*(1-O*O),_*O]};d(ur,12,8,(P,O)=>D(P,2*O-1));for(let P of ra){let O=(B,L)=>{let[H,W,j]=I(P>0?1:0,L,1),oe=2*B-1;return[H+P*.084*(1-L)*(1-oe*oe),W+(.067-.016*L)*(1-oe*oe),j*oe]},N=[0,.101,.929,1];for(let B=1;B<N.length;B++)d(B===2?L0:kt,9,B===2?5:1,(L,H)=>O(L,gn(N[B-1],N[B],H)));if(P===1)for(let B of[0,.42])x(kt,6,.017,L=>{let H=O(.053+B+L*.416,.118+.038*L);return H[0]+=.009,H});P<0&&(x(df,6,.024,B=>{let L=O(.407+.186*B,.884);return L[0]-=.009,L}),u||x(ur,7,.067,B=>{let L=O(.024+.952*B,.972);return L[0]-=.061,L}));let T=(B,L,H)=>{let W=I(B,L,P);return W[2]+=P*H,W},_=[0,u?.119:.075,u?.18:.233,u?.203:.255,.507,.56,.972,1];for(let B=1;B<_.length;B++){let L=B===1||B===7?ur:B%2?kt:L0;d(L,B%2?2:5,5,(H,W)=>I(gn(_[B-1],_[B],H),W,P))}for(let B of[.035,.955])x(ii,15,.021,L=>T(gn(_[1],.977,L),B,.005));if(f){x(mf,10,.036,B=>{let L=D(B,P*.845);return L[1]+=.033,L});for(let B of[.06,.5,.94]){let L=D(B,P*.845);g(kt,L[0],L[1]+.014,L[2],.102,.023,.025)}}for(let B of[_[3],.533,.96]){let L=I(B,0,P)[0],H=L<-n+p?5:1;if(d(kt,1,8-H,(oe,Y,J,Q)=>{let ie=b(L+.008*(oe-.5),H+Q,P);return ie[2]+=P*.005,ie}),B===.96)continue;let W=L+.201,j=y(W)-.119;g(kt,W,j,(v(W)-.003)*P,.111,.027,.009),g(ii,W,j+.009,(v(W)+.009)*P,.093,.017,.018)}let A=l-.279,w=r+.093;x(kt,3,.049,B=>[A-.025*B,r+.03+.059*B,P*(t-.124+.195*B)]),g(kt,A,w,P*(t+.08),.109,.063,.124),g(ur,A+.017,w+.025,P*(t+.08),.098,.051,.115),g(mf,A-.083,w+.013,P*(t+.08),.02,.042,.092)}return m()}function V0(){let{patch:i,oval:e,end:t}=N0(),n=(r,o,a,c,l)=>i(r,24,1,(h,f)=>[qs(Kr*h)*gn(o,a,f),Ds(Kr*h)*gn(o,a,f),gn(c,l,f)]),s=[[.645,-.327],[.921,-.288],[1,-.214],[1,-.092],[.981,-.086],[.981,-.059],[1,-.053],[1,.048],[.981,.054],[.981,.081],[1,.087],[1,.214],[.928,.297],[.76,.341],[.648,.323]];i(kv,24,s.length-1,(r,o,a,c)=>[qs(Kr*r)*s[c][0],Ds(Kr*r)*s[c][0],s[c][1]]),n(ii,.665,.582,.331,.342),n(aa,.59,.586,.34,.17),n(pf,0,.667,.17,.17),n(aa,.182,.504,.204,.204);for(let r=0;r<5;r++){let o=Kr*r/5;for(let a of ra){let c=(l,h,f)=>{let u=.132+h*.481,d=o+(a*.269+.057*(2*l-1))*h+.089*(2*l-1);return[u*qs(d),u*Ds(d),.372-.047*h+f]};i(mf,1,3,(l,h)=>c(l,h,0));for(let l of[0,1])i(aa,1,3,(h,f)=>c(l,f,-h*.067))}e(kt,.117*qs(o),.117*Ds(o),.379,.024,.024,.017,4,3)}return n(ii,.163,.163,.219,.376),n(mf,.163,0,.376,.376),n(kt,.064,0,.381,.381),t()}var G0=[16752647,2237747,9935258,8135460,3422270,16162828,1912884,14145491,2898251,11911107,15307523,14934231,3489099,5725795,1590864];function zv(i){let e=new Xa({side:Wt,vertexColors:!0,clearcoat:1,clearcoatRoughness:.18});return e.customProgramCacheKey=()=>"automotive-"+Number(i),e.onBeforeCompile=t=>{t.vertexShader=`attribute vec4 coat;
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
   `).replace("#include <metalnessmap_fragment>","float metalnessFactor=vCoat.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vLamp;").replace("#include <lights_physical_fragment>",et.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = vCoat.z;"))},e}function Yv(i){let e=new zi({transparent:!0,depthWrite:!1,side:ki,polygonOffset:!0,polygonOffsetFactor:-.7,polygonOffsetUnits:-2});return e.customProgramCacheKey=()=>"car-pools-"+Number(i),e.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 motor;attribute vec4 dims;varying vec2 road;varying vec4 shape;varying vec3 lamps;varying vec2 carProjection;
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
   `)},e}function k0(i,e,t=!1){let n=new _n;if(n.name="Curbside",e===4||e===19)return n;let{PI:s}=Math,r=i.x/2,o=i.z/2,a=[1,-1],c=[],l=[],h=[0,0,0],f=[],u=15711+e*2341;function d(){return(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296}function g(N,T,_,A=!1,w=-.26){let B=c.length,L=(B*7+e*3+Math.floor(d()*2))%3,H=new Be(G0[(B*7+e*23+Math.floor(B/5)*2)%G0.length]),W=.974+d()*.059,[j,oe,Y,J]=gf[L],Q={j:B,x:N,z:T,yaw:_,roadY:w,scale:W,color:H,length:j,width:oe,axle:Y*W,wheel:J*W,type:L,b:h[L]++,seed:d()*43,active:A};return c.push(Q),A||l.push(Q),Q}for(let N=-4;N<=4;N++)Math.abs(N)<2||Math.abs(N*7.4)<r*.49||d()>.25&&g(N*7.4,o+7.46,s);for(let N of a){if([5,6,7,11,12,13].includes(e)&&N<0)continue;let T=N>0?7:6,_=[];for(let B=0;B<T;B++)_.push(g(0,0,0,!0));let A=4.1+d()*2.1,w=22+e*9+N*7;f.push({drive(B,L,H){for(let W=0;W<T;W++){let j=_[W],oe=L*A,Y=N*(94-(w+oe+W*188/T+j.seed*.14)%188);H(j,Y,o+(N>0?10.5:13.6),N>0?s:0,oe/j.wheel,0,0,0)}}})}let x=zv(t);function m(N,T,_,A,w=!1){let B=new As(T,_,A);return B.receiveShadow=!0,B.frustumCulled=!1,B.name=N,B.instanceMatrix.setUsage(Lr),w&&T.setAttribute("enamel",new bs(new Float32Array(A*3),3)),T.setAttribute("motor",new bs(new Float32Array(A*3),3).setUsage(Lr)),T.addEventListener("dispose",()=>B.dispose()),n.add(B),B}let p=h.map((N,T)=>N?m(["Sedans","Crossovers","Hatchbacks"][T],O0(T),x,N,!0):null),S=m("Wheels",V0(),x,c.length*4,!0),v=new Ts(t?23:9.1,t?12:7).rotateX(-s/2).translate(t?4.84:0,.018,0);v.setAttribute("dims",new bs(new Float32Array(4*c.length),4));let y=m("Tire shadows and driving lights",v,Yv(t),c.length);y.receiveShadow=!1,y.renderOrder=2,y.userData.skipAO=!0;for(let N of c){let{j:T,color:_,length:A,width:w,axle:B,scale:L,b:H,type:W}=N;p[W].geometry.attributes.enamel.setXYZ(H,_.r,_.g,_.b),v.attributes.dims.setXYZW(T,A,w,B/L,w-.073)}let R=new Ue,C=new Ue,E=new Ue,F=new k;function b(N,T,_,A,w=0,B=0,L=0,H=0){let{j:W,b:j,type:oe,scale:Y,active:J}=N,Q=p[oe],[,,ie,ae]=gf[oe];R.makeRotationY(A).scale(F.setScalar(Y)).setPosition(T,N.roadY,_),Q.setMatrixAt(j,R),y.setMatrixAt(W,R),Q.geometry.attributes.motor.setXYZ(j,L,H,+J),v.attributes.motor.setXYZ(W,L,H,+J);let ye=4*W;for(let _e of a)for(let G of a){let re=_e===1?B:0;C.makeRotationY(re+(G<0?s:0)).setPosition(_e*ie,ae,G*(N.width-.077)),E.makeRotationZ(-G*w).scale(F.setScalar(ae)),S.setMatrixAt(ye++,C.multiply(E).premultiply(R))}}for(let N of l)b(N,N.x,N.z,N.yaw);let M=0;function I(N){M+=N;for(let T of f)T.drive(N,M,b);for(let T of n.children)T.instanceMatrix.needsUpdate=!0,T.geometry.attributes.motor.needsUpdate=!0}I(0),n.userData.environment=N=>{x.envMap=N,x.envMapIntensity=t?.87:1.02,x.needsUpdate=!0};let D=new Ue,P=new Js,O=new di(new k(-r-18,-.27,-o-18),new k(r+18,1.56,o+18));return n.userData.step=(N,T)=>!n.visible||T&&(O.distanceToPoint(T.position)>240||(T.updateMatrixWorld(),P.setFromProjectionMatrix(D.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)),!P.intersectsBox(O)))?!1:(I(Math.max(0,Math.min(.17,N))),!0),n}var{sin:rt,cos:xn,sqrt:Xv,PI:ca,abs:Ud,min:Zv,max:la,atan2:Kv,acos:H0}=Math,Dd=2*ca,{lerp:W0,clamp:jr,smoothstep:Jr}=Xt,dr=[-1,1],ri=(i,e)=>new Be(i).multiplyScalar(e),hs=3482656,xf=11768147,Jv=2106155,vf=15262417,z0=[12088402,14787969,9131072,13470051,15646112,6897459,12353111,14130560],Y0=[[9922376,vf,3159617,hs],[2371903,13420718,4537911,15130058],[6957113,1710623,2368819,2104093],[13748398,6107686,5069412,7492154],[2443587,14537916,3289911,13284760],[5525058,13019793,3425108,2301984],[4081236,vf,2368812,2170401],[7754054,12891028,3223610,6044201],[3420729,9988172,4410201,2760992],[8409656,15459288,12891802,hs],[4610148,15854040,2303014,11708821],[3225915,13415838,7364946,2433317]],X0=[2169624,3548442,1512728,4335649,8872774,6971998,2826266,10517848];function jv(){let i=[],e=0,t=0,n=32768,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Uint16Array(n*4),a=new Float32Array(n*4),c=new Uint32Array(n*6);function l(m,p){let S=new m.constructor(p);return S.set(m),S}function h(m,p,S,v=0){let y=new Ro,R=m?.userData.origin;return y.position.set(p,S,v),y.userData.origin=y.position.clone(),m&&(m.add(y),y.position.sub(R)),y.userData.key=i.length,i.push(y),y}function f(m,p,S,v,y,R=y,C=!1){let E=e;E+m*(p+1)>n&&(n=Math.max(E+m*(p+1),2*n),s=l(s,3*n),r=l(r,3*n),o=l(o,4*n),a=l(a,4*n),c=l(c,6*n));let F=new Be(S);for(let b=0;b<=p;b++)for(let M=0;M<m;M++){let[I,D,P,O=0,N=1]=v(M*Dd/m,b/p,b),T=e*3,_=e++*4;if(s[T]=I,s[T+1]=D,s[T+2]=P,r[T]=F.r*N,r[T+1]=F.g*N,r[T+2]=F.b*N,o[_]=y.userData.key,o[_+1]=R.userData.key,a[_]=1-O,a[_+1]=O,b){let A=E+(b-1)*m+M,w=E+(b-1)*m+(M+1)%m;c[t++]=A,c[t++]=C?w+m:w,c[t++]=C?w:w+m,c[t++]=A,c[t++]=C?A+m:w+m,c[t++]=C?w+m:A+m}}}function u(m,p,S,v,y,R,C,E,F=8,b=5,M=0,I=0){f(F,b,p,(D,P)=>{let O=ca*(P-.5)*.983,N=xn(O),T=R*N*rt(D),_=C*rt(O),A=E*N*xn(D),w=_*xn(I)-A*rt(I);return[S+T*xn(M)-w*rt(M),v+w*xn(M)+T*rt(M),y+A*xn(I)+_*rt(I),0,.845+.155*rt(O)]},m)}function d(m,p,S,v,y=m,R=12,C=0){f(R,v.length-1,p,(E,F,b)=>{let[M,I,D,P=0,O=0,N=1,T=0]=v[b],_=rt(E*4+1.4*M)*.47+rt(M*57+E*2+.4)*.29+rt(125*M+rt(E)*2)*.21,A=1+C*_;return[S+T+I*rt(E)*A,M,D*xn(E)*A+P,O,N*(1+C*1.55*_)]},m,y)}function g(m,p,S,v,y){let R=new k(...S),C=new k(...v),E=C.clone().sub(R).normalize(),F=E.clone().cross(new k(0,0,1));F.length()<.01&&F.copy(E).cross(new k(1,0,0)),F.normalize().multiplyScalar(y);let b=F.clone().cross(E);f(5,1,p,(M,I)=>R.clone().lerp(C,I).addScaledVector(F,rt(M)).addScaledVector(b,xn(M)).toArray(),m,m,!0)}function x(){let m=new xt;m.setIndex(new Bt(e<=65535?new Uint16Array(c.subarray(0,t)):c.subarray(0,t),1));for(let[v,y,R]of[["position",s,3],["color",r,3],["skinIndex",o,4],["skinWeight",a,4]])m.setAttribute(v,new Bt(y.subarray(0,e*R),R));m.computeVertexNormals();let p=new Pa(i),S=new Cr(m,new $n({vertexColors:!0,roughness:.78,metalness:.018,side:Wt}));S.name="Passersby",S.frustumCulled=!1,S.receiveShadow=!0;for(let v of i)v.parent||S.add(v);return S.bind(p),m.addEventListener("dispose",()=>p.dispose()),S}return{bone:h,grid:f,oval:u,loft:d,seam:g,end:x}}function Qv(i,e,t){let{grid:n,oval:s,loft:r,seam:o}=i,{tone:a,hair:c,fem:l,style:h,eyewear:f,age:u}=t,d=ri(a,.54),g=ri(c,.38),x=l?10047302:ri(a,.644),m=.038,p=l?.96:1.024,S=[[1.532,.016,.022,.069,.52],[1.541,.038,.046,.048,.66],[1.56,.057,.072,.024,.81],[1.584,.067,.086,.011,.95],[1.604,.073,.091,.004,.91],[1.619,.077,.093,.001,.96],[1.634,.079,.094,.002,1],[1.651,.078,.096,.003,.92],[1.669,.078,.099,.003,1],[1.689,.081,.099,.002,1],[1.718,.079,.096,-.002,1],[1.747,.069,.081,-.003,1],[1.764,.047,.052,-.005,.94],[1.772,.022,.023,-.005,.93],[1.773,.002,.003,-.005,1]];n(22,S.length-1,a,(R,C,E)=>{let[F,b,M,I,D]=S[E],P=rt(R)*b*p,O=xn(R)*M+m+I;if(xn(R)>.45){let N=Math.exp(-((Ud(P)-.031)**2)/192e-6-(F-1.65)**2/137e-6);O-=.009*N,D*=1-.247*N,!l&&E<=2&&h%2===1&&(D*=.64)}return[P,F,O,0,D]},e),r(e,a,0,[[1.602,.007,.004,.137,0,.6],[1.61,.012,.013,.145,0,.7],[1.618,.012,.011,.151],[1.628,.008,.011,.147],[1.652,.007,.008,.137],[1.672,.009,.006,.131]],e,8),s(e,x,0,1.582,.135,.02,.0046,.004,9,4),s(e,ri(x,1.29),0,1.577,.135,.018,.0035,.004,9,4);for(let R of dr){s(e,a,.012*R,1.611,.144,.006,.005,.007,6,4),s(e,a,.077*R,1.624,.027,.009,.028,.014,8,5,-.116*R),s(e,d,.084*R,1.629,.028,.003,.014,.009,6,4),l&&h%3!==1&&s(e,xf,.082*R,1.597,.033,.004,.008,.004,6,4);let C=R*.031;s(e,d,C,1.648,.123,.017,.007,.006,8,4,0,0),s(e,14665646,C,1.649,.126,.015,.004,.005,8,4),s(e,2497559,C,1.649,.131,.005,.005,.0021,6,4),o(e,g,[R*.019,1.653,.132],[R*.047,1.654,.122],.0015),o(e,ri(c,.69),[R*.013,1.667,.141],[R*.039,1.673,.131],.003),o(e,ri(c,.69),[R*.039,1.673,.131],[R*.059,1.666,.111],.0023),f&&(s(e,1974307,C*1.14,1.648,.144,.035,.022,.0063,10,5),s(e,3095104,C*1.14,1.649,.146,.031,.018,.0051,10,5),o(e,g,[R*.068,1.656,.144],[R*.081,1.648,.033],.003))}f&&o(e,g,[-.02,1.652,.145],[.02,1.652,.145],.003);let v=l&&h%3!==1,y=h%3===1;if(n(24,11,c,(R,C)=>{let E=xn(R),F=rt(R),b=W0(v?1.499:1.571,y?1.721:1.704,Jr(E,-.33,.607))-.007*rt(3*R)+.017*rt(R)*rt(R),M=W0(b,1.797,C),I=la(0,(M-1.689)/.108),D=Xv(la(1e-4,1-I*I))*(1.036+.023*rt(R*9+C*2)+.022*rt(6*R-C*4))*(v?1:1-.191*(1-Jr(M,1.55,1.643))*(1-Jr(E,-.53,.24)));return[.091*F*D*p+.004*C,M,m-.004+D*.113*E,0,.78+.19*C+.081*xn(R*10+C*2)]},e),v)for(let R of dr)for(let C=0;C<4;C++){let E=1.33+C*.458;s(e,ri(c,.86+.097*C),R*.077*rt(E),1.571-C*.012,m+.084*xn(E)-.021,.027,.146,.035,7,6,R*.066,.206)}else l?s(e,c,0,1.691,-.072,.054,.059,.053,12,7):h%3===0?s(e,c,-.009,1.736,.076,.081,.044,.063,11,6,.125):u<.2&&s(e,ri(c,1.27),0,1.757,.014,.087,.052,.103,11,6)}function $v(i,e,t){let{bone:n,oval:s,loft:r,seam:o}=i,{style:a,idle:c}=t,[l,h,f,u]=Y0[a%Y0.length],d=t.fem,g=e(),x=z0[Math.floor(e()*z0.length)],m=X0[Math.floor(e()*X0.length)],p=(d?.896:.963)+e()*.092,S=a%3!==0,v=a%4===1,y=!t.dusk&&e()<.33,R=n(null,0,0),C=n(R,0,.923),E=n(C,0,1.074),F=n(E,0,1.517,.019),b=[],M=[],I=d?.166:.192,D=d?.097:.094,P=d?.908:1.008;Qv(i,F,{tone:x,hair:m,fem:d,style:a,eyewear:y,age:g}),r(E,x,0,[[1.414,.068,.064,.013,0,.52],[1.485,.055,.061,.013],[1.546,.049,.058,.021,.61,.69],[1.589,.053,.056,.022,1,.44]],F);let O=S?.894:.946;if(r(C,f,0,[[.807,.092,.067,-.017,0,.44],[.856,.162,.11,-.022,0,.71],[.94,.17,.113,-.02,0,.78],[1.028,.142,.102,-.012,0,.48]],C,13,.045),r(C,l,0,[[O,.205,.141,-.009,0,.6],[O+.015,.21,.144,-.008,0,.78],[.985,.198,.135,-.009,.06],[1.05,.179*P,.129,-.01,.22,.8],[1.079,.182*P,.121,-.014,.48],[1.149,.162*P,.115,-.013,.81],[1.253,.184*P,.127,0,1],[1.337,.202*P,.136,.009,1],[1.398,.207*P,.123,.002,1],[1.443,.211*P,.097,-.003,1],[1.477,.133*P,.083,.008,1],[1.503,.064,.071,.014,1,.81],[1.488,.038,.051,.018,1,.51]],E,16,.041),S){r(E,h,0,[[1.106,.011,.014,.104],[1.214,.034,.025,.109],[1.331,.067,.032,.119],[1.412,.073,.021,.114],[1.487,.046,.026,.073]],E,10),o(E,ri(l,.716),[0,1.106,.113],[0,.871,.131],.004);for(let N of dr)o(E,ri(l,1.18),[N*.011,1.136,.123],[N*.089,1.387,.137],.015),o(E,ri(l,.84),[N*.089,1.387,.137],[N*.061,1.478,.089],.019),o(C,ri(l,.54),[N*.083,1.001,.095],[N*.141,1.063,.06],.005);for(let N=0;N<3;N++)s(C,xf,.012,.941+N*.065,.127,.006,.006,.005,6,3)}else r(E,ri(l,.64),0,[[1.464,.093,.083,.008],[1.494,.093,.085,.012],[1.508,.069,.066,.013]],E);if(v){s(E,hs,0,1.23,-.163,.151,.224,.101,12,8),s(E,ri(hs,1.49),0,1.169,-.231,.136,.107,.058,10,6);for(let N of dr){let T=N*.121;o(E,hs,[T,1.068,-.165],[T,1.484,-.053],.023),o(E,hs,[T,1.484,-.055],[T,1.438,.093],.022),o(E,hs,[T,1.438,.093],[T,1.304,.132],.021),o(E,hs,[T,1.304,.132],[T*1.3,1.124,-.066],.019)}}if(d&&a%2===0){let N=a===2?12624514:10570810;r(E,N,0,[[1.4,.104,.101,.034,0,.65],[1.453,.109,.106,.027],[1.481,.102,.108,.021,0,.82],[1.521,.082,.088,.011]],E,14,.079),s(E,N,.061,1.324,.14,.041,.159,.022,7,5,-.37,.082)}for(let N of dr){let T=D*N,_=I*N,A=n(C,T,.923),w=n(A,T,.493),B=n(w,T,.075),L=n(E,_,1.408),H=n(L,_,1.122),W=n(H,_,.864);if(b.push({upper:L,elbow:H,hand:W,s:N}),M.push({thigh:A,knee:w,foot:B,s:N}),r(w,f,T,[[.092,.047,.048,-.003,0,.61],[.113,.063,.066,-.006],[.135,.069,.063,-.01,0,.76],[.147,.062,.064,-.004],[.197,.061,.059,-.009],[.332,.078*P,.086,-.022],[.414,.074*P,.067,-.013,0,.83],[.476,.073*P,.077,.004,.3],[.503,.072*P,.082,.006,.591],[.553,.078*P,.077,.003,.922],[.681,.087*P,.093,.005,1],[.805,.097*P,.106,.001,1,.929],[.878,.094*P,.114,-.014,1,.81],[.94,.074,.089,-.017,1,.61]],A,12,.075),r(B,u,T,[[.018,.059,.136,.056,0,.45],[.047,.061,.142,.056],[.067,.061,.134,.057],[.082,.053,.084,.012],[.111,.047,.062,-.005],[.136,.046,.049,-.009,0,.61]],B,12),r(B,u===vf?vf:Jv,T,[[.001,.058,.134,.056,0,.4],[.016,.062,.145,.056],[.024,.061,.144,.056]],B,12),a%2===1)for(let j=0;j<3;j++)o(B,h,[T-.028,.109-.008*j,.058+j*.016],[T+.028,.109-.008*j,.058+j*.016],.0024);r(H,l,_,[[.855,.038,.041,0,0,.55],[.868,.048,.052],[.904,.047,.051,0,0,.7],[.929,.052,.055],[1.014,.058,.064,-.005],[1.085,.056,.063,-.003,.093,.81],[1.122,.059,.066,-.002,.481],[1.169,.061,.066,0,.872],[1.266,.072*P,.079,.002,1],[1.371,.074*P,.085,0,1],[1.422,.069*P,.081,0,1],[1.455,.046,.06,0,1],[1.466,.016,.023,0,1]],L,10,.073),r(W,x,_,[[.761,.023,.039],[.802,.026,.041],[.852,.027,.031],[.893,.031,.034]],W,8);for(let j=0;j<4;j++)s(W,x,_-.013*N,.745-(j===1||j===2?.006:0),-.029+.018*j,.012,.044,.011,5,4,-N*.26);if(s(W,x,_-.014*N,.802,.038,.014,.044,.014,6,4,N*.29,-.51),a%3===1&&N<0&&r(W,xf,_,[[.839,.033,.039],[.857,.033,.039]],W,8),N===1&&a%4===2){s(W,hs,_+.037,.496,.014,.064,.143,.172,11,7);for(let j of dr)o(W,hs,[_+.036,.595,.121*j],[_,.753,0],.009);s(W,xf,_+.102,.534,.021,.005,.011,.027,6,4)}}return{root:R,hips:C,back:E,head:F,arms:b,legs:M,scale:p,slot:t}}function e6(i,e,t){function s(r,o){return[154/2-((r-i+1.45+154/2)%154+154)%154,e+t,-ca*.5+(o<0?ca:0)]}return{L:154,path:s}}function t6(i,e){let t=new Ts(1,1).rotateX(-ca/2),n=new zi({color:591880,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});n.onBeforeCompile=l=>{l.vertexShader=`varying vec2 contact;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=position.xz*2.;`),l.fragmentShader=`varying vec2 contact;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   diffuseColor.a*=${e?".38":".49"}*(1.-smoothstep(.0,1.,dot(contact,contact)));`)},n.customProgramCacheKey=()=>"shoeprints"+Number(e);let s=new Ue,r=new k,o=new As(t,n,i*3);o.name="Footfall",o.frustumCulled=!1,o.renderOrder=2,o.userData.skipAO=!0,t.addEventListener("dispose",()=>o.dispose());function a(l,h,f,u,d,g,x){s.makeRotationY(d).scale(r.set(g,1,x)).setPosition(h,f,u),o.setMatrixAt(l,s)}function c(l,h,f,u,d,g,x){let m=xn(d),p=rt(d);for(let v=0;v<2;v++){let{x:y,z:R,h:C}=x[v],E=g*jr(1-C*3.51,.21,1);a(3*l+v,h+g*(y*m+p*R),f+.009,u+g*(R*m-p*y),d,.29*E,.612*E)}let S=e?.214:.716;a(3*l+2,h+g*S*.72,f+.008,u-g*S*.53,-.93,.785*g,(1.13+2.19*S)*g)}return{o,feet:c}}function n6(i,e,t,n){let{root:s,hips:r,back:o,head:a,arms:c,legs:l,scale:h,slot:f}=i,{idle:u,phase:d,pace:g,dir:x}=f,m=e+d*7,p=u?0:g*e,[S,v,y]=u?[f.x,f.z,f.angle]:f.route.path(f.start+x*p,x);s.position.set(S,f.y,v),s.rotation.y=y,s.scale.setScalar(h);let R=.626+.039*rt(d*11),C=(d+p/(2*R*h))%1,E=Dd*C,F=rt(m*1.648);r.position.y=u?.917+.0012*F:.902-.0195*xn(E*2),r.position.x=u?.024*rt(m*.57):.022*rt(E),o.rotation.z=u?.025*rt(m*.57):-.029*rt(E),o.rotation.y=u?.086*rt(m*.998):-.082*xn(E),o.rotation.x=.032+.008*F,a.rotation.y=.18*rt(m*.817)+.076*xn(m*1.9)+.045*xn(E),a.rotation.x=.028+.048*rt(m*1.043)+.018*rt(E*2);let b=[];for(let M=0;M<2;M++){let{s:I,thigh:D,knee:P,foot:O}=l[M],{upper:N,elbow:T,hand:_}=c[M],A=(C+M*.5)%1,w,B=0,L=0;if(u)w=I*(.044+.023*rt(d*4));else{let _e=(A-.59)/.41000000000000003,G=Jr(A,.396,.59);w=R*(.478-2*A),L=.794*G-.12*(1-Jr(A,0,.087)),B=.121*G+.009*(1-Jr(A,0,.067)),A>.59&&(w+=2*R*_e*_e*(3-2*_e),L=.794-.914*Jr(_e,.113,.894),B=.121*(1-_e)+.064*rt(ca*_e)+.009*_e)}let H=r.position.y-.075-B,W=jr(Math.hypot(H,w),.15,.84799),j=.43,oe=.418,Y=Kv(w,H)+H0(jr((j*j+W*W-oe*oe)/(2*j*W),-1,1)),J=H0(jr((W*W-j*j-oe*oe)/(2*j*oe),-1,1));D.rotation.x=-Y,P.rotation.x=J,O.rotation.x=L+Y-J,D.rotation.z=I*(u?.038:-.021)-r.position.x*.919,O.rotation.y=I*.068,b.push({x:I*(u?.129:.079),z:w+.049,h:B});let Q=f.style%4===2&&I>0,ie=u?.056*rt(m*1.091+I):.326*xn(Dd*A-.31);if(N.rotation.x=Q?.084+.34*ie:.118+ie,N.rotation.z=I*(Q?.202:.116+.026*rt(m*1.387+I)),T.rotation.x=Q?-.133:-.257-.153*la(0,-ie*3),u&&!Q&&(f.style+M)%3===1){let ae=.5+.5*rt(m*1.6+M);N.rotation.x=-.144*ae,T.rotation.x=-.78-.607*ae,T.rotation.y=-I*.639}_.rotation.x=.088*rt(E+I)}t.feet(n,S,f.y,v,y,h,b)}function Z0(i,e,t=!1){let n=new _n;n.name="Sidewalk",n.userData.step=()=>!1;let s=i.x*.5,r=i.z*.5,o=e===3?16:0,a=[3,4,5,16,17,20].includes(e),c=31261+e*1287,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,h=jv(),f=[];function u(v){let y=f.length;f.push($v(h,l,{style:(e*7+y*5)%12,fem:(e+y)%2===1,dusk:t,y:-.004,phase:l(),...v}))}function d(v,y,R){for(let C of dr)u({idle:!0,x:v+.561*C,z:y+.11*C,y:R,angle:-C*1.798+.19*l()})}let g=jr(o+4.31,-s+2,s-1.88);d(g,r+.798,-.004),a&&d(jr(o-4.19,-s+2,s-2),r+.826,-.004),s>13&&d(-s*.43,r+20.103,-.049);for(let v of dr){let y=e6(s,r,v>0?1.779:2.589),R=v>0?1.167+.08*l():1.287+.131*l(),C=a?8:6;for(let E=0;E<C;E++){let F=E===0?s-1.45-jr(o+v*(a?2.41:3.64),-s+2.5,s-2.5):s-1.45+y.L*((E+.33*(l()-.5))/C);u({route:y,dir:v,start:F,pace:R,fem:(e+E+ +(v>0))%2===1})}}let x=h.end(),m=t6(f.length,t);n.add(x,m.o);let p=0;function S(){for(let v=0;v<f.length;v++)n6(f[v],p,m,v);m.o.instanceMatrix.needsUpdate=!0}return S(),n.userData.step=(v,y)=>{if(!n.visible||v<=0)return!1;if(y){let{x:R,y:C,z:E}=y.position;if(Math.hypot(la(0,Ud(R)-s-23),la(0,C-2),la(0,Ud(E)-r-23))>181)return!1}return p+=Zv(.17,v),S(),!0},n}var l9=Math.PI*2,{sin:c9,cos:h9,max:f9,min:u9}=Math,i6=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s6="#c4c7c3";var Ui="#26313a",qd="#b5a596",r6="#726e69";function K0(i,e,t=1){for(let n of i.children){let s=n.material,r=s.name;r.includes("neon")&&(s.emissiveIntensity=e?2.42*t:.1),r.includes("glass")&&(s.roughness=.22,s.metalness=.48,(r==="warmglass"||r==="lightglass")&&(s.emissive.set(r==="warmglass"?16758381:11525887),s.emissiveIntensity=e?.68:.062))}return i}function o6(i,e,t,n,s,r){let o=i.box,a=i.cyl,c=i.beam;a(e,3.96,t,.076,.133,7.92,Ui,12);for(let[u,d,g]of[[.35,.24,.71],[.74,.18,.11],[.87,.15,.14],[2.62,.12,.08],[7.63,.12,.18],[7.91,.17,.087]])a(e,u,t,d,d*1.06,g,Ui,12);for(let u=0;u<8;u++){let d=u*.786;c([e,.22+u*.95,t],[e,.32+u*.95,t],.253-u*.011,.252-u*.011,"#37434b")}let l=[e,7.61,t];for(let u=1;u<=10;u++){let d=[e,7.61+.77*Math.sin(u*.208),t+3.51*(1-Math.cos(u*.157))];c(l,d,.092,.13,"#4c5053"),l=d}if(c([e,7.03,t],[e,8.31,t+2],.065,.081,Ui),o(e,8.26,t+3.61,.49,.27,1.29,"#626d6c"),o(e,8.116,t+3.67,.425,.047,1.06,"neon#ffe8bd"),!r)return;let h=n.length*.133+.59;o(e,4.72,t+.095,h,.429,.069,"#dee5d8"),o(e,4.72,t+.138,h-.042,.388,.054,"#144037"),i.text(n,e,4.72,t+.179,h-.193,.235,"#e5e7cb"),o(e,4.083,t+.13,1.082,.363,.053,"#e9ede5"),o(e,4.083,t+.166,1.002,.275,.052,"#262626"),i.text("ONE WAY",e,4.083,t+.212,.869,.163,"#eeeeee");let f=e+s*.456;o(f,5.85,t+.074,.376,1.24,.312,"#ad6c1b"),o(f,5.85,t+.228,.338,1.208,.059,Ui),c([e,5.62,t],[f,5.62,t],.086,.155,Ui);for(let u=-1;u<2;u++){let d=5.85+u*.387;a(f,d,t+.27,.153,.147,.081,Ui,16,Math.PI/2),a(f,d,t+.329,.12,.122,.04,u<0?"neon#49ffc4":u?"#5a221f":"#54381a",16,Math.PI/2),o(f,d+.153,t+.372,.304,.057,.205,Ui)}o(f,2.92,t,.57,.638,.298,"#a16d28"),o(f,2.92,t+.154,.514,.576,.058,"#141922");for(let u of[-2,-1,0,1])o(f+.06*u,2.98+.027*Math.cos(u),t+.2,.048,.28,.042,"neon#ffa252");o(f-.022,2.867,t+.201,.254,.137,.034,"neon#ff942e")}function a6(i,e,t){let n=i.cyl,s="#7c2820";n(e,.362,t,.143,.179,.723,Ui,12);for(let r of[.082,.178,.609,.78])n(e,r,t,.204,.211,.056,s,12);n(e,.849,t,.073,.18,.17,"#aba9a0",12),n(e,.938,t,.047,.059,.098,Ui,6),n(e,.466,t,.085,.089,.512,Ui,12,0,Math.PI/2),n(e,.462,t+.156,.112,.114,.238,s,12,Math.PI/2)}function J0(i,e){let{id:t,w:n,d:s,h:r}=i,o=new _n,a=Cl(),c=Cl(!0),l=a.box,h=a.cyl,f=s/2,u=n/2,d=t===4||t===19,g=[5,17,18,19,20].includes(t),x=i6(967*t+7),m=new _n,p=q0(x);l(0,-1.01,0,5700,.557,5700,"#292933"),l(0,-.449,0,295,.38,245+s,r6),l(0,-.1375,0,264,.275,s+12.24,qd),l(0,-.1425,f+23.12,271,.238,9.4,qd),d&&l(0,-.138,f+26,262,.274,44,qd),g&&l(0,-.162,f+102,335,.264,154,"#364231");for(let E=-55;E<=55;E++)if(l(E*2.37,.003,f+3.024,.011,.006,6.13,"#72665f"),l(E*2.37,-.105,f+6.118,2.345,.225,.206,"#a29e8e"),l(E*2.37,-.111,f+18.43,2.335,.169,.162,"#96958b"),!d)for(let F of[9.039,12.127,15.275])l(E*2.37,-.249,f+F,1.287,.012,.091,F===12.127?"#e2be7e":"#cbc9bf");for(let E of[1.55,3.27,4.84,5.92])l(0,.003,f+E,263,.006,.012,"#7d7168");for(let E of[-1,1]){let F=u+(E===1&&t===3?63:10+3*x());for(let b=0;b<3;b++){let M=18+Math.floor(x()*7),I=g?17+x()*14:24+x()*26;Rd(c,E*(F+M/2),f-.51-x()*2.1,M,I,73+t*18+E*6+b),F+=M+.48}for(let b=0;b<3;b++){let M=E*(13.3+b*25.1);c.group(M,0,-f-18,0,()=>Rd(c,0,0,24.9,18+16*x(),t*327+b+E*7))}if(!d){for(let b=0;b<11;b++)l(E*(u+5.1),-.242,f+6.67+b*1.07,3.62,.011,.51,"#e6ddcb");l(E*(u+2.12),-.244,f+12.24,.267,.018,11.61,"#e6ddcb")}for(let b=0;b<4;b++){let M=E*(u+(t===3&&E===1?23:2.1)+b*23.11);if(o6(a,M,f+5.38,i.avenue,E,b===0),a6(a,M+E*3.31,f+5.48),b>0||g){let I=M+E*11.6;p.tree(I,f+4.92,5.9+4*x(),.03,b>1),l(I,.026,f+4.94,1.72,.065,1.42,Ui);for(let D=-4;D<=4;D++)l(I+D*.163,.068,f+4.93,.057,.024,1.29,"#48525a")}if(g)for(let I=0;I<4;I++)p.tree(E*(13+b*21+x()*22),f+27+I*12,6+10*x(),-.01,!0)}if(g||d)for(let b=0;b<7;b++){let M=E*(u*.53+b*3);l(M,.404,f+4.47,2.82,.809,.961,"#85705a"),p.hedge(M,f+4.46,.792,2.62,.839,.78,12)}}if(t===4){for(let E=0;E<=26;E++)l(0,.003,f+2.14*E,150,.005,.029,"#6e665f");for(let E of[-1,1])for(let F=0;F<8;F++){let b=E*15,M=f+10+F*4.85;h(b,2.78,M,.047,.079,5.5,s6,9),h(b,.23,M,.133,.195,.49,Ui,10),l(b+E*.618,4.8,M,1.162,.663,.034,["#8f4429","#253f82","#ad8063","#bf3333"][F%4]),a.ball(b,5.61,M,.119,.119,.119,"gold")}}p.out(m);let S=K0(a.end(),e,.654),v=K0(c.end(),e,.38);D0(v,e);let y=new k(n,r,s),R=k0(y,t,e),C=Z0(y,t,e);return o.add(S,v,m,R,C),{group:o,people:C,traffic:R}}function j0(i,e){let t=new ut({side:Cn,fog:!1,depthWrite:!1,uniforms:{dark:{value:i?1:0},twilight:{value:e?1:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.)).xyww;}",fragmentShader:`varying vec3 ray;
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
  vec3 top=mix(vec3(.052,.216,.517),mix(vec3(.0026,.005,.022),vec3(.012,.045,.171),twilight),dark);
  vec3 rim=mix(vec3(1.,.90,.746),mix(vec3(.064,.04,.09),vec3(.631,.218,.183),twilight),dark);
  vec3 sky=mix(top,rim,horizon)+vec3(.085,.038,.012)*exp(-abs(v.y)*18.)*dark+vec3(.015,.04,.095)*pow(max(0.,a),6.)*(1.-horizon)*.644;
  vec2 q=(v.xz+.41)/(.08+h);
  float amp=.5,n=0.;
  for(int i=0;i<6;i++){n+=amp*value(q);amp*=.52;q=mat2(1.814,.879,-.879,1.814)*q;}
  float cloud=smoothstep(.39,.81,n)*smoothstep(0.,.16,h);
  sky=mix(sky,mix(vec3(1.4),vec3(.053,.049,.094),dark),cloud*.73);
  vec2 stars=v.xy*1100.;
  float dotstar=pow(hash(floor(stars)),138.)*smoothstep(.25,.024,length(fract(stars)-.5));
  sky+=vec3(.41,.58,.79)*dotstar*dark*(1.-twilight)*smoothstep(.046,.25,h)*(1.-cloud);
  sky+=vec3(.36,.45,.71)*(.14*pow(max(0.,a),85.)+1.68*smoothstep(.99996,.999976,a))*(1.-.78*cloud);
  gl_FragColor=vec4(sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),n=new Ft(new Ir(4370,48,24),t);return n.renderOrder=-10,n.userData.skipAO=!0,n.name="Horizon",n}function Q0(i,e,t){let n=[],s=[],r=[],o=[],a=[],c=[],l=i.angle*Math.PI/180,h=Math.cos(l),f=Math.sin(l),u=i.d/2,d=i.w/2,g=(I,D)=>[(I-i.x)*h-(D-i.z)*f,(I-i.x)*f+(D-i.z)*h],x=0,m=0,p=0,S=0;function v(I,D,P,O,N,T,_=0,A=0){a.push(x,m,p,S),n.push(I,D,P),s.push(O,N,T),r.push(_,A)}let y=I=>o.push(I,I+1,I+2,I,I+2,I+3);function R(I,D,P,O,N,T){let[_,A]=I,[w,B]=D,L=Math.hypot(_-w,A-B);if(L<.15)return;let H=N*(A-B)/L*.5,W=N*(w-_)/L*.5,j=n.length/3;v(_+H,O,A+W,T,P,1,0,0),v(_-H,O,A-W,T,P,1,0,1),v(w-H,O,B-W,T,P,1,L,1),v(w+H,O,B+W,T,P,1,L,0),y(j)}for(let I of e?.roads||[]){let D=I[0];for(let P=1;P<I.length-2;P+=2){let O=g(I[P],I[P+1]),N=g(I[P+2],I[P+3]);Math.hypot(...O)>2600||Math.hypot(...O)<d*.81||R(O,N,2,-.53,D===3?23:D===2?18:11,Math.abs(O[0])%1)}}for(let I of e?.lots||[]){let oe=function(Y,J,Q){let ie=N.map(_e=>new he(_+(_e.x-_)*Q,A+(_e.y-A)*Q)),ae=es.triangulateShape(ie,[]),ye=n.length/3;for(let _e of ie)v(_e.x,J,_e.y,L,0,1,_e.x,_e.y);for(let _e of ae)o.push(ye+_e[0],ye+_e[1],ye+_e[2]);for(let _e=0;_e<ie.length;_e++){let G=ie[_e],re=ie[(_e+1)%ie.length],le=n.length/3,ce=G.distanceTo(re),se=Math.max(1,Math.round(ce/(L<.43?2.18:3.02))),xe=Math.max(1,Math.round((J-Y)/3.48)),de=.53+.47*Math.abs(re.y-G.y)/(ce||1);v(G.x,Y,G.y,L,1,de,0,0),v(G.x,J,G.y,L,1,de,0,xe),v(re.x,J,re.y,L,1,de,se,xe),v(re.x,Y,re.y,L,1,de,se,0),y(le)}},[D,P]=g(I[1],I[2]),O=Math.hypot(D,P);if(O>2540||I[0]<19&&O>657||I[0]<39&&O>1270||I[0]<81&&O>1970)continue;let N=[],T=!1,_=0,A=0;for(let Y=1;Y<I.length;Y+=2){let[J,Q]=g(I[Y],I[Y+1]);Math.abs(J)<d+60&&Math.abs(Q)<u+37&&(T=!0),i.id===3&&Q>u-24&&Q<155&&J>-4&&J<159&&(T=!0),Q>u-1&&Q<u+Math.max(141,i.w*1.89)&&Math.abs(J)<Math.max(30,d*1.08)&&(T=!0),N.push(new he(J,Q)),_+=J,A+=Q}let w=N.length;if(T||w<3)continue;_/=w,A/=w;let B=I[0],L=Math.abs((I[1]*103+I[2]*197)%1543)/1543;A>u&&A<i.h*2.45+u&&Math.abs(_)<d+A*.53&&(B=Math.min(B,6+.132*A+Math.abs(_)*.22)),x=_,m=A,S=B+6,p=N.reduce((Y,J)=>Math.max(Y,Math.hypot(J.x-_,J.y-A)),0);let H=B>88,W=O<658,j=B>161;H&&L<.82?(oe(-.55,B*.38,1),oe(B*.38,B*.72,.79),oe(B*.72,B,.64)):oe(-.55,B,1),(W||j)&&B>29&&L>.25&&(oe(B,B+2.31+L*3,.33),j&&L>.58&&(oe(B+3,B+6.8,.21),oe(B+6,B+18,.023),c.push(_,B+18,A)))}p=0;let C=78581,E=()=>(C=Math.imul(C,1664525)+1013904223>>>0)/4294967296;for(let I=0;I<765;I++){let D=Math.PI*2*E(),P=2270+E()*1550,O=Math.cos(D)*P,N=Math.sin(D)*P,T=28+E()*60,_=18+Math.pow(E(),3)*135,A=E(),w=n.length/3;for(let[B,L,H,W]of[[-T/2,0,0,0],[-T/2,_,0,1],[T/2,_,1,1],[T/2,0,1,0]])v(O-B*Math.sin(D),L,N+B*Math.cos(D),A,1,.43,H*Math.floor(T/4),W*Math.floor(_/4));y(w)}let F=new xt;F.setAttribute("lot",new ht(a,4)),F.setAttribute("position",new ht(n,3)),F.setAttribute("room",new ht(s,3)),F.setAttribute("uv",new ht(r,2)),F.setIndex(o);let b=new ut({side:Wt,uniforms:{night:{value:+t},clearance:{value:location.search.includes("fixedshots")?0:Math.min(56,d*.84+11)}},vertexShader:`
 uniform float clearance;attribute vec4 lot;varying vec3 rnd;attribute vec3 room;varying vec2 st;varying float dist,alt;
 void main(){rnd=room;st=uv;alt=position.y;dist=length(cameraPosition-position);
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
 varying vec3 rnd;varying vec2 st;varying float dist,alt;uniform float night;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
 vec2 f=abs(fract(st)-.5),aa=clamp(fwidth(st)*.47,.006,.39);
 float key=rnd.x;
 float suite=hash(floor(st*vec2(.32,1.))+key*91.);
 float row=hash(vec2(floor(st.y),key*236.));
 float q=hash(floor(st)+key*231.);
 float modern=step(.72,key);
 float windows=(1.-smoothstep(.30-aa.x,.35+aa.x,f.x))*(1.-smoothstep(.26-aa.y,.325+aa.y,f.y));
 windows=mix(windows,(1.-smoothstep(.39-aa.y,.43+aa.y,f.y))*(1.-.8*smoothstep(.42-aa.x,.49+aa.x,f.x)),modern);
 vec3 stone=mix(vec3(.51,.39,.31),vec3(.42,.48,.54),key);
 vec3 wall=stone*(.33+.53*key)*rnd.z*(1.-.18*row);
 wall*=mix(1.,.065,night)*(1.-windows*.74);
 vec3 lamp=mix(vec3(.48,.735,1.),vec3(1.05,.66,.31),smoothstep(.04,.95,fract(key*39.+.26*row)));
 float occ=step(.68,.33*q+.39*suite+.28*row);
 float bar=1.-smoothstep(.022,.04,min(f.x,f.y));
 float bright=.85+.15*hash(floor(st*vec2(6.,3.)));
 float blind=smoothstep(.06,.45,fract(st.y)+q*.45);
 windows*=mix(1.,(1.-.52*bar)*bright*blind,1.-smoothstep(.058,.25,aa.x));
 wall+=windows*lamp*night*(.02+occ*(.186+q*q*.936))*(.68+.32*row);
 wall+=vec3(.16,.064,.017)*night*exp(-alt*.07);
 if(rnd.y<.5)wall=vec3(.19,.21,.245)*mix(1.,.102,night)*(.58+.36*key+.1*hash(floor(st/2.)));
 if(rnd.y>1.5){
  float edge=1.-smoothstep(.02,.125,abs(f.y-.405));
  float pool=pow(max(.0,sin((st.x+key*7.)*.29)),5.);
  float car=step(.49,hash(floor(st*vec2(.124,3.))))*pow(max(.0,cos(st.x*.88)),12.);
  wall=vec3(.115,.117,.14)*mix(1.,.42,night)+night*(vec3(1.,.49,.165)*edge*(.12+.83*pool)+vec3(.97,.49,.26)*.056*pool+car*vec3(.9,.32,.13));
 }
 vec3 fog=mix(vec3(.58,.65,.76),vec3(.038,.045,.082),night);
 float mist=1.-exp(-max(0.,dist-25.)*.000862);
 gl_FragColor=vec4(mix(wall,fog,mist),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),M=new Ft(F,b);if(M.userData.skipAO=!0,M.name="NYC skyline",t&&c.length){let I=new xt;I.setAttribute("position",new ht(c,3)),M.add(new Ua(I,new Io({size:2.45,color:16730163,transparent:!0,opacity:.96})))}return M}var bt=(...i)=>new k(...i),Di=()=>performance.now(),eo=location.search.includes("studio"),Pn,qi,$t,Nl,to=!1,Od=0,ji=!0,Ll=0,ql=!0,$r=0,Ol,oi=null,fs=!1,pr=0,Li=7,rn,Ls,us,Vl,Ai=new Set,Vd=[],Ld=[],nm=0,Nd=0,ha=!1,_f=!matchMedia("(prefers-reduced-motion: reduce)").matches,Ji=new wr,mt=new Yt(42,1,.135,4950),Ns=new el,yf=new $a,$0=new he,em=new nl,Mf=()=>{ji=!0},im;function l6(i){im=i}function c6(i){if(Pn)return;Nl=i,Pn=new Gh({canvas:Nl,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:eo}),Pn.toneMapping=No,Pn.shadowMap.enabled=!0,Pn.shadowMap.autoUpdate=!1,Pn.shadowMap.type=Oc,Ns.castShadow=!0,Ns.shadow.mapSize.setScalar(eo?4096:innerWidth<820?1536:2048),Ji.add(Ns,Ns.target,yf),$t=new Wh(mt,i),$t.enableDamping=!1,$t.rotateSpeed=.697,$t.minDistance=.66,$t.zoomToCursor=!0,$t.screenSpacePanning=!0,$t.addEventListener("start",()=>{oi=null,fs=!1,$r=Di()+140}),$t.addEventListener("change",Mf),i.addEventListener("pointerdown",()=>{pr++,$r=Di()+140}),i.addEventListener("lostpointercapture",()=>{pr=Math.max(0,pr-1),$r=Di()+118,ji=!0}),i.addEventListener("wheel",()=>{$r=Di()+135,ji=!0},{passive:!0}),i.addEventListener("dblclick",n=>tm(n.clientX,n.clientY));let e,t;i.addEventListener("pointerdown",n=>t=n),i.addEventListener("pointerup",n=>{n.pointerType!=="touch"||!t||Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY)>8||(e&&Di()-e.t<318&&Math.hypot(e.x-n.clientX,e.y-n.clientY)<30?(tm(n.clientX,n.clientY),e=null):e={t:Di(),x:n.clientX,y:n.clientY})}),window.addEventListener("blur",()=>{Ai.clear(),pr=0}),window.addEventListener("keydown",n=>{to&&/^[wasdqe]$/i.test(n.key)&&!n.metaKey&&!n.ctrlKey&&(Ai.add(n.key.toLowerCase()),oi=null,fs=!1)}),window.addEventListener("keyup",n=>Ai.delete(n.key.toLowerCase())),qi=a0(Pn,Ji,mt),pl.onStart=(n,s,r)=>Nd=r,pl.onProgress=(n,s,r)=>{Nd=r,nm=s},r0(Mf),window.addEventListener("resize",()=>{to&&rm()})}function sm(i=7){return Ld=[i,2,3,4,6].map(e=>$1(e,Mf)),Promise.all(Ld)}async function h6(){await Promise.all(Ld);for(let i=0;i<150&&Nd>nm;i++)await new Promise(e=>setTimeout(e,60))}function rm(){let i=Nl.clientWidth||innerWidth,e=Nl.clientHeight||innerHeight;mt.aspect=i/e,mt.updateProjectionMatrix(),Pn.setPixelRatio(eo?1:Math.min(1.65,devicePixelRatio)),Pn.setSize(i,e,!1),qi?.resize(i,e),Mf()}function f6(){if(Ol?.dispose(),Ol=null,pd(),!Ls)return;let i=new Set;Ls.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&i.add(e.material),e.isSkinnedMesh&&e.skeleton.dispose()}),Vd.push(...i),Ji.remove(Ls)}var Qr=new Map;function u6(i){!Pn||i===rn?.id||!Ul[i-1]||Qr.has(i)||(Qr.size>1&&Qr.delete(Qr.keys().next().value),Qr.set(i,Cd(i)))}function d6(i){f6(),rn=Ul[i-1],Ls=new _n;let e=Li!==0,t=Li===1,n=Qr.get(i)||Cd(i);Qr.delete(i);let s=n.userData.size;V1(n,i),us=J0(rn,e),us.subject=n;let{group:r,traffic:o}=us,a=j0(e,t);a.rotation.y=rn.angle*Math.PI/180,Ls.add(n,r,a);let c=Q0(rn,im,e);Ls.add(c),o0(n,r,i,e),d0(n,r);let l=rn.h,h=rn.w/2,f=rn.d/2;if(e){let d=rn.wash||[[-h*.71,3.26,f+1.86,16760438,34],[h*.71,3.26,f+1.86,16764546,34],[rn.focus[0],rn.focus[1],rn.focus[2]+1.64,rn.tint,26],[0,2.05,f+2.53,16760944,25],[-h*.81,l*.67,f+2.11,rn.tint,41],[h*.81,l*.67,f+2.11,rn.tint,41]];for(let[g,x,m,p,S]of d){let v=new qo(p,S*(i===3?.4:1.09),18,2);v.position.set(g,x,m),Ls.add(v)}for(let g of[-1,1]){let x=new qo(16763015,66,21,2);x.position.set(g*(h+3.68),4.87,f+5.44),Ls.add(x)}}Ji.add(Ls),Ji.environment=Is[Li],Ji.environmentRotation.y=1.87,Ji.environmentIntensity=e?t?.31:.195:.69,Ji.fog=new Fa(e?t?7819626:2437706:11586518,e?599e-6:79e-5),yf.color.set(e?10143231:13626879),yf.groundColor.set(e?12224403:16764568),yf.intensity=e?t?.688:.245:1.12,Ns.color.set(e?t?16756084:11324159:16768427),Ns.intensity=e?t?1.46:.59:4.6;let u=Math.max(rn.w,l,rn.d,46)*1.43;Ns.target.position.set(0,l*.34,0),Ns.position.set(-1.07*u,l*.34+u*.77,1.1*u),Pn.toneMappingExposure=e?t?.98:.937:1,p0(Ns,s,u),Pn.shadowMap.needsUpdate=!0,qi?.moon(Li===7),qi?.ground(r,i,e&&ql?1.11:0),$t.maxDistance=Math.max(450,3.18*s.length()),$t.enabled=!0,ji=!0,$r=Di()+310,ha=!0,Ll=Di(),clearTimeout(Vl),eo||(Vl=setTimeout(Sf,620))}function Sf(){if(!to)return;if(!eo&&(pr||Di()<$r||oi)){Vl=setTimeout(Sf,440);return}if(!Pn.extensions.has("EXT_color_buffer_float"))return;let{subject:i,traffic:e}=us;e.visible=!1;try{Ol?.dispose(),Ol=m0(Pn,Ji,i,i.userData.size,e,l0,!0)}finally{e.visible=!0}Pn.shadowMap.needsUpdate=!0,ji=!0}var p6=[0,.345,-.43,.79,-.296,-.39,.32,-.35,.42,-.415,.315,.41,-.37,.39,-.216,.39,-.381,.21,-.225,-.142,.237];function om(i="overview"){let{id:e,w:t,h:n,d:s,focus:r}=rn,o=s/2,a=mt.aspect,c=p6[e],l=a<.83,h=e===17||e===18,f=1/(2*Math.tan(mt.fov*Math.PI/360)),u=Math.max(38,n*(l?1.67:h?1.55:n<170?1.44:1.315),(t+5)*1.115/a)*f;if(i==="detail"){if(e===3)return l?[bt(54,4.3,103),bt(27,8.8,54)]:[bt(48,4.3,76),bt(26,7.8,54)];let x=bt(...r),p=[0,116,157,19,24,26,15,13,39,16,44,10,15,19,19,15,12,16,16,26,26][e]*f/Math.min(1.08,a*.86),S=r[1]>65;return S&&(x.z*=.38),e===1&&(x.y=260),e===2&&(x.y=364),[x.clone().add(bt((e===10?.135:c)*p,S?e===1?-2:e===2?6:-4:-Math.min(x.y*.48,4),p+(S?14:0))),x]}if(i==="street"){if(e===2)return[bt(-5,2.64,o+(l?43:33)),bt(0,10.5,o)];if(e===3)return[bt(57,3.6,95),bt(15,14,52)];let x=e===11?20.54:e===9?6:0;return[bt(x+c*14,1.69,o+(l?37:24)),bt(x,e===19?8.9:6.3,o)]}if(i==="roof"){let x=Math.max(t,s)*(l?1.12:.83);return e>=19?[bt(x*1.25,n+x*.63,x+.16*n),bt(0,n*.58,0)]:e===3?[bt(102,68,125),bt(6,20,30)]:[bt(x*1.25,n+x*.57,x+(l?.253:.16)*n),bt(0,n*(e===2?.802:.86),0)]}if(e===3)return l?[bt(93,9.3,140),bt(15,17,51)]:[bt(71,6.1,108),bt(11,15.3,53)];let d=e>=19;if(d&&l)return[bt(c*u*.25,6.7,o+(e===19?86:156)),bt(0,n*.414,o-6)];let g=bt(0,n*(d?.375:l?.406:.492),d?o-4:h?6:0);return[bt(c*u*(l?.71:1),d?Math.min(26,n*.484):n*(l?.421:.647),u+(d?o:h?12:0)),g]}function am(i,e,t){fs=!1,!t||!_f?(oi=null,mt.position.copy(i),$t.target.copy(e),$t.update()):oi={p:mt.position.clone(),q:$t.target.clone(),eye:i,tgt:e,start:Di()},ji=!0}function lm(i,e=!0){am(...om(i),e)}function m6(){return fs=!fs,oi=null,fs}function g6(){return ql=!ql,qi?.ground(us.group,rn.id,Li&&ql?1.11:0),ji=!0,ql}function tm(i,e){if(!to)return;let t=Nl.getBoundingClientRect();$0.set(2*(i-t.x)/t.width-1,1-2*(e-t.y)/t.height),em.setFromCamera($0,mt);let n=em.intersectObject(us.subject,!0)[0];if(!n)return;let s=n.point.clone().sub(mt.position);am(n.point.clone().addScaledVector(s.normalize(),-Math.max(2.4,Math.min(10,n.distance*.38))),n.point,!0)}function x6(i,e="overview",t=Li){let n=rn?.id!==i||t!==Li;Li=t,to=!0,pr=0,fs=!1,Ai.clear(),rm(),n?(d6(i),sm(Li)):(ji=!0,ha=!0,Ll=Di(),!eo&&!Ol&&(Vl=setTimeout(Sf,580))),e&&lm(e,!1),eo||(cancelAnimationFrame(Od),cm(Di()))}function v6(){to=!1,cancelAnimationFrame(Od),Ai.clear(),fs=!1,pr=0,clearTimeout(Vl)}function cm(i){if(!to||(Od=requestAnimationFrame(cm),document.hidden||document.querySelector("dialog[open]")))return;let e=Math.min(.085,Math.max(0,(i-Ll)/1e3)),t=pr||Ai.size||oi||fs||i<$r;if(!(!ji&&!t&&(!_f||i-Ll<(innerWidth<800?64:40)))){if(Ll=i,oi){let n=Math.min(1,Math.max(0,(i-oi.start)/780)),s=n*n*(3-2*n);mt.position.lerpVectors(oi.p,oi.eye,s),$t.target.lerpVectors(oi.q,oi.tgt,s),n===1&&(oi=null)}if(fs&&mt.position.sub($t.target).applyAxisAngle(bt(0,1,0),e*.145).add($t.target),Ai.size){let n=mt.getWorldDirection(bt());n.y=0,n.normalize();let s=n.clone().cross(mt.up),r=n.multiplyScalar(+Ai.has("w")-Ai.has("s")).addScaledVector(s,+Ai.has("d")-Ai.has("a"));r.y=+Ai.has("e")-Ai.has("q"),r.multiplyScalar(e*Math.max(4.77,mt.position.y*.36)),mt.position.add(r),$t.target.add(r)}mt.position.y=Math.max(.75,mt.position.y),$t.target.y=Math.max(.22,$t.target.y),$t.update(),mt.position.y<.75&&(mt.position.y=.75,mt.lookAt($t.target)),_f&&(us.people.userData.step?.(e,mt),us.traffic.userData.step?.(e,mt)),ji=!1,ha&&qi?.prepare(),qi?ha||t?qi.present(Li!==0,!ha):qi.render(Li!==0,_f):Pn.render(Ji,mt),t&&(ji=!0),ha=!1;for(let n of Vd.splice(0))n.dispose()}}function _6(i,e,t,n,s=0){mt.position.fromArray(i),mt.fov=t,mt.updateProjectionMatrix();let r=bt(...e);mt.lookAt(r),mt.updateMatrixWorld(),us.people.userData.step?.(n,mt),us.traffic.userData.step?.(n,mt);for(let o of Vd.splice(0))o.dispose();qi?.lens(mt.position.distanceTo(r),s),qi?qi.render(Li!==0,!0):Pn.render(Ji,mt)}return Mm(y6);})();
