(()=>{var fd=0,$l=1,pd=2;var Jl=1,Wa=2,ui=3,_n=0,ln=1,St=2,di=0,cs=1,Wi=2,jl=3,Ql=4,md=5,Bi=100,xd=101,gd=102,yd=103,_d=104,Md=200,bd=201,vd=202,Ed=203,ya=204,_a=205,Sd=206,Td=207,wd=208,Rd=209,Ad=210,Cd=211,Id=212,Pd=213,Ld=214,Xa=0,qa=1,Ya=2,ls=3,Za=4,Ka=5,$a=6,Ja=7,ja=0,Dd=1,Nd=2,wi=0,Ud=1,Hd=2,Fd=3,Qa=4,Bd=5,Od=6,zd=7,Bl="attached",kd="detached",eh=300,Ts=301,ws=302,ec=303,tc=304,To=306,$t=1e3,Vn=1001,js=1002,on=1003,nc=1004;var Rs=1005;var an=1006,pr=1007;var Qn=1008;var ei=1009,th=1010,nh=1011,mr=1012,ic=1013,Xi=1014,Xn=1015,As=1016,sc=1017,rc=1018,xr=1020,ih=35902,sh=35899,rh=1021,oh=1022,Bn=1023,Qs=1026,gr=1027,oc=1028,ac=1029,cc=1030,lc=1031;var hc=1033,wo=33776,Ro=33777,Ao=33778,Co=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,xc=37492,gc=37496,yc=37808,_c=37809,Mc=37810,bc=37811,vc=37812,Ec=37813,Sc=37814,Tc=37815,wc=37816,Rc=37817,Ac=37818,Cc=37819,Ic=37820,Pc=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Hc=36284,Fc=36285,Bc=36286,Gd=2200,Vd=2201,Wd=2202,hs=2300,us=2301,ga=2302,rs=2400,os=2401,Xr=2402,Oc=2500,Xd=2501,ah=0,Io=1,yr=2,qd=3200,Yd=3201;var zc=0,Zd=1,Ri="",$e="srgb",cn="srgb-linear",qr="linear",At="srgb";var ss=7680;var Ol=519,Kd=512,$d=513,Jd=514,ch=515,jd=516,Qd=517,ef=518,tf=519,Ma=35044;var lh="300 es",jn=2e3,Yr=2001;function hh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nf(){let s=er("canvas");return s.style.display="block",s}var Ru={},tr=null;function Zr(...s){let e="THREE."+s.shift();tr?tr("log",e,...s):console.log(e,...s)}function Je(...s){let e="THREE."+s.shift();tr?tr("warn",e,...s):console.warn(e,...s)}function lt(...s){let e="THREE."+s.shift();tr?tr("error",e,...s):console.error(e,...s)}function nr(...s){let e=s.join(" ");e in Ru||(Ru[e]=!0,Je(...s))}function sf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=1234567,kr=Math.PI/180,ds=180/Math.PI;function Wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ht(s,e,t){return Math.max(e,Math.min(t,s))}function uh(s,e){return(s%e+e)%e}function fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function pp(s,e,t){return s!==e?(t-s)/(e-s):0}function Gr(s,e,t){return(1-t)*s+t*e}function mp(s,e,t,n){return Gr(s,e,1-Math.exp(-t*n))}function xp(s,e=1){return e-Math.abs(uh(s,e*2)-e)}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _p(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Mp(s,e){return s+Math.random()*(e-s)}function bp(s){return s*(.5-Math.random())}function vp(s){s!==void 0&&(Au=s);let e=Au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(s){return s*kr}function Sp(s){return s*ds}function Tp(s){return(s&s-1)===0&&s!==0}function wp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ap(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*p,a*u,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Po={DEG2RAD:kr,RAD2DEG:ds,generateUUID:Wn,clamp:ht,euclideanModulo:uh,mapLinear:fp,inverseLerp:pp,lerp:Gr,damp:mp,pingpong:xp,smoothstep:gp,smootherstep:yp,randInt:_p,randFloat:Mp,randFloatSpread:bp,seededRandom:vp,degToRad:Ep,radToDeg:Sp,isPowerOfTwo:Tp,ceilPowerOfTwo:wp,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Ap,normalize:Rt,denormalize:Jn},Ue=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],m=r[o+2],g=r[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=g;return}if(h!==g||l!==f||c!==p||u!==m){let x=l*f+c*p+u*m+h*g;x<0&&(f=-f,p=-p,m=-m,g=-g,x=-x);let d=1-a;if(x<.9995){let v=Math.acos(x),M=Math.sin(v);d=Math.sin(d*v)/M,a=Math.sin(a*v)/M,l=l*d+f*a,c=c*d+p*a,u=u*d+m*a,h=h*d+g*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+m*a,h=h*d+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-a*p,e[t+2]=c*m+u*p+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new N,Cu=new xt,rt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],m=n[8],g=i[0],x=i[3],d=i[6],v=i[1],M=i[4],b=i[7],T=i[2],S=i[5],R=i[8];return r[0]=o*g+a*v+l*T,r[3]=o*x+a*M+l*S,r[6]=o*d+a*b+l*R,r[1]=c*g+u*v+h*T,r[4]=c*x+u*M+h*S,r[7]=c*d+u*b+h*R,r[2]=f*g+p*v+m*T,r[5]=f*x+p*M+m*S,r[8]=f*d+p*b+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,m=t*h+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ll=new rt,Iu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let s={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return nr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return nr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cn]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}var mt=Cp();function bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=er("canvas")),Fs.width=e.width,Fs.height=e.height;let i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hl(i[o].image)):r.push(hl(i[o]))}else r=hl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Pp=0,ul=new N,Jt=class s extends si{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Vn,i=Vn,r=an,o=Qn,a=Bn,l=ei,c=s.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Wn(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=eh;Jt.DEFAULT_ANISOTROPY=1;var vt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],g=l[2],x=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,T=(d+1)/2,S=(u+f)/4,R=(h+g)/4,A=(m+x)/4;return M>b&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=R/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=S/i,r=A/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=A/r),this.set(n,i,r,t),this}let v=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(h-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Jt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kr=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Xo.subVectors(this.max,Lr),Bs.subVectors(e.a,Lr),Os.subVectors(e.b,Lr),zs.subVectors(e.c,Lr),Pi.subVectors(Os,Bs),Li.subVectors(zs,Os),es.subVectors(Bs,zs);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-es.z,es.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,es.z,0,-es.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-es.y,es.x,0];return!dl(t,Bs,Os,zs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Bs,Os,zs,Xo))?!1:(qo.crossVectors(Pi,Li),t=[qo.x,qo.y,qo.z],dl(t,Bs,Os,zs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,Wo=new Ct,Bs=new N,Os=new N,zs=new N,Pi=new N,Li=new N,es=new N,Lr=new N,Xo=new N,qo=new N,ts=new N;function dl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ts.fromArray(s,r);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Lp=new Ct,Dr=new N,fl=new N,Rn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(fl)),this.expandByPoint(Dr.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new N,pl=new N,Yo=new N,Di=new N,ml=new N,Zo=new N,xl=new N,fs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pl.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(pl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=Di.dot(this.direction),l=-Di.dot(Yo),c=Di.lengthSq(),u=Math.abs(1-o*o),h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let g=1/u;h*=g,f*=g,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(pl).addScaledVector(Yo,f),p}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){ml.subVectors(t,e),Zo.subVectors(n,e),xl.crossVectors(ml,Zo);let o=this.direction.dot(xl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let l=a*this.direction.dot(Zo.crossVectors(Di,Zo));if(l<0)return null;let c=a*this.direction.dot(ml.cross(Di));if(c<0||l+c>o)return null;let u=-a*Di.dot(xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,p,m,g,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,g,x)}set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,g,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=g,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,m=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,m=c*u,g=c*h;t[0]=f+g*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,m=c*u,g=c*h;t[0]=f-g*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,m=a*u,g=a*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,m=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*l,p=o*c,m=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Np)}lookAt(e,t,n){let i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ni.crossVectors(n,Un),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ni.crossVectors(n,Un)),Ni.normalize(),Ko.crossVectors(Un,Ni),i[0]=Ni.x,i[4]=Ko.x,i[8]=Un.x,i[1]=Ni.y,i[5]=Ko.y,i[9]=Un.y,i[2]=Ni.z,i[6]=Ko.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],m=n[2],g=n[6],x=n[10],d=n[14],v=n[3],M=n[7],b=n[11],T=n[15],S=i[0],R=i[4],A=i[8],_=i[12],y=i[1],E=i[5],P=i[9],D=i[13],H=i[2],F=i[6],U=i[10],B=i[14],k=i[3],O=i[7],z=i[11],X=i[15];return r[0]=o*S+a*y+l*H+c*k,r[4]=o*R+a*E+l*F+c*O,r[8]=o*A+a*P+l*U+c*z,r[12]=o*_+a*D+l*B+c*X,r[1]=u*S+h*y+f*H+p*k,r[5]=u*R+h*E+f*F+p*O,r[9]=u*A+h*P+f*U+p*z,r[13]=u*_+h*D+f*B+p*X,r[2]=m*S+g*y+x*H+d*k,r[6]=m*R+g*E+x*F+d*O,r[10]=m*A+g*P+x*U+d*z,r[14]=m*_+g*D+x*B+d*X,r[3]=v*S+M*y+b*H+T*k,r[7]=v*R+M*E+b*F+T*O,r[11]=v*A+M*P+b*U+T*z,r[15]=v*_+M*D+b*B+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],g=e[7],x=e[11],d=e[15];return m*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+g*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*u-r*l*u)+x*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+d*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],g=e[13],x=e[14],d=e[15],v=h*x*c-g*f*c+g*l*p-a*x*p-h*l*d+a*f*d,M=m*f*c-u*x*c-m*l*p+o*x*p+u*l*d-o*f*d,b=u*g*c-m*h*c+m*a*p-o*g*p-u*a*d+o*h*d,T=m*h*l-u*g*l-m*a*f+o*g*f+u*a*x-o*h*x,S=t*v+n*M+i*b+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=v*R,e[1]=(g*f*r-h*x*r-g*i*p+n*x*p+h*i*d-n*f*d)*R,e[2]=(a*x*r-g*l*r+g*i*c-n*x*c-a*i*d+n*l*d)*R,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*R,e[4]=M*R,e[5]=(u*x*r-m*f*r+m*i*p-t*x*p-u*i*d+t*f*d)*R,e[6]=(m*l*r-o*x*r-m*i*c+t*x*c+o*i*d-t*l*d)*R,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*p+t*l*p)*R,e[8]=b*R,e[9]=(m*h*r-u*g*r-m*n*p+t*g*p+u*n*d-t*h*d)*R,e[10]=(o*g*r-m*a*r+m*n*c-t*g*c-o*n*d+t*a*d)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*R,e[12]=T*R,e[13]=(u*g*i-m*h*i+m*n*f-t*g*f-u*n*x+t*h*x)*R,e[14]=(m*a*i-o*g*i-m*n*l+t*g*l+o*n*x-t*a*x)*R,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,m=r*h,g=o*u,x=o*h,d=a*h,v=l*c,M=l*u,b=l*h,T=n.x,S=n.y,R=n.z;return i[0]=(1-(g+d))*T,i[1]=(p+b)*T,i[2]=(m-M)*T,i[3]=0,i[4]=(p-b)*S,i[5]=(1-(f+d))*S,i[6]=(x+v)*S,i[7]=0,i[8]=(m+M)*R,i[9]=(x-v)*R,i[10]=(1-(f+g))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ks.set(i[0],i[1],i[2]).length(),o=ks.set(i[4],i[5],i[6]).length(),a=ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kn.copy(this);let c=1/r,u=1/o,h=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=jn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),m,g;if(l)m=r/(o-r),g=o*r/(o-r);else if(a===jn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=jn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),m,g;if(l)m=1/(o-r),g=o/(o-r);else if(a===jn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Yr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new N,Kn=new ke,Dp=new N(0,0,0),Np=new N(1,1,1),Ni=new N,Ko=new N,Un=new N,Lu=new ke,Du=new xt,Nt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nt.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,Nu=new N,Gs=new xt,gi=new ke,$o=new N,Nr=new N,Hp=new N,Fp=new xt,Uu=new N(1,0,0),Hu=new N(0,1,0),Fu=new N(0,0,1),Bu={type:"added"},Bp={type:"removed"},Vs={type:"childadded",child:null},gl={type:"childremoved",child:null},Lt=class s extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Nt,n=new xt,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new rt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Uu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Nr,$o,this.up):gi.lookAt($o,Nr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(gi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Lt.DEFAULT_UP=new N(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new N,yi=new N,yl=new N,_i=new N,Ws=new N,Xs=new N,Ou=new N,_l=new N,Ml=new N,bl=new N,vl=new vt,El=new vt,Sl=new vt,Fi=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),yi.subVectors(n,t),yl.subVectors(e,t);let o=$n.dot($n),a=$n.dot(yi),l=$n.dot(yl),c=yi.dot(yi),u=yi.dot(yl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return vl.setScalar(0),El.setScalar(0),Sl.setScalar(0),vl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),yi.subVectors(e,t),$n.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),$n.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ws.subVectors(i,n),Xs.subVectors(r,n),_l.subVectors(e,n);let l=Ws.dot(_l),c=Xs.dot(_l);if(l<=0&&c<=0)return t.copy(n);Ml.subVectors(e,i);let u=Ws.dot(Ml),h=Xs.dot(Ml);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ws,o);bl.subVectors(e,r);let p=Ws.dot(bl),m=Xs.dot(bl);if(m>=0&&p<=m)return t.copy(r);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Xs,a);let x=u*m-p*h;if(x<=0&&h-u>=0&&p-m>=0)return Ou.subVectors(r,i),a=(h-u)/(h-u+(p-m)),t.copy(i).addScaledVector(Ou,a);let d=1/(x+g+f);return o=g*d,a=f*d,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Tl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=uh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Tl(o,r,e+1/3),this.g=Tl(o,r,e),this.b=Tl(o,r,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return mt.workingToColorSpace(dn.copy(this),e),Math.round(ht(dn.r*255,0,255))*65536+Math.round(ht(dn.g*255,0,255))*256+Math.round(ht(dn.b*255,0,255))}getHexString(e=$e){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(dn.copy(this),t);let n=dn.r,i=dn.g,r=dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=$e){mt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,i=dn.b;return e!==$e?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Jo);let n=Gr(Ui.h,Jo.h,t),i=Gr(Ui.s,Jo.s,t),r=Gr(Ui.l,Jo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ae;Ae.NAMES=rf;var Op=0,Mn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=cs,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=_a,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new N,jo=new Ue,zp=0,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}};var Jr=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=0,Gn=new ke,wl=new Lt,qs=new N,Hn=new Ct,Ur=new Ct,sn=new N,Ut=class s extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?jr:Jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Hn.min,Ur.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,Ur.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(Ur.min),Hn.expandByPoint(Ur.max))}Hn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),sn.add(qs)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new N,l[A]=new N;let c=new N,u=new N,h=new N,f=new Ue,p=new Ue,m=new Ue,g=new N,x=new N;function d(A,_,y){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,_),m.fromBufferAttribute(r,y),u.sub(c),h.sub(c),p.sub(f),m.sub(f);let E=1/(p.x*m.y-m.x*p.y);isFinite(E)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(E),x.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(E),a[A].add(g),a[_].add(g),a[y].add(g),l[A].add(x),l[_].add(x),l[y].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,_=v.length;A<_;++A){let y=v[A],E=y.start,P=y.count;for(let D=E,H=E+P;D<H;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new N,b=new N,T=new N,S=new N;function R(A){T.fromBufferAttribute(i,A),S.copy(T);let _=a[A];M.copy(_),M.sub(T.multiplyScalar(T.dot(_))).normalize(),b.crossVectors(S,_);let E=b.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,_=v.length;A<_;++A){let y=v[A],E=y.start,P=y.count;for(let D=E,H=E+P;D<H;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let d=0;d<u;d++)f[m++]=c[p++]}return new gt(f,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new ke,ns=new fs,Qo=new Rn,ku=new N,ea=new N,ta=new N,na=new N,Rl=new N,ia=new N,Gu=new N,sa=new N,ne=class extends Lt{constructor(e=new Ut,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Rl.fromBufferAttribute(h,e),o?ia.addScaledVector(Rl,u):ia.addScaledVector(Rl.sub(t),u))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Qo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Qo,ku)===null||ns.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(zu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],d=o[x.materialIndex],v=Math.max(x.start,p.start),M=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let b=v,T=M;b<T;b+=3){let S=a.getX(b),R=a.getX(b+1),A=a.getX(b+2);i=ra(this,d,e,n,c,u,h,S,R,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let x=m,d=g;x<d;x+=3){let v=a.getX(x),M=a.getX(x+1),b=a.getX(x+2);i=ra(this,o,e,n,c,u,h,v,M,b),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],d=o[x.materialIndex],v=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let b=v,T=M;b<T;b+=3){let S=b,R=b+1,A=b+2;i=ra(this,d,e,n,c,u,h,S,R,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let x=m,d=g;x<d;x+=3){let v=x,M=x+1,b=x+2;i=ra(this,o,e,n,c,u,h,v,M,b),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function Gp(s,e,t,n,i,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===_n,a),l===null)return null;sa.copy(a),sa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:s}}function ra(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ea),s.getVertexPosition(l,ta),s.getVertexPosition(c,na);let u=Gp(s,e,t,n,ea,ta,na,Gu);if(u){let h=new N;Fi.getBarycoord(Gu,ea,ta,na,h),i&&(u.uv=Fi.getInterpolatedAttribute(i,a,l,c,h,new Ue)),r&&(u.uv1=Fi.getInterpolatedAttribute(r,a,l,c,h,new Ue)),o&&(u.normal=Fi.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Fi.getNormal(ea,ta,na,f.normal),u.face=f,u.barycoord=h}return u}var te=class s extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function m(g,x,d,v,M,b,T,S,R,A,_){let y=b/R,E=T/A,P=b/2,D=T/2,H=S/2,F=R+1,U=A+1,B=0,k=0,O=new N;for(let z=0;z<U;z++){let X=z*E-D;for(let de=0;de<F;de++){let ye=de*y-P;O[g]=ye*v,O[x]=X*M,O[d]=H,c.push(O.x,O.y,O.z),O[g]=0,O[x]=0,O[d]=S>0?1:-1,u.push(O.x,O.y,O.z),h.push(de/R),h.push(1-z/A),B+=1}}for(let z=0;z<A;z++)for(let X=0;X<R;X++){let de=f+X+F*z,ye=f+X+F*(z+1),_e=f+(X+1)+F*(z+1),Ce=f+(X+1)+F*z;l.push(de,ye,Ce),l.push(ye,_e,Ce),k+=6}a.addGroup(p,k,_),p+=k,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=Cs(s[t]);for(let i in n)e[i]=n[i]}return e}function Vp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function dh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var of={clone:Cs,merge:pn},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new N,Vu=new Ue,Wu=new Ue,Kt=class extends Qr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Wu),t.subVectors(Wu,Vu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,Sa=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Kt(Ys,Zs,e,t);i.layers=this.layers,this.add(i);let r=new Kt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},eo=class extends Jt{constructor(e=[],t=Ts,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ta=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new eo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:di});r.uniforms.tEquirect.value=t;let o=new ne(i,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=an),new Sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ze=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),d=this._getHandJoint(c,g);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var to=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},no=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new N,or=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Xu=new N,qu=new vt,Yu=new vt,Yp=new N,Zu=new ke,oa=new N,Al=new Rn,Ku=new ke,Cl=new fs,io=class extends ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingBox.expandByPoint(oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingSphere.expandByPoint(oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(i),e.ray.intersectsSphere(Al)!==!1&&(Ku.copy(i).invert(),Cl.copy(e.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qu.fromBufferAttribute(i.attributes.skinIndex,e),Yu.fromBufferAttribute(i.attributes.skinWeight,e),Xu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Yu.getComponent(r);if(o!==0){let a=qu.getComponent(r);Zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yp.copy(Xu).applyMatrix4(Zu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ar=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},cr=class extends Jt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=on,u=on,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=new ke,Zp=new ke,so=class s{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zp;$u.multiplyMatrices(a,t[r]),$u.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cr(t,e,e,Bn,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Je("Skeleton: No bone found with UUID:",r),o=new ar),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Oi=class extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new ke,Ju=new ke,aa=[],ju=new Ct,Kp=new ke,Hr=new ne,Fr=new Rn,Et=class extends ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),ju.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Fr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ks),Ju.multiplyMatrices(n,Ks),Hr.matrixWorld=Ju,Hr.raycast(e,aa);for(let o=0,a=aa.length;o<a;o++){let l=aa[o];l.instanceId=r,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(i*this.count),i,this.count,oc,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Il=new N,$p=new N,Jp=new rt,ni=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Il.subVectors(n,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),i=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new Rn,jp=new Ue(.5,.5),ca=new N,lr=class{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],g=r[9],x=r[10],d=r[11],v=r[12],M=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-o,p-u,d-m,T-v).normalize(),i[1].setComponents(c+o,p+u,d+m,T+v).normalize(),i[2].setComponents(c+a,p+h,d+g,T+M).normalize(),i[3].setComponents(c-a,p-h,d-g,T-M).normalize(),n)i[4].setComponents(l,f,x,b).normalize(),i[5].setComponents(c-l,p-f,d-x,T-b).normalize();else if(i[4].setComponents(c-l,p-f,d-x,T-b).normalize(),t===jn)i[5].setComponents(c+l,p+f,d+x,T+b).normalize();else if(t===Yr)i[5].setComponents(l,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=jp.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ca.x=i.normal.x>0?e.max.x:e.min.x,ca.y=i.normal.y>0?e.max.y:e.min.y,ca.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wa=new N,Ra=new N,Qu=new ke,Br=new fs,la=new Rn,Pl=new N,ed=new N,ps=class extends Lt{constructor(e=new Ut,t=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)wa.fromBufferAttribute(t,i-1),Ra.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=wa.distanceTo(Ra);e.setAttribute("lineDistance",new Mt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;Qu.copy(i).invert(),Br.copy(e.ray).applyMatrix4(Qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=p,x=m-1;g<x;g+=c){let d=u.getX(g),v=u.getX(g+1),M=ha(this,e,Br,l,d,v,g);M&&t.push(M)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(p),d=ha(this,e,Br,l,g,x,m-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=p,x=m-1;g<x;g+=c){let d=ha(this,e,Br,l,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=ha(this,e,Br,l,m-1,p,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ha(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(wa.fromBufferAttribute(a,i),Ra.fromBufferAttribute(a,r),t.distanceSqToSegment(wa,Ra,Pl,ed)>n)return;Pl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Pl);if(!(c<e.near||c>e.far))return{distance:c,point:ed.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var td=new N,nd=new N,ms=class extends ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)td.fromBufferAttribute(t,i),nd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+td.distanceTo(nd);e.setAttribute("lineDistance",new Mt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ro=class extends ps{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hr=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new ke,zl=new fs,ua=new Rn,da=new N,oo=class extends Lt{constructor(e=new Ut,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;id.copy(i).invert(),zl.copy(e.ray).applyMatrix4(id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,g=p;m<g;m++){let x=c.getX(m);da.fromBufferAttribute(h,x),sd(da,x,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,g=p;m<g;m++)da.fromBufferAttribute(h,m),sd(da,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sd(s,e,t,n,i,r,o){let a=zl.distanceSqToPoint(s);if(a<t){let l=new N;zl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var dt=class extends Jt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ao=class extends Jt{constructor(e,t,n=Xi,i,r,o,a=on,l=on,c,u=Qs,h=1){if(u!==Qs&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},co=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class s extends Ut{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,m=n*2+r,g=i+1,x=new N,d=new N;for(let v=0;v<=m;v++){let M=0,b=0,T=0,S=0;if(v<=n){let _=v/n,y=_*Math.PI/2;b=-u-e*Math.cos(y),T=e*Math.sin(y),S=-e*Math.cos(y),M=_*h}else if(v<=n+r){let _=(v-n)/r;b=-u+_*t,T=e,S=0,M=h+_*f}else{let _=(v-n-r)/n,y=_*Math.PI/2;b=u+e*Math.sin(y),T=e*Math.cos(y),S=e*Math.sin(y),M=h+f+_*h}let R=Math.max(0,Math.min(1,M/p)),A=0;v===0?A=.5/i:v===m&&(A=-.5/i);for(let _=0;_<=i;_++){let y=_/i,E=y*Math.PI*2,P=Math.sin(E),D=Math.cos(E);d.x=-T*D,d.y=b,d.z=T*P,a.push(d.x,d.y,d.z),x.set(-T*D,S,T*P),x.normalize(),l.push(x.x,x.y,x.z),c.push(y+A,R)}if(v>0){let _=(v-1)*g;for(let y=0;y<i;y++){let E=_+y,P=_+y+1,D=v*g+y,H=v*g+y+1;o.push(E,P,D),o.push(P,H,D)}}}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ki=class s extends Ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,u=new Ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class s extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],m=0,g=[],x=n/2,d=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function v(){let b=new N,T=new N,S=0,R=(t-e)/n;for(let A=0;A<=r;A++){let _=[],y=A/r,E=y*(t-e)+e;for(let P=0;P<=i;P++){let D=P/i,H=D*l+a,F=Math.sin(H),U=Math.cos(H);T.x=E*F,T.y=-y*n+x,T.z=E*U,h.push(T.x,T.y,T.z),b.set(F,R,U).normalize(),f.push(b.x,b.y,b.z),p.push(D,1-y),_.push(m++)}g.push(_)}for(let A=0;A<i;A++)for(let _=0;_<r;_++){let y=g[_][A],E=g[_+1][A],P=g[_+1][A+1],D=g[_][A+1];(e>0||_!==0)&&(u.push(y,E,D),S+=3),(t>0||_!==r-1)&&(u.push(E,P,D),S+=3)}c.addGroup(d,S,0),d+=S}function M(b){let T=m,S=new Ue,R=new N,A=0,_=b===!0?e:t,y=b===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,x*y,0),f.push(0,y,0),p.push(.5,.5),m++;let E=m;for(let P=0;P<=i;P++){let H=P/i*l+a,F=Math.cos(H),U=Math.sin(H);R.x=_*U,R.y=x*y,R.z=_*F,h.push(R.x,R.y,R.z),f.push(0,y,0),S.x=F*.5+.5,S.y=U*.5*y+.5,p.push(S.x,S.y),m++}for(let P=0;P<i;P++){let D=T+P,H=E+P;b===!0?u.push(H,H+1,D):u.push(H+1,H,D),A+=3}c.addGroup(d,A,b===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class s extends qe{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ue:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new ke;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(ht(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends Fn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ue){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends ur{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var fa=new N,Ll=new fh,Dl=new fh,Nl=new fh,Ca=class extends Fn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(fa.subVectors(i[0],i[1]).add(i[0]),c=fa);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(fa.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Ll.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,g,x),Dl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,g,x),Nl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Dl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Nl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Ll.calc(l),Dl.calc(l),Nl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Qp(s,e){let t=1-s;return t*t*e}function em(s,e){return 2*(1-s)*s*e}function tm(s,e){return s*s*e}function Vr(s,e,t,n){return Qp(s,e)+em(s,t)+tm(s,n)}function nm(s,e){let t=1-s;return t*t*t*e}function im(s,e){let t=1-s;return 3*t*t*s*e}function sm(s,e){return 3*(1-s)*s*s*e}function rm(s,e){return s*s*s*e}function Wr(s,e,t,n,i){return nm(s,e)+im(s,t)+sm(s,n)+rm(s,i)}var lo=class extends Fn{constructor(e=new Ue,t=new Ue,n=new Ue,i=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ue){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,i.x,r.x,o.x,a.x),Wr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Fn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,i.x,r.x,o.x,a.x),Wr(e,i.y,r.y,o.y,a.y),Wr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends Fn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Fn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Fn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,i.x,r.x,o.x),Vr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Fn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,i.x,r.x,o.x),Vr(e,i.y,r.y,o.y),Vr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(rd(a,l.x,c.x,u.x,h.x),rd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ue().fromArray(i))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ca,CubicBezierCurve:lo,CubicBezierCurve3:Ia,EllipseCurve:ur,LineCurve:ho,LineCurve3:Pa,QuadraticBezierCurve:uo,QuadraticBezierCurve3:La,SplineCurve:fo}),Da=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new kl[i.type]().fromJSON(i))}return this}},po=class extends Da{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ho(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new uo(this.currentPoint.clone(),new Ue(e,t),new Ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new lo(this.currentPoint.clone(),new Ue(e,t),new Ue(n,i),new Ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new ur(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gi=class extends po{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new po().fromJSON(i))}return this}};function om(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=af(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=um(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let p=s[f],m=s[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return mo(r,o,t,a,l,c,0),o}function af(s,e,t,n,i){let r;if(i===vm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=od(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=od(o/n|0,s[o],s[o+1],r);return r&&dr(r,r.next)&&(go(r),r=r.next),r}function gs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&xm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?cm(s,n,i,r):am(s)){e.push(l.i,s.i,c.i),go(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=lm(gs(s),e),mo(s,e,t,n,i,r,2)):o===2&&hm(s,e,t,n,i,r):mo(gs(s),e,t,n,i,r,1);break}}}function am(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&zr(i,a,r,l,o,c,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cm(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Gt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),g=Math.max(a,l,c),x=Math.max(u,h,f),d=Gl(p,m,e,t,n),v=Gl(g,x,e,t,n),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=d&&b&&b.z<=v;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=x&&M!==i&&M!==o&&zr(a,u,l,h,c,f,M.x,M.y)&&Gt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=g&&b.y>=m&&b.y<=x&&b!==i&&b!==o&&zr(a,u,l,h,c,f,b.x,b.y)&&Gt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=x&&M!==i&&M!==o&&zr(a,u,l,h,c,f,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=g&&b.y>=m&&b.y<=x&&b!==i&&b!==o&&zr(a,u,l,h,c,f,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!dr(n,i)&&lf(n,t,t.next,i)&&xo(n,i)&&xo(i,n)&&(e.push(n.i,t.i,i.i),go(t),go(t.next),t=s=i),t=t.next}while(t!==s);return gs(t)}function hm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_m(o,a)){let l=hf(o,a);o=gs(o,o.next),l=gs(l,l.next),mo(o,e,t,n,i,r,0),mo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function um(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=af(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ym(c))}i.sort(dm);for(let r=0;r<i.length;r++)t=fm(i[r],t);return t}function dm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function fm(s,e){let t=pm(s,e);if(!t)return e;let n=hf(t,s);return gs(n,n.next),gs(t,t.next)}function pm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(dr(s,t))return t;do{if(dr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);xo(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&mm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function mm(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function xm(s,e,t,n){let i=s;do i.z===0&&(i.z=Gl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gm(i)}function gm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Gl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ym(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function cf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function zr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&cf(s,e,t,n,i,r,o,a)}function _m(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Mm(s,e)&&(xo(s,e)&&xo(e,s)&&bm(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||dr(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function dr(s,e){return s.x===e.x&&s.y===e.y}function lf(s,e,t,n){let i=ma(Gt(s,e,t)),r=ma(Gt(s,e,n)),o=ma(Gt(t,n,s)),a=ma(Gt(t,n,e));return!!(i!==r&&o!==a||i===0&&pa(s,t,e)||r===0&&pa(s,n,e)||o===0&&pa(t,s,n)||a===0&&pa(t,e,n))}function pa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ma(s){return s>0?1:s<0?-1:0}function Mm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&lf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function xo(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function bm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function hf(s,e){let t=Vl(s.i,s.x,s.y),n=Vl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function od(s,e,t,n){let i=Vl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function go(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Wl=class{static triangulate(e,t,n=2){return om(e,t,n)}},as=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ad(e),cd(n,e);let o=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,cd(n,t[l]);let a=Wl.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function cd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ys=class s extends Ut{constructor(e=new Gi([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(i,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Em,M,b=!1,T,S,R,A;d&&(M=d.getSpacedPoints(u),b=!0,f=!1,T=d.computeFrenetFrames(u,!1),S=new N,R=new N,A=new N),f||(x=0,p=0,m=0,g=0);let _=a.extractPoints(c),y=_.shape,E=_.holes;if(!as.isClockWise(y)){y=y.reverse();for(let K=0,C=E.length;K<C;K++){let ae=E[K];as.isClockWise(ae)&&(E[K]=ae.reverse())}}function D(K){let ae=10000000000000001e-36,me=K[0];for(let fe=1;fe<=K.length;fe++){let be=fe%K.length,Le=K[be],Te=Le.x-me.x,Pe=Le.y-me.y,L=Te*Te+Pe*Pe,w=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(me.x),Math.abs(me.y)),Y=ae*w*w;if(L<=Y){K.splice(be,1),fe--;continue}me=Le}}D(y),E.forEach(D);let H=E.length,F=y;for(let K=0;K<H;K++){let C=E[K];y=y.concat(C)}function U(K,C,ae){return C||lt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(C,ae)}let B=y.length;function k(K,C,ae){let me,fe,be,Le=K.x-C.x,Te=K.y-C.y,Pe=ae.x-K.x,L=ae.y-K.y,w=Le*Le+Te*Te,Y=Le*L-Te*Pe;if(Math.abs(Y)>Number.EPSILON){let V=Math.sqrt(w),ee=Math.sqrt(Pe*Pe+L*L),W=C.x-Te/V,xe=C.y+Le/V,ie=ae.x-L/ee,Me=ae.y+Pe/ee,Ee=((ie-W)*L-(Me-xe)*Pe)/(Le*L-Te*Pe);me=W+Le*Ee-K.x,fe=xe+Te*Ee-K.y;let pe=me*me+fe*fe;if(pe<=2)return new Ue(me,fe);be=Math.sqrt(pe/2)}else{let V=!1;Le>Number.EPSILON?Pe>Number.EPSILON&&(V=!0):Le<-Number.EPSILON?Pe<-Number.EPSILON&&(V=!0):Math.sign(Te)===Math.sign(L)&&(V=!0),V?(me=-Te,fe=Le,be=Math.sqrt(w)):(me=Le,fe=Te,be=Math.sqrt(w/2))}return new Ue(me/be,fe/be)}let O=[];for(let K=0,C=F.length,ae=C-1,me=K+1;K<C;K++,ae++,me++)ae===C&&(ae=0),me===C&&(me=0),O[K]=k(F[K],F[ae],F[me]);let z=[],X,de=O.concat();for(let K=0,C=H;K<C;K++){let ae=E[K];X=[];for(let me=0,fe=ae.length,be=fe-1,Le=me+1;me<fe;me++,be++,Le++)be===fe&&(be=0),Le===fe&&(Le=0),X[me]=k(ae[me],ae[be],ae[Le]);z.push(X),de=de.concat(X)}let ye;if(x===0)ye=as.triangulateShape(F,E);else{let K=[],C=[];for(let ae=0;ae<x;ae++){let me=ae/x,fe=p*Math.cos(me*Math.PI/2),be=m*Math.sin(me*Math.PI/2)+g;for(let Le=0,Te=F.length;Le<Te;Le++){let Pe=U(F[Le],O[Le],be);Ie(Pe.x,Pe.y,-fe),me===0&&K.push(Pe)}for(let Le=0,Te=H;Le<Te;Le++){let Pe=E[Le];X=z[Le];let L=[];for(let w=0,Y=Pe.length;w<Y;w++){let V=U(Pe[w],X[w],be);Ie(V.x,V.y,-fe),me===0&&L.push(V)}me===0&&C.push(L)}}ye=as.triangulateShape(K,C)}let _e=ye.length,Ce=m+g;for(let K=0;K<B;K++){let C=f?U(y[K],de[K],Ce):y[K];b?(R.copy(T.normals[0]).multiplyScalar(C.x),S.copy(T.binormals[0]).multiplyScalar(C.y),A.copy(M[0]).add(R).add(S),Ie(A.x,A.y,A.z)):Ie(C.x,C.y,0)}for(let K=1;K<=u;K++)for(let C=0;C<B;C++){let ae=f?U(y[C],de[C],Ce):y[C];b?(R.copy(T.normals[K]).multiplyScalar(ae.x),S.copy(T.binormals[K]).multiplyScalar(ae.y),A.copy(M[K]).add(R).add(S),Ie(A.x,A.y,A.z)):Ie(ae.x,ae.y,h/u*K)}for(let K=x-1;K>=0;K--){let C=K/x,ae=p*Math.cos(C*Math.PI/2),me=m*Math.sin(C*Math.PI/2)+g;for(let fe=0,be=F.length;fe<be;fe++){let Le=U(F[fe],O[fe],me);Ie(Le.x,Le.y,h+ae)}for(let fe=0,be=E.length;fe<be;fe++){let Le=E[fe];X=z[fe];for(let Te=0,Pe=Le.length;Te<Pe;Te++){let L=U(Le[Te],X[Te],me);b?Ie(L.x,L.y+M[u-1].y,M[u-1].x+ae):Ie(L.x,L.y,h+ae)}}}J(),ce();function J(){let K=i.length/3;if(f){let C=0,ae=B*C;for(let me=0;me<_e;me++){let fe=ye[me];De(fe[2]+ae,fe[1]+ae,fe[0]+ae)}C=u+x*2,ae=B*C;for(let me=0;me<_e;me++){let fe=ye[me];De(fe[0]+ae,fe[1]+ae,fe[2]+ae)}}else{for(let C=0;C<_e;C++){let ae=ye[C];De(ae[2],ae[1],ae[0])}for(let C=0;C<_e;C++){let ae=ye[C];De(ae[0]+B*u,ae[1]+B*u,ae[2]+B*u)}}n.addGroup(K,i.length/3-K,0)}function ce(){let K=i.length/3,C=0;Re(F,C),C+=F.length;for(let ae=0,me=E.length;ae<me;ae++){let fe=E[ae];Re(fe,C),C+=fe.length}n.addGroup(K,i.length/3-K,1)}function Re(K,C){let ae=K.length;for(;--ae>=0;){let me=ae,fe=ae-1;fe<0&&(fe=K.length-1);for(let be=0,Le=u+x*2;be<Le;be++){let Te=B*be,Pe=B*(be+1),L=C+me+Te,w=C+fe+Te,Y=C+fe+Pe,V=C+me+Pe;q(L,w,Y,V)}}}function Ie(K,C,ae){l.push(K),l.push(C),l.push(ae)}function De(K,C,ae){he(K),he(C),he(ae);let me=i.length/3,fe=v.generateTopUV(n,i,me-3,me-2,me-1);ve(fe[0]),ve(fe[1]),ve(fe[2])}function q(K,C,ae,me){he(K),he(C),he(me),he(C),he(ae),he(me);let fe=i.length/3,be=v.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);ve(be[0]),ve(be[1]),ve(be[3]),ve(be[1]),ve(be[2]),ve(be[3])}function he(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function ve(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new kl[i.type]().fromJSON(i)),new s(n,e.options)}},Em={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Ue(r,o),new Ue(a,l),new Ue(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],p=e[i*3+1],m=e[i*3+2],g=e[r*3],x=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ue(o,1-l),new Ue(c,1-h),new Ue(f,1-m),new Ue(g,1-d)]:[new Ue(a,1-l),new Ue(u,1-h),new Ue(p,1-m),new Ue(x,1-d)]}};function Sm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ke=class s extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],m=[],g=[],x=[];for(let d=0;d<u;d++){let v=d*f-o;for(let M=0;M<c;M++){let b=M*h-r;m.push(b,-v,0),g.push(0,0,1),x.push(M/a),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let M=v+c*d,b=v+c*(d+1),T=v+1+c*(d+1),S=v+1+c*d;p.push(M,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var yt=class s extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,p=[],m=[],g=[],x=[];for(let d=0;d<=n;d++){let v=[],M=d/n,b=0;d===0&&o===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let S=T/t;h.x=-e*Math.cos(i+S*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(i+S*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(S+b,1-M),v.push(c++)}u.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let M=u[d][v+1],b=u[d][v],T=u[d+1][v],S=u[d+1][v+1];(d!==0||o>0)&&p.push(M,b,S),(d!==n-1||l<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class s extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new N,h=new N,f=new N;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let g=m/i*r,x=p/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let g=(i+1)*p+m-1,x=(i+1)*(p-1)+m-1,d=(i+1)*(p-1)+m,v=(i+1)*p+m;o.push(g,x,v),o.push(x,d,v)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var oe=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends oe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_s=class extends Mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Na=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Tm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ld(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function uf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rs,endingEnd:rs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case os:r=e,a=2*t-n;break;case Xr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case os:o=e,l=2*n-t;break;case Xr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),g=m*m,x=g*m,d=-f*x+2*f*g-f*m,v=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,M=(-1-p)*x+(1.5+p)*g+.5*m,b=p*x-p*g;for(let T=0;T!==a;++T)r[T]=d*o[u+T]+v*o[c+T]+M*o[l+T]+b*o[h+T];return r}},yo=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Fa=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Tm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[f+m]||g!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=us;var Ei=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=hs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};_o.prototype.ValueTypeName="color";var ai=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};ai.prototype.ValueTypeName="number";var Ba=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ci=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Cn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=hs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};li.prototype.ValueTypeName="vector";var Ms=class{constructor(e="",t=-1,n=[],i=Oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Am(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=wm(l);l=ld(l,1,u),c=ld(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ai(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Je("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return lt("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,m,g){if(p.length!==0){let x=[],d=[];uf(p,x,d,m),x.length!==0&&g.push(new h(f,x,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)p[f[m].morphTargets[g]]=-1;for(let g in p){let x=[],d=[];for(let v=0;v!==f[m].morphTargets.length;++v){let M=f[m];x.push(M.time),d.push(M.morphTarget===g?1:0)}i.push(new ai(".morphTargetInfluence["+g+"]",x,d))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(li,p+".position",f,"pos",i),n(ci,p+".quaternion",f,"rot",i),n(li,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return _o;case"quaternion":return ci;case"bool":case"boolean":return Ei;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Am(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rm(s.type);if(s.times===void 0){let t=[],n=[];uf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ii={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Oa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Oa,hi=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Xl=class extends Error{constructor(e,t){super(e),this.response=t}},fr=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ii.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:i});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Mi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,g=0,x=new ReadableStream({start(d){v();function v(){h.read().then(({done:M,value:b})=>{if(M)d.close();else{g+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let S=0,R=u.length;S<R;S++){let A=u[S];A.onProgress&&A.onProgress(T)}d.enqueue(b),v()}},M=>{d.error(M)})}}});return new Response(x)}else throw new Xl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{ii.add(`file:${e}`,c);let u=Mi[e];delete Mi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=new WeakMap,za=class extends hi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=$s.get(o);h===void 0&&(h=[],$s.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=er("img");function l(){u(),t&&t(this);let h=$s.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}$s.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),ii.remove(`image:${e}`);let f=$s.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}$s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ii.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var bs=class extends hi{constructor(e){super(e)}load(e,t,n,i){let r=new Jt,o=new za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},vs=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mo=class extends vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ul=new ke,hd=new N,ud=new N,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=class extends bo{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Es=class extends vs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dd=new ke,Or=new N,Hl=new N,Yl=class extends bo{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(e.matrixWorld),n.position.copy(Or),Hl.copy(n.position),Hl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hl),n.updateMatrixWorld(),i.makeTranslation(-Or.x,-Or.y,-Or.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd,n.coordinateSystem,n.reversedDepth)}},vn=class extends vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ss=class extends Qr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zl=class extends bo{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fl=new WeakMap,vo=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Fl.has(o)===!0)i&&i(Fl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Fl.set(l,c),ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ka=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Eo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ga=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){xt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;xt.multiplyQuaternionsFlat(e,o,e,t,e,n),xt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},ph="\\[\\]\\.:\\/",Cm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Im="[^"+ph.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",mh),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Um=new RegExp("^"+Pm+Lm+Dm+Nm+"$"),Hm=["material","materials","bones","map"],Kl=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Um.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Kl;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Va=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:rs,endingEnd:rs};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Vd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Xd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Oc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Wd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Gd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=os,i.endingEnd=os):(e?i.endingStart=this.zeroSlopeAtStart?os:rs:i.endingStart=Xr,t?i.endingEnd=this.zeroSlopeAtEnd?os:rs:i.endingEnd=Xr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Fm=new Float32Array(1),So=class extends si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],p=f.name,m=u[p];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,p));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;m=new Ga(Pt.create(n,p,g),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,p),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yo(new Float32Array(2),new Float32Array(2),1,Fm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Ms.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Oc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Va(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ms.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function xh(s,e,t,n){let i=Bm(n);switch(t){case rh:return s*e;case oc:return s*e/i.components*i.byteLength;case ac:return s*e/i.components*i.byteLength;case cc:return s*e*2/i.components*i.byteLength;case lc:return s*e*2/i.components*i.byteLength;case oh:return s*e*3/i.components*i.byteLength;case Bn:return s*e*4/i.components*i.byteLength;case hc:return s*e*4/i.components*i.byteLength;case wo:case Ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:case pc:return Math.max(s,16)*Math.max(e,8)/4;case uc:case fc:return Math.max(s,8)*Math.max(e,8)/2;case mc:case xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Uc:case Hc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fc:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bm(s){switch(s){case ei:case th:return{byteLength:1,components:1};case mr:case nh:case As:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Xi:case ic:case Xn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Uf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zm(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){let m=h[f],g=h[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){let g=h[p];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#endif`,Dx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,Ox=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,zx=`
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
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
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,d1=`#define TOON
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
}`,f1=`#define TOON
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
}`,x1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,y1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Km,batching_vertex:$m,begin_vertex:Jm,beginnormal_vertex:jm,bsdfs:Qm,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:hx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:xx,colorspace_fragment:gx,colorspace_pars_fragment:yx,envmap_fragment:_x,envmap_common_pars_fragment:Mx,envmap_pars_fragment:bx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Dx,envmap_vertex:Ex,fog_vertex:Sx,fog_pars_vertex:Tx,fog_fragment:wx,fog_pars_fragment:Rx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Cx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Hx,lights_phong_pars_fragment:Fx,lights_physical_fragment:Bx,lights_physical_pars_fragment:Ox,lights_fragment_begin:zx,lights_fragment_maps:kx,lights_fragment_end:Gx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:Kx,map_particle_pars_fragment:$x,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Qx,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:xg,project_vertex:gg,dithering_fragment:yg,dithering_pars_fragment:_g,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Sg,shadowmask_pars_fragment:Tg,skinbase_vertex:wg,skinning_pars_vertex:Rg,skinning_vertex:Ag,skinnormal_vertex:Cg,specularmap_fragment:Ig,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Hg,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:Og,background_vert:zg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distanceRGBA_vert:Zg,distanceRGBA_frag:Kg,equirect_vert:$g,equirect_frag:Jg,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:c1,meshphong_frag:l1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:d1,meshtoon_frag:f1,points_vert:p1,points_frag:m1,shadow_vert:x1,shadow_frag:g1,sprite_vert:y1,sprite_frag:_1},He={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},fi={basic:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:pn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:pn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:pn([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:pn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:pn([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:pn([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:pn([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:pn([He.lights,He.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fi.physical={uniforms:pn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var kc={r:0,b:0,g:0},Is=new Nt,M1=new ke;function b1(s,e,t,n,i,r,o){let a=new Ae(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function g(M){let b=!1,T=m(M);T===null?d(a,l):T&&T.isColor&&(d(T,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,b){let T=m(b);T&&(T.isCubeTexture||T.mapping===To)?(u===void 0&&(u=new ne(new te(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Cs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Is.copy(b.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(Is)),u.material.toneMapped=mt.getTransfer(T.colorSpace)!==At,(h!==T||f!==T.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,p=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ne(new Ke(2,2),new fn({name:"BackgroundMaterial",uniforms:Cs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=mt.getTransfer(T.colorSpace)!==At,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,b){M.getRGB(kc,dh(s)),n.buffers.color.setClear(kc.r,kc.g,kc.b,b,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:g,addToRenderList:x,dispose:v}}function v1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,E,P,D,H){let F=!1,U=h(D,P,E);r!==U&&(r=U,c(r.object)),F=p(y,D,P,H),F&&m(y,D,P,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(y,E,P,D),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,E,P){let D=P.wireframe===!0,H=n[y.id];H===void 0&&(H={},n[y.id]=H);let F=H[E.id];F===void 0&&(F={},H[E.id]=F);let U=F[D];return U===void 0&&(U=f(l()),F[D]=U),U}function f(y){let E=[],P=[],D=[];for(let H=0;H<t;H++)E[H]=0,P[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:D,object:y,attributes:{},index:null}}function p(y,E,P,D){let H=r.attributes,F=E.attributes,U=0,B=P.getAttributes();for(let k in B)if(B[k].location>=0){let z=H[k],X=F[k];if(X===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),z===void 0||z.attribute!==X||X&&z.data!==X.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function m(y,E,P,D){let H={},F=E.attributes,U=0,B=P.getAttributes();for(let k in B)if(B[k].location>=0){let z=F[k];z===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(z=y.instanceColor));let X={};X.attribute=z,z&&z.data&&(X.data=z.data),H[k]=X,U++}r.attributes=H,r.attributesNum=U,r.index=D}function g(){let y=r.newAttributes;for(let E=0,P=y.length;E<P;E++)y[E]=0}function x(y){d(y,0)}function d(y,E){let P=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;P[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),H[y]!==E&&(s.vertexAttribDivisor(y,E),H[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let P=0,D=E.length;P<D;P++)E[P]!==y[P]&&(s.disableVertexAttribArray(P),E[P]=0)}function M(y,E,P,D,H,F,U){U===!0?s.vertexAttribIPointer(y,E,P,H,F):s.vertexAttribPointer(y,E,P,D,H,F)}function b(y,E,P,D){g();let H=D.attributes,F=P.getAttributes(),U=E.defaultAttributeValues;for(let B in F){let k=F[B];if(k.location>=0){let O=H[B];if(O===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),O!==void 0){let z=O.normalized,X=O.itemSize,de=e.get(O);if(de===void 0)continue;let ye=de.buffer,_e=de.type,Ce=de.bytesPerElement,J=_e===s.INT||_e===s.UNSIGNED_INT||O.gpuType===ic;if(O.isInterleavedBufferAttribute){let ce=O.data,Re=ce.stride,Ie=O.offset;if(ce.isInstancedInterleavedBuffer){for(let De=0;De<k.locationSize;De++)d(k.location+De,ce.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let De=0;De<k.locationSize;De++)x(k.location+De);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let De=0;De<k.locationSize;De++)M(k.location+De,X/k.locationSize,_e,z,Re*Ce,(Ie+X/k.locationSize*De)*Ce,J)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)d(k.location+ce,O.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<k.locationSize;ce++)x(k.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let ce=0;ce<k.locationSize;ce++)M(k.location+ce,X/k.locationSize,_e,z,X*Ce,X/k.locationSize*ce*Ce,J)}}else if(U!==void 0){let z=U[B];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(k.location,z);break;case 3:s.vertexAttrib3fv(k.location,z);break;case 4:s.vertexAttrib4fv(k.location,z);break;default:s.vertexAttrib1fv(k.location,z)}}}}v()}function T(){A();for(let y in n){let E=n[y];for(let P in E){let D=E[P];for(let H in D)u(D[H].object),delete D[H];delete E[P]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let P in E){let D=E[P];for(let H in D)u(D[H].object),delete D[H];delete E[P]}delete n[y.id]}function R(y){for(let E in n){let P=n[E];if(P[y.id]===void 0)continue;let D=P[y.id];for(let H in D)u(D[H].object),delete D[H];delete P[y.id]}}function A(){_(),o=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function E1(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=u[m];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function S1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Bn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let A=R===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ei&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Xn&&!A)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:T,maxSamples:S}}function T1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ni,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,d=s.get(h);if(!i||m===null||m.length===0||r&&!x)r?u(null):c();else{let v=r?0:n,M=v*4,b=d.clippingState||null;l.value=b,b=u(m,f,M,p);for(let T=0;T!==M;++T)b[T]=t[T];d.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,m){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let d=p+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<d)&&(x=new Float32Array(d));for(let M=0,b=p;M!==g;++M,b+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(x,b),x[b+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function w1(s){let e=new WeakMap;function t(o,a){return a===ec?o.mapping=Ts:a===tc&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ec||a===tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ta(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qi=4,ff=[.125,.215,.35,.446,.526,.582],Ls=20,R1=512,Lo=new Ss,pf=new Ae,gh=null,yh=0,_h=0,Mh=!1,A1=new N,Vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=A1}=r;gh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,yh,_h),this._renderer.xr.enabled=Mh,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:As,format:Bn,colorSpace:cn,depthBuffer:!1},i=mf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=C1(r)),this._blurMaterial=P1(r,e,t)}return i}_compileMaterial(e){let t=new ne(new Ut,e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,n,i,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(pf),h.toneMapping=wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ne(new te,new ut({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,x=g.material,d=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,d=!0):(x.color.copy(pf),d=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):b===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let T=this._cubeSize;_r(i,b*T,M>2?T:0,T,T),h.setRenderTarget(i),d&&h.render(g,l),h.render(e,l)}h.toneMapping=p,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ts||e.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;_r(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Lo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let v=3*Math.max(this._cubeSize,16),M=4*this._cubeSize;this._ggxMaterial=I1(this._lodMax,v,M)}let o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=.05+c*.95,p=h*f,{_lodMax:m}=this,g=this._sizeLods[n],x=3*g*(n>m-qi?n-m+qi:0),d=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=m-t,_r(r,x,d,3*g,2*g),i.setRenderTarget(r),i.render(a,Lo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,_r(e,x,d,3*g,2*g),i.setRenderTarget(e),i.render(a,Lo)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&lt("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[i];h.material=c;let f=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ls-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):Ls;x>Ls&&Je(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ls}`);let d=[],v=0;for(let R=0;R<Ls;++R){let A=R/g,_=Math.exp(-A*A/2);d.push(_),R===0?v+=_:R<x&&(v+=2*_)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let b=this._sizeLods[i],T=3*b*(i>M-qi?i-M+qi:0),S=4*(this._cubeSize-b);_r(t,T,S,3*b,2*b),l.setRenderTarget(t),l.render(h,Lo)}};function C1(s){let e=[],t=[],n=[],i=s,r=s-qi+1+ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-qi?l=ff[o-s+qi-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,g=3,x=2,d=1,v=new Float32Array(g*m*p),M=new Float32Array(x*m*p),b=new Float32Array(d*m*p);for(let S=0;S<p;S++){let R=S%3*2/3-1,A=S>2?0:-1,_=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];v.set(_,g*m*S),M.set(f,x*m*S);let y=[S,S,S,S,S,S];b.set(y,d*m*S)}let T=new Ut;T.setAttribute("position",new gt(v,g)),T.setAttribute("uv",new gt(M,x)),T.setAttribute("faceIndex",new gt(b,d)),n.push(new ne(T,null)),i>qi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function mf(s,e,t){let n=new ri(s,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function I1(s,e,t){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function P1(s,e,t){let n=new Float32Array(Ls),i=new N(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function xf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function gf(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function L1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ec||l===tc,u=l===Ts||l===ws;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vc(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new Vc(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function D1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&nr("WebGLRenderer: "+n+" extension not supported."),i}}}function N1(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,m=h.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let M=0,b=v.length;M<b;M+=3){let T=v[M+0],S=v[M+1],R=v[M+2];f.push(T,S,S,R,R,T)}}else if(m!==void 0){let v=m.array;g=m.version;for(let M=0,b=v.length/3-1;M<b;M+=3){let T=M+0,S=M+1,R=M+2;f.push(T,S,S,R,R,T)}}else return;let x=new(hh(f)?jr:Jr)(f,1);x.version=g;let d=r.get(h);d&&e.remove(d),r.set(h,x)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function U1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,f*o,m),t.update(p,n,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,m);let x=0;for(let d=0;d<m;d++)x+=p[d];t.update(x,n,1)}function h(f,p,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],g[d]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,m);let d=0;for(let v=0;v<m;v++)d+=p[v]*g[v];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function H1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function F1(s,e,t){let n=new WeakMap,i=new vt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let b=a.attributes.position.count*M,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*T*4*h),R=new Kr(S,b,T,h);R.type=Xn,R.needsUpdate=!0;let A=M*4;for(let y=0;y<h;y++){let E=x[y],P=d[y],D=v[y],H=b*T*4*y;for(let F=0;F<E.count;F++){let U=F*A;p===!0&&(i.fromBufferAttribute(E,F),S[H+U+0]=i.x,S[H+U+1]=i.y,S[H+U+2]=i.z,S[H+U+3]=0),m===!0&&(i.fromBufferAttribute(P,F),S[H+U+4]=i.x,S[H+U+5]=i.y,S[H+U+6]=i.z,S[H+U+7]=0),g===!0&&(i.fromBufferAttribute(D,F),S[H+U+8]=i.x,S[H+U+9]=i.y,S[H+U+10]=i.z,S[H+U+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:R,size:new Ue(b,T)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function B1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hf=new Jt,yf=new ao(1,1),Ff=new Kr,Bf=new Ea,Of=new eo,_f=[],Mf=[],bf=new Float32Array(16),vf=new Float32Array(9),Ef=new Float32Array(4);function br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=_f[i];if(r===void 0&&(r=new Float32Array(i),_f[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function qc(s,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function O1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function k1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function G1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function V1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Ef.set(n),s.uniformMatrix2fv(this.addr,!1,Ef),Qt(t,n)}}function W1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;vf.set(n),s.uniformMatrix3fv(this.addr,!1,vf),Qt(t,n)}}function X1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;bf.set(n),s.uniformMatrix4fv(this.addr,!1,bf),Qt(t,n)}}function q1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function Z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function K1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function $1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function J1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function j1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function Q1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function ey(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(yf.compareFunction=ch,r=yf):r=Hf,t.setTexture2D(e||r,i)}function ty(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Bf,i)}function ny(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Of,i)}function iy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ff,i)}function sy(s){switch(s){case 5126:return O1;case 35664:return z1;case 35665:return k1;case 35666:return G1;case 35674:return V1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return $1;case 36294:return J1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(s,e){s.uniform1fv(this.addr,e)}function oy(s,e){let t=br(e,this.size,2);s.uniform2fv(this.addr,t)}function ay(s,e){let t=br(e,this.size,3);s.uniform3fv(this.addr,t)}function cy(s,e){let t=br(e,this.size,4);s.uniform4fv(this.addr,t)}function ly(s,e){let t=br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hy(s,e){let t=br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function uy(s,e){let t=br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dy(s,e){s.uniform1iv(this.addr,e)}function fy(s,e){s.uniform2iv(this.addr,e)}function py(s,e){s.uniform3iv(this.addr,e)}function my(s,e){s.uniform4iv(this.addr,e)}function xy(s,e){s.uniform1uiv(this.addr,e)}function gy(s,e){s.uniform2uiv(this.addr,e)}function yy(s,e){s.uniform3uiv(this.addr,e)}function _y(s,e){s.uniform4uiv(this.addr,e)}function My(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Hf,r[o])}function by(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Bf,r[o])}function vy(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Of,r[o])}function Ey(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ff,r[o])}function Sy(s){switch(s){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return xy;case 36294:return gy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return Ey}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sy(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sy(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Sf(s,e){s.seq.push(e),s.map[e.id]=e}function Ty(s,e,t){let n=s.name,i=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sf(t,c===void 0?new vh(a,s,e):new Eh(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Sh(a),Sf(t,h)),t=h}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ty(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Tf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var wy=37297,Ry=0;function Ay(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wf=new rt;function Cy(s){mt._getMatrix(wf,mt.workingColorSpace,s);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case qr:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ay(s.getShaderSource(e),a)}else return r}function Iy(s,e){let t=Cy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Py(s,e){let t;switch(e){case Ud:t="Linear";break;case Hd:t="Reinhard";break;case Fd:t="Cineon";break;case Qa:t="ACESFilmic";break;case Od:t="AgX";break;case zd:t="Neutral";break;case Bd:t="Custom";break;default:Je("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new N;function Ly(){mt.getLuminanceCoefficients(Gc);let s=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function Ny(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Do(s){return s!==""}function Af(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(s){return s.replace(Hy,By)}var Fy=new Map;function By(s,e){let t=ct[e];if(t===void 0){let n=Fy.get(e);if(n!==void 0)t=ct[n],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Th(t)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(Oy,zy)}function zy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ky(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Wa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Gy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ts:case ws:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vy(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ws&&(e="ENVMAP_MODE_REFRACTION"),e}function Wy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ja:e="ENVMAP_BLENDING_MULTIPLY";break;case Dd:e="ENVMAP_BLENDING_MIX";break;case Nd:e="ENVMAP_BLENDING_ADD";break}return e}function Xy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ky(t),c=Gy(t),u=Vy(t),h=Wy(t),f=Xy(t),p=Dy(t),m=Ny(r),g=i.createProgram(),x,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Do).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Do).join(`
`),d.length>0&&(d+=`
`)):(x=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),d=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?ct.tonemapping_pars_fragment:"",t.toneMapping!==wi?Py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=Th(o),o=Af(o,t),o=Cf(o,t),a=Th(a),a=Af(a,t),a=Cf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=v+x+o,b=v+d+a,T=Tf(i,i.VERTEX_SHADER,M),S=Tf(i,i.FRAGMENT_SHADER,b);i.attachShader(g,T),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function R(E){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(T)||"",H=i.getShaderInfoLog(S)||"",F=P.trim(),U=D.trim(),B=H.trim(),k=!0,O=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,S);else{let z=Rf(i,T,"vertex"),X=Rf(i,S,"fragment");lt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+z+`
`+X)}else F!==""?Je("WebGLProgram: Program Info Log:",F):(U===""||B==="")&&(O=!1);O&&(E.diagnostics={runnable:k,programLog:F,vertexShader:{log:U,prefix:x},fragmentShader:{log:B,prefix:d}})}i.deleteShader(T),i.deleteShader(S),A=new Mr(i,g),_=Uy(i,g)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,wy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var Yy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=Yy++,this.code=e,this.usedTimes=0}};function Zy(s,e,t,n,i,r,o){let a=new $r,l=new wh,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,y,E,P,D){let H=P.fog,F=D.geometry,U=_.isMeshStandardMaterial?P.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),k=B&&B.mapping===To?B.image.height:null,O=m[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=z!==void 0?z.length:0,de=0;F.morphAttributes.position!==void 0&&(de=1),F.morphAttributes.normal!==void 0&&(de=2),F.morphAttributes.color!==void 0&&(de=3);let ye,_e,Ce,J;if(O){let at=fi[O];ye=at.vertexShader,_e=at.fragmentShader}else ye=_.vertexShader,_e=_.fragmentShader,l.update(_),Ce=l.getVertexShaderID(_),J=l.getFragmentShaderID(_);let ce=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,q=!!_.map,he=!!_.matcap,ve=!!B,K=!!_.aoMap,C=!!_.lightMap,ae=!!_.bumpMap,me=!!_.normalMap,fe=!!_.displacementMap,be=!!_.emissiveMap,Le=!!_.metalnessMap,Te=!!_.roughnessMap,Pe=_.anisotropy>0,L=_.clearcoat>0,w=_.dispersion>0,Y=_.iridescence>0,V=_.sheen>0,ee=_.transmission>0,W=Pe&&!!_.anisotropyMap,xe=L&&!!_.clearcoatMap,ie=L&&!!_.clearcoatNormalMap,Me=L&&!!_.clearcoatRoughnessMap,Ee=Y&&!!_.iridescenceMap,pe=Y&&!!_.iridescenceThicknessMap,Se=V&&!!_.sheenColorMap,Ze=V&&!!_.sheenRoughnessMap,Xe=!!_.specularMap,Fe=!!_.specularColorMap,Qe=!!_.specularIntensityMap,G=ee&&!!_.transmissionMap,Q=ee&&!!_.thicknessMap,ge=!!_.gradientMap,se=!!_.alphaMap,re=_.alphaTest>0,Z=!!_.alphaHash,we=!!_.extensions,Oe=wi;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Oe=s.toneMapping);let ot={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:ye,fragmentShader:_e,defines:_.defines,customVertexShaderID:Ce,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:cn,alphaToCoverage:!!_.alphaToCoverage,map:q,matcap:he,envMap:ve,envMapMode:ve&&B.mapping,envMapCubeUVHeight:k,aoMap:K,lightMap:C,bumpMap:ae,normalMap:me,displacementMap:f&&fe,emissiveMap:be,normalMapObjectSpace:me&&_.normalMapType===Zd,normalMapTangentSpace:me&&_.normalMapType===zc,metalnessMap:Le,roughnessMap:Te,anisotropy:Pe,anisotropyMap:W,clearcoat:L,clearcoatMap:xe,clearcoatNormalMap:ie,clearcoatRoughnessMap:Me,dispersion:w,iridescence:Y,iridescenceMap:Ee,iridescenceThicknessMap:pe,sheen:V,sheenColorMap:Se,sheenRoughnessMap:Ze,specularMap:Xe,specularColorMap:Fe,specularIntensityMap:Qe,transmission:ee,transmissionMap:G,thicknessMap:Q,gradientMap:ge,opaque:_.transparent===!1&&_.blending===cs&&_.alphaToCoverage===!1,alphaMap:se,alphaTest:re,alphaHash:Z,combine:_.combine,mapUv:q&&g(_.map.channel),aoMapUv:K&&g(_.aoMap.channel),lightMapUv:C&&g(_.lightMap.channel),bumpMapUv:ae&&g(_.bumpMap.channel),normalMapUv:me&&g(_.normalMap.channel),displacementMapUv:fe&&g(_.displacementMap.channel),emissiveMapUv:be&&g(_.emissiveMap.channel),metalnessMapUv:Le&&g(_.metalnessMap.channel),roughnessMapUv:Te&&g(_.roughnessMap.channel),anisotropyMapUv:W&&g(_.anisotropyMap.channel),clearcoatMapUv:xe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&g(_.sheenRoughnessMap.channel),specularMapUv:Xe&&g(_.specularMap.channel),specularColorMapUv:Fe&&g(_.specularColorMap.channel),specularIntensityMapUv:Qe&&g(_.specularIntensityMap.channel),transmissionMapUv:G&&g(_.transmissionMap.channel),thicknessMapUv:Q&&g(_.thicknessMap.channel),alphaMapUv:se&&g(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||Pe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(q||se),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:de,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:q&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:be&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===St,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(v(y,_),M(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function v(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){let y=m[_.type],E;if(y){let P=fi[y];E=of.clone(P.uniforms)}else E=_.uniforms;return E}function T(_,y){let E;for(let P=0,D=u.length;P<D;P++){let H=u[P];if(H.cacheKey===y){E=H,++E.usedTimes;break}}return E===void 0&&(E=new qy(s,y,_,r),u.push(E)),E}function S(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function R(_){l.remove(_)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:A}}function Ky(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function $y(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Lf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Df(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,p,m,g,x){let d=s[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},s[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=g,d.group=x),e++,d}function a(h,f,p,m,g,x){let d=o(h,f,p,m,g,x);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(h,f,p,m,g,x){let d=o(h,f,p,m,g,x);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||$y),n.length>1&&n.sort(f||Lf),i.length>1&&i.sort(f||Lf)}function u(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Jy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Df,s.set(n,[o])):i>=r.length?(o=new Df,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function jy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ae};break;case"SpotLight":t={position:new N,direction:new N,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Qy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var e_=0;function t_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function n_(s){let e=new jy,t=Qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new ke,o=new ke;function a(c){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,m=0,g=0,x=0,d=0,v=0,M=0,b=0,T=0,S=0,R=0;c.sort(t_);for(let _=0,y=c.length;_<y;_++){let E=c[_],P=E.color,D=E.intensity,H=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=P.r*D,h+=P.g*D,f+=P.b*D;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],D);R++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,k=t.get(E);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=E.shadow.matrix,v++}n.directional[p]=U,p++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(P).multiplyScalar(D),U.distance=H,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[g]=U;let B=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,B.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[g]=B.matrix,E.castShadow){let k=t.get(E);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=F,b++}g++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(P).multiplyScalar(D),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=U,x++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let B=E.shadow,k=t.get(E);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=U,m++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(D),U.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[d]=U,d++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==d||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,A.directionalLength=p,A.pointLength=m,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=d,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=R,n.version=e_++)}function l(c,u){let h=0,f=0,p=0,m=0,g=0,x=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let M=c[d];if(M.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(x),h++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Nf(s){let e=new n_(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function i_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Nf(s),e.set(i,[a])):r>=o.length?(a=new Nf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`;function o_(s,e,t){let n=new lr,i=new Ue,r=new Ue,o=new vt,a=new Na({depthPacking:Yd}),l=new Ua,c={},u=t.maxTextureSize,h={[_n]:ln,[ln]:_n,[St]:St},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ut;m.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ne(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let d=this.type;this.render=function(S,R,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let _=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=d!==ui&&this.type===ui,H=d===ui&&this.type!==ui;for(let F=0,U=S.length;F<U;F++){let B=S[F],k=B.shadow;if(k===void 0){Je("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let O=k.getFrameExtents();if(i.multiply(O),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/O.x),i.x=r.x*O.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/O.y),i.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||D===!0||H===!0){let X=this.type!==ui?{minFilter:on,magFilter:on}:{};k.map!==null&&k.map.dispose(),k.map=new ri(i.x,i.y,X),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let z=k.getViewportCount();for(let X=0;X<z;X++){let de=k.getViewport(X);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),P.viewport(o),k.updateMatrices(B,X),n=k.getFrustum(),b(R,A,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===ui&&v(k,A),k.needsUpdate=!1}d=this.type,x.needsUpdate=!1,s.setRenderTarget(_,y,E)};function v(S,R){let A=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ri(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(R,null,A,f,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(R,null,A,p,g,null)}function M(S,R,A,_){let y=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)y=E;else if(y=A.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=y.uuid,D=R.uuid,H=c[P];H===void 0&&(H={},c[P]=H);let F=H[D];F===void 0&&(F=y.clone(),H[D]=F,R.addEventListener("dispose",T)),y=F}if(y.visible=R.visible,y.wireframe=R.wireframe,_===ui?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=s.properties.get(y);P.light=A}return y}function b(S,R,A,_,y){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===ui)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let D=e.update(S),H=S.material;if(Array.isArray(H)){let F=D.groups;for(let U=0,B=F.length;U<B;U++){let k=F[U],O=H[k.materialIndex];if(O&&O.visible){let z=M(S,O,_,y);S.onBeforeShadow(s,S,R,A,D,z,k),s.renderBufferDirect(A,null,D,z,S,k),S.onAfterShadow(s,S,R,A,D,z,k)}}}else if(H.visible){let F=M(S,H,_,y);S.onBeforeShadow(s,S,R,A,D,F,null),s.renderBufferDirect(A,null,D,F,S,null),S.onAfterShadow(s,S,R,A,D,F,null)}}let P=S.children;for(let D=0,H=P.length;D<H;D++)b(P[D],R,A,_,y)}function T(S){S.target.removeEventListener("dispose",T);for(let A in c){let _=c[A],y=S.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var a_={[Xa]:qa,[Ya]:$a,[Za]:Ja,[ls]:Ka,[qa]:Xa,[$a]:Ya,[Ja]:Za,[Ka]:ls};function c_(s,e){function t(){let G=!1,Q=new vt,ge=null,se=new vt(0,0,0,0);return{setMask:function(re){ge!==re&&!G&&(s.colorMask(re,re,re,re),ge=re)},setLocked:function(re){G=re},setClear:function(re,Z,we,Oe,ot){ot===!0&&(re*=Oe,Z*=Oe,we*=Oe),Q.set(re,Z,we,Oe),se.equals(Q)===!1&&(s.clearColor(re,Z,we,Oe),se.copy(Q))},reset:function(){G=!1,ge=null,se.set(-1,0,0,0)}}}function n(){let G=!1,Q=!1,ge=null,se=null,re=null;return{setReversed:function(Z){if(Q!==Z){let we=e.get("EXT_clip_control");Z?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Q=Z;let Oe=re;re=null,this.setClear(Oe)}},getReversed:function(){return Q},setTest:function(Z){Z?ce(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(Z){ge!==Z&&!G&&(s.depthMask(Z),ge=Z)},setFunc:function(Z){if(Q&&(Z=a_[Z]),se!==Z){switch(Z){case Xa:s.depthFunc(s.NEVER);break;case qa:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case ls:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}se=Z}},setLocked:function(Z){G=Z},setClear:function(Z){re!==Z&&(Q&&(Z=1-Z),s.clearDepth(Z),re=Z)},reset:function(){G=!1,ge=null,se=null,re=null,Q=!1}}}function i(){let G=!1,Q=null,ge=null,se=null,re=null,Z=null,we=null,Oe=null,ot=null;return{setTest:function(at){G||(at?ce(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(at){Q!==at&&!G&&(s.stencilMask(at),Q=at)},setFunc:function(at,Yt,hn){(ge!==at||se!==Yt||re!==hn)&&(s.stencilFunc(at,Yt,hn),ge=at,se=Yt,re=hn)},setOp:function(at,Yt,hn){(Z!==at||we!==Yt||Oe!==hn)&&(s.stencilOp(at,Yt,hn),Z=at,we=Yt,Oe=hn)},setLocked:function(at){G=at},setClear:function(at){ot!==at&&(s.clearStencil(at),ot=at)},reset:function(){G=!1,Q=null,ge=null,se=null,re=null,Z=null,we=null,Oe=null,ot=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],m=null,g=!1,x=null,d=null,v=null,M=null,b=null,T=null,S=null,R=new Ae(0,0,0),A=0,_=!1,y=null,E=null,P=null,D=null,H=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=B>=2);let O=null,z={},X=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),ye=new vt().fromArray(X),_e=new vt().fromArray(de);function Ce(G,Q,ge,se){let re=new Uint8Array(4),Z=s.createTexture();s.bindTexture(G,Z),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<ge;we++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(Q+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return Z}let J={};J[s.TEXTURE_2D]=Ce(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=Ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=Ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=Ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(ls),ae(!1),me($l),ce(s.CULL_FACE),K(di);function ce(G){u[G]!==!0&&(s.enable(G),u[G]=!0)}function Re(G){u[G]!==!1&&(s.disable(G),u[G]=!1)}function Ie(G,Q){return h[G]!==Q?(s.bindFramebuffer(G,Q),h[G]=Q,G===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Q),G===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function De(G,Q){let ge=p,se=!1;if(G){ge=f.get(Q),ge===void 0&&(ge=[],f.set(Q,ge));let re=G.textures;if(ge.length!==re.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,we=re.length;Z<we;Z++)ge[Z]=s.COLOR_ATTACHMENT0+Z;ge.length=re.length,se=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,se=!0);se&&s.drawBuffers(ge)}function q(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let he={[Bi]:s.FUNC_ADD,[xd]:s.FUNC_SUBTRACT,[gd]:s.FUNC_REVERSE_SUBTRACT};he[yd]=s.MIN,he[_d]=s.MAX;let ve={[Md]:s.ZERO,[bd]:s.ONE,[vd]:s.SRC_COLOR,[ya]:s.SRC_ALPHA,[Ad]:s.SRC_ALPHA_SATURATE,[wd]:s.DST_COLOR,[Sd]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[_a]:s.ONE_MINUS_SRC_ALPHA,[Rd]:s.ONE_MINUS_DST_COLOR,[Td]:s.ONE_MINUS_DST_ALPHA,[Cd]:s.CONSTANT_COLOR,[Id]:s.ONE_MINUS_CONSTANT_COLOR,[Pd]:s.CONSTANT_ALPHA,[Ld]:s.ONE_MINUS_CONSTANT_ALPHA};function K(G,Q,ge,se,re,Z,we,Oe,ot,at){if(G===di){g===!0&&(Re(s.BLEND),g=!1);return}if(g===!1&&(ce(s.BLEND),g=!0),G!==md){if(G!==x||at!==_){if((d!==Bi||b!==Bi)&&(s.blendEquation(s.FUNC_ADD),d=Bi,b=Bi),at)switch(G){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wi:s.blendFunc(s.ONE,s.ONE);break;case jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:lt("WebGLState: Invalid blending: ",G);break}else switch(G){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jl:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",G);break}v=null,M=null,T=null,S=null,R.set(0,0,0),A=0,x=G,_=at}return}re=re||Q,Z=Z||ge,we=we||se,(Q!==d||re!==b)&&(s.blendEquationSeparate(he[Q],he[re]),d=Q,b=re),(ge!==v||se!==M||Z!==T||we!==S)&&(s.blendFuncSeparate(ve[ge],ve[se],ve[Z],ve[we]),v=ge,M=se,T=Z,S=we),(Oe.equals(R)===!1||ot!==A)&&(s.blendColor(Oe.r,Oe.g,Oe.b,ot),R.copy(Oe),A=ot),x=G,_=!1}function C(G,Q){G.side===St?Re(s.CULL_FACE):ce(s.CULL_FACE);let ge=G.side===ln;Q&&(ge=!ge),ae(ge),G.blending===cs&&G.transparent===!1?K(di):K(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let se=G.stencilWrite;a.setTest(se),se&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),be(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(G){y!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),y=G)}function me(G){G!==fd?(ce(s.CULL_FACE),G!==E&&(G===$l?s.cullFace(s.BACK):G===pd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),E=G}function fe(G){G!==P&&(U&&s.lineWidth(G),P=G)}function be(G,Q,ge){G?(ce(s.POLYGON_OFFSET_FILL),(D!==Q||H!==ge)&&(s.polygonOffset(Q,ge),D=Q,H=ge)):Re(s.POLYGON_OFFSET_FILL)}function Le(G){G?ce(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function Te(G){G===void 0&&(G=s.TEXTURE0+F-1),O!==G&&(s.activeTexture(G),O=G)}function Pe(G,Q,ge){ge===void 0&&(O===null?ge=s.TEXTURE0+F-1:ge=O);let se=z[ge];se===void 0&&(se={type:void 0,texture:void 0},z[ge]=se),(se.type!==G||se.texture!==Q)&&(O!==ge&&(s.activeTexture(ge),O=ge),s.bindTexture(G,Q||J[G]),se.type=G,se.texture=Q)}function L(){let G=z[O];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(G){G("WebGLState:",G)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(G){G("WebGLState:",G)}}function V(){try{s.texSubImage2D(...arguments)}catch(G){G("WebGLState:",G)}}function ee(){try{s.texSubImage3D(...arguments)}catch(G){G("WebGLState:",G)}}function W(){try{s.compressedTexSubImage2D(...arguments)}catch(G){G("WebGLState:",G)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(G){G("WebGLState:",G)}}function ie(){try{s.texStorage2D(...arguments)}catch(G){G("WebGLState:",G)}}function Me(){try{s.texStorage3D(...arguments)}catch(G){G("WebGLState:",G)}}function Ee(){try{s.texImage2D(...arguments)}catch(G){G("WebGLState:",G)}}function pe(){try{s.texImage3D(...arguments)}catch(G){G("WebGLState:",G)}}function Se(G){ye.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),ye.copy(G))}function Ze(G){_e.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),_e.copy(G))}function Xe(G,Q){let ge=c.get(Q);ge===void 0&&(ge=new WeakMap,c.set(Q,ge));let se=ge.get(G);se===void 0&&(se=s.getUniformBlockIndex(Q,G.name),ge.set(G,se))}function Fe(G,Q){let se=c.get(Q).get(G);l.get(Q)!==se&&(s.uniformBlockBinding(Q,se,G.__bindingPointIndex),l.set(Q,se))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},O=null,z={},h={},f=new WeakMap,p=[],m=null,g=!1,x=null,d=null,v=null,M=null,b=null,T=null,S=null,R=new Ae(0,0,0),A=0,_=!1,y=null,E=null,P=null,D=null,H=null,ye.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Re,bindFramebuffer:Ie,drawBuffers:De,useProgram:q,setBlending:K,setMaterial:C,setFlipSided:ae,setCullFace:me,setLineWidth:fe,setPolygonOffset:be,setScissorTest:Le,activeTexture:Te,bindTexture:Pe,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:Y,texImage2D:Ee,texImage3D:pe,updateUBOMapping:Xe,uniformBlockBinding:Fe,texStorage2D:ie,texStorage3D:Me,texSubImage2D:V,texSubImage3D:ee,compressedTexSubImage2D:W,compressedTexSubImage3D:xe,scissor:Se,viewport:Ze,reset:Qe}}function l_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return p?new OffscreenCanvas(L,w):er("canvas")}function g(L,w,Y){let V=1,ee=Pe(L);if((ee.width>Y||ee.height>Y)&&(V=Y/Math.max(ee.width,ee.height)),V<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let W=Math.floor(V*ee.width),xe=Math.floor(V*ee.height);h===void 0&&(h=m(W,xe));let ie=w?m(W,xe):h;return ie.width=W,ie.height=xe,ie.getContext("2d").drawImage(L,0,0,W,xe),Je("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+W+"x"+xe+")."),ie}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function x(L){return L.generateMipmaps}function d(L){s.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(L,w,Y,V,ee=!1){if(L!==null){if(s[L]!==void 0)return s[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let W=w;if(w===s.RED&&(Y===s.FLOAT&&(W=s.R32F),Y===s.HALF_FLOAT&&(W=s.R16F),Y===s.UNSIGNED_BYTE&&(W=s.R8)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(W=s.R8UI),Y===s.UNSIGNED_SHORT&&(W=s.R16UI),Y===s.UNSIGNED_INT&&(W=s.R32UI),Y===s.BYTE&&(W=s.R8I),Y===s.SHORT&&(W=s.R16I),Y===s.INT&&(W=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(W=s.RG32F),Y===s.HALF_FLOAT&&(W=s.RG16F),Y===s.UNSIGNED_BYTE&&(W=s.RG8)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(W=s.RG8UI),Y===s.UNSIGNED_SHORT&&(W=s.RG16UI),Y===s.UNSIGNED_INT&&(W=s.RG32UI),Y===s.BYTE&&(W=s.RG8I),Y===s.SHORT&&(W=s.RG16I),Y===s.INT&&(W=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(W=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(W=s.RGB16UI),Y===s.UNSIGNED_INT&&(W=s.RGB32UI),Y===s.BYTE&&(W=s.RGB8I),Y===s.SHORT&&(W=s.RGB16I),Y===s.INT&&(W=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),Y===s.UNSIGNED_INT&&(W=s.RGBA32UI),Y===s.BYTE&&(W=s.RGBA8I),Y===s.SHORT&&(W=s.RGBA16I),Y===s.INT&&(W=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),w===s.RGBA){let xe=ee?qr:mt.getTransfer(V);Y===s.FLOAT&&(W=s.RGBA32F),Y===s.HALF_FLOAT&&(W=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(W=xe===At?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function b(L,w){let Y;return L?w===null||w===Xi||w===xr?Y=s.DEPTH24_STENCIL8:w===Xn?Y=s.DEPTH32F_STENCIL8:w===mr&&(Y=s.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===xr?Y=s.DEPTH_COMPONENT24:w===Xn?Y=s.DEPTH_COMPONENT32F:w===mr&&(Y=s.DEPTH_COMPONENT16),Y}function T(L,w){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){let w=L.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&u.delete(w)}function R(L){let w=L.target;w.removeEventListener("dispose",R),y(w)}function A(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Y=L.source,V=f.get(Y);if(V){let ee=V[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&_(L),Object.keys(V).length===0&&f.delete(Y)}n.remove(L)}function _(L){let w=n.get(L);s.deleteTexture(w.__webglTexture);let Y=L.source,V=f.get(Y);delete V[w.__cacheKey],o.memory.textures--}function y(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(w.__webglFramebuffer[V]))for(let ee=0;ee<w.__webglFramebuffer[V].length;ee++)s.deleteFramebuffer(w.__webglFramebuffer[V][ee]);else s.deleteFramebuffer(w.__webglFramebuffer[V]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[V])}else{if(Array.isArray(w.__webglFramebuffer))for(let V=0;V<w.__webglFramebuffer.length;V++)s.deleteFramebuffer(w.__webglFramebuffer[V]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let V=0;V<w.__webglColorRenderbuffer.length;V++)w.__webglColorRenderbuffer[V]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[V]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=L.textures;for(let V=0,ee=Y.length;V<ee;V++){let W=n.get(Y[V]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(Y[V])}n.remove(L)}let E=0;function P(){E=0}function D(){let L=E;return L>=i.maxTextures&&Je("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),E+=1,L}function H(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function F(L,w){let Y=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let V=L.image;if(V===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{J(Y,L,w);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function U(L,w){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){J(Y,L,w);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function B(L,w){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){J(Y,L,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function k(L,w){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){ce(Y,L,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let O={[$t]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[js]:s.MIRRORED_REPEAT},z={[on]:s.NEAREST,[nc]:s.NEAREST_MIPMAP_NEAREST,[Rs]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[pr]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},X={[Kd]:s.NEVER,[tf]:s.ALWAYS,[$d]:s.LESS,[ch]:s.LEQUAL,[Jd]:s.EQUAL,[ef]:s.GEQUAL,[jd]:s.GREATER,[Qd]:s.NOTEQUAL};function de(L,w){if(w.type===Xn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===an||w.magFilter===pr||w.magFilter===Rs||w.magFilter===Qn||w.minFilter===an||w.minFilter===pr||w.minFilter===Rs||w.minFilter===Qn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,O[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,O[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,O[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,z[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,z[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==Rs&&w.minFilter!==Qn||w.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ye(L,w){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));let V=w.source,ee=f.get(V);ee===void 0&&(ee={},f.set(V,ee));let W=H(w);if(W!==L.__cacheKey){ee[W]===void 0&&(ee[W]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ee[W].usedTimes++;let xe=ee[L.__cacheKey];xe!==void 0&&(ee[L.__cacheKey].usedTimes--,xe.usedTimes===0&&_(w)),L.__cacheKey=W,L.__webglTexture=ee[W].texture}return Y}function _e(L,w,Y){return Math.floor(Math.floor(L/Y)/w)}function Ce(L,w,Y,V){let W=L.updateRanges;if(W.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,V,w.data);else{W.sort((pe,Se)=>pe.start-Se.start);let xe=0;for(let pe=1;pe<W.length;pe++){let Se=W[xe],Ze=W[pe],Xe=Se.start+Se.count,Fe=_e(Ze.start,w.width,4),Qe=_e(Se.start,w.width,4);Ze.start<=Xe+1&&Fe===Qe&&_e(Ze.start+Ze.count-1,w.width,4)===Fe?Se.count=Math.max(Se.count,Ze.start+Ze.count-Se.start):(++xe,W[xe]=Ze)}W.length=xe+1;let ie=s.getParameter(s.UNPACK_ROW_LENGTH),Me=s.getParameter(s.UNPACK_SKIP_PIXELS),Ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let pe=0,Se=W.length;pe<Se;pe++){let Ze=W[pe],Xe=Math.floor(Ze.start/4),Fe=Math.ceil(Ze.count/4),Qe=Xe%w.width,G=Math.floor(Xe/w.width),Q=Fe,ge=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,Qe,G,Q,ge,Y,V,w.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ee)}}function J(L,w,Y){let V=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(V=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(V=s.TEXTURE_3D);let ee=ye(L,w),W=w.source;t.bindTexture(V,L.__webglTexture,s.TEXTURE0+Y);let xe=n.get(W);if(W.version!==xe.__version||ee===!0){t.activeTexture(s.TEXTURE0+Y);let ie=mt.getPrimaries(mt.workingColorSpace),Me=w.colorSpace===Ri?null:mt.getPrimaries(w.colorSpace),Ee=w.colorSpace===Ri||ie===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let pe=g(w.image,!1,i.maxTextureSize);pe=Te(w,pe);let Se=r.convert(w.format,w.colorSpace),Ze=r.convert(w.type),Xe=M(w.internalFormat,Se,Ze,w.colorSpace,w.isVideoTexture);de(V,w);let Fe,Qe=w.mipmaps,G=w.isVideoTexture!==!0,Q=xe.__version===void 0||ee===!0,ge=W.dataReady,se=T(w,pe);if(w.isDepthTexture)Xe=b(w.format===gr,w.type),Q&&(G?t.texStorage2D(s.TEXTURE_2D,1,Xe,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,Xe,pe.width,pe.height,0,Se,Ze,null));else if(w.isDataTexture)if(Qe.length>0){G&&Q&&t.texStorage2D(s.TEXTURE_2D,se,Xe,Qe[0].width,Qe[0].height);for(let re=0,Z=Qe.length;re<Z;re++)Fe=Qe[re],G?ge&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Fe.width,Fe.height,Se,Ze,Fe.data):t.texImage2D(s.TEXTURE_2D,re,Xe,Fe.width,Fe.height,0,Se,Ze,Fe.data);w.generateMipmaps=!1}else G?(Q&&t.texStorage2D(s.TEXTURE_2D,se,Xe,pe.width,pe.height),ge&&Ce(w,pe,Se,Ze)):t.texImage2D(s.TEXTURE_2D,0,Xe,pe.width,pe.height,0,Se,Ze,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Xe,Qe[0].width,Qe[0].height,pe.depth);for(let re=0,Z=Qe.length;re<Z;re++)if(Fe=Qe[re],w.format!==Bn)if(Se!==null)if(G){if(ge)if(w.layerUpdates.size>0){let we=xh(Fe.width,Fe.height,w.format,w.type);for(let Oe of w.layerUpdates){let ot=Fe.data.subarray(Oe*we/Fe.data.BYTES_PER_ELEMENT,(Oe+1)*we/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Oe,Fe.width,Fe.height,1,Se,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Fe.width,Fe.height,pe.depth,Se,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Xe,Fe.width,Fe.height,pe.depth,0,Fe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Fe.width,Fe.height,pe.depth,Se,Ze,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Xe,Fe.width,Fe.height,pe.depth,0,Se,Ze,Fe.data)}else{G&&Q&&t.texStorage2D(s.TEXTURE_2D,se,Xe,Qe[0].width,Qe[0].height);for(let re=0,Z=Qe.length;re<Z;re++)Fe=Qe[re],w.format!==Bn?Se!==null?G?ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,Fe.width,Fe.height,Se,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Xe,Fe.width,Fe.height,0,Fe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ge&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Fe.width,Fe.height,Se,Ze,Fe.data):t.texImage2D(s.TEXTURE_2D,re,Xe,Fe.width,Fe.height,0,Se,Ze,Fe.data)}else if(w.isDataArrayTexture)if(G){if(Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Xe,pe.width,pe.height,pe.depth),ge)if(w.layerUpdates.size>0){let re=xh(pe.width,pe.height,w.format,w.type);for(let Z of w.layerUpdates){let we=pe.data.subarray(Z*re/pe.data.BYTES_PER_ELEMENT,(Z+1)*re/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,pe.width,pe.height,1,Se,Ze,we)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Se,Ze,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,pe.width,pe.height,pe.depth,0,Se,Ze,pe.data);else if(w.isData3DTexture)G?(Q&&t.texStorage3D(s.TEXTURE_3D,se,Xe,pe.width,pe.height,pe.depth),ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Se,Ze,pe.data)):t.texImage3D(s.TEXTURE_3D,0,Xe,pe.width,pe.height,pe.depth,0,Se,Ze,pe.data);else if(w.isFramebufferTexture){if(Q)if(G)t.texStorage2D(s.TEXTURE_2D,se,Xe,pe.width,pe.height);else{let re=pe.width,Z=pe.height;for(let we=0;we<se;we++)t.texImage2D(s.TEXTURE_2D,we,Xe,re,Z,0,Se,Ze,null),re>>=1,Z>>=1}}else if(Qe.length>0){if(G&&Q){let re=Pe(Qe[0]);t.texStorage2D(s.TEXTURE_2D,se,Xe,re.width,re.height)}for(let re=0,Z=Qe.length;re<Z;re++)Fe=Qe[re],G?ge&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Se,Ze,Fe):t.texImage2D(s.TEXTURE_2D,re,Xe,Se,Ze,Fe);w.generateMipmaps=!1}else if(G){if(Q){let re=Pe(pe);t.texStorage2D(s.TEXTURE_2D,se,Xe,re.width,re.height)}ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Ze,pe)}else t.texImage2D(s.TEXTURE_2D,0,Xe,Se,Ze,pe);x(w)&&d(V),xe.__version=W.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ce(L,w,Y){if(w.image.length!==6)return;let V=ye(L,w),ee=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);let W=n.get(ee);if(ee.version!==W.__version||V===!0){t.activeTexture(s.TEXTURE0+Y);let xe=mt.getPrimaries(mt.workingColorSpace),ie=w.colorSpace===Ri?null:mt.getPrimaries(w.colorSpace),Me=w.colorSpace===Ri||xe===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let Z=0;Z<6;Z++)!Ee&&!pe?Se[Z]=g(w.image[Z],!0,i.maxCubemapSize):Se[Z]=pe?w.image[Z].image:w.image[Z],Se[Z]=Te(w,Se[Z]);let Ze=Se[0],Xe=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),Qe=M(w.internalFormat,Xe,Fe,w.colorSpace),G=w.isVideoTexture!==!0,Q=W.__version===void 0||V===!0,ge=ee.dataReady,se=T(w,Ze);de(s.TEXTURE_CUBE_MAP,w);let re;if(Ee){G&&Q&&t.texStorage2D(s.TEXTURE_CUBE_MAP,se,Qe,Ze.width,Ze.height);for(let Z=0;Z<6;Z++){re=Se[Z].mipmaps;for(let we=0;we<re.length;we++){let Oe=re[we];w.format!==Bn?Xe!==null?G?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,0,0,Oe.width,Oe.height,Xe,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,Qe,Oe.width,Oe.height,0,Oe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,0,0,Oe.width,Oe.height,Xe,Fe,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,Qe,Oe.width,Oe.height,0,Xe,Fe,Oe.data)}}}else{if(re=w.mipmaps,G&&Q){re.length>0&&se++;let Z=Pe(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,se,Qe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(pe){G?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Se[Z].width,Se[Z].height,Xe,Fe,Se[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Qe,Se[Z].width,Se[Z].height,0,Xe,Fe,Se[Z].data);for(let we=0;we<re.length;we++){let ot=re[we].image[Z].image;G?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,0,0,ot.width,ot.height,Xe,Fe,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,Qe,ot.width,ot.height,0,Xe,Fe,ot.data)}}else{G?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Xe,Fe,Se[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Qe,Xe,Fe,Se[Z]);for(let we=0;we<re.length;we++){let Oe=re[we];G?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,0,0,Xe,Fe,Oe.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,Qe,Xe,Fe,Oe.image[Z])}}}x(w)&&d(s.TEXTURE_CUBE_MAP),W.__version=ee.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Re(L,w,Y,V,ee,W){let xe=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),Me=M(Y.internalFormat,xe,ie,Y.colorSpace),Ee=n.get(w),pe=n.get(Y);if(pe.__renderTarget=w,!Ee.__hasExternalTextures){let Se=Math.max(1,w.width>>W),Ze=Math.max(1,w.height>>W);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,W,Me,Se,Ze,w.depth,0,xe,ie,null):t.texImage2D(ee,W,Me,Se,Ze,0,xe,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),be(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,ee,pe.__webglTexture,0,fe(w)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,V,ee,pe.__webglTexture,W),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(L,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){let V=w.depthTexture,ee=V&&V.isDepthTexture?V.type:null,W=b(w.stencilBuffer,ee),xe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=fe(w);be(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,W,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,W,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,W,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,L)}else{let V=w.textures;for(let ee=0;ee<V.length;ee++){let W=V[ee],xe=r.convert(W.format,W.colorSpace),ie=r.convert(W.type),Me=M(W.internalFormat,xe,ie,W.colorSpace),Ee=fe(w);Y&&be(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,Me,w.width,w.height):be(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,Me,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Me,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(w.depthTexture);V.__renderTarget=w,(!V.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);let ee=V.__webglTexture,W=fe(w);if(w.depthTexture.format===Qs)be(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(w.depthTexture.format===gr)be(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function q(L){let w=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let V=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),V){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,V.removeEventListener("dispose",ee)};V.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=V}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let V=L.texture.mipmaps;V&&V.length>0?De(w.__webglFramebuffer[0],L):De(w.__webglFramebuffer,L)}else if(Y){w.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[V]),w.__webglDepthbuffer[V]===void 0)w.__webglDepthbuffer[V]=s.createRenderbuffer(),Ie(w.__webglDepthbuffer[V],L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer[V];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,W)}}else{let V=L.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ie(w.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,W)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(L,w,Y){let V=n.get(L);w!==void 0&&Re(V.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&q(L)}function ve(L){let w=L.texture,Y=n.get(L),V=n.get(w);L.addEventListener("dispose",R);let ee=L.textures,W=L.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture()),V.__version=w.version,o.memory.textures++),W){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let Me=0;Me<w.mipmaps.length;Me++)Y.__webglFramebuffer[ie][Me]=s.createFramebuffer()}else Y.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ie=0,Me=ee.length;ie<Me;ie++){let Ee=n.get(ee[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&be(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<ee.length;ie++){let Me=ee[ie];Y.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ee=r.convert(Me.format,Me.colorSpace),pe=r.convert(Me.type),Se=M(Me.internalFormat,Ee,pe,Me.colorSpace,L.isXRRenderTarget===!0),Ze=fe(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Se,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture),de(s.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)Re(Y.__webglFramebuffer[ie][Me],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me);else Re(Y.__webglFramebuffer[ie],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);x(w)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ie=0,Me=ee.length;ie<Me;ie++){let Ee=ee[ie],pe=n.get(Ee),Se=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,pe.__webglTexture),de(Se,Ee),Re(Y.__webglFramebuffer,L,Ee,s.COLOR_ATTACHMENT0+ie,Se,0),x(Ee)&&d(Se)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,V.__webglTexture),de(ie,w),w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)Re(Y.__webglFramebuffer[Me],L,w,s.COLOR_ATTACHMENT0,ie,Me);else Re(Y.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,ie,0);x(w)&&d(ie),t.unbindTexture()}L.depthBuffer&&q(L)}function K(L){let w=L.textures;for(let Y=0,V=w.length;Y<V;Y++){let ee=w[Y];if(x(ee)){let W=v(L),xe=n.get(ee).__webglTexture;t.bindTexture(W,xe),d(W),t.unbindTexture()}}}let C=[],ae=[];function me(L){if(L.samples>0){if(be(L)===!1){let w=L.textures,Y=L.width,V=L.height,ee=s.COLOR_BUFFER_BIT,W=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(L),ie=w.length>1;if(ie)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let Me=L.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Ee]);let pe=n.get(w[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,Y,V,0,0,Y,V,ee,s.NEAREST),l===!0&&(C.length=0,ae.length=0,C.push(s.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(C.push(W),ae.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ae)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,C))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Ee]);let pe=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function fe(L){return Math.min(i.maxSamples,L.samples)}function be(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(L){let w=o.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function Te(L,w){let Y=L.colorSpace,V=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==cn&&Y!==Ri&&(mt.getTransfer(Y)===At?(V!==Bn||ee!==ei)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Y)),w}function Pe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=he,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=be}function h_(s,e){function t(n,i=Ri){let r,o=mt.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return s.BYTE;if(n===nh)return s.SHORT;if(n===mr)return s.UNSIGNED_SHORT;if(n===ic)return s.INT;if(n===Xi)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===As)return s.HALF_FLOAT;if(n===rh)return s.ALPHA;if(n===oh)return s.RGB;if(n===Bn)return s.RGBA;if(n===Qs)return s.DEPTH_COMPONENT;if(n===gr)return s.DEPTH_STENCIL;if(n===oc)return s.RED;if(n===ac)return s.RED_INTEGER;if(n===cc)return s.RG;if(n===lc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===wo||n===Ro||n===Ao||n===Co)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===xc||n===gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===xc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===_c||n===Mc||n===bc||n===vc||n===Ec||n===Sc||n===Tc||n===wc||n===Rc||n===Ac||n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Hc||n===Fc||n===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends si{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<"u",x=new Ah,d={},v=t.getContextAttributes(),M=null,b=null,T=[],S=[],R=new Ue,A=null,_=new Kt;_.viewport=new vt;let y=new Kt;y.viewport=new vt;let E=[_,y],P=new ka,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=T[J];return ce===void 0&&(ce=new sr,T[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=T[J];return ce===void 0&&(ce=new sr,T[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=T[J];return ce===void 0&&(ce=new sr,T[J]=ce),ce.getHandSpace()};function F(J){let ce=S.indexOf(J.inputSource);if(ce===-1)return;let Re=T[ce];Re!==void 0&&(Re.update(J.inputSource,J.frame,c||o),Re.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",B);for(let J=0;J<T.length;J++){let ce=S[J];ce!==null&&(S[J]=null,T[J].disconnect(ce))}D=null,H=null,x.reset();for(let J in d)delete d[J];e.setRenderTarget(M),p=null,f=null,h=null,i=null,b=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",U),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ie=null,De=null;v.depth&&(De=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?gr:Qs,Ie=v.stencil?xr:Xi);let q={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(q),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ri(f.textureWidth,f.textureHeight,{format:Bn,type:ei,depthTexture:new ao(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ri(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(J){for(let ce=0;ce<J.removed.length;ce++){let Re=J.removed[ce],Ie=S.indexOf(Re);Ie>=0&&(S[Ie]=null,T[Ie].disconnect(Re))}for(let ce=0;ce<J.added.length;ce++){let Re=J.added[ce],Ie=S.indexOf(Re);if(Ie===-1){for(let q=0;q<T.length;q++)if(q>=S.length){S.push(Re),Ie=q;break}else if(S[q]===null){S[q]=Re,Ie=q;break}if(Ie===-1)break}let De=T[Ie];De&&De.connect(Re)}}let k=new N,O=new N;function z(J,ce,Re){k.setFromMatrixPosition(ce.matrixWorld),O.setFromMatrixPosition(Re.matrixWorld);let Ie=k.distanceTo(O),De=ce.projectionMatrix.elements,q=Re.projectionMatrix.elements,he=De[14]/(De[10]-1),ve=De[14]/(De[10]+1),K=(De[9]+1)/De[5],C=(De[9]-1)/De[5],ae=(De[8]-1)/De[0],me=(q[8]+1)/q[0],fe=he*ae,be=he*me,Le=Ie/(-ae+me),Te=Le*-ae;if(ce.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Te),J.translateZ(Le),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),De[10]===-1)J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Pe=he+Le,L=ve+Le,w=fe-Te,Y=be+(Ie-Te),V=K*ve/L*Pe,ee=C*ve/L*Pe;J.projectionMatrix.makePerspective(w,Y,V,ee,Pe,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function X(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ce=J.near,Re=J.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),P.near=y.near=_.near=ce,P.far=y.far=_.far=Re,(D!==P.near||H!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,H=P.far),P.layers.mask=J.layers.mask|6,_.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let Ie=J.parent,De=P.cameras;X(P,Ie);for(let q=0;q<De.length;q++)X(De[q],Ie);De.length===2?z(P,_,y):P.projectionMatrix.copy(_.projectionMatrix),de(J,P,Ie)};function de(J,ce,Re){Re===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Re.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ds*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(J){return d[J]};let ye=null;function _e(J,ce){if(u=ce.getViewerPose(c||o),m=ce,u!==null){let Re=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ie=!1;Re.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let ve=0;ve<Re.length;ve++){let K=Re[ve],C=null;if(p!==null)C=p.getViewport(K);else{let me=h.getViewSubImage(f,K);C=me.viewport,ve===0&&(e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b))}let ae=E[ve];ae===void 0&&(ae=new Kt,ae.layers.enable(ve),ae.viewport=new vt,E[ve]=ae),ae.matrix.fromArray(K.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(K.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(C.x,C.y,C.width,C.height),ve===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(ae)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let ve=h.getDepthInformation(Re[0]);ve&&ve.isValid&&ve.texture&&x.init(ve,i.renderState)}if(De&&De.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let ve=0;ve<Re.length;ve++){let K=Re[ve].camera;if(K){let C=d[K];C||(C=new co,d[K]=C);let ae=h.getCameraImage(K);C.sourceTexture=ae}}}}for(let Re=0;Re<T.length;Re++){let Ie=S[Re],De=T[Re];Ie!==null&&De!==void 0&&De.update(Ie,ce,c||o)}ye&&ye(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let Ce=new Uf;Ce.setAnimationLoop(_e),this.setAnimationLoop=function(J){ye=J},this.dispose=function(){}}},Ps=new Nt,f_=new ke;function p_(s,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,dh(s)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function i(x,d,v,M,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(x,d):d.isMeshToonMaterial?(r(x,d),h(x,d)):d.isMeshPhongMaterial?(r(x,d),u(x,d)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&p(x,d,b)):d.isMeshMatcapMaterial?(r(x,d),m(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),g(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?l(x,d,v,M):d.isSpriteMaterial?c(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===ln&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===ln&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let v=e.get(d),M=v.envMap,b=v.envMapRotation;M&&(x.envMap.value=M,Ps.copy(b),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),x.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Ps)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,v,M){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*v,x.scale.value=M*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function h(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,v){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,d){d.matcap&&(x.matcap.value=d.matcap)}function g(x,d){let v=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let b=M.program;n.uniformBlockBinding(v,b)}function c(v,M){let b=i[v.id];b===void 0&&(m(v),b=u(v),i[v.id]=b,v.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function u(v){let M=h();v.__bindingPointIndex=M;let b=s.createBuffer(),T=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,b),b}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=i[v.id],b=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,R=b.length;S<R;S++){let A=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,y=A.length;_<y;_++){let E=A[_];if(p(E,S,_,T)===!0){let P=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],H=0;for(let F=0;F<D.length;F++){let U=D[F],B=g(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,P+H,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,H),H+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,M,b,T){let S=v.value,R=M+"_"+b;if(T[R]===void 0)return typeof S=="number"||typeof S=="boolean"?T[R]=S:T[R]=S.clone(),!0;{let A=T[R];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[R]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(v){let M=v.uniforms,b=0,T=16;for(let R=0,A=M.length;R<A;R++){let _=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,E=_.length;y<E;y++){let P=_[y],D=Array.isArray(P.value)?P.value:[P.value];for(let H=0,F=D.length;H<F;H++){let U=D[H],B=g(U),k=b%T,O=k%B.boundary,z=k+O;b+=O,z!==0&&T-z<B.storage&&(b+=T-z),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=B.storage}}}let S=b%T;return S>0&&(b+=T-S),v.__size=b,v.__cache={},this}function g(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Je("WebGLRenderer: Unsupported uniform value type.",v),M}function x(v){let M=v.target;M.removeEventListener("dispose",x);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function d(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var x_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ai=null;function g_(){return Ai===null&&(Ai=new cr(x_,32,32,cc,As),Ai.minFilter=an,Ai.magFilter=an,Ai.wrapS=Vn,Ai.wrapT=Vn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Wc=class{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Set([hc,lc,ac]),g=new Set([ei,Xi,mr,xr,sc,rc]),x=new Uint32Array(4),d=new Int32Array(4),v=null,M=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1;this._outputColorSpace=$e;let A=0,_=0,y=null,E=-1,P=null,D=new vt,H=new vt,F=null,U=new Ae(0),B=0,k=t.width,O=t.height,z=1,X=null,de=null,ye=new vt(0,0,k,O),_e=new vt(0,0,k,O),Ce=!1,J=new lr,ce=!1,Re=!1,Ie=new ke,De=new N,q=new vt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function K(){return y===null?z:1}let C=n;function ae(I,$){return t.getContext(I,$)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",we,!1),C===null){let $="webgl2";if(C=ae($,I),C===null)throw ae($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw I("WebGLRenderer: "+I.message),I}let me,fe,be,Le,Te,Pe,L,w,Y,V,ee,W,xe,ie,Me,Ee,pe,Se,Ze,Xe,Fe,Qe,G,Q;function ge(){me=new D1(C),me.init(),Qe=new h_(C,me),fe=new S1(C,me,e,Qe),be=new c_(C,me),fe.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),Le=new H1(C),Te=new Ky,Pe=new l_(C,me,be,Te,fe,Qe,Le),L=new w1(S),w=new L1(S),Y=new zm(C),G=new v1(C,Y),V=new N1(C,Y,Le,G),ee=new B1(C,V,Y,Le),Ze=new F1(C,fe,Pe),Ee=new T1(Te),W=new Zy(S,L,w,me,fe,G,Ee),xe=new p_(S,Te),ie=new Jy,Me=new i_(me),Se=new b1(S,L,w,be,ee,p,l),pe=new o_(S,ee,fe),Q=new m_(C,Le,fe,be),Xe=new E1(C,me,Le),Fe=new U1(C,me,Le),Le.programs=W.programs,S.capabilities=fe,S.extensions=me,S.properties=Te,S.renderLists=ie,S.shadowMap=pe,S.state=be,S.info=Le}ge();let se=new Ch(S,C);this.xr=se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let I=me.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=me.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(k,O,!1))},this.getSize=function(I){return I.set(k,O)},this.setSize=function(I,$,le=!0){if(se.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,O=$,t.width=Math.floor(I*z),t.height=Math.floor($*z),le===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(k*z,O*z).floor()},this.setDrawingBufferSize=function(I,$,le){k=I,O=$,z=le,t.width=Math.floor(I*le),t.height=Math.floor($*le),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(ye)},this.setViewport=function(I,$,le,ue){I.isVector4?ye.set(I.x,I.y,I.z,I.w):ye.set(I,$,le,ue),be.viewport(D.copy(ye).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(_e)},this.setScissor=function(I,$,le,ue){I.isVector4?_e.set(I.x,I.y,I.z,I.w):_e.set(I,$,le,ue),be.scissor(H.copy(_e).multiplyScalar(z).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(I){be.setScissorTest(Ce=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){de=I},this.getClearColor=function(I){return I.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,le=!0){let ue=0;if(I){let j=!1;if(y!==null){let Ne=y.texture.format;j=m.has(Ne)}if(j){let Ne=y.texture.type,Be=g.has(Ne),Ye=Se.getClearColor(),Ve=Se.getClearAlpha(),tt=Ye.r,it=Ye.g,je=Ye.b;Be?(x[0]=tt,x[1]=it,x[2]=je,x[3]=Ve,C.clearBufferuiv(C.COLOR,0,x)):(d[0]=tt,d[1]=it,d[2]=je,d[3]=Ve,C.clearBufferiv(C.COLOR,0,d))}else ue|=C.COLOR_BUFFER_BIT}$&&(ue|=C.DEPTH_BUFFER_BIT),le&&(ue|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Se.dispose(),ie.dispose(),Me.dispose(),Te.dispose(),L.dispose(),w.dispose(),ee.dispose(),G.dispose(),Q.dispose(),W.dispose(),se.dispose(),se.removeEventListener("sessionstart",Mu),se.removeEventListener("sessionend",bu),ji.stop()};function re(I){I.preventDefault(),Zr("WebGLRenderer: Context Lost."),R=!0}function Z(){Zr("WebGLRenderer: Context Restored."),R=!1;let I=Le.autoReset,$=pe.enabled,le=pe.autoUpdate,ue=pe.needsUpdate,j=pe.type;ge(),Le.autoReset=I,pe.enabled=$,pe.autoUpdate=le,pe.needsUpdate=ue,pe.type=j}function we(I){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Oe(I){let $=I.target;$.removeEventListener("dispose",Oe),ot($)}function ot(I){at(I),Te.remove(I)}function at(I){let $=Te.get(I).programs;$!==void 0&&($.forEach(function(le){W.releaseProgram(le)}),I.isShaderMaterial&&W.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,le,ue,j,Ne){$===null&&($=he);let Be=j.isMesh&&j.matrixWorld.determinant()<0,Ye=ap(I,$,le,ue,j);be.setMaterial(ue,Be);let Ve=le.index,tt=1;if(ue.wireframe===!0){if(Ve=V.getWireframeAttribute(le),Ve===void 0)return;tt=2}let it=le.drawRange,je=le.attributes.position,pt=it.start*tt,It=(it.start+it.count)*tt;Ne!==null&&(pt=Math.max(pt,Ne.start*tt),It=Math.min(It,(Ne.start+Ne.count)*tt)),Ve!==null?(pt=Math.max(pt,0),It=Math.min(It,Ve.count)):je!=null&&(pt=Math.max(pt,0),It=Math.min(It,je.count));let Vt=It-pt;if(Vt<0||Vt===1/0)return;G.setup(j,ue,Ye,le,Ve);let Wt,Dt=Xe;if(Ve!==null&&(Wt=Y.get(Ve),Dt=Fe,Dt.setIndex(Wt)),j.isMesh)ue.wireframe===!0?(be.setLineWidth(ue.wireframeLinewidth*K()),Dt.setMode(C.LINES)):Dt.setMode(C.TRIANGLES);else if(j.isLine){let et=ue.linewidth;et===void 0&&(et=1),be.setLineWidth(et*K()),j.isLineSegments?Dt.setMode(C.LINES):j.isLineLoop?Dt.setMode(C.LINE_LOOP):Dt.setMode(C.LINE_STRIP)}else j.isPoints?Dt.setMode(C.POINTS):j.isSprite&&Dt.setMode(C.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)nr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))Dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let et=j._multiDrawStarts,zt=j._multiDrawCounts,bt=j._multiDrawCount,Dn=Ve?Y.get(Ve).bytesPerElement:1,Hs=Te.get(ue).currentProgram.getUniforms();for(let Nn=0;Nn<bt;Nn++)Hs.setValue(C,"_gl_DrawID",Nn),Dt.render(et[Nn]/Dn,zt[Nn])}else if(j.isInstancedMesh)Dt.renderInstances(pt,Vt,j.count);else if(le.isInstancedBufferGeometry){let et=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,zt=Math.min(le.instanceCount,et);Dt.renderInstances(pt,Vt,zt)}else Dt.render(pt,Vt)};function Yt(I,$,le){I.transparent===!0&&I.side===St&&I.forceSinglePass===!1?(I.side=ln,I.needsUpdate=!0,Vo(I,$,le),I.side=_n,I.needsUpdate=!0,Vo(I,$,le),I.side=St):Vo(I,$,le)}this.compile=function(I,$,le=null){le===null&&(le=I),M=Me.get(le),M.init($),T.push(M),le.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),I!==le&&I.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights();let ue=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ne=j.material;if(Ne)if(Array.isArray(Ne))for(let Be=0;Be<Ne.length;Be++){let Ye=Ne[Be];Yt(Ye,le,j),ue.add(Ye)}else Yt(Ne,le,j),ue.add(Ne)}),M=T.pop(),ue},this.compileAsync=function(I,$,le=null){let ue=this.compile(I,$,le);return new Promise(j=>{function Ne(){if(ue.forEach(function(Be){Te.get(Be).currentProgram.isReady()&&ue.delete(Be)}),ue.size===0){j(I);return}setTimeout(Ne,10)}me.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let hn=null;function ko(I){hn&&hn(I)}function Mu(){ji.stop()}function bu(){ji.start()}let ji=new Uf;ji.setAnimationLoop(ko),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(I){hn=I,se.setAnimationLoop(I),I===null?ji.stop():ji.start()},se.addEventListener("sessionstart",Mu),se.addEventListener("sessionend",bu),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera($),$=se.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,$,y),M=Me.get(I,T.length),M.init($),T.push(M),Ie.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),J.setFromProjectionMatrix(Ie,jn,$.reversedDepth),Re=this.localClippingEnabled,ce=Ee.init(this.clippingPlanes,Re),v=ie.get(I,b.length),v.init(),b.push(v),se.enabled===!0&&se.isPresenting===!0){let Ne=S.xr.getDepthSensingMesh();Ne!==null&&ol(Ne,$,-1/0,S.sortObjects)}ol(I,$,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(X,de),ve=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ve&&Se.addToRenderList(v,I),this.info.render.frame++,ce===!0&&Ee.beginShadows();let le=M.state.shadowsArray;pe.render(le,I,$),ce===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=v.opaque,j=v.transmissive;if(M.setupLights(),$.isArrayCamera){let Ne=$.cameras;if(j.length>0)for(let Be=0,Ye=Ne.length;Be<Ye;Be++){let Ve=Ne[Be];Eu(ue,j,I,Ve)}ve&&Se.render(I);for(let Be=0,Ye=Ne.length;Be<Ye;Be++){let Ve=Ne[Be];vu(v,I,Ve,Ve.viewport)}}else j.length>0&&Eu(ue,j,I,$),ve&&Se.render(I),vu(v,I,$);y!==null&&_===0&&(Pe.updateMultisampleRenderTarget(y),Pe.updateRenderTargetMipmap(y)),I.isScene===!0&&I.onAfterRender(S,I,$),G.resetDefaultState(),E=-1,P=null,T.pop(),T.length>0?(M=T[T.length-1],ce===!0&&Ee.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?v=b[b.length-1]:v=null};function ol(I,$,le,ue){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)le=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){ue&&q.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ie);let Be=ee.update(I),Ye=I.material;Ye.visible&&v.push(I,Be,Ye,le,q.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let Be=ee.update(I),Ye=I.material;if(ue&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),q.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),q.copy(Be.boundingSphere.center)),q.applyMatrix4(I.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ye)){let Ve=Be.groups;for(let tt=0,it=Ve.length;tt<it;tt++){let je=Ve[tt],pt=Ye[je.materialIndex];pt&&pt.visible&&v.push(I,Be,pt,le,q.z,je)}}else Ye.visible&&v.push(I,Be,Ye,le,q.z,null)}}let Ne=I.children;for(let Be=0,Ye=Ne.length;Be<Ye;Be++)ol(Ne[Be],$,le,ue)}function vu(I,$,le,ue){let{opaque:j,transmissive:Ne,transparent:Be}=I;M.setupLightsView(le),ce===!0&&Ee.setGlobalState(S.clippingPlanes,le),ue&&be.viewport(D.copy(ue)),j.length>0&&Go(j,$,le),Ne.length>0&&Go(Ne,$,le),Be.length>0&&Go(Be,$,le),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Eu(I,$,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[ue.id]===void 0&&(M.state.transmissionRenderTarget[ue.id]=new ri(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?As:ei,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Ne=M.state.transmissionRenderTarget[ue.id],Be=ue.viewport||D;Ne.setSize(Be.z*S.transmissionResolutionScale,Be.w*S.transmissionResolutionScale);let Ye=S.getRenderTarget(),Ve=S.getActiveCubeFace(),tt=S.getActiveMipmapLevel();S.setRenderTarget(Ne),S.getClearColor(U),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),ve&&Se.render(le);let it=S.toneMapping;S.toneMapping=wi;let je=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),M.setupLightsView(ue),ce===!0&&Ee.setGlobalState(S.clippingPlanes,ue),Go(I,le,ue),Pe.updateMultisampleRenderTarget(Ne),Pe.updateRenderTargetMipmap(Ne),me.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let It=0,Vt=$.length;It<Vt;It++){let Wt=$[It],{object:Dt,geometry:et,material:zt,group:bt}=Wt;if(zt.side===St&&Dt.layers.test(ue.layers)){let Dn=zt.side;zt.side=ln,zt.needsUpdate=!0,Su(Dt,le,ue,et,zt,bt),zt.side=Dn,zt.needsUpdate=!0,pt=!0}}pt===!0&&(Pe.updateMultisampleRenderTarget(Ne),Pe.updateRenderTargetMipmap(Ne))}S.setRenderTarget(Ye,Ve,tt),S.setClearColor(U,B),je!==void 0&&(ue.viewport=je),S.toneMapping=it}function Go(I,$,le){let ue=$.isScene===!0?$.overrideMaterial:null;for(let j=0,Ne=I.length;j<Ne;j++){let Be=I[j],{object:Ye,geometry:Ve,group:tt}=Be,it=Be.material;it.allowOverride===!0&&ue!==null&&(it=ue),Ye.layers.test(le.layers)&&Su(Ye,$,le,Ve,it,tt)}}function Su(I,$,le,ue,j,Ne){I.onBeforeRender(S,$,le,ue,j,Ne),I.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(S,$,le,ue,I,Ne),j.transparent===!0&&j.side===St&&j.forceSinglePass===!1?(j.side=ln,j.needsUpdate=!0,S.renderBufferDirect(le,$,ue,j,I,Ne),j.side=_n,j.needsUpdate=!0,S.renderBufferDirect(le,$,ue,j,I,Ne),j.side=St):S.renderBufferDirect(le,$,ue,j,I,Ne),I.onAfterRender(S,$,le,ue,j,Ne)}function Vo(I,$,le){$.isScene!==!0&&($=he);let ue=Te.get(I),j=M.state.lights,Ne=M.state.shadowsArray,Be=j.state.version,Ye=W.getParameters(I,j.state,Ne,$,le),Ve=W.getProgramCacheKey(Ye),tt=ue.programs;ue.environment=I.isMeshStandardMaterial?$.environment:null,ue.fog=$.fog,ue.envMap=(I.isMeshStandardMaterial?w:L).get(I.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,tt===void 0&&(I.addEventListener("dispose",Oe),tt=new Map,ue.programs=tt);let it=tt.get(Ve);if(it!==void 0){if(ue.currentProgram===it&&ue.lightsStateVersion===Be)return wu(I,Ye),it}else Ye.uniforms=W.getUniforms(I),I.onBeforeCompile(Ye,S),it=W.acquireProgram(Ye,Ve),tt.set(Ve,it),ue.uniforms=Ye.uniforms;let je=ue.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(je.clippingPlanes=Ee.uniform),wu(I,Ye),ue.needsLights=lp(I),ue.lightsStateVersion=Be,ue.needsLights&&(je.ambientLightColor.value=j.state.ambient,je.lightProbe.value=j.state.probe,je.directionalLights.value=j.state.directional,je.directionalLightShadows.value=j.state.directionalShadow,je.spotLights.value=j.state.spot,je.spotLightShadows.value=j.state.spotShadow,je.rectAreaLights.value=j.state.rectArea,je.ltc_1.value=j.state.rectAreaLTC1,je.ltc_2.value=j.state.rectAreaLTC2,je.pointLights.value=j.state.point,je.pointLightShadows.value=j.state.pointShadow,je.hemisphereLights.value=j.state.hemi,je.directionalShadowMap.value=j.state.directionalShadowMap,je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,je.spotShadowMap.value=j.state.spotShadowMap,je.spotLightMatrix.value=j.state.spotLightMatrix,je.spotLightMap.value=j.state.spotLightMap,je.pointShadowMap.value=j.state.pointShadowMap,je.pointShadowMatrix.value=j.state.pointShadowMatrix),ue.currentProgram=it,ue.uniformsList=null,it}function Tu(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Mr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function wu(I,$){let le=Te.get(I);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function ap(I,$,le,ue,j){$.isScene!==!0&&($=he),Pe.resetTextureUnits();let Ne=$.fog,Be=ue.isMeshStandardMaterial?$.environment:null,Ye=y===null?S.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:cn,Ve=(ue.isMeshStandardMaterial?w:L).get(ue.envMap||Be),tt=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,it=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),je=!!le.morphAttributes.position,pt=!!le.morphAttributes.normal,It=!!le.morphAttributes.color,Vt=wi;ue.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Vt=S.toneMapping);let Wt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Dt=Wt!==void 0?Wt.length:0,et=Te.get(ue),zt=M.state.lights;if(ce===!0&&(Re===!0||I!==P)){let gn=I===P&&ue.id===E;Ee.setState(ue,I,gn)}let bt=!1;ue.version===et.__version?(et.needsLights&&et.lightsStateVersion!==zt.state.version||et.outputColorSpace!==Ye||j.isBatchedMesh&&et.batching===!1||!j.isBatchedMesh&&et.batching===!0||j.isBatchedMesh&&et.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&et.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&et.instancing===!1||!j.isInstancedMesh&&et.instancing===!0||j.isSkinnedMesh&&et.skinning===!1||!j.isSkinnedMesh&&et.skinning===!0||j.isInstancedMesh&&et.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&et.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&et.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&et.instancingMorph===!1&&j.morphTexture!==null||et.envMap!==Ve||ue.fog===!0&&et.fog!==Ne||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ee.numPlanes||et.numIntersection!==Ee.numIntersection)||et.vertexAlphas!==tt||et.vertexTangents!==it||et.morphTargets!==je||et.morphNormals!==pt||et.morphColors!==It||et.toneMapping!==Vt||et.morphTargetsCount!==Dt)&&(bt=!0):(bt=!0,et.__version=ue.version);let Dn=et.currentProgram;bt===!0&&(Dn=Vo(ue,$,j));let Hs=!1,Nn=!1,Pr=!1,kt=Dn.getUniforms(),Tn=et.uniforms;if(be.useProgram(Dn.program)&&(Hs=!0,Nn=!0,Pr=!0),ue.id!==E&&(E=ue.id,Nn=!0),Hs||P!==I){be.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),kt.setValue(C,"projectionMatrix",I.projectionMatrix),kt.setValue(C,"viewMatrix",I.matrixWorldInverse);let wn=kt.map.cameraPosition;wn!==void 0&&wn.setValue(C,De.setFromMatrixPosition(I.matrixWorld)),fe.logarithmicDepthBuffer&&kt.setValue(C,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&kt.setValue(C,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,Nn=!0,Pr=!0)}if(j.isSkinnedMesh){kt.setOptional(C,j,"bindMatrix"),kt.setOptional(C,j,"bindMatrixInverse");let gn=j.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),kt.setValue(C,"boneTexture",gn.boneTexture,Pe))}j.isBatchedMesh&&(kt.setOptional(C,j,"batchingTexture"),kt.setValue(C,"batchingTexture",j._matricesTexture,Pe),kt.setOptional(C,j,"batchingIdTexture"),kt.setValue(C,"batchingIdTexture",j._indirectTexture,Pe),kt.setOptional(C,j,"batchingColorTexture"),j._colorsTexture!==null&&kt.setValue(C,"batchingColorTexture",j._colorsTexture,Pe));let kn=le.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Ze.update(j,le,Dn),(Nn||et.receiveShadow!==j.receiveShadow)&&(et.receiveShadow=j.receiveShadow,kt.setValue(C,"receiveShadow",j.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Tn.envMap.value=Ve,Tn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&$.environment!==null&&(Tn.envMapIntensity.value=$.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=g_()),Nn&&(kt.setValue(C,"toneMappingExposure",S.toneMappingExposure),et.needsLights&&cp(Tn,Pr),Ne&&ue.fog===!0&&xe.refreshFogUniforms(Tn,Ne),xe.refreshMaterialUniforms(Tn,ue,z,O,M.state.transmissionRenderTarget[I.id]),Mr.upload(C,Tu(et),Tn,Pe)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Mr.upload(C,Tu(et),Tn,Pe),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&kt.setValue(C,"center",j.center),kt.setValue(C,"modelViewMatrix",j.modelViewMatrix),kt.setValue(C,"normalMatrix",j.normalMatrix),kt.setValue(C,"modelMatrix",j.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let gn=ue.uniformsGroups;for(let wn=0,al=gn.length;wn<al;wn++){let Qi=gn[wn];Q.update(Qi,Dn),Q.bind(Qi,Dn)}}return Dn}function cp(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function lp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(I,$,le){let ue=Te.get(I);ue.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Te.get(I.texture).__webglTexture=$,Te.get(I.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:le,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let le=Te.get(I);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0};let hp=C.createFramebuffer();this.setRenderTarget=function(I,$=0,le=0){y=I,A=$,_=le;let ue=!0,j=null,Ne=!1,Be=!1;if(I){let Ve=Te.get(I);if(Ve.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(C.FRAMEBUFFER,null),ue=!1;else if(Ve.__webglFramebuffer===void 0)Pe.setupRenderTarget(I);else if(Ve.__hasExternalTextures)Pe.rebindTextures(I,Te.get(I.texture).__webglTexture,Te.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(Ve.__boundDepthTexture!==je){if(je!==null&&Te.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(I)}}let tt=I.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Be=!0);let it=Te.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(it[$])?j=it[$][le]:j=it[$],Ne=!0):I.samples>0&&Pe.useMultisampledRTT(I)===!1?j=Te.get(I).__webglMultisampledFramebuffer:Array.isArray(it)?j=it[le]:j=it,D.copy(I.viewport),H.copy(I.scissor),F=I.scissorTest}else D.copy(ye).multiplyScalar(z).floor(),H.copy(_e).multiplyScalar(z).floor(),F=Ce;if(le!==0&&(j=hp),be.bindFramebuffer(C.FRAMEBUFFER,j)&&ue&&be.drawBuffers(I,j),be.viewport(D),be.scissor(H),be.setScissorTest(F),Ne){let Ve=Te.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ve.__webglTexture,le)}else if(Be){let Ve=$;for(let tt=0;tt<I.textures.length;tt++){let it=Te.get(I.textures[tt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+tt,it.__webglTexture,le,Ve)}}else if(I!==null&&le!==0){let Ve=Te.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ve.__webglTexture,le)}E=-1},this.readRenderTargetPixels=function(I,$,le,ue,j,Ne,Be,Ye=0){if(!(I&&I.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Te.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ve=Ve[Be]),Ve){be.bindFramebuffer(C.FRAMEBUFFER,Ve);try{let tt=I.textures[Ye],it=tt.format,je=tt.type;if(!fe.textureFormatReadable(it)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(je)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-ue&&le>=0&&le<=I.height-j&&(I.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ye),C.readPixels($,le,ue,j,Qe.convert(it),Qe.convert(je),Ne))}finally{let tt=y!==null?Te.get(y).__webglFramebuffer:null;be.bindFramebuffer(C.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(I,$,le,ue,j,Ne,Be,Ye=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Te.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ve=Ve[Be]),Ve)if($>=0&&$<=I.width-ue&&le>=0&&le<=I.height-j){be.bindFramebuffer(C.FRAMEBUFFER,Ve);let tt=I.textures[Ye],it=tt.format,je=tt.type;if(!fe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,pt),C.bufferData(C.PIXEL_PACK_BUFFER,Ne.byteLength,C.STREAM_READ),I.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ye),C.readPixels($,le,ue,j,Qe.convert(it),Qe.convert(je),0);let It=y!==null?Te.get(y).__webglFramebuffer:null;be.bindFramebuffer(C.FRAMEBUFFER,It);let Vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await sf(C,Vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,pt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ne),C.deleteBuffer(pt),C.deleteSync(Vt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,le=0){let ue=Math.pow(2,-le),j=Math.floor(I.image.width*ue),Ne=Math.floor(I.image.height*ue),Be=$!==null?$.x:0,Ye=$!==null?$.y:0;Pe.setTexture2D(I,0),C.copyTexSubImage2D(C.TEXTURE_2D,le,0,0,Be,Ye,j,Ne),be.unbindTexture()};let up=C.createFramebuffer(),dp=C.createFramebuffer();this.copyTextureToTexture=function(I,$,le=null,ue=null,j=0,Ne=null){Ne===null&&(j!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=j,j=0):Ne=0);let Be,Ye,Ve,tt,it,je,pt,It,Vt,Wt=I.isCompressedTexture?I.mipmaps[Ne]:I.image;if(le!==null)Be=le.max.x-le.min.x,Ye=le.max.y-le.min.y,Ve=le.isBox3?le.max.z-le.min.z:1,tt=le.min.x,it=le.min.y,je=le.isBox3?le.min.z:0;else{let kn=Math.pow(2,-j);Be=Math.floor(Wt.width*kn),Ye=Math.floor(Wt.height*kn),I.isDataArrayTexture?Ve=Wt.depth:I.isData3DTexture?Ve=Math.floor(Wt.depth*kn):Ve=1,tt=0,it=0,je=0}ue!==null?(pt=ue.x,It=ue.y,Vt=ue.z):(pt=0,It=0,Vt=0);let Dt=Qe.convert($.format),et=Qe.convert($.type),zt;$.isData3DTexture?(Pe.setTexture3D($,0),zt=C.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Pe.setTexture2DArray($,0),zt=C.TEXTURE_2D_ARRAY):(Pe.setTexture2D($,0),zt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,$.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,$.unpackAlignment);let bt=C.getParameter(C.UNPACK_ROW_LENGTH),Dn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Hs=C.getParameter(C.UNPACK_SKIP_PIXELS),Nn=C.getParameter(C.UNPACK_SKIP_ROWS),Pr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Wt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Wt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,tt),C.pixelStorei(C.UNPACK_SKIP_ROWS,it),C.pixelStorei(C.UNPACK_SKIP_IMAGES,je);let kt=I.isDataArrayTexture||I.isData3DTexture,Tn=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let kn=Te.get(I),gn=Te.get($),wn=Te.get(kn.__renderTarget),al=Te.get(gn.__renderTarget);be.bindFramebuffer(C.READ_FRAMEBUFFER,wn.__webglFramebuffer),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let Qi=0;Qi<Ve;Qi++)kt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,j,je+Qi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get($).__webglTexture,Ne,Vt+Qi)),C.blitFramebuffer(tt,it,Be,Ye,pt,It,Be,Ye,C.DEPTH_BUFFER_BIT,C.NEAREST);be.bindFramebuffer(C.READ_FRAMEBUFFER,null),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||Te.has(I)){let kn=Te.get(I),gn=Te.get($);be.bindFramebuffer(C.READ_FRAMEBUFFER,up),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,dp);for(let wn=0;wn<Ve;wn++)kt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,kn.__webglTexture,j,je+wn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,kn.__webglTexture,j),Tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gn.__webglTexture,Ne,Vt+wn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gn.__webglTexture,Ne),j!==0?C.blitFramebuffer(tt,it,Be,Ye,pt,It,Be,Ye,C.COLOR_BUFFER_BIT,C.NEAREST):Tn?C.copyTexSubImage3D(zt,Ne,pt,It,Vt+wn,tt,it,Be,Ye):C.copyTexSubImage2D(zt,Ne,pt,It,tt,it,Be,Ye);be.bindFramebuffer(C.READ_FRAMEBUFFER,null),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Tn?I.isDataTexture||I.isData3DTexture?C.texSubImage3D(zt,Ne,pt,It,Vt,Be,Ye,Ve,Dt,et,Wt.data):$.isCompressedArrayTexture?C.compressedTexSubImage3D(zt,Ne,pt,It,Vt,Be,Ye,Ve,Dt,Wt.data):C.texSubImage3D(zt,Ne,pt,It,Vt,Be,Ye,Ve,Dt,et,Wt):I.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ne,pt,It,Be,Ye,Dt,et,Wt.data):I.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ne,pt,It,Wt.width,Wt.height,Dt,Wt.data):C.texSubImage2D(C.TEXTURE_2D,Ne,pt,It,Be,Ye,Dt,et,Wt);C.pixelStorei(C.UNPACK_ROW_LENGTH,bt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Hs),C.pixelStorei(C.UNPACK_SKIP_ROWS,Nn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pr),Ne===0&&$.generateMipmaps&&C.generateMipmap(zt),be.unbindTexture()},this.initRenderTarget=function(I){Te.get(I).__webglFramebuffer===void 0&&Pe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Pe.setTextureCube(I,0):I.isData3DTexture?Pe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Pe.setTexture2DArray(I,0):Pe.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){A=0,_=0,y=null,be.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var y_=`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`,__=`
uniform vec3 top;
uniform vec3 horizon;
uniform vec3 bottom;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform float night;
uniform float time;
varying vec3 vDir;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.55;
  for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.07; a *= 0.5; }
  return v;
}

void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizon, top, pow(clamp(h, 0.0, 1.0), 0.55));
  col = mix(col, bottom, pow(clamp(-h, 0.0, 1.0), 0.5));

  // ---- \u0633\u062D\u0627\u0628 \u062E\u0641\u064A\u0641 \u0628\u064A\u062A\u062D\u0631\u0643 ----
  if (h > 0.01) {
    vec2 uv = d.xz / max(h + 0.14, 0.14) * 0.6;
    uv += vec2(time * 0.0035, time * 0.0012);
    float c = fbm(uv * 1.7);
    float cov = smoothstep(0.58, 0.88, c) * smoothstep(0.01, 0.16, h);
    vec3 cloudCol = mix(vec3(1.02, 1.03, 1.05), vec3(1.05, 0.92, 0.80), clamp(sunColor.r * 0.9, 0.0, 1.0));
    cloudCol *= mix(0.30, 1.0, 1.0 - night * 0.85);
    col = mix(col, cloudCol, cov * (0.48 + 0.42 * (1.0 - night)));
  }

  // ---- \u0646\u062C\u0648\u0645 \u0628\u0627\u0644\u0644\u064A\u0644 ----
  if (night > 0.35 && h > 0.02) {
    vec2 sp = d.xz / max(h, 0.18) * 30.0;
    vec2 cell = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float r = length(f);
    float st = hash(cell);
    float dot_ = smoothstep(0.30, 0.02, r) * step(0.982, st);
    col += vec3(1.0, 0.98, 0.92) * dot_ * smoothstep(0.02, 0.20, h) * night * 2.2;
  }

  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunColor * pow(s, 900.0) * 1.4;
  col += sunColor * pow(s, 8.0) * 0.16;
  col += vec3(0.06, 0.05, 0.04) * exp(-abs(h) * 26.0);
  gl_FragColor = vec4(col, 1.0);
}`,Yc=class{constructor(e){this.canvas=e,this.renderer=new Wc({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=$e,this.renderer.toneMapping=Qa,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wa,this.renderer.shadowMap.autoUpdate=!1,this._shadowTick=0,this.scene=new no,this.scene.fog=new to(14148330,280,1250),this.camera=new Kt(62,1,.15,3e3),this.camera.position.set(0,6,-14),this.clock=new Eo,this.updaters=[],this._acc=0,this.sunDir=new N(-.62,.34,.71).normalize(),this._setupSky(),this._setupLights(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),200))}_setupSky(){let e=new yt(2200,32,20);this.skyMat=new fn({vertexShader:y_,fragmentShader:__,side:ln,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ae(2973586)},horizon:{value:new Ae(16765860)},bottom:{value:new Ae(11045488)},sunDir:{value:this.sunDir.clone()},sunColor:{value:new Ae(16764820)},night:{value:0},time:{value:0}}}),this.sky=new ne(e,this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky)}_setupLights(){let e=new Mo(16769728,8022614,1.6);this.hemi=e,this.scene.add(e);let t=new Vi(16764820,2.6);t.position.copy(this.sunDir).multiplyScalar(120),t.castShadow=!0;let n=22;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.camera.near=1,t.shadow.camera.far=260,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-4e-4,t.shadow.normalBias=.05,this.sun=t,this.scene.add(t),this.scene.add(t.target);let i=new Vi(16758904,.42);i.position.set(.5,-.4,-.6),this.scene.add(i)}setTimeOfDay(e){let t=[{t:0,elev:.24,sun:16761994,sunI:2.2,hs:16766644,hg:7035980,hi:.8,top:2778022,hor:16763290,fog:15124646,exp:1.05,night:.4},{t:.25,elev:.88,sun:16774888,sunI:3.4,hs:12442096,hg:9406328,hi:1.05,top:3113164,hor:14084598,fog:13624046,exp:1.06,night:0},{t:.5,elev:.42,sun:16766886,sunI:2.9,hs:16769220,hg:8220254,hi:.92,top:2845870,hor:16767150,fog:14468262,exp:1.05,night:.12},{t:.7,elev:.14,sun:12618408,sunI:1.2,hs:6974098,hg:4341840,hi:1.45,top:1317939,hor:6965850,fog:3814472,exp:1.16,night:.6},{t:.82,elev:.16,sun:16756848,sunI:.8,hs:8153686,hg:3813928,hi:1.55,top:1317932,hor:3025464,fog:2367270,exp:1.3,night:1},{t:.95,elev:.14,sun:12619888,sunI:.6,hs:6969930,hg:2761756,hi:1.05,top:1186344,hor:3419188,fog:2498602,exp:1.2,night:.88}],n=(e%1+1)%1,i=t[t.length-1],r=t[0],o=0;for(let u=0;u<t.length;u++){let h=t[u],f=t[(u+1)%t.length],p=h.t,m=f.t>h.t?f.t:f.t+1;if(n>=p&&n<m){i=h,r=f,o=(n-p)/(m-p);break}}let a=(u,h)=>u+(h-u)*o,l=(u,h)=>new Ae(u).lerp(new Ae(h),o),c=a(i.elev,r.elev);return this.sunDir.set(-.62,c,.71).normalize(),this.sun.color.copy(l(i.sun,r.sun)),this.sun.intensity=a(i.sunI,r.sunI),this.hemi&&(this.hemi.color.copy(l(i.hs,r.hs)),this.hemi.groundColor.copy(l(i.hg,r.hg)),this.hemi.intensity=a(i.hi,r.hi)),this.skyMat.uniforms.top.value.copy(l(i.top,r.top)),this.skyMat.uniforms.horizon.value.copy(l(i.hor,r.hor)),this.skyMat.uniforms.sunColor.value.copy(this.sun.color),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.scene.fog.color.copy(l(i.fog,r.fog)),this.renderer.toneMappingExposure=a(i.exp,r.exp),this.nightness=a(i.night,r.night),this.skyMat&&(this.skyMat.uniforms.night.value=this.nightness),this.nightness}followShadows(e){let t=this.sun;t.position.copy(e).addScaledVector(this.sunDir,110),t.target.position.copy(e),t.target.updateMatrixWorld()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))}onUpdate(e){this.updaters.push(e)}start(){let e=()=>{requestAnimationFrame(e);let t=Math.min(this.clock.getDelta(),.05);this.skyMat&&(this.skyMat.uniforms.time.value+=t);for(let n of this.updaters)n(t);this.renderer.render(this.scene,this.camera)};e()}stats(){let e=this.renderer.info;return{calls:e.render.calls,tris:e.render.triangles,geoms:e.memory.geometries,tex:e.memory.textures}}};var Zc=class{constructor(){this.keys=new Set,this.touch={left:!1,right:!1,gas:!1,brake:!1,hand:!1},this.tilt=0,this.tiltOn=!1,this.tiltDead=.1,this.events=[],window.addEventListener("keydown",i=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(i.key)&&i.preventDefault(),this.keys.add(i.key.toLowerCase()),i.key.toLowerCase()==="c"&&this.events.push("camera"),i.key.toLowerCase()==="r"&&this.events.push("reset"),i.key.toLowerCase()==="h"&&this.events.push("horn"),i.key.toLowerCase()==="f"&&this.events.push("exit")}),window.addEventListener("keyup",i=>this.keys.delete(i.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),document.querySelectorAll("[data-k]").forEach(i=>{let r=i.dataset.k,o=l=>{l.preventDefault(),this.touch[r]=!0,i.classList.add("on")},a=l=>{l.preventDefault(),this.touch[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("pointerleave",a)});let e=document.getElementById("btn-cam");e&&e.addEventListener("click",()=>this.events.push("camera"));let t=document.getElementById("btn-exit");t&&t.addEventListener("click",()=>this.events.push("exit"));let n=document.getElementById("btn-tilt");n&&n.addEventListener("click",()=>this.events.push("tilt")),this._onOrient=i=>{if(!this.tiltOn)return;let r=typeof i.gamma=="number"?i.gamma:0;i.screenOrientation&&typeof i.screenOrientation.angle=="number"&&i.screenOrientation.angle===90&&(r=-r);let o=3.5,a=26,l=0;Math.abs(r)>o&&(l=(r-Math.sign(r)*o)/(a-o)),this.tilt=Math.max(-1,Math.min(1,l))},window.addEventListener("deviceorientation",this._onOrient)}get throttle(){let e=this.keys;return e.has("w")||e.has("arrowup")||this.touch.gas?1:0}get brake(){let e=this.keys;return e.has("s")||e.has("arrowdown")||this.touch.brake?1:0}get steer(){let e=this.keys,t=e.has("a")||e.has("arrowleft")||this.touch.left,n=e.has("d")||e.has("arrowright")||this.touch.right,i=(t?1:0)-(n?1:0);return this.tiltOn&&Math.abs(this.tilt)>.06?-this.tilt:i}get handbrake(){return this.keys.has(" ")||this.touch.hand}async enableTilt(){try{let e=window.DeviceOrientationEvent;return e?typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted"?"denied":(this.tiltOn=!0,"on"):"unsupported"}catch{return"error"}}disableTilt(){this.tiltOn=!1,this.tilt=0}drain(){let e=this.events;return this.events=[],e}};function st(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ut,c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=zf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let g=0;g<o[u].length;++g)p.push(o[u][g][f]);let m=zf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function zf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new gt(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<t;m++){let g=u.getComponent(f,m);a.setComponent(f+h,m,g)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Ih(s,e){if(e===ah)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===yr||e===Io){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===yr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function In(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function M_(s,e,t,n,i){let r=s.getImageData(0,0,e,t),o=r.data;for(let a=0;a<o.length;a+=4){let l=(Math.random()-.5)*n;o[a]+=l,o[a+1]+=l,o[a+2]+=l,i!=null&&(o[a+3]=i)}s.putImageData(r,0,0)}function kf(){let e=In(512,512),t=e.getContext("2d");t.fillStyle="#6b6963",t.fillRect(0,0,512,512);for(let i=0;i<26;i++){let r=Math.random()*512,o=Math.random()*512,a=50+Math.random()*140,c=Math.random()<.55?"78,76,71":"124,121,113",u=.1+Math.random()*.12;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){let p=t.createRadialGradient(r+h*512,o+f*512,0,r+h*512,o+f*512,a);p.addColorStop(0,`rgba(${c},${u})`),p.addColorStop(1,`rgba(${c},0)`),t.fillStyle=p,t.beginPath(),t.arc(r+h*512,o+f*512,a,0,7),t.fill()}}for(let i=0;i<7;i++){let r=50+Math.random()*130,o=40+Math.random()*110,a=Math.random()*(512-r),l=Math.random()*(512-o);t.save(),t.beginPath(),t.moveTo(a,l);for(let u=0;u<=8;u++)t.lineTo(a+r*u/8,l+(Math.random()-.5)*6);for(let u=0;u<=8;u++)t.lineTo(a+r+(Math.random()-.5)*6,l+o*u/8);for(let u=8;u>=0;u--)t.lineTo(a+r*u/8,l+o+(Math.random()-.5)*6);for(let u=8;u>=0;u--)t.lineTo(a+(Math.random()-.5)*6,l+o*u/8);t.closePath();let c=Math.random()<.5?"96,93,87":"84,82,77";t.fillStyle=`rgba(${c},${.16+Math.random()*.14})`,t.fill(),t.restore()}for(let i=0;i<2600;i++){let r=1.4+Math.random()*2.8,o=78+Math.random()*52;t.fillStyle=`rgba(${o},${o-2},${o-6},${.1+Math.random()*.16})`,t.beginPath(),t.arc(Math.random()*512,Math.random()*512,r,0,7),t.fill()}for(let i=0;i<5e3;i++){let r=70+Math.random()*70;t.fillStyle=`rgba(${r},${r-2},${r-5},0.35)`,t.fillRect(Math.random()*512,Math.random()*512,1,1)}for(let i=0;i<5;i++){t.strokeStyle=`rgba(42,40,38,${.1+Math.random()*.08})`,t.lineWidth=1+Math.random()*1;let r=512*.25+Math.random()*512*.5,o=512*.25+Math.random()*512*.5;t.beginPath(),t.moveTo(r,o);for(let a=0;a<5;a++)r+=(Math.random()-.5)*40,o+=(Math.random()-.5)*40,t.lineTo(r,o);t.stroke()}let n=new dt(e);return n.wrapS=n.wrapT=$t,n.colorSpace=$e,n.anisotropy=4,n}function Gf(){let e=In(256,256),t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,256,256);for(let i=0;i<90;i++){let r=Math.random()*256,o=Math.random()*256,a=18+Math.random()*70,l=t.createRadialGradient(r,o,0,r,o,a),c=Math.random()<.6?233:252;l.addColorStop(0,`rgba(${c},${c-3},${c-10},0.55)`),l.addColorStop(1,`rgba(${c},${c-3},${c-10},0)`),t.fillStyle=l,t.beginPath(),t.arc(r,o,a,0,7),t.fill()}for(let i=0;i<40;i++){t.strokeStyle=`rgba(214,209,199,${.07+Math.random()*.09})`,t.lineWidth=1+Math.random()*2.6;let r=Math.random()*256;t.beginPath(),t.moveTo(0,r),t.lineTo(256,r+(Math.random()-.5)*12),t.stroke()}for(let i=0;i<600;i++){let r=198+Math.random()*44;t.fillStyle=`rgba(${r},${r},${r-8},0.3)`,t.fillRect(Math.random()*256,Math.random()*256,1.7,1.7)}let n=new dt(e);return n.wrapS=n.wrapT=$t,n.colorSpace=$e,n.anisotropy=4,n}function Vf(){let e=In(512,512),t=e.getContext("2d");t.fillStyle="#6e6960",t.fillRect(0,0,512,512);let n=64,i=3,r=512/n,o=512/n,a=new Array(r*o).fill(!1),l=(h,f)=>(h%r+r)%r+(f%o+o)%o*r,c=(h,f,p,m,g)=>{let x=158+g*46;t.fillStyle=`rgb(${x},${x-7},${x-16})`,t.fillRect(h+i/2,f+i/2,p-i,m-i),t.fillStyle="rgba(255,255,255,0.16)",t.fillRect(h+i/2,f+i/2,p-i,2),t.fillStyle="rgba(0,0,0,0.20)",t.fillRect(h+i/2,f+m-i/2-2,p-i,2)};for(let h=0;h<o;h++)for(let f=0;f<r;f++){if(a[l(f,h)])continue;let p=(f+h)%2===0,m=(f*7+h*13)%5/5-.5;p?(c(f*n,h*n,n*2,n,m),a[l(f,h)]=!0,a[l(f+1,h)]=!0):(c(f*n,h*n,n,n*2,m),a[l(f,h)]=!0,a[l(f,h+1)]=!0)}M_(t,512,512,10);let u=new dt(e);return u.wrapS=u.wrapT=$t,u.colorSpace=$e,u.anisotropy=8,u}function Wf(){let t=In(128,160),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,128,160),n.fillStyle="#cfc7b6",n.fillRect(6,6,116,148);let i=n.createLinearGradient(0,0,128,160);i.addColorStop(0,"#d3e5f0"),i.addColorStop(.42,"#a6c3d6"),i.addColorStop(.55,"#84a1b4"),i.addColorStop(1,"#64808f"),n.fillStyle=i,n.fillRect(12,12,104,136),n.globalAlpha=.42,n.fillStyle="#f2fbff",n.beginPath(),n.moveTo(16,12),n.lineTo(58,12),n.lineTo(30,148),n.lineTo(12,148),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd",n.fillRect(128/2-3,12,6,136),n.fillRect(12,160*.42,104,5),n.fillStyle="rgba(0,0,0,0.18)",n.fillRect(6,148,116,6);let r=new dt(t);return r.colorSpace=$e,r.anisotropy=4,r}var Xf=[["\u0645\u0637\u0639\u0645 \u0627\u0644\u0623\u0635\u064A\u0644","#8f2f1f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0646\u0648\u0631","#1f6b45"],["\u0635\u064A\u062F\u0644\u064A\u0629 \u0627\u0644\u0634\u0641\u0627\u0621","#1b5f8f"],["\u062D\u0644\u0627\u0642 \u0627\u0644\u0623\u0633\u0637\u0649 \u0645\u062D\u0645\u0648\u062F","#4a2c6b"],["\u0643\u0634\u0631\u064A \u0623\u0628\u0648 \u0637\u0627\u0631\u0642","#a4561a"],["\u0645\u0648\u0628\u0627\u064A\u0644\u0627\u062A \u0627\u0644\u0633\u0644\u0627\u0645","#173f6b"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u062C\u0631","#8a6b1f"],["\u0643\u0627\u0641\u064A\u0647 \u0646\u062C\u0645\u0629","#6b1f4a"],["\u0648\u0631\u0634\u0629 \u0625\u0637\u0627\u0631\u0627\u062A","#2f2f33"],["\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0631\u062D\u0645\u0629","#1f4f6b"],["\u0641\u0643\u0647\u0627\u0646\u064A \u0627\u0644\u0628\u0631\u0643\u0629","#2f7a2f"],["\u0639\u0635\u064A\u0631 \u0627\u0644\u0645\u0627\u0646\u062C\u0648","#b06b12"],["\u0633\u0645\u0643 \u0628\u062D\u0631\u064A","#12506b"],["\u0643\u0648\u0627\u0641\u064A\u0631 \u0645\u0644\u0643\u0629","#7a1f5f"],["\u0623\u062F\u0648\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629","#5a4a2f"],["\u062C\u0632\u0627\u0631 \u0627\u0644\u0637\u064A\u0628","#8f1f2f"],["\u0633\u0648\u0628\u0631 \u0645\u0627\u0631\u0643\u062A \u0627\u0644\u0645\u062F\u064A\u0646\u0629","#166b6b"],["\u062A\u0648\u0643 \u062A\u0648\u0643","#b5860f"],["\u0645\u0644\u062D\u0645\u0629 \u0627\u0644\u062D\u0627\u062C \u0633\u064A\u062F","#7f2b1f"],["\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0644\u0645","#2b3f6b"],["\u0646\u0638\u0627\u0631\u0627\u062A \u0627\u0644\u0639\u064A\u0648\u0646","#1f5f5f"],["\u0639\u0637\u0627\u0631\u0629 \u0627\u0628\u0646 \u0633\u064A\u0646\u0627","#4f6b1f"],["\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u0634\u0627\u0631\u0639","#a33a12"],["\u0641\u0648\u0644 \u0648\u0637\u0639\u0645\u064A\u0629","#6b4a12"],["\u0645\u0634\u0648\u064A\u0627\u062A \u0627\u0644\u0634\u0631\u0642","#7a2418"],["\u0642\u0647\u0648\u0629 \u0627\u0644\u0628\u0627\u0634\u0627","#3f2a18"],["\u0645\u062D\u0644 \u0630\u0647\u0628","#8a7320"],["\u062C\u0632\u0645 \u0648\u0623\u062D\u0630\u064A\u0629","#33455f"],["\u0645\u0641\u0631\u0648\u0634\u0627\u062A \u0627\u0644\u0646\u064A\u0644","#5f2f5f"],["\u062F\u0647\u0627\u0646\u0627\u062A \u0648\u062F\u064A\u0643\u0648\u0631","#1f6b3a"],["\u0633\u0628\u0627\u0643\u0629 \u0648\u0643\u0647\u0631\u0628\u0627\u0621","#2f4f7f"],["\u062F\u0644\u064A\u0641\u0631\u064A \u0633\u0631\u064A\u0639","#b03020"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u062D\u0631\u0645\u064A\u0646","#7f5f1f"],["\u0623\u064A\u0633 \u0643\u0631\u064A\u0645","#b03f6b"],["\u0633\u0627\u0646\u062F\u0648\u064A\u062A\u0634 \u0634\u0627\u0648\u0631\u0645\u0627","#8f4f1f"],["\u0645\u0637\u0639\u0645 \u0628\u062D\u0631\u064A","#124a6b"],["\u062A\u0644\u064A\u0641\u0648\u0646\u0627\u062A \u0635\u064A\u0627\u0646\u0629","#2a2a2f"],["\u0642\u0637\u0639 \u063A\u064A\u0627\u0631","#3f3f1f"],["\u0645\u0643\u062A\u0628\u0629 \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A","#1f4a7a"],["\u062D\u0644\u0648\u0627\u0646\u064A","#a02f4f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u062A\u0648\u0641\u064A\u0642","#1f7a3f"],["\u0645\u0637\u0639\u0645 \u0647\u0646\u062F\u064A","#8f5f1f"],["\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0643\u0648\u0631\u0646\u064A\u0634","#1f5a6b"],["\u0645\u062D\u0644 \u0648\u0631\u062F","#7a1f3f"],["\u0633\u0645\u0643\u0629 \u0648\u0637\u0639\u0645\u064A\u0629","#a04a12"],["\u0645\u0631\u0643\u0632 \u062E\u062F\u0645\u0629 \u0633\u064A\u0627\u0631\u0627\u062A","#2f3f4f"],["\u0645\u0639\u0631\u0636 \u0633\u064A\u0627\u0631\u0627\u062A","#1f2f5f"],["\u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0648\u0623\u062F\u0648\u0627\u062A","#4f5f2f"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0622\u063A\u0627","#8a5a1f"],["\u0639\u0635\u0627\u0626\u0631 \u0637\u0628\u064A\u0639\u064A\u0629","#3f7a1f"],["\u0634\u0627\u0648\u0631\u0645\u0627 \u0627\u0644\u0634\u0627\u0645","#8f2a2a"],["\u0645\u0637\u0639\u0645 \u0628\u064A\u062A\u0632\u0627","#a03030"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u062D\u0627\u062C \u0639\u0644\u064A","#1f6b55"],["\u0645\u062D\u0644 \u0639\u0637\u0648\u0631","#6b1f6b"],["\u0633\u0627\u0639\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631","#2a3a5f"],["\u062F\u0648\u0627\u0621 \u0628\u064A\u0637\u0631\u064A","#1f5f3f"],["\u0623\u062F\u0648\u0627\u062A \u0645\u062F\u0631\u0633\u064A\u0629","#2f5f8f"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u0644\u0627\u062D","#7f6a2f"],["\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0634\u0628\u0627\u0628","#3f1f5f"],["\u0645\u0637\u0639\u0645 \u0633\u0645\u0643","#12406b"],["\u0645\u062D\u0644 \u0623\u0644\u0639\u0627\u0628","#a03f1f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0623\u0645\u0627\u0646\u0629","#1f7a5f"],["\u063A\u064A\u0627\u0631 \u0632\u064A\u062A","#2f2f2f"],["\u0645\u062D\u0644 \u0646\u0638\u0627\u0631\u0627\u062A","#1f4f5f"],["\u062D\u0644\u0627\u0642 \u0633\u062A\u0627\u064A\u0644","#4a1f6b"]];function vr(){let t=In(2048,2048),n=t.getContext("2d");n.fillStyle="#111",n.fillRect(0,0,2048,2048);let i=512,r=128;Xf.forEach(([a,l],c)=>{let u=c%4,h=Math.floor(c/4),f=u*i,p=h*r;n.save(),n.beginPath(),n.rect(f,p,i,r),n.clip(),n.fillStyle=l,n.fillRect(f,p,i,r),n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=5,n.strokeRect(f+8,p+8,i-16,r-16),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.direction="rtl";let m=62;for(n.font=`700 ${m}px Cairo, sans-serif`;n.measureText(a).width>i-46&&m>24;)m-=3,n.font=`700 ${m}px Cairo, sans-serif`;n.shadowColor="rgba(0,0,0,0.35)",n.shadowBlur=6,n.translate(f+i/2,p+r/2+2),n.scale(-1,1),n.fillText(a,0,0),n.restore()});let o=new dt(t);return o.colorSpace=$e,o.anisotropy=8,o}function Kc(s){let n=s%4,i=Math.floor(s/4),r=n*.25,o=1-(i+1)*.0625;return[r,o,r+.25,o+.0625]}var $c=Xf.length;function Ph(s,e,t,n,i){let r=s.createLinearGradient(e,t,e+n*.6,t+i);return r.addColorStop(0,"#cfe2ee"),r.addColorStop(.4,"#a2bfd2"),r.addColorStop(.62,"#7f9db1"),r.addColorStop(1,"#61798a"),r}function qf(){let t=In(96,96),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,96,96),n.fillStyle="#cfc7b6",n.fillRect(5,5,86,86),n.fillStyle=Ph(n,10,10,76,76),n.fillRect(10,10,76,76),n.globalAlpha=.42,n.fillStyle="#f2fbff",n.beginPath(),n.moveTo(12,10),n.lineTo(44,10),n.lineTo(22,86),n.lineTo(10,86),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd",n.fillRect(10,96/2-2,76,4);let i=new dt(t);return i.colorSpace=$e,i.anisotropy=4,i}function Lh(){let t=In(192,128),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,192,128),n.fillStyle="#cfc7b6",n.fillRect(5,5,182,118);for(let r=0;r<3;r++)n.fillStyle=Ph(n,8+r*56,10,56,108),n.fillRect(8+r*56+1,10,54,108);n.globalAlpha=.38,n.fillStyle="#f2fbff",n.beginPath(),n.moveTo(12,10),n.lineTo(52,10),n.lineTo(30,118),n.lineTo(10,118),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd";for(let r=1;r<3;r++)n.fillRect(8+r*(168/3)-2,10,5,108);let i=new dt(t);return i.colorSpace=$e,i.anisotropy=4,i}function Yf(){let t=In(128,150),n=t.getContext("2d");n.fillStyle="#e6dfd0",n.fillRect(0,0,128,150),n.fillStyle=Ph(n,8,8,112,134),n.fillRect(8,8,112,134),n.globalAlpha=.38,n.fillStyle="#f2fbff",n.beginPath(),n.moveTo(12,8),n.lineTo(46,8),n.lineTo(24,142),n.lineTo(8,142),n.closePath(),n.fill(),n.globalAlpha=1;let i=21;for(let o of[8,120-i]){n.fillStyle="#9c7750",n.fillRect(o,8,i,134);for(let a=10;a<140;a+=7)n.fillStyle=Math.floor(a/7)%2===0?"#b08a5f":"#8d6a45",n.fillRect(o+2,a,i-4,4)}n.fillStyle="#e3dccd",n.fillRect(128/2-3,8,6,134),n.fillRect(8,150*.45,112,4),n.fillStyle="rgba(0,0,0,0.16)",n.fillRect(6,138,116,6);let r=new dt(t);return r.colorSpace=$e,r.anisotropy=4,r}function Zf(){let t=In(128,160),n=t.getContext("2d");n.fillStyle="#6b4a2a",n.fillRect(0,0,128,160),n.fillStyle="#2a1c10";for(let r=6;r<154;r+=10)for(let o=6;o<122;o+=10)n.beginPath(),n.moveTo(o+5,r),n.lineTo(o+10,r+5),n.lineTo(o+5,r+10),n.lineTo(o,r+5),n.closePath(),n.fill();n.strokeStyle="#8a6236",n.lineWidth=4,n.strokeRect(2,2,124,156);let i=new dt(t);return i.colorSpace=$e,i.anisotropy=4,i}function Kf(){let t=In(64,128),n=t.getContext("2d");n.clearRect(0,0,64,128);let i=n.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(60,48,38,0.55)"),i.addColorStop(.35,"rgba(60,48,38,0.3)"),i.addColorStop(1,"rgba(60,48,38,0)"),n.fillStyle=i,n.fillRect(0,0,64,128);for(let a=0;a<26;a++){let l=Math.random()*64;n.strokeStyle=`rgba(50,40,30,${.05+Math.random()*.14})`,n.lineWidth=1+Math.random()*2.5,n.beginPath(),n.moveTo(l,0),n.lineTo(l+(Math.random()-.5)*6,128*(.4+Math.random()*.6)),n.stroke()}let r=n.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.2,"rgba(0,0,0,1)"),r.addColorStop(.8,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,64,128),n.globalCompositeOperation="source-over";let o=new dt(t);return o.colorSpace=$e,o}function Dh(){let e=In(128,128),t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,226,180,0.95)"),n.addColorStop(.45,"rgba(255,214,150,0.45)"),n.addColorStop(1,"rgba(255,200,130,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new dt(e);return i.colorSpace=$e,i}function $f(){let t=In(256,96),n=t.getContext("2d");n.clearRect(0,0,256,96),n.strokeStyle="#4e7a34",n.lineWidth=5,n.beginPath(),n.moveTo(4,96/2),n.lineTo(250,96/2),n.stroke();for(let r=0;r<44;r++){let o=r/44,a=8+o*234,l=(1-Math.abs(o-.45)*1.25)*40+8;for(let c of[-1,1]){let u=92+Math.random()*55;n.strokeStyle=`rgb(${38+Math.random()*30},${u},${34+Math.random()*26})`,n.lineWidth=2.4+Math.random()*1.8,n.beginPath(),n.moveTo(a,96/2),n.quadraticCurveTo(a+8,96/2+c*l*.55,a+20,96/2+c*l),n.stroke()}}let i=new dt(t);return i.colorSpace=$e,i.anisotropy=4,i}function Jf(){let t=In(128,512),n=t.getContext("2d"),i=n.createLinearGradient(0,512,0,0);i.addColorStop(0,"#5c4b34"),i.addColorStop(.5,"#7b6547"),i.addColorStop(1,"#93795a"),n.fillStyle=i,n.fillRect(0,0,128,512);for(let o=6;o<512;o+=26){let a=7+Math.random()*6;n.fillStyle=`rgba(48,37,25,${.35+Math.random()*.3})`,n.fillRect(0,o,128,a),n.fillStyle="rgba(196,172,132,0.22)",n.fillRect(0,o+a,128,2.5),n.fillStyle="rgba(30,22,14,0.35)",n.fillRect(0,o+a+2.5,128,1.5)}for(let o=0;o<90;o++){let a=Math.random()*128,l=Math.random()*512;n.strokeStyle=`rgba(${30+Math.random()*30|0},${24+Math.random()*24|0},${16+Math.random()*18|0},${.25+Math.random()*.35})`,n.lineWidth=.8+Math.random()*1.6,n.beginPath(),n.moveTo(a,l),n.lineTo(a+(Math.random()-.5)*6,l+8+Math.random()*26),n.stroke()}for(let o=0;o<1400;o++)n.fillStyle=`rgba(${90+Math.random()*90|0},${76+Math.random()*70|0},${52+Math.random()*50|0},0.12)`,n.fillRect(Math.random()*128,Math.random()*512,2,2);let r=new dt(t);return r.wrapS=r.wrapT=$t,r.colorSpace=$e,r}function jf(){let t=In(256,128),n=t.getContext("2d");n.clearRect(0,0,256,128),n.strokeStyle="#2b2f33",n.lineWidth=9;for(let r=16;r<256;r+=44)n.beginPath(),n.moveTo(r,8),n.lineTo(r,120),n.stroke();n.lineWidth=14,n.beginPath(),n.moveTo(0,12),n.lineTo(256,12),n.stroke(),n.beginPath(),n.moveTo(0,116),n.lineTo(256,116),n.stroke();let i=new dt(t);return i.colorSpace=$e,i.anisotropy=4,i}var We={aveX:[-450,-300,-150,0,150,300,450],stZ:[-300,-195,-90,15,120,225,330],aveW:22,stW:14,cornicheZ:-300,cornicheW:30,sidewalk:4.5,curbH:.16};function b_(s){return s===We.cornicheZ}function Ht(s){return b_(s)?We.cornicheW:We.stW}function Yi(s,e,t,n,i,r=8){let o=new Ke(s,e,1,1);o.rotateX(-Math.PI/2),o.translate(t,i,n);let a=o.attributes.uv;for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*(s/r),a.getY(l)*(e/r));return o}function Ds(s,e,t,n,i,r){let o=new te(s,e,t);return o.translate(n,i,r),o}function Qf(s){let e=We,t=[],n=[],i=[],r=[],o=[],a=[],l=e.aveX[0]-70,c=e.aveX[e.aveX.length-1]+70,u=e.stZ[0]-34,h=e.stZ[e.stZ.length-1]+70,f=Yi(c-l+400,h-u+400,(l+c)/2,(u+h)/2,-.05,30),p=new oe({color:7300439,roughness:1}),m=new ne(f,p);m.receiveShadow=!0,s.add(m);for(let y of e.aveX)t.push(Yi(e.aveW,h-u,y,(u+h)/2,0,16));for(let y of e.stZ){let E=Ht(y);t.push(Yi(c-l,E,(l+c)/2,y,0,16))}let g=[];for(let y=0;y<e.aveX.length-1;y++)for(let E=0;E<e.stZ.length-1;E++){let P=e.aveX[y]+e.aveW/2,D=e.aveX[y+1]-e.aveW/2,H=e.stZ[E]+Ht(e.stZ[E])/2,F=e.stZ[E+1]-Ht(e.stZ[E+1])/2;g.push({x0:P,x1:D,z0:H,z1:F,i:y,j:E});let U=D-P,B=F-H,k=(P+D)/2,O=(H+F)/2;n.push(Yi(U,B,k,O,e.curbH,2.2)),i.push(Ds(U,e.curbH,.28,k,e.curbH/2,H+.14)),i.push(Ds(U,e.curbH,.28,k,e.curbH/2,F-.14)),i.push(Ds(.28,e.curbH,B,P+.14,e.curbH/2,O)),i.push(Ds(.28,e.curbH,B,D-.14,e.curbH/2,O))}let x=2.2;for(let y of e.aveX)for(let E=0;E<e.stZ.length-1;E++){let P=e.stZ[E]+Ht(e.stZ[E])/2+5,D=e.stZ[E+1]-Ht(e.stZ[E+1])/2-5;if(D-P<6)continue;let H=(P+D)/2,F=D-P;o.push(Ds(x,.28,F,y,.14,H)),a.push({x0:y-x/2,x1:y+x/2,z0:H-F/2,z1:H+F/2}),o.push(Ds(x+.1,.3,.6,y,.15,P+.3)),o.push(Ds(x+.1,.3,.6,y,.15,D-.3))}let d=(y,E,P,D)=>{let H=Yi(D==="z"?.16:P,D==="z"?P:.16,y,E,.015,1e3);r.push(H)};for(let y of e.aveX)for(let E=u;E<h;E+=9){if(On(y,E,12))continue;let P=2.4+Math.random()*1.4;d(y-5.6,E,P,"z"),d(y+5.6,E,2.4+Math.random()*1.4,"z")}for(let y of e.stZ)for(let E=l;E<c;E+=9)On(E,y,12)||d(E,y,2.4+Math.random()*1.4,"x");let v=e.cornicheZ;for(let y of[-9.6,-4.8,4.8,9.6])for(let E=l;E<c;E+=9)On(E,v+y,13)||d(E,v+y,2.4+Math.random()*1.4,"x");for(let y of[-14.1,14.1])r.push(Yi(c-l,.16,(l+c)/2,v+y,.016,1e3));for(let y of e.aveX)for(let E of e.stZ){let P=e.aveW/2,D=Ht(E)/2,H=8;for(let F of[-1,1]){let U=E+F*(D+2.4);for(let B=0;B<H;B++){let k=y-P+1.2+B*((e.aveW-2.4)/(H-1));r.push(Yi(.55,3.2,k,U,.016,1e3))}}for(let F of[-1,1]){let U=y+F*(P+2.4);for(let B=0;B<H;B++){let k=E-D+1+B*((Ht(E)-2)/(H-1));r.push(Yi(3.2,.55,U,k,.016,1e3))}}}let M=new oe({map:kf(),color:15920354,roughness:.9,metalness:.02}),b=new oe({map:Vf(),color:16777215,roughness:.92}),T=new oe({color:12170150,roughness:.9}),S=new oe({color:14275261,roughness:.86,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),R=new oe({color:10262154,roughness:.95}),A=(y,E,P=!1)=>{let D=new ne(st(y,!1),E);return D.receiveShadow=!0,D.castShadow=P,s.add(D),D};A(t,M),A(n,b),A(i,T,!0),A(o,R,!0),A(r,S);let _=[];for(let y of e.aveX)for(let E of e.stZ)_.push({x:y,z:E,w:e.aveW,d:Ht(E)});return{blocks:g,medians:a,intersections:_,bounds:{X0:l,X1:c,Z0:u,Z1:h}}}function On(s,e,t=12){let n=We;for(let i of n.aveX)if(!(Math.abs(s-i)>n.aveW/2+t)){for(let r of n.stZ)if(Math.abs(e-r)<Ht(r)/2+t)return!0}return!1}var Pn=(s,e)=>s+Math.random()*(e-s),Nh=s=>s[Math.random()*s.length|0],v_=[13778751,14723132,4161359,14209732,4157375,11550832,9067176,14711356,4890792,13221962,15787730,6982218],e0={grocery:{wall:14209212,floor:10130568,shelf:10122312,goods:v_,glass:!0,rail:!1},pharmacy:{wall:15002340,floor:12106936,shelf:14342870,goods:[15921906,4169583,10475200,14215408,4885098],glass:!0,rail:!1},juice:{wall:15258796,floor:11049080,shelf:13215850,goods:[14711324,15777824,13778751,9093194,15786144],glass:!0,rail:!1},clothes:{wall:14208214,floor:10523800,shelf:9079442,goods:[11553386,4876954,14209732,6982250,14729328,3816004],glass:!0,rail:!0},cafe:{wall:14206120,floor:9071178,shelf:6965810,goods:[9067066,13215850,4864554,14209732],glass:!1,rail:!1},bakery:{wall:14865076,floor:10522744,shelf:13213802,goods:[14198880,12618314,15255696,11040832],glass:!0,rail:!1}};function Tt(s,e,t,n,i,r,o,a,l=0){let c=new te(e,t,n),u=new Ae(a),h=c.attributes.position.count,f=new Float32Array(h*3);for(let p=0;p<h;p++)f[p*3]=u.r,f[p*3+1]=u.g,f[p*3+2]=u.b;c.setAttribute("color",new gt(f,3)),l&&c.rotateY(l),c.translate(i,r,o),s.push(c)}function Jc(s,e,t,n,i,r,o,a=10){let l=new qe(e,e,t,a),c=new Ae(o),u=l.attributes.position.count,h=new Float32Array(u*3);for(let f=0;f<u;f++)h[f*3]=c.r,h[f*3+1]=c.g,h[f*3+2]=c.b;l.setAttribute("color",new gt(h,3)),l.translate(n,i,r),s.push(l)}function E_(s,e,t,n,i,r,o){let a=e0[e]||e0.grocery,l=1.15,c=Math.min(s,7);if(Tt(t,c,.06,l,0,.03,l/2,a.floor),Tt(t,c,.06,l,0,2.86,l/2,12104356),Tt(t,c,2.86,.06,0,1.43,.03,a.wall),Tt(t,.06,2.86,l,-c/2+.03,1.43,l/2,a.wall),Tt(t,.06,2.86,l,c/2-.03,1.43,l/2,a.wall),Tt(t,c-.12,.9,.02,0,.45,l-.02,9076592),Tt(t,c-.12,.04,.02,0,.9,l-.02,6248012),Tt(o,.13,2.95,.13,-c/2,1.47,l+.02,3817284),Tt(o,.13,2.95,.13,c/2,1.47,l+.02,3817284),Tt(o,c+.13,.16,.16,0,2.95,l+.02,3817284),Tt(o,c+.13,.12,.16,0,.06,l+.02,3817284),a.rail){Tt(t,c-.5,.05,.05,0,2.05,.5,9079442);let h=Math.max(4,Math.floor(c/.45));for(let f=0;f<h;f++){let p=-c/2+.45+f*((c-.9)/Math.max(1,h-1));Tt(t,Pn(.22,.4),Pn(.7,1),Pn(.12,.2),p,1.5,.5,Nh(a.goods),Pn(-.1,.1))}Tt(t,Math.min(1.4,c*.5),.92,.42,c*.15,.46,l-.45,9071178)}else if(e==="cafe"){for(let h=0;h<2;h++){let f=-c/2+1+h*Math.max(.9,c-2);Jc(t,.32,.05,f,.74,.6,14207920,12),Jc(t,.05,.72,f,.36,.6,5921370,8),Tt(t,.34,.05,.34,f-.5,.45,.6,6965810),Tt(t,.34,.05,.34,f+.5,.45,.6,6965810)}Tt(t,Math.min(1.6,c*.55),1,.45,c*.18,.5,.35,6965810)}else{Tt(t,c-.3,2.2,.04,0,1.4,.1,6971992);let h=3;for(let f=0;f<h;f++){let p=.75+f*.62;Tt(t,c-.5,.05,.34,0,p,.25,a.shelf);let m=Math.max(4,Math.floor((c-.6)/.36));for(let g=0;g<m;g++){if(Math.random()<.2)continue;let x=-c/2+.35+g*((c-.7)/Math.max(1,m-1))+Pn(-.03,.03),d=.22+Pn(-.03,.05),v=Nh(a.goods),M=Math.random();if(M<.5){let b=Pn(.13,.24),T=Pn(.16,.26),S=Pn(.16,.34);Tt(t,b,S,T,x,p+.03+S/2,d,v,Pn(-.14,.14))}else if(M<.8){let b=Pn(.18,.3);Jc(t,Pn(.045,.07),b,x,p+.03+b/2,d,v,8)}else{let b=Pn(.26,.42);Jc(t,Pn(.03,.045),b,x,p+.03+b/2,d,v,6)}}}if(Tt(t,Math.min(1.9,c*.55),.92,.45,c*.12,.46,l-.42,4151882),Tt(t,Math.min(1.9,c*.55)+.1,.06,.52,c*.12,.95,l-.42,14605008),e==="juice"||e==="grocery")for(let f=0;f<3;f++){let p=-c/2+.6+f*.62;Tt(t,.5,.3,.34,p,.16,l-.25,11042890),Tt(t,.44,.16,.28,p,.38,l-.25,Nh(a.goods))}}e==="pharmacy"&&(Tt(t,.12,.62,.03,0,2.1,.07,3120991),Tt(t,.62,.12,.03,0,2.1,.07,3120991)),Tt(n,c*.5,.05,.2,0,2.78,.6,16773324),Tt(n,.45,.14,.45,0,2.56,.6,16769192);let u=new Ke(c*.8,1.3);if(u.rotateX(-Math.PI/2),u.translate(0,.055,l+.5),i.push(u),a.glass){let h=new Ke(c-.28,2.55);h.translate(0,1.4,l+.03),r.push(h),Tt(o,.06,2.55,.06,0,1.4,l+.04,9080982),Tt(o,c-.28,.06,.06,0,2.68,l+.04,9080982),Tt(o,c-.28,.06,.06,0,.14,l+.04,9080982)}}function t0(s,e){if(!e.length)return null;let t=190,n=new Map;for(let h of e){let f=Math.floor(h.x/t)+":"+Math.floor(h.z/t);n.has(f)||n.set(f,{x:0,z:0,n:0,parts:[],lights:[],pools:[],glass:[],frames:[]});let p=n.get(f),m=[],g=[],x=[],d=[],v=[];E_(h.w,h.type,m,g,x,d,v);let M=new ke().compose(new N(h.x,0,h.z),new xt().setFromEuler(new Nt(0,h.ry,0)),new N(1,1,1)),b=(T,S)=>{if(!T.length)return;let R=st(T,!1);R&&(R.applyMatrix4(M),S.push(R))};b(m,p.parts),b(g,p.lights),b(x,p.pools),b(d,p.glass),b(v,p.frames),p.x+=h.x,p.z+=h.z,p.n++}let i=new ze;i.name="shops";let r=new oe({vertexColors:!0,roughness:.88,metalness:.02,side:St}),o=new oe({vertexColors:!0,roughness:.5,metalness:.15}),a=new ut({vertexColors:!0}),l=new oe({color:10468556,roughness:.06,metalness:.2,transparent:!0,opacity:.13,side:St}),c=new ut({color:16770744,transparent:!0,opacity:.18,depthWrite:!1}),u=[];for(let[,h]of n){let f=new ze,p=(m,g,x)=>{if(!m.length)return;let d=st(m,!1);if(!d)return;let v=new ne(d,g);v.castShadow=!!x,f.add(v)};p(h.parts,r,!1),p(h.frames,o,!1),p(h.lights,a,!1),p(h.glass,l,!1),p(h.pools,c,!1),i.add(f),u.push({grp:f,x:h.x/Math.max(1,h.n),z:h.z/Math.max(1,h.n)})}return s.add(i),i.userData.update=h=>{if(!h)return;let f=62;for(let p of u){let m=Math.hypot(p.x-h.x,p.z-h.z)<f;p.grp.visible!==m&&(p.grp.visible=m)}},i}function n0(){let s=Math.random();return s<.72?0:s<.9?1:2}function nt(s,e){return s+Math.random()*(e-s)}function mn(s){return s[Math.random()*s.length|0]}function En(s){return Math.random()<s}var jc={warm:[14271136,13216126,14930096,12559234,13808780,13349777],cool:[12174023,10990522,13620952,10135469,12766157],terracotta:[11891023,11034434,12615004,10246719,12089946],cream:[15261124,15787730,14602934,14997693],pink:[14270389,13216156,14731453,13874088],white:[15329250,15921388,14605526],olive:[11578764,10328697,12368282],grey:[10132119,9145224,11053220],modern:[15527921,14278883,12831953,11450816,14870762,13621468]},I2=Object.keys(jc),i0=["std","std","std","small","wide","shutter","mash"],s0=["grocery","grocery","grocery","pharmacy","juice","clothes","cafe","bakery"],r0=["concrete","concrete","iron","iron","enclosed","french","none","none"],S_=["wide","wide","double","double","residential"],o0={grocery:[1,10,15,16,18,14,9,27,5],pharmacy:[2,20,6,21],juice:[11,33,22,7],clothes:[9,13,27,28,30],cafe:[0,4,24,25,7,34,35,23,17],bakery:[6,32,22,33]};function a0(s){let e=o0[s]||o0.grocery;return e[Math.random()*e.length|0]}var Fh=class{constructor(){this.bodies=[],this.windows={std:[],small:[],wide:[],shutter:[],mash:[],ribbon:[]},this.balconies={concrete:[],iron:[],enclosed:[],french:[]},this.acs=[],this.tanks=[],this.antennas=[],this.dishes=[],this.clothes=[],this.awnings=[],this.shopfronts=[],this.signGeos=[],this.grime=[],this.doors=[],this.bands=[],this.shops=[],this.surrounds=[],this.colliders=[]}addCollider(e,t,n,i,r){let o=Math.round(r/(Math.PI/2))%2!==0,a=o?i:n,l=o?n:i;this.colliders.push({x0:e-a/2,x1:e+a/2,z0:t-l/2,z1:t+l/2})}},c0=new Nt,l0=new xt,h0=new N,u0=new N;function Xt(s,e,t,n,i,r,o){return c0.set(0,n,0),l0.setFromEuler(c0),h0.set(s,e,t),u0.set(i,r,o),new ke().compose(h0,l0,u0)}function en(s,e,t,n,i){let r=Math.cos(t),o=Math.sin(t);return[s+n*r+i*o,e-n*o+i*r]}function Uh(s,e,t,n,i,r,o,a){let[l,c,u,h]=Kc(a),f=new Ke(i,r),p=f.attributes.uv;p.setXY(0,u,h),p.setXY(1,l,h),p.setXY(2,u,c),p.setXY(3,l,c),f.rotateY(o),f.translate(e,t,n),s.signGeos.push(f);let m=new Ke(i,r),g=m.attributes.uv;g.setXY(0,l,h),g.setXY(1,u,h),g.setXY(2,l,c),g.setXY(3,u,c),m.rotateY(o+Math.PI),m.translate(e,t,n),s.signGeos.push(m)}function Hh(s,e,t,n,i,r,o){let a=o.floors,c=o.ground!=="residential"?4.4:3.6,u=3.15,h=c+(a-1)*u+.6,f=new Ae(o.color),p=o.texIdx??0;s.bodies.push({m:Xt(e,h/2,t,r,n,h,i),c:f,t:p}),s.addCollider(e,t,n,i,r);let m=.32,g=.85;for(let[A,_,y,E]of[[0,i/2-m/2,n,m],[0,-i/2+m/2,n,m],[n/2-m/2,0,m,i],[-n/2+m/2,0,m,i]]){let[P,D]=en(e,t,r,A,_);s.bodies.push({m:Xt(P,h+g/2,D,r,y,g,E),c:f.clone().multiplyScalar(.9),t:p})}if(En(.88)){let A=nt(2.2,3.8),_=nt(2,3.2),y=nt(2.1,2.9),[E,P]=en(e,t,r,nt(-n/2+A,n/2-A)*.7,nt(-i/2+_,i/2-_)*.6);s.bodies.push({m:Xt(E,h+y/2,P,r,A,y,_),c:f.clone().multiplyScalar(.86),t:p})}let x=1+Math.floor(Math.random()*3);for(let A=0;A<x;A++){let[_,y]=en(e,t,r,nt(-n/2+1,n/2-1),nt(-i/2+1,i/2-1)),E=Math.random();E<.45?s.tanks.push(Xt(_,h+.65,y,0,nt(.85,1.15),1,nt(.85,1.15))):E<.7?s.dishes.push(Xt(_,h+nt(.3,.9),y,nt(0,6.28),nt(.8,1.3),1,1)):s.antennas.push(Xt(_,h+2.2,y,0,1,nt(.7,1.4),1))}let d=o.window,v=o.balcony,M=Math.max(2,Math.floor((n-1)/2.2)),b=(n-1.6)/M,T={std:{w:1.55,h:1.95},small:{w:1,h:1.15},wide:{w:1.75,h:1.45},shutter:{w:1.5,h:1.85},mash:{w:1.7,h:2.1}}[d];if(o.style==="modern")for(let A=1;A<a;A++){let _=c+(A-1)*u+u/2,[y,E]=en(e,t,r,0,i/2+.03);s.windows.ribbon.push(Xt(y,_,E,r,n-2.4,Math.min(1.45,u*.56),1)),s.bands.push({m:Xt(e,c+(A-1)*u,t,r,n+.06,.1,i+.06),c:f.clone().multiplyScalar(.92)})}else for(let A=1;A<a;A++){let _=c+(A-1)*u+u/2;s.bands.push({m:Xt(e,c+(A-1)*u,t,r,n+.1,.16,i+.1),c:f.clone().multiplyScalar(.8)});for(let y=0;y<M;y++){let E=-n/2+.8+b*(y+.5),[P,D]=en(e,t,r,E,i/2+.035),H=d==="small"?1:nt(.94,1.06);s.windows[d].push(Xt(P,_,D,r,T.w*H,T.h*H,1));let[F,U]=en(e,t,r,E,i/2+.012);if(s.surrounds.push({m:Xt(F,_,U,r,T.w*H*1.16,T.h*H*1.13,1),c:f.clone().multiplyScalar(.72)}),v!=="none"){let[B,k]=en(e,t,r,E,i/2+(v==="french"?.22:.52)),O=Math.min(T.w+1,b*.96)*nt(.82,1),z=v==="french"?_-.5:_-1.05,X=nt(.82,1.18);v==="concrete"?s.balconies.concrete.push(Xt(B,z,k,r,O/2.4,1,X)):v==="iron"?s.balconies.iron.push(Xt(B,z,k,r,O/2.4,1,X)):v==="enclosed"?s.balconies.enclosed.push(Xt(B,z,k,r,O/2.4,1,X)):s.balconies.french.push(Xt(B,z,k,r,O/2,1,X))}if(En(.34)){let[B,k]=en(e,t,r,E+(En(.5)?.55:-.55),i/2+.26),O=_+nt(-.75,.55);if(s.acs.push(Xt(B,O,k,r,1,1,1)),En(.55)){let[z,X]=en(e,t,r,E+(En(.5)?.55:-.55),i/2+.02);s.grime.push(Xt(z,O-nt(.8,1.6),X,r,nt(.7,1.3),nt(1.2,2.6),1))}}if(En(.1)){let[B,k]=en(e,t,r,E+nt(-.4,.4),i/2+.6);s.clothes.push(Xt(B,_-1.42,k,r,nt(.28,.6),nt(.3,.5),1))}}}if(o.grime)for(let A=0;A<3;A++){let[_,y]=en(e,t,r,nt(-n/2+1,n/2-1),i/2+.015);s.grime.push(Xt(_,nt(c,h-1),y,r,nt(1.5,3.5),nt(1.5,4),1))}let R=o.ground;if(R==="wide"){let[A,_]=en(e,t,r,0,i/2+.02),y=mn(s0);s.shops.push({x:A,z:_,ry:r,w:Math.min(n-.8,6.4),type:y});let E=Math.min(n-1,nt(3.6,6.5)),[P,D]=en(e,t,r,nt(-(n-E)/2,(n-E)/2),i/2+.13);if(Uh(s,P,c-.78,D,E,1.15,r,a0(y)),En(.6)){let[H,F]=en(e,t,r,0,i/2+.12);s.awnings.push(Xt(H,c-1.75,F,r,Math.max(.45,(n-1.4)/4.2),1,1))}}else if(R==="double"&&n>9){let A=n/2;for(let _ of[-1,1]){let[y,E]=en(e,t,r,_*A/2,i/2+.02),P=mn(s0);s.shops.push({x:y,z:E,ry:r,w:Math.min(A-.9,6.4),type:P});let D=Math.min(A-.8,nt(2.8,4.6)),[H,F]=en(e,t,r,_*A/2,i/2+.13);if(Uh(s,H,c-.78,F,D,1,r,a0(P)),En(.5)){let[U,B]=en(e,t,r,_*A/2,i/2+.12);s.awnings.push(Xt(U,c-1.75,B,r,Math.max(.4,(A-1.6)/4.2),1,1))}}}else{let[A,_]=en(e,t,r,nt(-n/4,n/4),i/2+.08);s.doors.push(Xt(A,c/2-.55,_,r,1.35,c-1.6,1));let[y,E]=en(e,t,r,0,i/2+.12);Uh(s,y,c-.75,E,Math.min(n-1.2,3.2),.8,r,Math.random()*$c|0)}}function Qc(s,e,t=[]){let n=new Fh,i=4.5;if(e&&e.single)Hh(n,0,0,12,10,0,{floors:5,color:14206632,window:"std",balcony:"concrete",texIdx:0,ground:"wide",grime:!0});else for(let O of e){if(O.service)continue;let z=O.x0+i,X=O.x1-i,de=O.z0+i,ye=O.z1-i,_e=X-z,Ce=ye-de;if(_e<8||Ce<8)continue;let J=(z+X)/2,ce=(de+ye)/2,Ie=Math.hypot(J,ce-30)<260,De=ce<-180,q=mn(De?["white","cool","cream","pink"]:Ie?["warm","terracotta","cream","grey"]:["warm","terracotta","pink","olive","cream"]),he=jc[q],ve=[{ry:0,len:_e,ax:"x",x:J,z:ye,dir:1},{ry:Math.PI,len:_e,ax:"x",x:J,z:de,dir:-1},{ry:Math.PI/2,len:Ce,ax:"z",x:X,z:ce,dir:1},{ry:-Math.PI/2,len:Ce,ax:"z",x:z,z:ce,dir:-1}];for(let K of ve){let C=0;for(;C<K.len-4;){let ae=Math.min(nt(8.5,17),K.len-C);if(ae<6)break;let me=Math.min(nt(11,18),(K.ax==="x"?Ce:_e)/2-1),fe=Math.random(),be;Ie?be=fe<.22?nt(9,14)|0:fe<.6?nt(4,8)|0:nt(2,4)|0:De?be=fe<.25?nt(7,12)|0:fe<.65?nt(4,7)|0:nt(2,4)|0:be=fe<.15?nt(7,11)|0:fe<.55?nt(3,6)|0:nt(2,4)|0;let Le,Te;K.ax==="x"?(Le=K.x-K.len/2+C+ae/2,Te=K.z-K.dir*(me/2)):(Te=K.z-K.len/2+C+ae/2,Le=K.x-K.dir*(me/2));let Pe=En(.24);Hh(n,Le,Te,K.ax==="x"?ae:me,K.ax==="x"?me:ae,K.ry,{floors:Math.max(2,be),color:mn(Pe?jc.modern:he),window:Pe?"ribbon":mn(i0),balcony:Pe?"none":mn(r0),texIdx:n0(),ground:mn(S_),grime:En(Pe?.22:.55),style:Pe?"modern":"classic"}),C+=ae+nt(.1,1.1)}}if(_e>34&&Ce>30&&En(.85)){let K=nt(16,Math.min(30,_e-22)),C=nt(14,Math.min(26,Ce-22)),ae=J+nt(-(_e-K)/2+6,(_e-K)/2-6),me=ce+nt(-(Ce-C)/2+6,(Ce-C)/2-6),fe=En(.3);Hh(n,ae,me,K,C,0,{floors:Math.max(2,nt(3,8)|0),color:mn(fe?jc.modern:he),window:fe?"ribbon":mn(i0),balcony:fe?"none":mn(r0),texIdx:n0(),ground:"residential",grime:En(fe?.25:.6),style:fe?"modern":"classic"})}}let r=new ze;r.name="buildings";let o=new te(1,1,1),l=(t.length?t:[Gf()]).map(O=>{let z=new oe({map:O,roughness:.93,metalness:.02});return z.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        #ifdef USE_INSTANCING
          vec3 wsc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vMapUv = uv * vec2(max(1.0, max(wsc.x, wsc.z) / 3.2), max(1.0, wsc.y / 3.2));
        #endif`)},z}),c=l.map(()=>[]);n.bodies.forEach((O,z)=>c[(O.t||0)%l.length].push(O)),c.forEach((O,z)=>{if(!O.length)return;let X=new Et(o,l[z],O.length);X.count=O.length,X.castShadow=!0,X.receiveShadow=!0,O.forEach((de,ye)=>{X.setMatrixAt(ye,de.m),X.setColorAt(ye,de.c)}),X.instanceMatrix.needsUpdate=!0,r.add(X)});for(let[O,z]of[[n.bands,{rough:.92,cast:!1}],[n.surrounds,{rough:.9,cast:!1}]]){if(!O.length)continue;let X=new oe({roughness:z.rough,metalness:.02}),de=new Et(new Ke(1,1),X,O.length);de.castShadow=z.cast,de.receiveShadow=!0,O.forEach((ye,_e)=>{de.setMatrixAt(_e,ye.m),de.setColorAt(_e,ye.c)}),de.instanceMatrix.needsUpdate=!0,r.add(de)}let u=new Ke(1,1),h={std:Wf(),small:qf(),wide:Lh(),shutter:Yf(),mash:Zf(),ribbon:Lh()},f=[{em:0,base:0,tint:16777215},{em:16756832,base:.55,tint:16180943},{em:16763e3,base:1.55,tint:16773852},{em:12571903,base:1.25,tint:15266047}],p=[],m=[];for(let O of Object.keys(h)){let z=n.windows[O];if(!z.length)continue;let X=[[],[],[],[]];for(let de of z){let ye=Math.random(),_e=ye<.36?0:ye<.63?1:ye<.9?2:3;X[_e].push(de)}X.forEach((de,ye)=>{if(!de.length)return;let _e=f[ye],Ce=new oe({map:h[O],roughness:.4,metalness:.12});Ce.emissive=new Ae(_e.em),Ce.emissiveMap=h[O],Ce.emissiveIntensity=0,Ce.color=new Ae(_e.tint),p.push({mat:Ce,base:_e.base});let J=new Et(u,Ce,de.length);de.forEach((ce,Re)=>J.setMatrixAt(Re,ce)),J.instanceMatrix.needsUpdate=!0,r.add(J)})}let g=O=>{let z=[];if(O==="concrete"){let X=new te(2.4,.16,1.05);X.translate(0,-.05,0),z.push(X);let de=new te(2.4,.62,.1);de.translate(0,.31,.48),z.push(de);let ye=new te(2.44,.06,.14);ye.translate(0,.65,.48),z.push(ye);let _e=new te(.1,.62,1.05);_e.translate(-1.15,.31,0),z.push(_e);let Ce=new te(.1,.62,1.05);Ce.translate(1.15,.31,0),z.push(Ce)}else if(O==="iron"){let X=new te(2.4,.14,1);X.translate(0,-.05,0),z.push(X);let de=new Ke(2.4,.95);de.translate(0,.52,.5),z.push(de);let ye=new Ke(1,.95);ye.rotateY(Math.PI/2),ye.translate(-1.2,.52,0),z.push(ye);let _e=new Ke(1,.95);_e.rotateY(Math.PI/2),_e.translate(1.2,.52,0),z.push(_e)}else if(O==="enclosed"){let X=new te(2.4,.14,1.15);z.push(X);let de=new te(2.3,1.5,.06);de.translate(0,.85,.55),z.push(de);let ye=new te(.06,1.5,1.1);ye.translate(-1.12,.85,0),z.push(ye);let _e=new te(.06,1.5,1.1);_e.translate(1.12,.85,0),z.push(_e);let Ce=new te(2.5,.1,1.2);Ce.translate(0,1.6,0),z.push(Ce)}else{let X=new te(2,.85,.05);X.translate(0,.42,0),z.push(X);let de=new te(2.1,.06,.07);de.translate(0,.86,0),z.push(de)}return st(z,!1)},x={concrete:new oe({color:14605008,roughness:.88}),iron:new oe({map:jf(),alphaTest:.45,side:St,color:12830926,roughness:.62,metalness:.08}),enclosed:new oe({color:10466496,roughness:.18,metalness:.35,transparent:!0,opacity:.55}),french:new oe({color:9146774,roughness:.62,metalness:.08})};for(let O of Object.keys(n.balconies)){let z=n.balconies[O];if(!z.length)continue;let X=new Et(g(O),x[O],z.length);X.castShadow=O!=="enclosed",X.userData.lod="detail",z.forEach((de,ye)=>X.setMatrixAt(ye,de)),X.instanceMatrix.needsUpdate=!0,r.add(X)}let d=[new te(.78,.56,.44)],v=new te(.66,.44,.02);v.translate(0,0,.23),d.push(v);let M=new Et(st(d,!1),new oe({color:14605266,roughness:.7,metalness:.1}),Math.max(1,n.acs.length));M.count=n.acs.length,M.userData.lod="detail",n.acs.forEach((O,z)=>M.setMatrixAt(z,O)),M.instanceMatrix.needsUpdate=!0,r.add(M);let b=new Et(new qe(.55,.55,1.25,10),new oe({color:2830131,roughness:.75}),Math.max(1,n.tanks.length));b.count=n.tanks.length,b.userData.lod="detail",b.castShadow=!0,n.tanks.forEach((O,z)=>b.setMatrixAt(z,O)),b.instanceMatrix.needsUpdate=!0,r.add(b);let T=[],S=new yt(.42,10,6,0,Math.PI*2,0,Math.PI/2.6);S.rotateX(Math.PI/2.6),T.push(S);let R=new qe(.03,.03,.7,4);R.translate(0,-.35,0),T.push(R);let A=new Et(st(T,!1),new oe({color:14210508,roughness:.7,metalness:.2}),Math.max(1,n.dishes.length));A.count=n.dishes.length,A.userData.lod="detail",n.dishes.forEach((O,z)=>A.setMatrixAt(z,O)),A.instanceMatrix.needsUpdate=!0,r.add(A);let _=new Et(new qe(.03,.03,4.4,4),new oe({color:4868682,roughness:.6}),Math.max(1,n.antennas.length));_.count=n.antennas.length,_.userData.lod="detail",n.antennas.forEach((O,z)=>_.setMatrixAt(z,O)),_.instanceMatrix.needsUpdate=!0,r.add(_);let y=new Et(new Ke(1,1),new oe({roughness:.9,side:St}),Math.max(1,n.clothes.length));y.count=n.clothes.length,y.userData.lod="detail";let E=[12080703,4612492,14209732,6127459,13217898,9072540,7314080];n.clothes.forEach((O,z)=>{y.setMatrixAt(z,O),y.setColorAt(z,new Ae(mn(E)))}),y.instanceMatrix.needsUpdate=!0,r.add(y);let P=new Et(new te(1,1,.18),new oe({color:3820117,roughness:.6,metalness:.25}),Math.max(1,n.doors.length));P.count=n.doors.length,P.userData.lod="detail",n.doors.forEach((O,z)=>P.setMatrixAt(z,O)),P.instanceMatrix.needsUpdate=!0,r.add(P);let D=[],H=new te(4.2,.07,1.5);H.rotateX(.34),H.translate(0,0,.72),D.push(H);let F=new te(4.2,.3,.06);F.translate(0,-.32,1.42),D.push(F);let U=st(D,!1),B=new Et(U,new oe({roughness:.9}),Math.max(1,n.awnings.length));B.count=n.awnings.length,B.userData.lod="detail";let k=[10305587,3498058,3102064,10119722,6965872,10508851];if(n.awnings.forEach((O,z)=>{B.setMatrixAt(z,O),B.setColorAt(z,new Ae(mn(k)))}),B.instanceMatrix.needsUpdate=!0,B.castShadow=!0,r.add(B),n.grime.length){let O=new Et(new Ke(1,1),new ut({map:Kf(),transparent:!0,opacity:.55,depthWrite:!1,color:6971218}),n.grime.length);O.userData.lod="detail",n.grime.forEach((z,X)=>O.setMatrixAt(X,z)),O.instanceMatrix.needsUpdate=!0,r.add(O)}if(n.signGeos.length){let O=st(n.signGeos,!1),z=new oe({map:vr(),roughness:.55,metalness:.05,emissiveMap:vr(),emissive:16777215,emissiveIntensity:0});m.push(z);let X=new ne(O,z);r.add(X)}return r.userData.windowMats=p,r.userData.signMats=m,t0(s,n.shops),s.add(r),{group:r,colliders:n.colliders,counts:{bodies:n.bodies.length,windows:Object.values(n.windows).reduce((O,z)=>O+z.length,0),balconies:Object.values(n.balconies).reduce((O,z)=>O+z.length,0),acs:n.acs.length,signs:n.signGeos.length,grime:n.grime.length}}}function _t(s,e){return s+Math.random()*(e-s)}function T_(s){return s[Math.random()*s.length|0]}var d0=new Nt,f0=new xt,p0=new N,m0=new N(1,1,1);function tn(s,e,t,n=0,i=1){return d0.set(0,n,0),f0.setFromEuler(d0),p0.set(s,e,t),m0.set(i,i,i),new ke().compose(p0,f0,m0)}function qn(s,e,t,n={}){let i=new Et(s,e,Math.max(1,t.length));return i.count=t.length,t.forEach((r,o)=>i.setMatrixAt(o,r)),i.instanceMatrix.needsUpdate=!0,i.castShadow=n.cast??!0,i.receiveShadow=!1,i}function w_(){let s=[],e=new qe(.09,.13,7.2,6);e.translate(0,3.6,0),s.push(e);let t=new qe(.07,.07,1.9,5);t.rotateZ(Math.PI/2),t.translate(.95,7.1,0),s.push(t);let n=new te(.75,.16,.34);return n.translate(1.85,7,0),s.push(n),st(s,!1)}function R_(){let s=[];for(let l=0;l<9;l++){let c=.31-l*.021,u=.31-(l+1)*.021,h=new qe(Math.max(.11,u),c,1,9);h.translate(Math.sin(l*.42)*.11,1*.5+l*1,Math.cos(l*.42)*.05),s.push(h)}let n=new qe(.31,.46,.85,10);n.translate(0,.42,0),s.push(n);let i=9;for(let l=1;l<20;l++){let c=l*(i/20),u=.31-c/i*.19,h=new qe(u+.035,u+.045,.055,10);h.translate(Math.sin(c/1*.42)*.11,c,Math.cos(c/1*.42)*.05),s.push(h)}let r=[],o=18;for(let l=0;l<o;l++){let c=l/o*Math.PI*2+_t(-.12,.12),u=2.2+Math.random()*.7,h=new Ke(u,.46,9,2),f=h.attributes.position,p=1.1+Math.random()*1.5,m=_t(-.3,.3);for(let g=0;g<f.count;g++){let x=(f.getX(g)+u/2)/u;f.setY(g,f.getY(g)-x*x*p),f.setZ(g,Math.sin(x*Math.PI)*.1+x*m+Math.abs(f.getY(g))*.85)}h.computeVertexNormals(),h.translate(u/2,0,0),h.rotateZ(.42-Math.random()*1.5),h.rotateY(c),h.translate(Math.sin(9*.42)*.11,i+.1,Math.cos(9*.42)*.05),r.push(h)}for(let l=0;l<11;l++){let c=l/11*Math.PI*2+.3+_t(-.15,.15),u=1.4+Math.random()*.6,h=new Ke(u,.42,7,2),f=h.attributes.position;for(let p=0;p<f.count;p++){let m=(f.getX(p)+u/2)/u;f.setY(p,f.getY(p)-m*m*(1.8+Math.random()*.7)),f.setZ(p,Math.sin(m*Math.PI)*.1+Math.abs(f.getY(p))*.85)}h.computeVertexNormals(),h.translate(u/2,0,0),h.rotateZ(-.5-Math.random()*.7),h.rotateY(c),h.translate(Math.sin(9*.42)*.11,i-.15,Math.cos(9*.42)*.05),r.push(h)}let a=[];for(let l=0;l<5;l++){let c=new yt(.14,6,5);c.translate(Math.sin(l*1.3)*.22,i-.05,Math.cos(l*1.3)*.22),a.push(c)}return{trunk:st(s,!1),fronds:st(r,!1),nuts:st(a,!1),top:i}}function A_(){let s=[],e=new qe(.46,.52,.22,12);e.translate(0,.11,0),s.push(e);let t=new te(.66,.3,.66);t.translate(0,.15,0),s.push(t);let n=new qe(.11,.16,5.6,8);n.translate(0,2.8,0),s.push(n);let i=new te(.42,1.15,.34);i.translate(0,5,.2),s.push(i);let r=new qe(.06,.06,3.2,5);r.rotateX(Math.PI/2),r.translate(0,5.5,1.6),s.push(r);let o=new te(.34,1,.42);return o.translate(0,5,3.1),s.push(o),st(s,!1)}function C_(){let s=[],e=new te(2.4,2.5,2);e.translate(0,1.25,0),s.push(e);let t=new te(2.9,.16,2.5);t.translate(0,2.6,0),s.push(t);let n=new te(2.4,.1,.5);return n.translate(0,1.15,1.05),s.push(n),st(s,!1)}function I_(s){let e=[],t=new te(s,.07,.07);t.translate(0,1,0),e.push(t);let n=new te(s,.06,.06);n.translate(0,.62,0),e.push(n);for(let i=-s/2;i<=s/2;i+=2.2){let r=new te(.09,1.1,.09);r.translate(i,.55,0),e.push(r)}return st(e,!1)}function P_(s){let e=[];for(let[n,i,r]of s){let a=null;for(let l=0;l<=9;l++){let c=l/9,u=n[0]+(i[0]-n[0])*c,h=n[2]+(i[2]-n[2])*c,f=n[1]+(i[1]-n[1])*c-Math.sin(c*Math.PI)*r,p=[u,f,h];a&&e.push(a[0],a[1],a[2],p[0],p[1],p[2]),a=p}}let t=new Ut;return t.setAttribute("position",new Mt(e,3)),t}function x0(s,e,t){let n=new ze;n.name="props";let i=We,r=new oe({color:7041914,roughness:.6,metalness:.1}),o=new oe({map:Jf(),color:13154202,roughness:.95}),a=new oe({map:$f(),alphaTest:.45,side:St,roughness:.85}),l=new oe({color:3107691,roughness:.85}),c=[];for(let q of i.aveX)for(let he=i.stZ[0];he<i.stZ[i.stZ.length-1];he+=34)On(q,he,8)||(c.push(tn(q-i.aveW/2+1,0,he,Math.PI/2)),c.push(tn(q+i.aveW/2-1,0,he+17,-Math.PI/2)));for(let q of i.stZ)for(let he=i.aveX[0];he<i.aveX[i.aveX.length-1];he+=38)On(he,q,8)||c.push(tn(he,0,q-Ht(q)/2+1,Math.PI));n.add(qn(w_(),r,c));let u=new te(.78,.18,.36);u.translate(1.85,6.98,0);let h=new ut({color:3814442}),f=new Et(u,h,c.length);c.forEach((q,he)=>f.setMatrixAt(he,q)),f.instanceMatrix.needsUpdate=!0,n.add(f);let p=new ki(9.5,18);p.rotateX(-Math.PI/2);let m=new ut({map:Dh(),color:16773334,transparent:!0,opacity:0,blending:Wi,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),g=new Et(p,m,c.length),x=new ke().makeTranslation(1.85,.11,0);c.forEach((q,he)=>g.setMatrixAt(he,new ke().multiplyMatrices(q,x))),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,g.renderOrder=3,n.add(g);let d=[],v=new Ke(3.8,3.8);v.rotateX(-Math.PI/2),v.translate(1.85,6.94,0),d.push(v);let M=new Ke(3.4,3.4);M.rotateY(Math.PI/2),M.translate(1.85,6.9,0),d.push(M);let b=new ut({map:Dh(),color:16766880,transparent:!0,opacity:0,blending:Wi,depthWrite:!1,fog:!1,toneMapped:!1}),T=new Et(st(d,!1),b,c.length);c.forEach((q,he)=>T.setMatrixAt(he,q)),T.instanceMatrix.needsUpdate=!0,T.frustumCulled=!1,T.renderOrder=4,n.add(T),n.userData.lampMat=h,n.userData.poolMat=m,n.userData.glowMat=b,n.userData.lampPositions=c.map(q=>new N(1.85,.11,0).applyMatrix4(q));let S=[];for(let q of i.aveX)for(let he=0;he<i.stZ.length-1;he++){let ve=i.stZ[he]+Ht(i.stZ[he])/2+8,K=i.stZ[he+1]-Ht(i.stZ[he+1])/2-8;for(let C=ve;C<K;C+=16)S.push(tn(q,.28,C,_t(0,6.28),_t(.85,1.15)))}for(let q=i.aveX[0]-40;q<i.aveX[i.aveX.length-1]+40;q+=13)S.push(tn(q,.2,i.cornicheZ-i.cornicheW/2-5.5,_t(0,6.28),_t(.95,1.25)));let R=R_();n.add(qn(R.trunk,o,S)),n.add(qn(R.fronds,a,S)),n.add(qn(R.nuts,new oe({color:7035434,roughness:.9}),S,{cast:!1}));let A=[];for(let q of t){let he=q.w/2+.75,ve=q.d/2+.75;A.push(tn(q.x-he,0,q.z-ve,Math.PI*.5)),A.push(tn(q.x+he,0,q.z+ve,-Math.PI*.5)),A.push(tn(q.x+he,0,q.z-ve,Math.PI)),A.push(tn(q.x-he,0,q.z+ve,0))}n.add(qn(A_(),r,A));{let q=(ie,Me,Ee)=>t.some(pe=>Math.abs(pe.x-ie)<pe.w/2+Ee&&Math.abs(pe.z-Me)<pe.d/2+Ee),he=[],ve=new bn(.5,.055,6,22);ve.rotateX(-Math.PI/2),ve.translate(0,.05,0),he.push(ve);let K=new qe(.465,.465,.07,22);K.translate(0,.038,0),he.push(K);for(let ie=-1;ie<=1;ie++){let Me=new te(.8,.022,.055);Me.translate(0,.072,ie*.17),he.push(Me)}let C=st(he,!1),ae=new oe({color:4540748,roughness:.78,metalness:.14}),me=[];for(let ie of i.aveX)for(let Me=-300;Me<=300;Me+=21){let Ee=ie+(Math.random()<.5?-1:1)*_t(3.2,5.6);q(Ee,Me,3)||me.push(tn(Ee,.035,Me,_t(0,6.28)))}for(let ie of i.stZ)for(let Me=-300;Me<=300;Me+=25){let Ee=ie+(Math.random()<.5?-1:1)*_t(2.4,3.6);q(Me,Ee,3)||me.push(tn(Me,.035,Ee,_t(0,6.28)))}n.add(qn(C,ae,me));let fe=new ki(.68,18);fe.rotateX(-Math.PI/2);let be=new oe({color:4934214,roughness:.98,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Le=me.map(ie=>{let Me=ie.clone();return Me.elements[13]=.012,Me});n.add(qn(fe,be,Le,!1));let Te=[],Pe=new bn(.4,.045,6,18);Pe.rotateX(-Math.PI/2),Pe.translate(0,.045,0),Te.push(Pe);let L=new qe(.37,.37,.06,18);L.translate(0,.032,0),Te.push(L);for(let ie=-1;ie<=1;ie++)Te.push(new te(.62,.018,.05).translate(0,.064,ie*.14));let w=st(Te,!1),Y=new oe({color:5593436,roughness:.7,metalness:.25}),V=[];for(let ie of i.aveX)for(let Me=-300;Me<=300;Me+=17){if(q(ie,Me,4))continue;let Ee=Math.random()<.5?-1:1;V.push(tn(ie+Ee*(i.aveW/2-.45),.01,Me,0))}for(let ie of i.stZ)for(let Me=-300;Me<=300;Me+=19){if(q(Me,ie,4))continue;let Ee=Math.random()<.5?-1:1;V.push(tn(Me,.01,ie+Ee*(Ht(ie)/2-.45),Math.PI/2))}n.add(qn(w,Y,V));let ee=new qe(.46,.46,.02,16),W=new oe({color:1316634,roughness:1}),xe=new qe(.46,.46,.07,16);for(let ie=0;ie<8&&ie<me.length;ie++){let Me=me[Math.random()*me.length|0],Ee=new N().setFromMatrixPosition(Me),pe=new ne(ee,W);pe.position.set(Ee.x,.02,Ee.z),n.add(pe);let Se=new ne(xe,ae);Se.position.set(Ee.x+1.05,.05,Ee.z+.25),Se.rotation.z=.06,Se.castShadow=!0,n.add(Se)}}let _=[];for(let q of e){if(Math.random()>.5)continue;let he=Math.random()*4|0,ve,K,C;he===0?(ve=_t(q.x0+6,q.x1-6),K=q.z0+1.6,C=Math.PI):he===1?(ve=_t(q.x0+6,q.x1-6),K=q.z1-1.6,C=0):he===2?(ve=q.x0+1.6,K=_t(q.z0+6,q.z1-6),C=-Math.PI/2):(ve=q.x1-1.6,K=_t(q.z0+6,q.z1-6),C=Math.PI/2),_.push(tn(ve,i.curbH,K,C))}let y=qn(C_(),l,_);n.add(y);let E=new oe({color:13620955,roughness:.45,metalness:.12}),P=i.aveX[i.aveX.length-1]-i.aveX[0]+160,D=new ne(I_(P),E);D.position.set((i.aveX[0]+i.aveX[i.aveX.length-1])/2,i.curbH,i.cornicheZ-i.cornicheW/2-12.3),n.add(D);let H=[],F=new qe(.19,.17,.5,10);F.translate(0,.25,0),H.push(F);let U=new qe(.21,.21,.05,10);U.translate(0,.52,0),H.push(U);let B=[];for(let q of e){let he=1+(Math.random()*3|0);for(let ve=0;ve<he;ve++){let K=Math.random()*4|0,C,ae;K===0?(C=_t(q.x0+4,q.x1-4),ae=q.z0+2.4):K===1?(C=_t(q.x0+4,q.x1-4),ae=q.z1-2.4):K===2?(C=q.x0+2.4,ae=_t(q.z0+4,q.z1-4)):(C=q.x1-2.4,ae=_t(q.z0+4,q.z1-4)),B.push(tn(C,i.curbH,ae,_t(0,6.28)))}}n.add(qn(st(H,!1),new oe({color:3955782,roughness:.85}),B));let k=[],O=[];for(let q of e){if(Math.random()<.45)continue;let he=Math.random()*4|0,ve=_t(.2,.8),K,C;he===0?(K=q.x0+(q.x1-q.x0)*ve,C=q.z0+2.9):he===1?(K=q.x0+(q.x1-q.x0)*ve,C=q.z1-2.9):he===2?(K=q.x0+2.9,C=q.z0+(q.z1-q.z0)*ve):(K=q.x1-2.9,C=q.z0+(q.z1-q.z0)*ve);for(let ae=0;ae<3;ae++)k.push(tn(K+_t(-.7,.7),i.curbH+.22+(ae===2?.44:0),C+_t(-.7,.7),_t(0,6.28))),O.push(T_([11569738,10122304,13215850,9071162,7176026]))}let z=new Et(new te(.62,.44,.5),new oe({roughness:.9}),Math.max(1,k.length));z.count=k.length,z.castShadow=!0,k.forEach((q,he)=>{z.setMatrixAt(he,q),z.setColorAt(he,new Ae(O[he]))}),z.instanceMatrix.needsUpdate=!0,n.add(z);let X=[];for(let q of i.aveX)for(let he=i.stZ[0]+20;he<i.stZ[i.stZ.length-1];he+=_t(22,46)){if(On(q,he,10))continue;let ve=_t(7.5,11.5);X.push([[q-i.aveW/2-1.5,ve,he],[q+i.aveW/2+1.5,ve-_t(0,1.2),he],_t(1.2,2.6)]),X.push([[q-i.aveW/2-1.5,ve-.5,he+1.2],[q+i.aveW/2+1.5,ve-.7,he+1.2],_t(1.4,2.8)])}for(let q of i.stZ)for(let he=i.aveX[0]+20;he<i.aveX[i.aveX.length-1];he+=_t(26,50)){if(On(he,q,10))continue;let ve=_t(7.5,11);X.push([[he,ve,q-Ht(q)/2-1.5],[he,ve-_t(0,1),q+Ht(q)/2+1.5],_t(1.2,2.6)])}let de=new ms(P_(X),new zi({color:2367775,transparent:!0,opacity:.85}));n.add(de);{let q=(()=>{let C=[],ae=new qe(.1,.14,11.8,6);ae.translate(0,5.9,0),C.push(ae);let me=new te(1.5,.1,.1);me.translate(0,11.4,0),C.push(me);let fe=new te(1.1,.08,.08);return fe.translate(0,10.8,0),C.push(fe),st(C,!1)})(),he=new Set,ve=[];for(let[C,ae]of X)for(let me of[C,ae]){let fe=Math.round(me[0]/3)+":"+Math.round(me[2]/3);he.has(fe)||(he.add(fe),ve.push(tn(me[0],i.curbH,me[2],0)))}let K=new oe({color:7170659,roughness:.85});n.add(qn(q,K,ve))}let ye=[],_e=new qe(.055,.055,3.1,6);_e.translate(0,1.55,0),ye.push(_e);let Ce=new te(1.5,.34,.05);Ce.translate(0,2.95,0),ye.push(Ce);let J=new te(.05,.34,1.5);J.translate(0,2.55,0),ye.push(J);let ce=[];for(let q of t)ce.push(tn(q.x+q.w/2+3.4,i.curbH,q.z+q.d/2+3.4,_t(-.2,.2)));n.add(qn(st(ye,!1),new oe({color:2051962,roughness:.6}),ce));let Re=[],Ie=[],De=[];for(let q of i.aveX)for(let he=i.stZ[0]+26;he<i.stZ[i.stZ.length-1]-10;he+=_t(48,78)){if(On(q,he,20))continue;let ve=Math.random()<.5?-1:1;Ie.push(tn(q+ve*(i.aveW/2+2.6),i.curbH,he,ve>0?-Math.PI/2:Math.PI/2)),De.push(Math.random()*$c|0)}if(Ie.length){let K=new qe(.07,.07,2.2,6);K.translate(0,2.2/2,0),Re.push(K.clone().translate(-3.4/2+.3,0,0)),Re.push(K.clone().translate(3.4/2-.3,0,0));let C=new te(3.4,2.1,.14);C.translate(0,2.2+2.1/2,0),Re.push(C);let ae=new te(3.4+.12,2.1+.12,.06);ae.translate(0,2.2+2.1/2,-.09),Re.push(ae);let me=st(Re,!1),fe=new oe({map:vr(),emissiveMap:vr(),emissive:16777215,emissiveIntensity:0,roughness:.6,metalness:.05,side:St}),be=new oe({color:3093560,roughness:.7,metalness:.25}),Le=new Et(me,be,Ie.length);Ie.forEach((L,w)=>Le.setMatrixAt(w,L)),Le.instanceMatrix.needsUpdate=!0,n.add(Le);let Te=[];Ie.forEach((L,w)=>{let Y=new Ke(3.16,1.86),[V,ee,W,xe]=Kc(De[w]),ie=Y.attributes.uv;ie.setXY(0,W,xe),ie.setXY(1,V,xe),ie.setXY(2,W,ee),ie.setXY(3,V,ee),Y.translate(0,2.2+2.1/2,.08),Y.applyMatrix4(L),Te.push(Y)});let Pe=new ne(st(Te,!1),fe);n.add(Pe),n.userData.boardMat=fe}return s.add(n),n}function y0(s,e,t){let r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.strokeStyle=t,o.lineWidth=7,o.strokeRect(9,9,494,110),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.direction="rtl";let a=72;for(o.font=`700 ${a}px Cairo, sans-serif`;o.measureText(s).width>468&&a>24;)a-=3,o.font=`700 ${a}px Cairo, sans-serif`;o.fillText(s,512/2,128/2+3);let l=new dt(r);return l.colorSpace=$e,l.anisotropy=8,l}var No=(s,e=.92)=>new oe({color:s,roughness:e,metalness:.02});function Ge(s,e,t,n,i,r,o,a,l){let c=new ne(new te(e,t,n),a.isMaterial?a:No(a,l));return c.position.set(i,r,o),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function Ci(s,e,t,n,i,r,o,a,l=12){let c=new ne(new qe(e,t,n,l),No(a,.85));return c.position.set(i,r,o),c.castShadow=!0,s.add(c),c}function Sr(s,e,t,n,i,r,o,a,l){let c=y0(e,a,l),u=new ne(new Ke(r,o),new oe({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.18,roughness:.7}));return u.position.set(t,n,i),s.add(u),u}function L_(s){Ge(s,18.6,.6,13.6,0,.3,0,14603453),Ge(s,8,.25,1.4,0,.72,7,15130057),Ge(s,6,.25,1,0,.95,7.3,15525074),Ge(s,16,7,11,0,3.5,0,15327695),Ge(s,16.4,.5,11.4,0,7.1,0,14603453);for(let n of[3.2,5.3])for(let i of[-5.2,-2.6,2.6,5.2])Ge(s,1.15,1.9,.22,i,n,5.55,2902591,.5);for(let n of[-4.4,0,4.4])Ge(s,1.1,1.8,.22,n,3.4,-5.55,2902591,.5);for(let n of[-2.6,.6,3.4])Ge(s,.22,1.8,1.1,8.05,3.4,n,2902591,.5),Ge(s,.22,1.8,1.1,-8.05,3.4,n,2902591,.5);Ci(s,4.55,4.55,.9,0,7.7,0,14866626);let e=new ne(new yt(3.95,18,10,0,Math.PI*2,0,Math.PI/2),No(3051373,.7));e.position.set(0,8.1,0),e.scale.y=.88,e.castShadow=!0,s.add(e),Ci(s,.16,.16,1.3,0,12,0,13214247),Ci(s,1.5,1.75,1.1,-11.2,.55,4.2,14603453),Ci(s,1.15,1.3,18,-11.2,9,4.2,15327695),Ci(s,1.8,1.8,.35,-11.2,14.1,4.2,14603453),Ci(s,1.35,1.35,.3,-11.2,18.1,4.2,14603453);let t=new ne(new yt(1.35,12,8,0,Math.PI*2,0,Math.PI/2),No(3051373,.7));t.position.set(-11.2,18.2,4.2),t.castShadow=!0,s.add(t),Ci(s,.12,.12,1.3,-11.2,20.2,4.2,13214247);for(let n of[8.6,11.2])Ge(s,.9,.25,.22,-10.4,n,4.2,2902591,.5);return Ge(s,5,5.2,.3,0,2.6,5.45,14866626),Ge(s,4.2,4.6,.4,0,2.3,5.6,3956562),Ge(s,1.5,3.2,.35,6.6,1.6,5.5,3103306,.6),Ge(s,5.2,.35,.6,0,4.85,5.6,14603453),Sr(s,"\u0645\u0633\u062C\u062F \u0627\u0644\u0646\u0648\u0631",0,6.05,5.75,7.4,1.85,"#123f30","#eaf3e8"),{label:"\u0645\u0633\u062C\u062F",x:7.6,z:3.8}}function D_(s){return Ge(s,12,8,10,0,4,0,15987178),Ge(s,12.4,.5,10.4,0,8.2,0,14999764),Ge(s,3.4,15,3.4,-4.2,7.5,-2.2,15987178),Ge(s,3.8,.4,3.8,-4.2,15.1,-2.2,14999764),Ge(s,.28,2.4,.28,-4.2,16.4,-2.2,14271098),Ge(s,1.3,.28,.28,-4.2,17.2,-2.2,14271098),Ge(s,3,3.6,.4,1.6,1.8,5,5978666),Sr(s,"\u0643\u0646\u064A\u0633\u0629 \u0645\u0627\u0631 \u062C\u0631\u062C\u0633",1.6,6.2,5.06,8.2,1.9,"#2a3550","#f4f2e6"),{label:"\u0643\u0646\u064A\u0633\u0629",x:-4.2,z:-2.2}}function N_(s){Ge(s,20,11,12,0,5.5,0,16119800),Ge(s,20.4,.6,12.4,0,11.2,0,15133162),Ge(s,3.4,1,.35,0,8.4,6.1,14169130,.6),Ge(s,1,3.4,.35,0,8.4,6.1,14169130,.6),Ge(s,8,.35,3.2,0,3.4,7.2,14673126),Ge(s,.4,3.4,.4,-3.6,1.7,8.4,13620953),Ge(s,.4,3.4,.4,3.6,1.7,8.4,13620953),Sr(s,"\u0645\u0633\u062A\u0634\u0641\u0649 \u0627\u0644\u0623\u0645\u0644",0,5.6,6.06,9.5,2,"#8f1f1f","#ffffff"),Ge(s,4.6,2.2,2.1,-5.2,1.1,8.6,16250871),Ge(s,4.6,.35,2.14,-5.2,1.35,8.6,14169130,.6),Ge(s,1.6,.9,2.12,-3.6,2,8.6,2832965);for(let[e,t]of[[-6.6,9.5],[-3.8,9.5]]){let n=new ne(new qe(.45,.45,.3,10),No(1776415,.8));n.rotation.z=Math.PI/2,n.position.set(e,.45,t),s.add(n)}return{label:"\u0645\u0633\u062A\u0634\u0641\u0649",x:0,z:0}}function U_(s){Ge(s,22,9,12,0,4.5,0,15194557),Ge(s,22.4,.5,12.4,0,9.2,0,14207400);for(let e=-4;e<=4;e++)Ge(s,1.9,1.5,.25,e*2.2,6.4,6.05,2899274,.5),Ge(s,1.9,1.5,.25,e*2.2,3.4,6.05,2899274,.5);return Ge(s,1,3.6,1,-5.4,1.8,8.6,14207400),Ge(s,1,3.6,1,5.4,1.8,8.6,14207400),Ge(s,11.6,1.9,.5,0,4.3,8.6,2054790),Sr(s,"\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0646\u064A\u0644",0,4.3,8.88,9.4,1.6,"#1f5a86","#ffffff"),Ci(s,.1,.1,9,8.4,4.5,8.2,12567752),Ge(s,2,.42,.06,9.4,8.4,8.2,13504806,.8),Ge(s,2,.42,.06,9.4,7.98,8.2,16777215,.8),Ge(s,2,.42,.06,9.4,7.56,8.2,1118481,.8),{label:"\u0645\u062F\u0631\u0633\u0629",x:8.4,z:8.2}}function H_(s){return Ge(s,16,9,11,0,4.5,0,14673902),Ge(s,16.4,.5,11.4,0,9.2,0,13490401),Ge(s,16.2,1.6,.3,0,8.1,5.56,1915484,.7),Sr(s,"\u0642\u0633\u0645 \u0634\u0631\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",0,5.4,5.62,9.8,2,"#16294a","#e8eef7"),Ge(s,3.4,.5,1,0,9.6,0,2240572),Ge(s,1.4,.42,.9,-1,9.9,0,2060240,.5),Ge(s,1.4,.42,.9,1,9.9,0,14169130,.5),Ge(s,6,.9,.3,0,.9,7.4,15790320,.7),Ge(s,6,.35,.32,0,1.2,7.4,2060240,.6),{label:"\u0634\u0631\u0637\u0629",x:0,z:0}}function F_(s){Ge(s,26,.16,20,0,.08,0,10462891,.95),Ge(s,18,.7,9,0,5.4,0,15922421),Ge(s,18.4,.35,9.4,0,5,0,14147041);for(let[n,i]of[[-7,-3.4],[7,-3.4],[-7,3.4],[7,3.4]])Ge(s,.55,5.2,.55,n,2.6,i,14147041);for(let n of[-3.2,3.2])Ge(s,1.1,2,.7,n,1,0,16251129,.7),Ge(s,.8,.55,.1,n,1.5,.36,2240572,.4),Ge(s,.22,.9,.22,n+.75,1.1,0,2240572,.6);Ge(s,6,3.2,5,10.5,1.6,-5.6,15790057),Ge(s,6.4,.3,5.4,10.5,3.35,-5.6,3107691),Ge(s,3.2,1.5,.15,10.5,1.9,-3.05,2899274,.45),Ci(s,.18,.18,7.5,-9.4,3.75,-6.6,12567752),Ge(s,5.2,2.4,.28,-9.4,8.2,-6.6,1195883),Sr(s,"\u0645\u062D\u0637\u0629 \u0628\u0646\u0632\u064A\u0646",-9.4,8.6,-6.45,4.6,1.2,"#123f6b","#ffffff");let e=y0("\u0669\u066B\u0667\u0665","#123f6b","#ffd166"),t=new ne(new Ke(3.2,.8),new oe({map:e,roughness:.7}));return t.position.set(-9.4,7.7,-6.45),s.add(t),{label:"\u0628\u0646\u0632\u064A\u0646",x:-9.4,z:-6.6}}var g0={mosque:L_,church:D_,hospital:N_,school:U_,police:H_,fuel:F_},Er=14275266,B_=5139258;function _0(s,e){let t=new ze;t.name="services";let n=[],i=new oe({color:B_,roughness:1}),r=new oe({color:Er,roughness:.92}),o=new oe({color:7033398,roughness:.95}),l=[new oe({color:4156210,roughness:.9}),new oe({color:5209404,roughness:.92}),new oe({color:3364906,roughness:.88})];for(let c of e){if(!c.service||!g0[c.service])continue;let u=c.x1-c.x0,h=c.z1-c.z0,f=(c.x0+c.x1)/2,p=Math.min(u-12,30),m=Math.min(h-12,24),g=c.z1-5-m/2,x=We.curbH,d=new ne(new Ke(u-3,h-3),i);d.rotation.x=-Math.PI/2,d.position.set(f,x+.008,(c.z0+c.z1)/2),d.receiveShadow=!0,t.add(d);let v=new ne(new te(p,.16,m),new oe({color:13617080,roughness:.95}));v.position.set(f,x+.08,g),v.receiveShadow=!0,t.add(v);let M=new ze;M.position.set(f,x+.16,g),t.add(M);let b=1,T=.32,S=8,R=Math.max(1,(p-S)/2);Ge(M,p,b,T,0,b/2,-m/2,Er),Ge(M,T,b,m,-p/2,b/2,0,Er),Ge(M,T,b,m,p/2,b/2,0,Er),Ge(M,R,b,T,-(S/2+R/2),b/2,m/2,Er),Ge(M,R,b,T,S/2+R/2,b/2,m/2,Er),Ge(M,.75,2.3,.75,-S/2,1.15,m/2,14208958),Ge(M,.75,2.3,.75,S/2,1.15,m/2,14208958),Ge(M,S+1.6,.4,.8,0,2.45,m/2,14208958);let A=(D,H)=>{let F=new ze,U=2.7+y()*1.3,B=(y()-.5)*.16,k=new ne(new qe(.15,.26,U,6),o);k.position.set(0,U/2,0),k.rotation.z=B,k.castShadow=!0,F.add(k);let O=new ze;O.position.set(-B*U*.55,U-.25,0);let z=.85+y()*.55,X=3+Math.floor(y()*3);for(let de=0;de<X;de++){let ye=(.95+y()*.7)*z,_e=new ne(new yt(ye,7,5),l[de%l.length]);_e.scale.set(1.15+y()*.3,.55+y()*.2,1.15+y()*.3),_e.position.set((y()-.5)*1.9*z,(y()-.25)*.85*z,(y()-.5)*1.9*z),_e.rotation.set(y()*3,y()*3,y()*3),_e.castShadow=!0,O.add(_e)}F.add(O),F.position.set(D,x+.02,H),F.rotation.y=y()*Math.PI*2,t.add(F)},_=7919+Math.round(Math.abs(c.x0)*13+Math.abs(c.z0)*29),y=()=>(_=_*1103515245+12345&2147483647,_/2147483647),E=0;for(let D=0;D<26&&E<10;D++){let H=c.x0+7+y()*(u-14),F=c.z0+7+y()*(h-14);Math.abs(H-f)<p/2+5&&Math.abs(F-g)<m/2+5||Math.abs(H-f)<9&&F>g||(A(H,F),E++)}{let D=x+.012,H=new oe({color:13156270,roughness:.95}),F=new oe({color:7033398,roughness:1}),U=new oe({color:8018490,roughness:.85}),B=new oe({color:3817285,roughness:.6,metalness:.35}),k=new oe({color:16774102,emissive:3814176,roughness:.4}),O=c.x0+4,z=c.x1-4,X=c.z0+4,de=c.z1-4,ye=(q,he)=>Math.abs(q-f)<p/2+3&&Math.abs(he-g)<m/2+3,_e=3.2,Ce=(q,he,ve,K)=>{let C=new ne(new Ke(he-q,K-ve),H);C.rotation.x=-Math.PI/2,C.position.set((q+he)/2,D,(ve+K)/2),C.receiveShadow=!0,t.add(C)},J=(O+z)/2,ce=(X+de)/2;Ce(O,z,ce-_e/2,ce+_e/2),Ce(J-_e/2,J+_e/2,X,de);let Re=[[O+3,X+3],[z-6,X+3],[O+3,de-6],[z-6,de-6]];for(let[q,he]of Re){if(ye(q,he))continue;let ve=new ne(new te(6.4,.34,4.4),F);ve.position.set(q+1.5,x+.17,he+1.5),ve.receiveShadow=!0,t.add(ve);let K=new ne(new te(5.9,.55,3.9),l[1]);K.position.set(q+1.5,x+.52,he+1.5),K.castShadow=!0,t.add(K)}let Ie=(q,he,ve)=>{if(ye(q,he))return;let K=new ze,C=new ne(new te(1.7,.09,.46),U);C.position.set(0,.46,0),K.add(C);let ae=new ne(new te(1.7,.42,.07),U);ae.position.set(0,.7,-.2),K.add(ae);for(let me of[-.7,.7]){let fe=new ne(new te(.07,.46,.42),B);fe.position.set(me,.23,0),K.add(fe)}K.position.set(q,x,he),K.rotation.y=ve,K.traverse(me=>{me.isMesh&&(me.castShadow=!0)}),t.add(K)};for(let q=0;q<4;q++){let he=.2+q*.2;Ie(O+(z-O)*he,ce+_e/2+.9,Math.PI),Ie(O+(z-O)*he,ce-_e/2-.9,0)}let De=(q,he)=>{if(ye(q,he))return;let ve=new ne(new qe(.06,.09,3.1,6),B);ve.position.set(q,x+1.55,he),ve.castShadow=!0,t.add(ve);let K=new ne(new yt(.19,8,6),k);K.position.set(q,x+3.2,he),t.add(K)};De(J+_e/2+.8,ce+_e/2+.8),De(J-_e/2-.8,ce-_e/2-.8),De(O+2,ce+_e/2+.8),De(z-2,ce-_e/2-.8)}let P=g0[c.service](M);n.push({type:c.service,label:P.label,x:f,z:g})}return s.add(t),{group:t,services:n}}function M0(s,e,t,n=512,i=256){let r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,n,i),o.strokeStyle=t,o.lineWidth=10,o.strokeRect(12,12,n-24,i-24),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.direction="rtl";let a=150;for(o.font=`700 ${a}px Cairo, sans-serif`;o.measureText(s).width>n-60&&a>40;)a-=6,o.font=`700 ${a}px Cairo, sans-serif`;o.fillText(s,n/2,i/2+6);let l=new dt(r);return l.colorSpace=$e,l.anisotropy=8,l}var Uo=(s,e=.9)=>new oe({color:s,roughness:e,metalness:.03});function nn(s,e,t,n,i,r,o,a,l){let c=new ne(new te(e,t,n),Uo(a,l));return c.position.set(i,r,o),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function b0(s,e,t,n){let i=new ze;return i.position.set(e,0,t),i.rotation.y=n,nn(i,.46,.62,.26,0,1.16,0,1780292),nn(i,.4,.42,.24,0,.62,0,1581882),nn(i,.16,.4,.18,-.11,.24,0,1318191),nn(i,.16,.4,.18,.11,.24,0,1318191),nn(i,.12,.42,.14,-.29,1.16,0,1780292),nn(i,.12,.42,.14,.29,1.16,0,1780292),nn(i,.2,.22,.2,0,1.58,0,13208924),nn(i,.24,.09,.24,0,1.72,0,1055276),nn(i,.3,.05,.26,0,1.67,.03,1055276),nn(i,.5,.06,.28,0,.86,0,988450),s.add(i),i}function O_(s){let e=new ne(new qe(.075,.085,.95,10),Uo(12173252,.55));return e.position.set(0,.48,0),e.castShadow=!0,s.add(e),e}function z_(s){let e=new Gi;e.moveTo(-.32,0),e.lineTo(.32,0),e.lineTo(.32,.09),e.lineTo(.17,.3),e.lineTo(.13,.8),e.lineTo(-.13,.8),e.lineTo(-.17,.3),e.lineTo(-.32,.09),e.closePath();let t=new ys(e,{depth:s,bevelEnabled:!1,curveSegments:2});return t.translate(0,0,-s/2),t.rotateY(Math.PI/2),t.computeVertexNormals(),t}function v0(s,e,t){let n=new ze;n.position.set(e,0,t),nn(n,3,2.5,2.2,6.6,1.25,0,15262936),nn(n,3.3,.18,2.5,6.6,2.58,0,10134440),nn(n,1.7,.9,.08,6.6,1.75,1.12,2899274,.4),nn(n,.7,1.7,.08,7.9,.85,1.12,3360348);let i=M0("\u0643\u0645\u064A\u0646 \u0634\u0631\u0637\u0629","#16294a","#ffffff"),r=new ne(new Ke(2.9,1),new oe({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.15,roughness:.7}));r.position.set(6.6,3.1,1.14),n.add(r);let o=[[-1.6,-2.6,.05],[1.4,-2.2,-.06],[4,-1.6,.04],[-1.6,2.4,-.04],[1.2,2,.05],[3.6,1.5,-.03]],a=[],l=z_(2.3),c=Uo(14276301,.95);for(let[g,x,d]of o){let v=new ne(l,c);v.position.set(g,0,x),v.rotation.y=d,v.castShadow=!0,v.receiveShadow=!0,n.add(v),a.push({x0:e+g-1.3,x1:e+g+1.3,z0:t+x-.45,z1:t+x+.45})}let u=new ze;u.position.set(-3.6,0,-1.9),nn(u,.34,.22,.34,0,.11,0,9278618,.7),O_(u),nn(u,.3,.52,.3,0,.55,0,14210508,.8),nn(u,.34,.1,.34,0,.86,0,10134440,.6);let h=6;for(let g=0;g<h;g++){let x=g%2===0?14169130:16052972,d=nn(u,.1,.11,.62,0,.92,.42+g*.62,x,.75);d.rotation.x=0}nn(u,.26,.3,.2,0,.92,-.16,4871520,.8),n.add(u);{let g=Uo(12167303,1),x=new yt(.5,8,6);x.scale(.92,.34,.54);let d=[[0,.15,0],[0,.15,1],[0,.15,2],[1,.42,0],[1,.42,1],[2,.68,.5]];for(let[v,M,b]of d){let T=new ne(x,g);T.position.set(4.9+(v===1?.06:0),M,-3.4+b*.56+(v===1?.28:0)),T.rotation.y=(b%2?1:-1)*.06,T.castShadow=!0,T.receiveShadow=!0,n.add(T)}}let f=new ne(new qe(.08,.08,2.6,8),Uo(12567752,.6));f.position.set(-3.4,1.3,.2),n.add(f);let p=M0("\u0642\u0641","#c1121f","#ffffff",256,256),m=new ne(new Ke(1.1,1.1),new oe({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.2,roughness:.7}));return m.position.set(-3.4,2.5,.28),n.add(m),b0(n,-2.4,3.6,.4),b0(n,5.2,2.6,-.5),s.add(n),{group:n,x:e,z:t,colliders:a}}function k_(s,e,t){let r=document.createElement("canvas");r.width=512,r.height=160;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,160),o.strokeStyle=t,o.lineWidth=6,o.strokeRect(10,10,492,140),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.direction="rtl";let a=54;for(o.font=`700 ${a}px Cairo, sans-serif`;o.measureText(s).width>442&&a>20;)a-=2,o.font=`700 ${a}px Cairo, sans-serif`;o.fillText(s,512/2,160/2);let l=new dt(r);return l.colorSpace=$e,l.anisotropy=8,l}function Bh(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(0,0,0,0.42)"),n.addColorStop(.55,"rgba(0,0,0,0.24)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new dt(e);return i.colorSpace=$e,i}var Ft=(s,e=.9,t=.02)=>new oe({color:s,roughness:e,metalness:t});function wt(s,e,t,n,i,r,o,a){let l=new ne(new te(e,t,n),a.isMaterial?a:Ft(a));return l.position.set(i,r,o),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function Ns(s,e,t,n,i,r,o,a,l=12){let c=new ne(new qe(e,t,n,l),a.isMaterial?a:Ft(a,.7,.15));return c.position.set(i,r,o),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function E0(){let s=new ze,e=Ft(3116943,.78),t=Ft(2521466,.8),n=Ft(15328470,.9),i=Ft(9071176,.92),r=Ft(7164470,.94),o=Ft(10134440,.45,.55),a=Ft(2833222,.8),l=new oe({color:1581867,roughness:.25,metalness:.1}),c=Ft(13219214,.95),u=Ft(8219218,.95);wt(s,3.34,.16,2.54,0,.08,0,n),wt(s,3.1,.1,2.3,0,.2,0,Ft(12760218,1));let h=2.7,f=.12,p=2.2,m=3,g=-1.15,x=.35,d=1.45,v=2.32;wt(s,m,d,f,0,.25+d/2,p/2-f/2,e),wt(s,m,h-v,f,0,.25+(v+h)/2,p/2-f/2,e),wt(s,g+m/2,v-d,f,(-m/2+g)/2,.25+(d+v)/2,p/2-f/2,e),wt(s,m/2-x,v-d,f,(x+m/2)/2,.25+(d+v)/2,p/2-f/2,e),wt(s,m,h,f,0,.25+h/2,-p/2+f/2,e),wt(s,f,h,p,-m/2+f/2,.25+h/2,0,t),wt(s,f,h,p,m/2-f/2,.25+h/2,0,t),wt(s,m-2*f,.1,p-2*f,0,.25+d-.05,0,u),wt(s,m-2*f,h-d,.06,0,.25+(d+h)/2,-p/2+f+.03,c),wt(s,m-.5,.05,.34,-.25,1.95,-.55,r),Ns(s,.17,.19,.46,-.62,d+.48,-.3,o,14),Ns(s,.05,.05,.12,-.62,d+.78,-.3,o,8),Ns(s,.12,.14,.22,.1,d+.36,-.35,Ft(13589311,.5,.3),12);for(let B=0;B<5;B++)Ns(s,.042,.034,.09,-.1+B*.13,d+.3,.32,Ft(15921126,.7),10);Ns(s,.02,.02,.42,-.4,2.1,.1,Ft(3817285,.6,.4),6);let M=new ne(new yt(.09,10,8),new oe({color:16774096,emissive:16771248,emissiveIntensity:1.4,roughness:.6}));M.position.set(-.4,1.87,.1),s.add(M);let b=new vn(16769968,.9,4.5,2);b.position.set(-.4,1.8,.15),s.add(b);let T=Ft(14275266,.8);wt(s,x-g+.16,.07,.16,(g+x)/2,v+.03,p/2-f/2,T),wt(s,x-g+.16,.07,.16,(g+x)/2,d-.03,p/2-f/2,T),wt(s,.07,v-d,.16,g-.04,(d+v)/2,p/2-f/2,T),wt(s,.07,v-d,.16,x+.04,(d+v)/2,p/2-f/2,T),wt(s,x-g+.3,.09,.46,(g+x)/2,d-.12,p/2+.1,n),wt(s,x-g+.3,.06,.1,(g+x)/2,d-.19,p/2+.28,n);let S=.42,R=1.4,A=2.12;wt(s,R-S+.14,.08,.14,(S+R)/2,A+.04,p/2+.02,T),wt(s,.07,A,.14,S-.04,.25+A/2,p/2+.02,T),wt(s,.07,A,.14,R+.04,.25+A/2,p/2+.02,T),wt(s,R-S,A,.07,(S+R)/2,.25+A/2,p/2+.05,Ft(7164470,.93));for(let B=0;B<5;B++){let k=(R-S-.14)/5;wt(s,k-.02,A-.16,.03,S+.07+k*(B+.5),.25+A/2,p/2+.1,Ft(B%2?9071176:8216383,.92))}wt(s,R-S-.06,.1,.04,(S+R)/2,.31,p/2+.11,Ft(5981484,.95)),Ns(s,.035,.035,.16,S+.14,1.28,p/2+.13,Ft(14267978,.4,.7),8).rotation.z=Math.PI/2;for(let B of[-1,1])for(let k=0;k<5;k++){let O=-p/2+.24+k*(p-.48)/4;wt(s,.05,h-.22,.3,B*(m/2+.015),.25+h/2-.06,O,i)}wt(s,m+.44,.14,p+.44,0,.25+h+.07,0,n),wt(s,m+.5,.05,p+.5,0,.25+h-.01,0,Ft(12169890,.7,.3)),wt(s,x-g+.42,.06,.66,(g+x)/2,.25+v+.3,p/2+.28,Ft(14272931,.9)),wt(s,x-g+.42,.05,.06,(g+x)/2,.25+v+.24,p/2+.59,Ft(12628368,.9));let _=new ne(new Ke(2.1,.62),new oe({map:k_("\u0643\u0634\u0643 \u0627\u0644\u0634\u0627\u064A","#2f8f8f","#ffffff"),roughness:.75}));_.position.set(-.35,.25+h-.34,p/2+.045),s.add(_),wt(s,2.24,.7,.03,-.35,.25+h-.34,p/2+.02,Ft(2056032,.9));let y=new ne(new Ke(5,4),new ut({map:Bh(),transparent:!0,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set(0,.012,.15),s.add(y);let E=new ze;E.position.set(-2.45,0,1.3);let P=new ne(new te(.86,.06,.86),i);P.position.y=.75,P.castShadow=!0,P.receiveShadow=!0,E.add(P);let D=new ne(new te(.9,.035,.9),r);D.position.y=.715,E.add(D);let H=new ne(new te(.74,.1,.74),r);H.position.y=.655,E.add(H);for(let[B,k]of[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]]){let O=new ne(new te(.06,.72,.06),r);O.position.set(B,.36,k),O.castShadow=!0,E.add(O)}let F=new ne(new Ke(1.6,1.6),new ut({map:Bh(),transparent:!0,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.y=.012,E.add(F),s.add(E);let U=(B,k,O)=>{let z=new ze;z.position.set(B,0,k),z.rotation.y=O;let X=new ne(new te(.44,.05,.42),i);X.position.y=.45,X.castShadow=!0,X.receiveShadow=!0,z.add(X);for(let ye of[-.19,.19]){let _e=new ne(new te(.045,.46,.045),r);_e.position.set(ye,.68,-.19),_e.castShadow=!0,z.add(_e)}for(let ye=0;ye<3;ye++){let _e=new ne(new te(.38,.1,.03),i);_e.position.set(0,.58+ye*.13,-.19),_e.castShadow=!0,z.add(_e)}for(let[ye,_e]of[[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]]){let Ce=new ne(new te(.04,.45,.04),r);Ce.position.set(ye,.225,_e),Ce.castShadow=!0,z.add(Ce)}let de=new ne(new Ke(.95,.95),new ut({map:Bh(),transparent:!0,depthWrite:!1}));de.rotation.x=-Math.PI/2,de.position.y=.011,z.add(de),s.add(z)};return U(-2.45,2.15,Math.PI),U(-3.25,1.3,Math.PI/2),U(-2.45,.45,0),Ns(s,.14,.12,.44,2.1,.22,1.35,Ft(3625034,.85),12),s}var rn=(s,e)=>s+Math.random()*(e-s),Oh=s=>s[Math.random()*s.length|0],S0=new Nt,T0=new xt,w0=new N,R0=new N(1,1,1);function Ho(s,e,t,n=0,i=1){return S0.set(0,n,0),T0.setFromEuler(S0),w0.set(s,e,t),R0.set(i,i,i),new ke().compose(w0,T0,R0)}function Fo(s,e,t,n=!0){let i=new Et(s,e,Math.max(1,t.length));return i.count=t.length,t.forEach((r,o)=>i.setMatrixAt(o,r)),i.instanceMatrix.needsUpdate=!0,i.castShadow=n,i.receiveShadow=!0,i}function G_(){let s=[],e=new qe(.045,.055,2.35,8);e.translate(0,1.17,0),s.push(e);let t=new yt(1.55,18,8,0,Math.PI*2,0,Math.PI*.47);t.scale(1,.66,1),t.translate(0,1.98,0),s.push(t);for(let r=0;r<10;r++){let o=r/10*Math.PI*2,a=new qe(.02,.02,1.52,4);a.rotateZ(Math.PI/2-.3),a.translate(.74,0,0),a.rotateY(o),a.translate(0,2.02,0),s.push(a)}let n=new qe(1.55,1.63,.13,18,1,!0);n.translate(0,1.94,0),s.push(n);let i=new yt(.085,8,6);return i.translate(0,2.66,0),s.push(i),st(s,!1)}function V_(){let s=[],e=new te(.66,.09,1.9);e.translate(0,.36,0),s.push(e);for(let[n,i]of[[-.26,-.78],[.26,-.78],[-.26,.78],[.26,.78]]){let r=new te(.06,.32,.06);r.translate(n,.16,i),s.push(r)}let t=new te(.66,.09,.62);return t.rotateX(-.7),t.translate(0,.56,-.86),s.push(t),st(s,!1)}function W_(){let s=[],e=new te(1.9,.72,5.2);e.translate(0,.36,0),s.push(e);let t=new xs(.95,1.6,4);t.rotateX(Math.PI/2),t.rotateZ(Math.PI/4),t.translate(0,.4,3.3),s.push(t);let n=new te(1.3,.85,1.7);n.translate(0,1.1,-.5),s.push(n);let i=new qe(.05,.05,3.2,5);return i.translate(0,2.4,1.4),s.push(i),st(s,!1)}function X_(){let s=[],e=new te(3.2,2.25,2.6);e.translate(0,1.125,0),s.push(e);for(let[l,c]of[[-1.55,-1.25],[1.55,-1.25],[-1.55,1.25],[1.55,1.25]]){let u=new te(.14,2.35,.14);u.translate(l,1.17,c),s.push(u)}let t=[],n=new te(4.1,.14,3.6);n.translate(0,.07,.25),t.push(n);for(let l of[-1,1]){let c=new te(4,.12,1.75);c.rotateX(l*.42),c.translate(0,2.52,l*.78),t.push(c)}let i=new te(4.05,.1,.16);i.translate(0,2.86,0),t.push(i);let r=new te(3.6,.09,1.3);r.rotateX(.18),r.translate(0,2.22,2),t.push(r);for(let l of[-1.5,1.5]){let c=new te(.09,2.1,.09);c.translate(l,1.05,2.5),t.push(c)}let o=new te(.95,1.95,.08);o.translate(.7,.98,1.32),t.push(o);let a=new te(1,.8,.08);return a.translate(-.85,1.45,1.32),t.push(a),{walls:st(s,!1),details:st(t,!1)}}function A0(s){let e=We,t=new ze;t.name="beach";let n=e.cornicheZ-e.cornicheW/2-12,i=n-6,r=i-46,o=r-4,a=[],l=2400,c=new te(l,.42,.55);c.translate(0,.62,0),a.push(c);let u=new te(l,.9,.4);u.translate(0,.15,0),a.push(u);for(let V=-1200;V<1200;V+=6){let ee=new te(.5,1.15,.7);ee.translate(V,.5,0),a.push(ee)}let h=new oe({color:14275266,roughness:.92}),f=new ne(st(a,!1),h);f.position.set(0,e.curbH,n),f.castShadow=!0,f.receiveShadow=!0,t.add(f);let p=new Ke(2400,10);p.rotateX(-Math.PI/2);let m=new ne(p,new oe({color:12562060,roughness:.85}));m.position.set(0,.015,o+5),m.receiveShadow=!0,t.add(m);let g=[],x=[15260864,3112854,14242639,14723132,15921126,4161359],d=[];for(let V=-560;V<560;V+=rn(9,15)){let ee=1+(Math.random()*2|0);for(let W=0;W<ee;W++)g.push(Ho(V+rn(-3,3),.05,i-rn(4,34),rn(0,6.28),rn(.9,1.1))),d.push(new Ae(Oh(x)))}let v=new oe({roughness:.85,side:St}),M=Fo(G_(),v,g);g.forEach((V,ee)=>M.setColorAt(ee,d[ee])),M.instanceColor&&(M.instanceColor.needsUpdate=!0),t.add(M);let b=[];for(let V=0;V<g.length;V++){let ee=new N().setFromMatrixPosition(g[V]);b.push(Ho(ee.x+rn(-1.6,1.6),.05,ee.z-rn(1.4,2.6),rn(-.5,.5))),Math.random()<.7&&b.push(Ho(ee.x+rn(-1.6,1.6),.05,ee.z-rn(1.4,2.6),rn(-.5,.5)))}let T=new oe({color:15788765,roughness:.9});t.add(Fo(V_(),T,b));let S=[];for(let V=-420;V<420;V+=rn(70,120))S.push(Ho(V,.05,i-rn(10,18),rn(-.3,.3)));let R=new oe({color:16777215,roughness:.88}),A=X_(),_=Fo(A.walls,R,S),y=[15260864,3112854,14242639,14723132,4161359,15921126];S.forEach((V,ee)=>_.setColorAt(ee,new Ae(Oh(y)))),_.instanceColor&&(_.instanceColor.needsUpdate=!0),t.add(_);let E=new oe({color:11570522,roughness:.95});t.add(Fo(A.details,E,S));let P=[],D=[];for(let V=0;V<9;V++)P.push(Ho(rn(-460,460),0,o-rn(14,70),rn(0,6.28),rn(.85,1.25))),D.push(new Ae(Oh([15921126,3107727,14242639,15260864,4161391])));let H=new oe({roughness:.7,metalness:.05}),F=Fo(W_(),H,P);P.forEach((V,ee)=>F.setColorAt(ee,D[ee])),F.instanceColor&&(F.instanceColor.needsUpdate=!0),t.add(F);let U=e.cornicheZ-e.cornicheW/2,B=n,k=U-B,O=(B+U)/2,z=(()=>{let ee=document.createElement("canvas");ee.width=256,ee.height=256;let W=ee.getContext("2d");W.fillStyle="#a99a80",W.fillRect(0,0,256,256);let xe=4,ie=256/xe;for(let Ee=0;Ee<xe;Ee++)for(let pe=0;pe<xe;pe++){let Ze=190+(pe*7+Ee*11)%5/5*26;W.fillStyle=`rgb(${Ze|0},${Ze-16|0},${Ze-46|0})`,W.fillRect(pe*ie+2,Ee*ie+2,ie-4,ie-4),W.fillStyle="rgba(255,255,255,0.10)",W.fillRect(pe*ie+2,Ee*ie+2,ie-4,2),W.fillStyle="rgba(0,0,0,0.13)",W.fillRect(pe*ie+2,(Ee+1)*ie-4,ie-4,2)}for(let Ee=0;Ee<2600;Ee++)W.fillStyle=`rgba(${120+Math.random()*90|0},${110+Math.random()*80|0},${90+Math.random()*70|0},0.10)`,W.fillRect(Math.random()*256,Math.random()*256,2,2);let Me=new dt(ee);return Me.wrapS=Me.wrapT=$t,Me.colorSpace=$e,Me.anisotropy=16,Me})(),X=new Ke(2400,k);X.rotateX(-Math.PI/2);let de=X.attributes.uv;for(let V=0;V<de.count;V++)de.setXY(V,de.getX(V)*(2400/4),de.getY(V)*(k/4));let ye=new ne(X,new oe({map:z,roughness:.94}));ye.position.set(0,e.curbH+.01,O),ye.receiveShadow=!0,t.add(ye);{let V=[];for(let xe=-1200;xe<1200;xe+=2)V.push(new te(.055,.012,k-.3).translate(xe,0,0));for(let xe=-k/2+2;xe<k/2;xe+=2)V.push(new te(2400,.012,.055).translate(0,0,xe));let ee=st(V,!1),W=new ne(ee,new oe({color:10391671,roughness:.98}));W.position.set(0,e.curbH+.016,O),W.receiveShadow=!0,t.add(W)}let _e=new te(2400,e.curbH+.02,.32),Ce=new oe({color:14208958,roughness:.9});for(let V of[U-.16,B+.16]){let ee=new ne(_e,Ce);ee.position.set(0,(e.curbH+.02)/2,V),ee.receiveShadow=!0,t.add(ee)}for(let V of[-18,42,-78,102]){let ee=E0();ee.position.set(V,e.curbH+.02,O+1.2),t.add(ee)}let J=new oe({color:9071176,roughness:.92}),ce=new oe({color:3817285,roughness:.7,metalness:.2}),Re=new oe({color:13617080,roughness:.95}),Ie=new oe({color:4156210,roughness:.95}),De=new oe({color:3625034,roughness:.85}),q=(V,ee)=>{let W=new ze;W.position.set(V,e.curbH+.02,ee),W.rotation.y=Math.PI;for(let xe=0;xe<3;xe++){let ie=new ne(new te(1.7,.06,.13),J);ie.position.set(0,.45,-.18+xe*.18),ie.castShadow=!0,ie.receiveShadow=!0,W.add(ie)}for(let xe=0;xe<2;xe++){let ie=new ne(new te(1.7,.12,.06),J);ie.position.set(0,.66+xe*.17,-.28),ie.castShadow=!0,W.add(ie)}for(let xe of[-.72,.72]){let ie=new ne(new te(.08,.45,.52),ce);ie.position.set(xe,.225,-.02),ie.castShadow=!0,W.add(ie)}t.add(W)},he=new oe({color:4156210,roughness:.95,side:St}),ve=new oe({color:5537852,roughness:.95,side:St}),K=(()=>{let V=[],ee=[];for(let W=0;W<30;W++){let xe=new Ke(.14,.66,1,3),ie=xe.attributes.position;for(let Me=0;Me<ie.count;Me++){let Ee=(ie.getY(Me)+.33)/.66;ie.setZ(Me,-Ee*Ee*.2),ie.setX(Me,ie.getX(Me)*(1-Ee*.8))}xe.computeVertexNormals(),xe.translate(0,.33,0),xe.rotateX(-.5-Math.random()*.55),xe.rotateY(Math.random()*Math.PI*2),xe.translate((Math.random()-.5)*.22,.42+Math.random()*.26,(Math.random()-.5)*.22),(W%2?ee:V).push(xe)}return{a:st(V,!1),b:st(ee,!1)}})(),C=(V,ee)=>{let W=new ze;W.position.set(V,e.curbH+.02,ee);let xe=new ne(new te(1.5,.55,1.5),Re);xe.position.y=.275,xe.castShadow=!0,xe.receiveShadow=!0,W.add(xe);let ie=new ne(new te(1.3,.08,1.3),new oe({color:4864552,roughness:1}));ie.position.y=.56,W.add(ie);let Me=new ne(K.a,he);Me.castShadow=!0,Me.receiveShadow=!0,W.add(Me);let Ee=new ne(K.b,ve);Ee.rotation.y=1.9,Ee.castShadow=!0,W.add(Ee),t.add(W)},ae=(V,ee)=>{let W=new ne(new qe(.17,.15,.46,10),De);W.position.set(V,e.curbH+.25,ee),W.castShadow=!0,W.receiveShadow=!0,t.add(W);let xe=new ne(new qe(.19,.19,.05,10),new oe({color:2834234,roughness:.8}));xe.position.set(V,e.curbH+.5,ee),t.add(xe)};for(let V=-232;V<=232;V+=29)q(V,U-2.4),C(V+14.5,U-2.2),ae(V+7.2,U-1.6);for(let V of[-18,42,-78,102])q(V+4.1,U-2.4),C(V-4.8,U-2.2),ae(V+6.8,U-1.6);let me=new oe({color:1779246,roughness:.18,metalness:.45}),fe=new oe({color:1645341,roughness:.95}),be=new oe({color:12173252,roughness:.4,metalness:.6}),Le=new oe({color:16184034,roughness:.3,emissive:3814695,emissiveIntensity:.4}),Te=new oe({color:11805724,roughness:.4}),Pe=new qe(.34,.34,.24,14);Pe.rotateX(Math.PI/2);let L=new qe(.17,.17,.26,12);L.rotateX(Math.PI/2);let w=[14210508,3107727,12072236,3817285,15262416,4877130],Y=V=>{let ee=new ze,W=new oe({color:w[V%w.length],roughness:.38,metalness:.4}),xe=(ie,Me,Ee,pe,Se,Ze=0)=>{let Xe=new ne(ie,Me);return Xe.position.set(Ee,pe,Se),Ze&&(Xe.rotation.z=Ze),Xe.castShadow=!0,Xe.receiveShadow=!0,ee.add(Xe),Xe};xe(new te(4.3,.5,1.8),W,0,.63,0),xe(new te(1.4,.24,1.74),W,1.4,.9,0,-.11),xe(new te(1.1,.28,1.74),W,-1.62,.92,0,.09),xe(new te(2,.42,1.66),W,-.1,1.16,0),xe(new te(1.72,.07,1.58),W,-.12,1.39,0),xe(new te(.07,.54,1.56),me,.92,1.18,0,.58),xe(new te(.07,.48,1.54),me,-1.12,1.17,0,-.52),xe(new te(1.72,.32,.045),me,-.12,1.18,.84),xe(new te(1.72,.32,.045),me,-.12,1.18,-.84),xe(new te(.16,.26,1.82),new oe({color:10133669,roughness:.5,metalness:.4}),2.16,.55,0),xe(new te(.16,.26,1.82),new oe({color:10133669,roughness:.5,metalness:.4}),-2.16,.55,0),xe(new te(.1,.17,.44),Le,2.16,.8,.58),xe(new te(.1,.17,.44),Le,2.16,.8,-.58),xe(new te(.09,.16,.42),Te,-2.16,.82,.56),xe(new te(.09,.16,.42),Te,-2.16,.82,-.56),xe(new te(.03,.4,.03),new oe({color:2830131,roughness:.7}),.4,.9,.9),xe(new te(.03,.4,.03),new oe({color:2830131,roughness:.7}),-.85,.9,.9);for(let ie of[.95,-.95])xe(new te(.2,.1,.1),W,.8,1.24,ie);for(let[ie,Me]of[[1.34,.86],[-1.34,.86],[1.34,-.86],[-1.34,-.86]])xe(Pe,fe,ie,.34,Me),xe(L,be,ie,.34,Me);return ee};for(let V=0,ee=-210;ee<=210;ee+=44,V++){let W=Y(V);W.position.set(ee,0,U+4.4),t.add(W)}return s.add(t),{group:t,waterline:o,sandStart:i,sandEnd:r}}var q_=`
uniform float time;
varying vec3 vWorld;
varying vec2 vUv;
void main(){
  vUv = uv;
  vec3 p = position;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  float w = sin(wp.x*0.055 + time*0.9)*0.16 + sin(wp.z*0.08 - time*1.3)*0.12 + sin((wp.x+wp.z)*0.021 + time*0.5)*0.22;
  wp.y += w;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Y_=`
uniform float time;
uniform vec3 sunDir;
uniform vec3 deep;
uniform vec3 shallow;
uniform vec3 sunColor;
varying vec3 vWorld;
varying vec2 vUv;
float wave(vec2 p, float t){
  return sin(p.x*0.055 + t*0.9)*0.16 + sin(p.y*0.08 - t*1.3)*0.12 + sin((p.x+p.y)*0.021 + t*0.5)*0.22;
}
void main(){
  vec2 p = vWorld.xz;
  float e = 0.6;
  float h  = wave(p, time);
  float hx = wave(p + vec2(e,0.0), time);
  float hz = wave(p + vec2(0.0,e), time);
  vec3 n = normalize(vec3(-(hx-h)/e, 1.0, -(hz-h)/e));
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  vec3 col = mix(deep, shallow, clamp(0.35 + fres*0.9, 0.0, 1.0));
  vec3 R = reflect(-V, n);
  float spec = pow(max(dot(R, normalize(sunDir)), 0.0), 120.0);
  col += sunColor * spec * 1.6;
  float dist = length(vWorld.xz - cameraPosition.xz);
  col = mix(col, vec3(0.72,0.80,0.84), clamp((dist-500.0)/1400.0, 0.0, 0.72));
  gl_FragColor = vec4(col, 1.0);
}`;function Z_(s,e){let t=new Ke(6e3,4e3,90,60);t.rotateX(-Math.PI/2);let n=4e3,i=We.cornicheZ-We.cornicheW/2-78,r=new fn({vertexShader:q_,fragmentShader:Y_,uniforms:{time:{value:0},sunDir:{value:e.sunDir.clone()},deep:{value:new Ae(1327708)},shallow:{value:new Ae(3112854)},sunColor:{value:new Ae(16774102)}}}),o=new ne(t,r);return o.position.set(0,-.18,i-n/2),s.add(o),r}function C0(s,e,t=[]){{let d=new Ke(820,620);d.rotateX(-Math.PI/2);let v=new oe({color:3881526,roughness:1}),M=new ne(d,v);M.position.set(0,-.07,-100),M.receiveShadow=!0,s.add(M)}let n=Qf(s);{let d=["mosque","hospital","school","police","church","fuel"],v={x:5.6,z:-160},M=n.blocks.filter(T=>T.x1-T.x0>42&&T.z1-T.z0>36).sort((T,S)=>Math.hypot((T.x0+T.x1)/2-v.x,(T.z0+T.z1)/2-v.z)-Math.hypot((S.x0+S.x1)/2-v.x,(S.z0+S.z1)/2-v.z)),b=[];for(let T of M){let S=(T.x0+T.x1)/2,R=(T.z0+T.z1)/2;if(!b.some(A=>Math.hypot(A.x-S,A.z-R)<105)&&(b.push({b:T,x:S,z:R}),b.length===d.length))break}b.forEach((T,S)=>{T.b.service=d[S]})}let i=Qc(s,n.blocks,t);x0(s,n.blocks,n.intersections);let r=_0(s,n.blocks),o=v0(s,We.aveX[3]+3,-128),a=We,l=50,c=new Ke(2400,l,1,1);c.rotateX(-Math.PI/2);let u=new oe({color:14140571,roughness:1}),h=new ne(c,u);h.position.set(0,.02,a.cornicheZ-a.cornicheW/2-l/2-8),h.receiveShadow=!0,s.add(h);let f=new Ke(2400,12);f.rotateX(-Math.PI/2);let p=new oe({color:12169892,roughness:.95}),m=new ne(f,p);m.position.set(0,a.curbH,a.cornicheZ-a.cornicheW/2-6),m.receiveShadow=!0,s.add(m),A0(s);let g=Z_(s,e);e.onUpdate(d=>{g.uniforms.time.value+=d});let x=i.colliders.slice();for(let d of n.blocks)x.push({x0:d.x0,x1:d.x1,z0:d.z0,z1:d.z1,curb:!0});for(let d of n.medians||[])x.push({x0:d.x0,x1:d.x1,z0:d.z0,z1:d.z1,curb:!0});for(let d of o.colliders||[])x.push(d);return{colliders:x,services:r.services,checkpoint:{x:o.x,z:o.z},counts:i.counts,spawn:{x:5.6,z:-160,yaw:Math.PI},seaMat:g}}var K_=/^(traffic|car|player|ped|signal|sky|sun|rain|sea|beacon)/i;function $_(s){if(!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||s.userData&&s.userData.dynamic)return!1;let e=s;for(let t=0;t<6&&e;t++,e=e.parent)if(e.userData&&e.userData.dynamic||e.name&&K_.test(e.name))return!1;return!0}function zh(s,e={}){let t=e.maxPerGroup||0,n=new Map,i=[];s.updateMatrixWorld(!0),s.traverse(h=>{if(!$_(h))return;let f=h.material;if(!f||Array.isArray(f)||f.transparent||f.side!==_n)return;let p=f.uuid,m=n.get(p);m||(m={mat:f,geos:[],cast:!1,receive:!1},n.set(p,m));let g=h.geometry.clone();g.applyMatrix4(h.matrixWorld);for(let x of Object.keys(g.attributes))["position","normal","uv"].includes(x)||g.deleteAttribute(x);if(g.attributes.normal||g.computeVertexNormals(),!g.attributes.uv){let x=g.attributes.position.count;g.setAttribute("uv",new gt(new Float32Array(x*2),2))}if(g.index){let x=g.toNonIndexed();g.dispose(),g=x}m.geos.push(g),m.cast=m.cast||h.castShadow,m.receive=m.receive||h.receiveShadow,i.push(h)});let r=0,o=0,a=new Set,l=s.parent||s,c=new ke().copy(s.matrixWorld).invert();for(let[,h]of n){if(h.geos.length<2){h.geos.forEach(m=>m.dispose());continue}let f;try{f=st(h.geos,!1)}catch{f=null}if(h.geos.forEach(m=>m.dispose()),!f)continue;f.applyMatrix4(c);let p=new ne(f,h.mat);if(p.castShadow=h.cast,p.receiveShadow=h.receive,p.name="merged-"+(h.mat.name||"part"),p.matrixAutoUpdate=!1,p.updateMatrix(),s.add(p),a.add(h.mat.uuid),r++,o+=1,t&&r>=t)break}let u=0;for(let h of i)!h.material||!a.has(h.material.uuid)||h.parent&&(h.parent.remove(h),u++);return s.userData.mergedMeshes=r,{groups:n.size,meshes:r,removed:u}}var wr=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ti.extractUrlBase(e);o=Ti.resolveURL(c,this.path)}else o=Ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new fr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===N0){try{o[ft.KHR_BINARY_GLTF]=new cu(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new Xh;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new lu(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new hu;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new uu;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function J_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],cn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vn(u),c.distance=h;break;case"spot":c=new Es(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Xh=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,$e))}return Promise.all(i)}},qh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Yh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(a,a)}return Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,$e)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},eu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,$e)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},su=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ru=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ou=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},au=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let m of h){let g=new ke,x=new N,d=new xt,v=new N(1,1,1),M=new Et(m.geometry,m.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,g.compose(x,d,v));for(let b in l)if(b==="_COLOR_0"){let T=l[b];M.instanceColor=new Oi(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);Lt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),p.push(M)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},N0="glTF",Bo=12,I0={JSON:1313821514,BIN:5130562},cu=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==N0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Bo,r=new DataView(e,Bo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===I0.JSON){let c=new Uint8Array(e,Bo+o,a);this.content=n.decode(c)}else if(l===I0.BIN){let c=Bo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=fu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=fu[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Tr[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let m in p.attributes){let g=p.attributes[m],x=l[m];x!==void 0&&(g.normalized=x)}h(p)},a,c,cn,f)})})}},hu=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},uu=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},el=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,m=e*c,g=m-c,x=-2*p+3*f,d=p-f,v=1-x,M=d-f+h;for(let b=0;b!==a;b++){let T=o[g+b+a],S=o[g+b+l]*u,R=o[m+b+a],A=o[m+b]*u;r[b]=v*T+M*S+x*R+d*A}return r}},j_=new xt,du=class extends el{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return j_.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},P0={9728:on,9729:an,9984:nc,9985:pr,9986:Rs,9987:Qn},L0={33071:Vn,33648:js,10497:$t},kh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:us,STEP:hs},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new oe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_n})),s.DefaultMaterial}function Us(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function nM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(s){let e,t=s.extensions&&s.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vh(t.attributes):e=s.indices+":"+Vh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Vh(s.targets[n]);return e}function Vh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function pu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rM=new ke,mu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new bs(this.options.manager):this.textureLoader=new vo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Us(r,a,i),pi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ti.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=kh[i.type],a=Tr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new gt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=kh[i.type],c=Tr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,x;if(p&&p!==h){let d=Math.floor(f/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,M=t.cache.get(v);M||(g=new c(a,d*p,i.count*p/u),M=new rr(g,p/u),t.cache.add(v,M)),x=new or(M,l,f%p/u,m)}else a===null?g=new c(i.count*l):g=new c(a,f,i.count*l),x=new gt(g,l,m);if(i.sparse!==void 0){let d=kh.SCALAR,v=Tr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,T=new v(o[1],M,i.sparse.count*d),S=new c(o[2],b,i.sparse.count*l);a!==null&&(x=new gt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let R=0,A=T.length;R<A;R++){let _=T[R];if(x.setX(_,S[R*l]),l>=2&&x.setY(_,S[R*l+1]),l>=3&&x.setZ(_,S[R*l+2]),l>=4&&x.setW(_,S[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=P0[f.magFilter]||an,u.minFilter=P0[f.minFilter]||Qn,u.wrapS=L0[f.wrapS]||$t,u.wrapT=L0[f.wrapT]||$t,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==on&&u.minFilter!==an,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){let x=new Jt(g);x.needsUpdate=!0,f(x)}),t.load(Ti.resolveURL(h,r.path),m,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),pi(h,o),h.userData.mimeType=o.mimeType||sM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new hr,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zi,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return oe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let h=i[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],cn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,$e)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=St);let u=r.alphaMode||Gh.OPAQUE;if(u===Gh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ut){let h=r.emissiveFactor;a.emissive=new Ae().setRGB(h[0],h[1],h[2],cn)}return r.emissiveTexture!==void 0&&o!==ut&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,$e)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),pi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Us(i,h,r),h})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return D0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=iM(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=D0(new Ut,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?eM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let g=u[p],x=o[p],d,v=c[p];if(x.mode===Yn.TRIANGLES||x.mode===Yn.TRIANGLE_STRIP||x.mode===Yn.TRIANGLE_FAN||x.mode===void 0)d=r.isSkinnedMesh===!0?new io(g,v):new ne(g,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),x.mode===Yn.TRIANGLE_STRIP?d.geometry=Ih(d.geometry,Io):x.mode===Yn.TRIANGLE_FAN&&(d.geometry=Ih(d.geometry,yr));else if(x.mode===Yn.LINES)d=new ms(g,v);else if(x.mode===Yn.LINE_STRIP)d=new ps(g,v);else if(x.mode===Yn.LINE_LOOP)d=new ro(g,v);else if(x.mode===Yn.POINTS)d=new oo(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(d.geometry.morphAttributes).length>0&&nM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),pi(d,r),x.extensions&&Us(i,d,x),t.assignFinalMaterial(d),h.push(d)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Us(i,h[0],r),h[0];let f=new ze;r.extensions&&Us(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,m=h.length;p<m;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Po.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new ke;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new so(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],m=i.samplers[p.sampler],g=p.target,x=g.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],m=h[2],g=h[3],x=h[4],d=[];for(let M=0,b=f.length;M<b;M++){let T=f[M],S=p[M],R=m[M],A=g[M],_=x[M];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let y=n._createAnimationTracks(T,S,R,A,_);if(y)for(let E=0;E<y.length;E++)d.push(y[E])}let v=new Ms(r,void 0,d);return pi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,rM)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new ar:c.length>1?u=new ze:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),pi(u,r),r.extensions&&Us(n,u,r),r.matrix!==void 0){let h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ze;n.name&&(r.name=i.createUniqueName(n.name)),pi(r,n),n.extensions&&Us(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof Mn||f instanceof Jt)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Zi[r.path]===Zi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Zi[r.path]){case Zi.weights:c=ai;break;case Zi.rotation:c=ci;break;case Zi.translation:case Zi.scale:c=li;break;default:n.itemSize===1?c=ai:c=li;break}let u=i.interpolation!==void 0?Q_[i.interpolation]:us,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let m=new c(l[f]+"."+Zi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ci?du:el;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oM(s,e,t){let n=e.attributes,i=new Ct;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=pu(Tr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){let g=pu(Tr[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function D0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=fu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return mt.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),pi(s,e),oM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tM(s,e.targets,t):s})}function aM(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#17181a",n.fillRect(0,0,1024,512);let i=(a,l,c,u,h,f,p,m)=>{let g=n.createRadialGradient(a,l-c*.3,c*.1,a,l,c);g.addColorStop(0,"#24262a"),g.addColorStop(1,"#101113"),n.fillStyle=g,n.beginPath(),n.arc(a,l,c,0,7),n.fill(),n.strokeStyle="#3a3d42",n.lineWidth=6,n.stroke();let x=Math.PI*.75,d=Math.PI*2.25;for(let v=0;v<=u;v+=h){let M=v/u,b=x+(d-x)*M,T=Math.round(v)%(h*2)===0;n.strokeStyle=m!=null&&v>=m?"#d8443a":"#e8e6df",n.lineWidth=T?5:2.5,n.beginPath(),n.moveTo(a+Math.cos(b)*c*(T?.78:.85),l+Math.sin(b)*c*(T?.78:.85)),n.lineTo(a+Math.cos(b)*c*.94,l+Math.sin(b)*c*.94),n.stroke(),T&&(n.fillStyle="#e8e6df",n.font="600 34px Cairo, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(v)),a+Math.cos(b)*c*.63,l+Math.sin(b)*c*.63))}n.fillStyle="#9aa0a6",n.font="600 26px Cairo, sans-serif",n.textAlign="center",n.fillText(f,a,l+c*.45),n.fillStyle="#6f757b",n.font="500 20px Cairo, sans-serif",n.fillText(p,a,l+c*.62)};i(300,256,200,140,10,"\u0627\u0644\u0633\u0631\u0639\u0629","\u0643\u0645/\u0633",110),i(724,256,200,8,1,"\u0627\u0644\u0623\u0631 \u0628\u064A \u0625\u0645","x1000",6),i(300,256,0,0,1,"","",null);let r=(a,l,c,u,h)=>{n.fillStyle="#101113",n.beginPath(),n.arc(a,l,c,0,7),n.fill(),n.strokeStyle="#3a3d42",n.lineWidth=4,n.stroke(),n.strokeStyle=h,n.lineWidth=6,n.beginPath(),n.arc(a,l,c*.8,Math.PI*.8,Math.PI*1.4),n.stroke(),n.fillStyle="#9aa0a6",n.font="600 22px Cairo, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(u,a,l+c*.5)};r(60,60,42,"\u0628\u0646\u0632\u064A\u0646","#4ea3d8"),r(964,60,42,"\u062D\u0631\u0627\u0631\u0629","#d8843a");let o=new dt(t);return o.colorSpace=$e,o.anisotropy=8,o}function U0(s,e){let t=new te(s,.018,.008);t.translate(s/2,0,0);let n=new oe({color:e,emissive:e,emissiveIntensity:.35,roughness:.4});return new ne(t,n)}function H0(s){let e=new ze;e.name="interior";let t=new oe({color:1974307,roughness:.85}),n=new oe({color:2829617,roughness:.7,metalness:.2}),i=new ut({map:aM()}),r=new ne(new Ke(.34,.17),i);r.position.set(.36,.9,.86),r.rotation.y=Math.PI,r.rotation.z=0,e.add(r);let o=U0(.072,14173242);o.position.set(.36+.05,.9,.855),o.rotation.y=Math.PI,e.add(o);let a=U0(.072,15263455);a.position.set(.36-.05,.9,.855),a.rotation.y=Math.PI,e.add(a);let l=new ze;l.position.set(.36,.8,.94),l.rotation.x=-.42;let c=new oe({color:1316120,roughness:.55}),u=new ne(new bn(.165,.019,10,32),c);l.add(u);let h=new ne(new qe(.045,.05,.035,12),n);h.rotation.x=Math.PI/2,l.add(h);for(let A of[0,Math.PI,-Math.PI/2]){let _=new ne(new te(.16,.018,.014),n);_.position.set(Math.cos(A)*.09,Math.sin(A)*.09,0),_.rotation.z=A,l.add(_)}let f=new ne(new bn(.062,.006,6,20),new oe({color:9080724,metalness:.15,roughness:.35}));f.position.z=.012,l.add(f),e.add(l);let p=new oe({color:11565906,roughness:.75}),m=new oe({color:3095110,roughness:.9}),g=[];for(let A of[-1,1]){let _=new ze,y=new ne(new yt(.038,10,8),p);y.scale.set(1,.85,1.15),_.add(y);let E=new ne(new oi(.032,.1,4,8),p);E.position.set(A*.055,-.06,-.03),E.rotation.z=A*.5,_.add(E);let P=new ne(new oi(.045,.28,4,8),m);P.position.set(A*.11,-.22,-.1),P.rotation.z=A*.35,P.rotation.x=-.25,_.add(P),_.position.set(A*.165,.02,0),_.rotation.z=A*.1,l.add(_),g.push(_)}let x=new ne(new qe(.05,.06,.06,10),t);x.position.set(.18,.58,.55),e.add(x);let d=new ne(new qe(.012,.014,.26,8),n);d.position.set(.18,.71,.55),d.rotation.x=.22,e.add(d);let v=new ne(new yt(.032,10,8),new oe({color:1118740,roughness:.5}));v.position.set(.18,.84,.58),e.add(v);let M=new ne(new te(.02,.02,.12),n);M.position.set(.36,1.36,.5),e.add(M);let b=new ne(new te(.19,.05,.016),new oe({color:10465468,roughness:.18,metalness:.12}));b.position.set(.36,1.33,.5),e.add(b);let T=new vn(16769976,1.5,3.2,2);T.position.set(.36,1.24,.75),e.add(T),s.inner.add(e);let S=0,R=0;return{group:e,update(A,_){l.rotation.z=-A.steer*5.4;let y=Math.min(1,A.speedKmh/140),E=Math.min(1,A.rpm);S+=(y-S)*Math.min(1,_*12),R+=(E-R)*Math.min(1,_*14),o.rotation.z=Math.PI*.75+S*Math.PI*1.5,a.rotation.z=Math.PI*.75+R*Math.PI*1.5}}}var xu=512;function cM(s,e,t){let n=document.createElement("canvas");n.width=xu,n.height=xu;let i=n.getContext("2d"),r=xu/2,o=i.createRadialGradient(r,r*.72,r*.08,r,r,r);o.addColorStop(0,"#2b3036"),o.addColorStop(.72,"#1b1f24"),o.addColorStop(1,"#0d1013"),i.fillStyle=o,i.beginPath(),i.arc(r,r,r,0,7),i.fill(),i.strokeStyle="#3b4149",i.lineWidth=7,i.beginPath(),i.arc(r,r,r-4,0,7),i.stroke(),i.strokeStyle="#0d0f11",i.lineWidth=3,i.beginPath(),i.arc(r,r,r-14,0,7),i.stroke();let a=s==="speed",l=a?240:8,c=a?20:.5,u=a?60:2,h=a?190:6.5,f=Math.PI*.72,p=Math.PI*1.45,m=d=>d*p-f;i.strokeStyle="#c4392f",i.lineWidth=12,i.beginPath(),i.arc(r,r,r-30,m(h),m(l)),i.stroke();for(let d=0;d<=l+1e-6;d+=c){let v=m(d),M=Math.abs(d/u-Math.round(d/u))<1e-6,b=M?r*.7:r*.76;if(i.strokeStyle=d>=h?"#e0554a":M?"#f2efe6":"#9aa1a8",i.lineWidth=M?9:4,i.beginPath(),i.moveTo(r+Math.cos(v)*b,r+Math.sin(v)*b),i.lineTo(r+Math.cos(v)*(r-34),r+Math.sin(v)*(r-34)),i.stroke(),M){let T=r*.52;i.save(),i.translate(r+Math.cos(v)*T,r+Math.sin(v)*T),i.fillStyle=d>=h?"#ef6156":"#f4f1e8",i.font="700 82px Cairo, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(String(Math.round(d)),0,0),i.restore()}}i.fillStyle="#8e959c",i.font="600 34px Cairo, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(a?"\u0643\u0645/\u0633":"x1000",r,r*1.34);let g=i.createRadialGradient(r,r,2,r,r,26);g.addColorStop(0,"#4a5057"),g.addColorStop(1,"#15181b"),i.fillStyle=g,i.beginPath(),i.arc(r,r,26,0,7),i.fill();let x=new dt(n);return x.colorSpace=$e,x.anisotropy=8,x.wrapS=$t,x.wrapT=$t,e&&(x.repeat.x=-1,x.offset.x=1),t&&(x.repeat.y=-1,x.offset.y=1),x}function F0(s,e,t){let n={};s.traverse(f=>{f.name&&(n[f.name]=f)});let i=[n.dial,n.dial2].filter(Boolean);if(!i.length)return null;let r=i[0].parent;if(r&&r.parent){r.updateWorldMatrix(!0,!1);let f=new N(0,1,0).transformDirection(new ke().copy(r.parent.matrixWorld).invert()).normalize();r.position.addScaledVector(f,.055),r.updateMatrixWorld(!0)}let o=i[0].parent,a=e.steeringWheel;if(o&&a){o.updateWorldMatrix(!0,!1),a.updateWorldMatrix(!0,!1);let f=i[0].getWorldPosition(new N),m=a.getWorldPosition(new N).clone().sub(f);m.y=0,m.normalize();let g=Po.degToRad(18),x=m.multiplyScalar(Math.cos(g)).add(new N(0,Math.sin(g),0)).normalize(),d=new N(0,1,0).projectOnPlane(x).normalize(),v=new N().crossVectors(d,x).normalize(),M=new ke().makeBasis(v,d,x),b=new xt().setFromRotationMatrix(M),T=o.parent.getWorldQuaternion(new xt);o.quaternion.copy(T.invert().multiply(b)),o.updateMatrixWorld(!0)}i[0].updateWorldMatrix(!0,!1);let l=new xt;i[0].getWorldQuaternion(l);let c=new N(1,0,0).applyQuaternion(l).x>0,u=new N(0,1,0).applyQuaternion(l).y<0,h=[];return i.forEach((f,p)=>{let m=.045;f.geometry&&(f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),m=f.geometry.boundingSphere.radius||m);let g=cM(p===0?"speed":"rpm",c,u);f.geometry.dispose(),f.geometry=new ki(m,48);let x=f.material;f.material=new ut({map:g,side:St}),x&&x.dispose&&x.dispose(),f.name=p===0?"gaugeSpeed":"gaugeRpm",h.push(f)}),{faces:h,needleDir:c?1:-1}}var lM=12159843;function B0(s,e,t){let n=new ze,i=new ne(new yt(.036,12,10),e);i.scale.set(1,.85,1.1),n.add(i);for(let a=0;a<4;a++){let l=new ne(new oi(.0095,.026,3,6),e);l.position.set(-.02+a*.013,.004,-.03),l.rotation.x=Math.PI/2,n.add(l)}let r=new ne(new oi(.03,.07,4,8),e);r.position.set(.004*s,-.012,.055),r.rotation.x=Math.PI/2,n.add(r);let o=new ne(new oi(.043,.24,4,8),t);return o.position.set(.014*s,-.028,.215),o.rotation.x=Math.PI/2,o.rotation.z=s*.1,n.add(o),n}function O0(s,e,t){let n=t.wheelMesh||t.steeringWheel;if(!n)return null;let i=null;e.traverse(R=>{!i&&R.name==="gear"&&(i=R)}),n.updateWorldMatrix(!0,!1);let r=new N;n.getWorldScale(r);let o=.165,a=0;n.traverse(R=>{R.isMesh&&R.geometry&&(R.geometry.boundingSphere||R.geometry.computeBoundingSphere(),o=Math.max(a,R.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z)),a=o)});let l=o*.9,c=new oe({color:lM,roughness:.78}),u=new oe({color:2831424,roughness:.9}),h=B0(-1,c,u),f=B0(1,c,u);e.add(h),e.add(f);let p=new ke,m=new N,g=new N,x=new N,d=new N,v=new N,M=s.gear,b=0,T=0,S=0;return{update(R){e.updateWorldMatrix(!0,!1),p.copy(e.matrixWorld).invert(),n.updateWorldMatrix(!0,!1);let A=n.matrixWorld;d.set(-Math.sin(s.yaw),.1,-Math.cos(s.yaw)).normalize();let _=(y,E)=>{m.set(E*l,0,0).applyMatrix4(A),g.copy(m).addScaledVector(d,.045),y.position.copy(g).applyMatrix4(p),x.copy(g).add(d).applyMatrix4(p),y.lookAt(x)};_(h,-1),_(f,1),s.gear!==M&&(M=s.gear,i&&(T=1,S=.22)),S>0?S-=R:T=0,b+=(T-b)*Math.min(1,R*10),b>.01&&i&&(i.updateWorldMatrix(!0,!1),v.setFromMatrixPosition(i.matrixWorld).addScaledVector(d,.05).applyMatrix4(p),f.position.lerp(v,b))}}}var hM=2.42,uM=4.15;function Ki(s,e,t){return Math.max(e,Math.min(t,s))}function Rr(s,e,t){return s+(e-s)*t}function dM(s,e){let t=s;for(;t;){if(t===e)return!0;t=t.parent}return!1}function gu(s,e=24){let t=new Map,n=(i,r)=>i+","+r;for(let i of s){let r=Math.floor(i.x0/e),o=Math.floor(i.x1/e),a=Math.floor(i.z0/e),l=Math.floor(i.z1/e);for(let c=r;c<=o;c++)for(let u=a;u<=l;u++){let h=n(c,u);t.has(h)||t.set(h,[]),t.get(h).push(i)}}return{query(i,r,o,a){a.length=0;let l=Math.floor((i-o)/e),c=Math.floor((i+o)/e),u=Math.floor((r-o)/e),h=Math.floor((r+o)/e);for(let f=l;f<=c;f++)for(let p=u;p<=h;p++){let m=t.get(n(f,p));if(m)for(let g of m)a.includes(g)||a.push(g)}return a}}}var Oo=class s{constructor(e,t,n){this.root=e,this.parts=t,this.inner=n||e,this.pos=new N,this.yaw=0,this.speed=0,this.steer=0,this.wheelSpin=0,this.accelSmooth=0,this.roll=0,this.pitch=0,this.camMode=0,this.camModes=["\u0645\u0637\u0627\u0631\u062F\u0629","\u0628\u0639\u064A\u062F\u0629","\u062C\u0648\u0651\u0627"],this._tmp=[],this._colliders=null,this._camPos=new N(0,3,-9),this._camLook=new N,this._hornTime=0,this.speedKmh=0,this.rpm=0,this.gear="N",this.interior=null;try{this.parts.hands=O0(this,this.inner,this.parts)}catch(i){console.warn("hands failed",i)}if(!this.parts.steeringWheel)try{this.interior=H0(this)}catch(i){console.warn("interior failed",i)}}static async load(e,t){let i=await new wr().loadAsync(e,r=>{t&&r.total&&t(r.loaded/r.total)});return s.prepare(i.scene)}static prepare(e){e.updateMatrixWorld(!0);let t=new Ct().setFromObject(e),n=t.getSize(new N),i=new ze;i.add(e),n.x>n.z&&(e.rotation.y=Math.PI/2,e.updateMatrixWorld(!0),t=new Ct().setFromObject(e),t.getSize(n)),e.updateMatrixWorld(!0),t=new Ct().setFromObject(e),t.getSize(n);let r=uM/n.z;e.scale.multiplyScalar(r),e.updateMatrixWorld(!0),t=new Ct().setFromObject(e);let o=t.getCenter(new N);e.position.x-=o.x,e.position.z-=o.z,e.position.y-=t.min.y,e.updateMatrixWorld(!0);let a={wheels:[],steeringWheel:null,needles:[],doors:[],lights:[]},l={};e.traverse(_=>{_.name&&(l[_.name]=_)}),a.steeringWheel=l.SteeringWheel||null,a.steeringWheel&&(a.steeringWheel.position.x*=-1,a.steeringWheel.scale.x*=-1),l.Dashboard&&(l.Dashboard.position.x*=-1),l.col&&(l.col.position.x*=-1),l.gear&&(l.gear.position.x*=-1);{let _=new _s({color:1319724,transparent:!0,opacity:.22,shininess:110,specular:10470621,depthWrite:!1,side:St}),y=new _s({color:1184276,shininess:26,specular:2763310}),E=new ne(new Ke(1.2,.46),_);E.position.set(0,1.21,.5),E.lookAt(0,1.86,3.4),E.renderOrder=3,E.name="windscreen",e.add(E);let P=new ne(new te(1.235,.032,.04),y);P.position.set(0,1.435,.435),P.rotation.x=-.3,P.name="ws_header",e.add(P);for(let F of[.6,-.6]){let U=new ne(new te(.038,.48,.04),y);U.position.set(F,1.225,.505),U.rotation.x=-.3,U.name="ws_pillar",e.add(U)}let D=new ne(new te(.19,.048,.022),y);D.position.set(0,1.4,.445),D.name="rearview",e.add(D);let H=new ne(new te(.018,.03,.018),y);H.position.set(0,1.428,.44),e.add(H)}for(let _ of["arrowSpeed","arrowTahom"])l[_]&&a.needles.push(l[_]);a.dashboard=l.Dashboard||null;let c=[];if(e.traverse(_=>{if(/^Wheel[\s_]+[PL][\s_]+[PZ]/i.test(_.name)&&_.children.length){let y=new Ct().setFromObject(_);c.push({node:_,center:y.getCenter(new N),size:y.getSize(new N)})}}),c.length>=4){a.wheels=c,a.wheelsByName=!0;for(let _ of c){let y=_.center.x;_.node.position.x+=(y>0?1:-1)*.03}}else{let _=[];e.traverse(D=>{if(!D.children||D.children.length===0)return;let H=new Ct().setFromObject(D);if(H.isEmpty())return;let F=H.getSize(new N),U=H.getCenter(new N),B=Math.max(F.x,F.z),k=Math.min(F.x,F.z);F.y>.4&&F.y<.85&&B>.4&&B<.9&&k<.4&&U.y<.45&&_.push({node:D,center:U,size:F,volume:F.x*F.y*F.z,depth:(()=>{let O=0,z=D;for(;z.parent;)O++,z=z.parent;return O})()})}),_.sort((D,H)=>D.depth-H.depth);let y=[];for(let D of _)y.some(H=>H.node===D.node||dM(D.node,H.node))||y.push(D);let E=[];for(let D of y)E.some(H=>H.center.distanceTo(D.center)<.35)||E.push(D);let P=E;if(E.length>4){let D=new Map;for(let H of E){let F=(H.center.x>0?"R":"L")+(H.center.z>0?"F":"B"),U=D.get(F);(!U||H.center.y<U.center.y)&&D.set(F,H)}P=[...D.values()]}a.wheels=P}{let _=l.Body001;if(_&&_.isMesh&&_.geometry&&_.geometry.attributes.position){e.updateMatrixWorld(!0);let y=new ke().copy(e.matrixWorld).invert(),E=_.geometry.clone().applyMatrix4(new ke().multiplyMatrices(y,_.matrixWorld)),P=E.index?E.toNonIndexed():E,D=P.attributes.position,H=P.attributes.uv,F=P.attributes.normal,U=new Ct().setFromBufferAttribute(D),B=U.getSize(new N),k=U.max.x-B.x*.22,O=U.min.z+B.z*.7,z=U.min.z+B.z*.46,X=U.min.y+B.y*.18,de=U.min.y+B.y*.62,ye=[],_e=[],Ce=.05;for(let J=0;J<D.count;J+=3){let ce=!0;for(let Ie=0;Ie<3&&ce;Ie++){let De=D.getX(J+Ie),q=D.getY(J+Ie),he=D.getZ(J+Ie);De>k-Ce&&he>z-Ce&&he<O+Ce&&q>X-Ce&&q<de+Ce||(ce=!1)}(ce?_e:ye).push(J,J+1,J+2)}if(_e.length>12&&ye.length>12){let J=(ee,W)=>{let xe=new Ut,ie=new Float32Array(ee.length*3),Me=new Float32Array(ee.length*3),Ee=H?new Float32Array(ee.length*2):null;for(let pe=0;pe<ee.length;pe++){let Se=ee[pe];ie[pe*3]=D.getX(Se),ie[pe*3+1]=D.getY(Se),ie[pe*3+2]=D.getZ(Se),F&&(Me[pe*3]=F.getX(Se),Me[pe*3+1]=F.getY(Se),Me[pe*3+2]=F.getZ(Se)),Ee&&(Ee[pe*2]=H.getX(Se),Ee[pe*2+1]=H.getY(Se))}return xe.setAttribute("position",new gt(ie,3)),F&&xe.setAttribute("normal",new gt(Me,3)),Ee&&xe.setAttribute("uv",new gt(Ee,2)),xe.computeBoundingSphere(),xe.name=W,xe},ce=J(ye,"Body001"),Re=J(_e,"door_skin"),Ie=_.material.clone();Ie.side=St;let De=new ne(ce,_.material);De.name="Body001",e.add(De),_.visible=!1;let q=(O+z)/2,he=O-z,ve=(X+de)/2,K=de-X,C=_.material,ae=new ne(new te(B.x*.26,.1,he*1.02),C);ae.position.set(U.max.x-B.x*.13,X+.085,q),ae.name="door_sill",e.add(ae);let me=new ne(new te(B.x*.3,.05,he*1.02),new oe({color:3815997,roughness:.9}));me.position.set(U.max.x-B.x*.16,X-.02,q),me.name="door_floor",e.add(me);let fe=new N(U.max.x-B.x*.05,ve,O);Re.translate(-fe.x,-fe.y,-fe.z);let be=new ze;be.name="door_pivot",be.position.copy(fe),e.add(be);let Le=new ne(Re,Ie);Le.name="door_skin",be.add(Le);let Te=new ne(new te(.035,K*.96,he*.96),new oe({color:6974576,roughness:.82}));Te.name="door_card",Te.position.set(k-fe.x+.04,ve-fe.y,q-fe.z),Le.add(Te);let Pe=new ne(new te(.07,.045,he*.78),new oe({color:10132640,roughness:.7}));Pe.name="door_armrest",Pe.position.set(Te.position.x-.045,K*.1,Te.position.z),Le.add(Pe);let L=new ne(new te(.03,.11,.14),new oe({color:2763566,roughness:.95}));L.name="door_speaker",L.position.set(Te.position.x-.02,-K*.3,Te.position.z+he*.26),Le.add(L);let w=new ze;w.name="door_handle_pivot",w.position.set(U.max.x+B.x*.012-fe.x,de-K*.18-fe.y,z+he*.2-fe.z),Le.add(w);let Y=new ne(new te(.032,.04,.2),new _s({color:2500652,shininess:80,specular:10133672}));Y.name="door_handle",Y.position.set(.006,0,0),w.add(Y);let V=new vn(16771526,.55,3.4,2);V.position.set(B.x*.1,ve+K*.42,q-he*.1),V.name="cabin_bulb",e.add(V),a.door={pivot:be,skin:Le,hPivot:w,open:0,target:0}}}}e.traverse(_=>{if(!_.isMesh)return;_.castShadow=!0,_.receiveShadow=!0;let y=_.material;if(!y||Array.isArray(y))return;let E=(y.name||"").toLowerCase();/^paint$/.test(E)?(y.color=new Ae(15922159),y.roughness=.38,y.metalness=.05):/glass|steclo|window/.test(E)?(y.transparent=!0,y.opacity=.46,y.roughness=.05,y.color=new Ae(10467012),y.metalness=.05,y.depthWrite=!1,y.side=St):/hrom|chrome/.test(E)?(y.roughness=.3,y.metalness=.35,y.color=new Ae(14673642)):/rezina|tire/.test(E)?(y.roughness=.95,y.color=new Ae(1316122)):/^body1|^body2|^primary|cuzov|kuzov|basecolor/.test(E)?(y.color=new Ae(15921126),y.roughness=.34,y.metalness=.12):/^palette/.test(E)?(y.metalness=.12,y.roughness=.42):/svet|fari|stopari|indicator|povorot/.test(E)&&(y.emissive=new Ae(0),y.roughness=.25),/dashboard/i.test(E)?(y.color.multiplyScalar(.34),y.emissive=new Ae(0),y.emissiveIntensity=0,y.roughness=Math.max(y.roughness||.6,.55)):/^screen|smal_screen/i.test(E)?(y.emissive=new Ae(10470621),y.emissiveIntensity=.18):/steering_wheel/i.test(E)?(y.color.multiplyScalar(1.35),y.roughness=.45):/fabric_high|headliner|pillar/i.test(E)?y.color.multiplyScalar(.42):/car_plastic_grainy_gray|dark_plastic_grainy/i.test(E)&&y.color.multiplyScalar(.6),y.metalness!==void 0&&y.metalness>.18&&(y.metalness=.15),y.roughness!==void 0&&y.roughness<.12&&(y.roughness=.16),y.envMapIntensity=.35});let u=new ze;u.add(i);let h=new vn(16771536,1.6,3.6,2);h.position.set(0,1.72,-.05),u.add(h);let f=new vn(16773856,.9,2.6,2);f.position.set(0,1.28,.55),u.add(f);let p=[];for(let _ of[-.56,.56]){let y=new Es(16773330,0,46,.46,.55,1.3);y.position.set(_,.72,1.9);let E=new Lt;E.position.set(_*1.3,.05,26),i.add(E),y.target=E,i.add(y),p.push(y)}let m=document.createElement("canvas");m.width=128,m.height=256;let g=m.getContext("2d"),x=g.createLinearGradient(0,0,0,256);x.addColorStop(0,"rgba(255,236,196,0.0)"),x.addColorStop(.25,"rgba(255,236,196,0.55)"),x.addColorStop(.75,"rgba(255,232,190,0.20)"),x.addColorStop(1,"rgba(255,232,190,0)"),g.fillStyle=x,g.beginPath(),g.moveTo(52,0),g.lineTo(76,0),g.lineTo(128,256),g.lineTo(0,256),g.closePath(),g.fill();let d=new dt(m);d.colorSpace=$e;let v=new ut({map:d,transparent:!0,opacity:0,depthWrite:!1,blending:Wi}),M=new ne(new Ke(6.4,17),v);M.rotation.x=-Math.PI/2,M.position.set(0,.03,12.5),M.renderOrder=3,u.add(M);let b=document.createElement("canvas");b.width=128,b.height=64;let T=b.getContext("2d"),S=T.createRadialGradient(64,32,4,64,32,62);S.addColorStop(0,"rgba(0,0,0,0.72)"),S.addColorStop(.55,"rgba(0,0,0,0.42)"),S.addColorStop(1,"rgba(0,0,0,0)"),T.fillStyle=S,T.fillRect(0,0,128,64);let R=new dt(b),A=new ne(new Ke(2.35,5),new ut({map:R,transparent:!0,depthWrite:!1,opacity:.9}));A.rotation.x=-Math.PI/2,A.position.y=.035,A.renderOrder=2,u.add(A);try{a.gauges=F0(e,a,i)}catch(_){console.warn("gauges failed",_)}return u.userData.cabinLights=[h,f],u.userData.headlights=p,u.userData.headPool=v,{root:u,model:e,parts:a,inner:i,cabinLight:h}}attach(e){e.add(this.root)}openDoor(e){let t=this.parts&&this.parts.door;t&&(t.target=e?1:0)}updateDoor(e){let t=this.parts&&this.parts.door;if(!t)return;let n=Math.min(1,e/.55*3.2);t.open+=(t.target-t.open)*n,Math.abs(t.target-t.open)<.004&&(t.open=t.target);let i=Math.min(1,t.open/.26),r=Math.max(0,Math.min(1,(t.open-.2)/.8)),o=r*r*(3-2*r);t.hPivot.rotation.z=.95*i,t.pivot.rotation.y=-.82*o}setColliders(e){this._colliders=e}reset(e,t,n){this.pos.set(e,0,t),this.yaw=n,this.speed=0,this.steer=0}update(e,t){let n=t.throttle,i=t.brake,r=t.steer,o=34,a=8,l=9.2,c=0;if(n>0){let b=1-Ki(this.speed/o,0,1)**2*.85;c+=l*b}i>0&&(this.speed>.4?c-=14:c-=5.2),c-=this.speed*.055+Math.sign(this.speed)*this.speed*this.speed*.0022,t.handbrake&&(c-=Math.sign(this.speed)*9),this.speed+=c*e,Math.abs(this.speed)<.08&&n===0&&i===0&&(this.speed=0),this.speed=Ki(this.speed,-a,o);let u=.62,h=1-.62*Ki(Math.abs(this.speed)/o,0,1),f=r*u*h;this.steer=Rr(this.steer,f,1-Math.pow(.0015,e));let p=this.speed*Math.tan(this.steer)/hM;this.yaw+=p*e;let m=new N(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.pos.addScaledVector(m,this.speed*e),this._colliders){let b=this._colliders.query(this.pos.x,this.pos.z,3.2,this._tmp),T=1.05;for(let S of b){let R=Ki(this.pos.x,S.x0,S.x1),A=Ki(this.pos.z,S.z0,S.z1),_=this.pos.x-R,y=this.pos.z-A,E=_*_+y*y;if(E<T*T){let P=Math.sqrt(E)||.001,D=T-P;this.pos.x+=_/P*D,this.pos.z+=y/P*D,this.speed*=.35}}}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;let g=Ki(-this.steer*this.speed*.006,-.09,.09),x=Ki(-c*.004,-.045,.045);this.roll=Rr(this.roll,g,1-Math.pow(.02,e)),this.pitch=Rr(this.pitch,x,1-Math.pow(.02,e)),this.inner.rotation.z=this.roll,this.inner.rotation.x=this.pitch,this.inner.position.y=Math.sin(performance.now()*.004)*Math.min(.006,Math.abs(this.speed)*4e-4);let d=this.speed*e/.3;this.wheelSpin+=d;for(let b of this.parts.wheels)b.spin.rotation.x=this.wheelSpin,b.steer&&(b.steer.rotation.y=this.steer);this.parts.steeringWheel&&(this.parts.steeringWheel.rotation.z=this.steer*1.7),this.speedKmh=Math.abs(this.speed)*3.6;let v=this.speedKmh<1?0:Math.min(5,Math.floor(this.speedKmh/26)+1);this.gear=this.speed<-.3?"R":this.speedKmh<1?"N":String(v);let M=this.speedKmh<1?.08:this.speedKmh%26/26*.82+.12;this.rpm=Rr(this.rpm,M,1-Math.pow(.02,e)),this.interior&&this.interior.update(this,e),this.updateDoor(e),this.parts.hands&&this.parts.hands.update(e);for(let b of this.parts.needles){let S=b.name==="arrowSpeed"?Ki(this.speedKmh/240,0,1):this.rpm,R=this.parts.gauges&&this.parts.gauges.needleDir||-1;b.rotation.z=R*(S*Math.PI*1.45)+Math.PI*.72}}buildWheelPivots(){let e=[];for(let t of this.parts.wheels){let n=t.center.clone();this.root.updateMatrixWorld(!0),this.root.worldToLocal(n);let i=new Lt;i.position.copy(n),this.root.add(i);let r=new Lt;i.add(r),this.root.updateMatrixWorld(!0),r.attach(t.node);let o=n.z>0;e.push({steer:o?i:null,spin:r,node:t.node,front:o,center:n})}this.parts.wheels=e}setCabinHidden(e){if(this._cabinHidden===e)return;this._cabinHidden=e;let t=/^(dashboard|dash_|vent_|screen|binnacle|radio|cabin_|seat_|bench|headrest|bolster|door_|armrest|glovebox|SteeringWheel|col$|gear|handbrake|wheel_|spoke_|dial_|arrow|tick_)/i;this.root.traverse(i=>{i.isMesh&&t.test(i.name||"")&&(i.visible=!e)});let n=this.parts.hands;if(n){let i=Array.isArray(n)?n:n.children?n.children.concat(n):[n];for(let r of i)r&&r.visible!==void 0&&(r.visible=!e)}}setBodyHidden(e){if(this._bodyHidden!==e){this._bodyHidden=e,this._bodyNodes===void 0&&(this._bodyNodes=[],this.root.traverse(t=>{t.isMesh&&/^(Body|cabin_liner|roof|door_|bonnet|boot_|mirror_)/i.test(t.name||"")&&this._bodyNodes.push(t)}));for(let t of this._bodyNodes)t.visible=!e}}updateCamera(e,t,n=!0){let i=new N(Math.sin(this.yaw),0,Math.cos(this.yaw)),r,o;if(this.camMode===2){let u=Math.abs(this.speed)<.6;r=new N(-.1,u?1.26:1.3,u?-.62:-.7).clone().applyAxisAngle(new N(0,1,0),this.yaw).add(this.pos),o=i.clone().multiplyScalar(20).add(r).add(new N(0,-20*.0875,0)),this.setBodyHidden(!0),this.setCabinHidden(!0),this.root.visible=!1,e.position.copy(r);let f=new xt,p=new ke().lookAt(e.position,o,new N(0,1,0));f.setFromRotationMatrix(p),e.quaternion.slerp(f,1-Math.pow(1e-5,t)),e.fov=Rr(e.fov,68,.1),e.updateProjectionMatrix();return}this.root.visible=!0,this.setBodyHidden(!1),this.setCabinHidden(!1);let a=this.camMode===1?15:7.4,l=this.camMode===1?5.4:2.55;if(r=this.pos.clone().addScaledVector(i,-a).add(new N(0,l,0)),o=this.pos.clone().addScaledVector(i,6).add(new N(0,1.1,0)),this._colliders){this._camTmp||(this._camTmp=[]);let u=this._camTmp,h=1;for(let f=1;f>=.3;f-=.07){let p=this.pos.x+(r.x-this.pos.x)*f,m=this.pos.z+(r.z-this.pos.z)*f,g=this._colliders.query(p,m,1.4,u),x=!1;for(let d of g)if(!d.curb&&p>d.x0-.5&&p<d.x1+.5&&m>d.z0-.5&&m<d.z1+.5){x=!0;break}if(!x){h=f;break}h=.45}h<1&&(r=this.pos.clone().lerp(r,h),r.y=Math.max(r.y,this.pos.y+1.9+(1-h)*1.2))}let c=1-Math.pow(8e-4,t);e.position.lerp(r,c),this._camLook.lerp(o,1-Math.pow(6e-4,t)),e.lookAt(this._camLook),e.fov=Rr(e.fov,62,.1),e.updateProjectionMatrix()}};var Bt={dash:"#131b23",dashTop:"#1b2530",hair:"rgba(110,135,158,.22)",seam:"rgba(90,115,135,.35)",shade:"#0d141b",panel:"#0a1219",ring:"#3d4f5e",tick:"#7e97a9",num:"#c8d8e4",needle:"#e2453a",wheel:"#0b1015",wheelHi:"#39485a",hub:"#0e141a",amber:"#e8a13a",skin:"#c99a6e",sleeve:"#222b35"};function Sn(s,e,t,n,i,r){let o=Math.min(r,Math.abs(n)/2,Math.abs(i)/2);s.beginPath(),s.moveTo(e+o,t),s.lineTo(e+n-o,t),s.quadraticCurveTo(e+n,t,e+n,t+o),s.lineTo(e+n,t+i-o),s.quadraticCurveTo(e+n,t+i,e+n-o,t+i),s.lineTo(e+o,t+i),s.quadraticCurveTo(e,t+i,e,t+i-o),s.lineTo(e,t+o),s.quadraticCurveTo(e,t,e+o,t),s.closePath()}function z0(s){let e=document.createElement("canvas");e.id="cabin2d",e.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;z-index:16;pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr";let t=document.createElement("canvas");t.id="cabin2d-live",t.style.cssText="position:fixed;inset:auto;display:block;z-index:17;pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr",document.body.appendChild(e),document.body.appendChild(t);let n=e.getContext("2d"),i=t.getContext("2d"),r=0,o=0,a=1,l=!1,c=null;function u(){let d=window.innerWidth||960,v=window.innerHeight||540;a=Math.min(window.devicePixelRatio||1,2),d*a>1600&&(a=1600/d),r=d,o=v;let M=Math.max(64,Math.min(r*.15,o*.2)),b=o*.8,T=r*.315,S=Math.max(26,M*.31),R=b-M,A=R-S*1.02,_=A-S*1.3;c={cx:T,wheelR:M,wheelCy:b,rimTop:R,dialR:S,dialY:A,dialDx:S*1.26,binW:Math.min(M*2.3,r*.42),binTop:_,binBottom:R+S*.45,dashTop:A+S*1.38},e.width=Math.round(r*a),e.height=Math.round(o*a),e.style.width=r+"px",e.style.height=o+"px";let y=Math.max(0,Math.round(T-M*1.3)),E=Math.round(Math.min(r-y,M*2.6)),P=Math.max(0,Math.round(c.binTop-8)),D=Math.round(o-P);c.live={x:y,y:P,w:E,h:D},t.style.left=y+"px",t.style.right="auto",t.style.top=P+"px",t.style.bottom="auto",t.style.width=E+"px",t.style.height=D+"px",t.width=Math.round(E*a),t.height=Math.round(D*a),f()}function h(d,v,M,b,T,S,R){d.save();let A=d.createRadialGradient(v,M-b*.3,b*.1,v,M,b);A.addColorStop(0,"#152735"),A.addColorStop(1,"#070d13"),d.fillStyle=A,d.beginPath(),d.arc(v,M,b,0,Math.PI*2),d.fill(),d.lineWidth=Math.max(1.5,b*.06),d.strokeStyle=Bt.ring,d.beginPath(),d.arc(v,M,b*.985,0,Math.PI*2),d.stroke();for(let _=0;_<=12;_++){let y=(-210+_*20)*Math.PI/180,E=_%3===0;d.strokeStyle=E?Bt.num:Bt.tick,d.lineWidth=Math.max(1,b*(E?.05:.028)),d.beginPath(),d.moveTo(v+Math.cos(y)*b*(E?.7:.78),M+Math.sin(y)*b*(E?.7:.78)),d.lineTo(v+Math.cos(y)*b*.9,M+Math.sin(y)*b*.9),d.stroke(),E&&(d.fillStyle=Bt.num,d.font="700 "+Math.round(b*.26)+"px Cairo, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(String(Math.round(S*_/12)),v+Math.cos(y)*b*.53,M+Math.sin(y)*b*.53))}d.fillStyle=Bt.tick,d.font="400 "+Math.round(b*.19)+"px Cairo, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(R,v,M+b*.42),d.fillStyle="#93a9ba",d.font="700 "+Math.round(b*.17)+"px Cairo, system-ui, sans-serif",d.fillText(T,v,M-b*.36),d.restore()}function f(){let d=n;d.setTransform(a,0,0,a,0,0),d.clearRect(0,0,r,o);let{cx:v,binW:M,binTop:b,binBottom:T,dashTop:S,dialR:R,dialY:A,dialDx:_}=c;d.fillStyle=Bt.shade,d.beginPath(),d.moveTo(0,0),d.lineTo(r*.04,0),d.lineTo(r*.082,S*.96),d.lineTo(0,S*.9),d.closePath(),d.fill(),d.beginPath(),d.moveTo(r,0),d.lineTo(r*.96,0),d.lineTo(r*.918,S*.96),d.lineTo(r,S*.9),d.closePath(),d.fill(),d.fillStyle=Bt.shade,d.fillRect(0,0,r,o*.072),d.strokeStyle="rgba(90,110,128,.40)",d.lineWidth=1.5,d.beginPath(),d.moveTo(0,o*.072),d.lineTo(r,o*.072),d.stroke();let y=Math.min(r*.145,190),E=y*.33,P=r*.5,D=o*.092;d.fillStyle="#16202a",Sn(d,P-y*.11,o*.062,y*.22,o*.016,3),d.fill(),d.fillStyle=Bt.shade,Sn(d,P-Math.max(5,E*.14),o*.07,Math.max(10,E*.28),D-o*.07+E*.1,4),d.fill(),d.fillStyle=Bt.panel,Sn(d,P-y/2,D,y,E,E*.3),d.fill(),d.fillStyle="#16222c",Sn(d,P-y/2+y*.04,D+E*.1,y*.92,E*.8,E*.22),d.fill(),d.strokeStyle="rgba(120,150,172,.35)",d.lineWidth=1.2,Sn(d,P-y/2+y*.04,D+E*.1,y*.92,E*.8,E*.22),d.stroke(),d.fillStyle="#101820",Sn(d,r*.105,o*.078,r*.19,o*.04,4),d.fill(),d.strokeStyle="rgba(120,150,172,.22)",d.lineWidth=1,Sn(d,r*.105,o*.078,r*.19,o*.04,4),d.stroke();let H=d.createLinearGradient(0,S,0,o);H.addColorStop(0,Bt.dashTop),H.addColorStop(.3,Bt.dash),H.addColorStop(1,"#0a1118"),d.fillStyle=H,d.beginPath(),d.moveTo(0,S+o*.018),d.quadraticCurveTo(r*.5,S-o*.014,r,S+o*.018),d.lineTo(r,o),d.lineTo(0,o),d.closePath(),d.fill(),d.strokeStyle=Bt.hair,d.lineWidth=1.6,d.beginPath(),d.moveTo(0,S+o*.018),d.quadraticCurveTo(r*.5,S-o*.014,r,S+o*.018),d.stroke(),d.strokeStyle=Bt.seam,d.lineWidth=1.2,d.beginPath(),d.moveTo(0,S+o*.08),d.quadraticCurveTo(r*.5,S+o*.052,r,S+o*.08),d.stroke();let F=v-M/2;d.fillStyle=Bt.shade,d.beginPath(),d.moveTo(F,T),d.quadraticCurveTo(F+M*.02,b,v,b),d.quadraticCurveTo(F+M*.98,b,F+M,T),d.closePath(),d.fill(),d.strokeStyle="rgba(140,170,190,.28)",d.lineWidth=1.4,d.stroke(),h(d,v-_,A,R,"\u0643\u0645/\u0633",240,"km/h"),h(d,v+_,A,R,"\u0644\u0641\u0629",8,"x1000");let U=v+M*.34;for(let J=0;J<2;J++){let ce=U+J*r*.066;d.fillStyle=Bt.panel,Sn(d,ce,S+o*.052,r*.058,o*.072,6),d.fill(),d.strokeStyle="rgba(120,150,172,.30)",d.lineWidth=1,Sn(d,ce,S+o*.052,r*.058,o*.072,6),d.stroke();for(let Re=0;Re<3;Re++)d.strokeStyle="rgba(150,180,200,.22)",d.beginPath(),d.moveTo(ce+r*.008,S+o*.068+Re*o*.016),d.lineTo(ce+r*.05,S+o*.068+Re*o*.016),d.stroke()}let B=U,k=S+o*.075,O=r*.142,z=o*.072;d.fillStyle=Bt.panel,Sn(d,B,k,O,z,6),d.fill(),d.fillStyle="#0f2a34",Sn(d,B+O*.06,k+z*.14,O*.88,z*.34,3),d.fill(),d.fillStyle="rgba(130,205,225,.60)",d.font="700 "+Math.round(o*.021)+"px Cairo, system-ui, sans-serif",d.textAlign="left",d.textBaseline="middle",d.fillText("87.5",B+O*.11,k+z*.32);let X=[Bt.needle,Bt.amber,"#4f9d5d","#8899a8"];for(let J=0;J<4;J++)d.fillStyle=X[J],Sn(d,B+O*(.09+J*.215),k+z*.62,O*.13,z*.22,2),d.fill();let de=r*.615,ye=S+o*.112,_e=r*.215,Ce=o*.112;d.fillStyle="rgba(24,33,42,.85)",Sn(d,de,ye,_e,Ce,6),d.fill(),d.strokeStyle="rgba(110,140,163,.45)",d.lineWidth=1.2,Sn(d,de,ye,_e,Ce,6),d.stroke(),d.fillStyle="rgba(190,205,218,.55)",Sn(d,de+_e*.4,ye+Ce*.16,_e*.2,Ce*.13,3),d.fill(),d.strokeStyle="rgba(110,140,163,.30)",d.beginPath(),d.moveTo(de+_e*.06,ye+Ce*.62),d.lineTo(de+_e*.94,ye+Ce*.62),d.stroke()}function p(d,v){let{cx:M,wheelCy:b,wheelR:T}=c;d.save(),d.translate(M,b),d.rotate(-v*1.7);let S=T*.2;d.lineCap="round",d.strokeStyle=Bt.wheel,d.lineWidth=S,d.beginPath(),d.arc(0,0,T-S*.5,0,Math.PI*2),d.stroke(),d.strokeStyle="rgba(120,145,168,.45)",d.lineWidth=Math.max(1.2,S*.1),d.beginPath(),d.arc(0,0,T+S*.02,0,Math.PI*2),d.stroke(),d.strokeStyle=Bt.wheelHi,d.lineWidth=S*.34,d.beginPath(),d.arc(0,0,T-S*.7,Math.PI*1.08,Math.PI*1.62),d.stroke(),d.strokeStyle=Bt.wheel,d.lineWidth=T*.08;for(let R of[Math.PI*.5,Math.PI*(7/6),Math.PI*(11/6)])d.beginPath(),d.moveTo(Math.cos(R)*T*.18,Math.sin(R)*T*.18),d.lineTo(Math.cos(R)*(T-S*.55),Math.sin(R)*(T-S*.55)),d.stroke();d.fillStyle=Bt.hub,d.beginPath(),d.arc(0,0,T*.2,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(190,205,218,.55)",d.lineWidth=Math.max(1.2,T*.012),d.beginPath(),d.arc(0,0,T*.2,0,Math.PI*2),d.stroke();for(let R of[-1,1]){let A=R*(T-S*.15);d.fillStyle=Bt.sleeve,d.beginPath(),d.ellipse(A+R*T*.15,0,T*.075,T*.085,0,0,Math.PI*2),d.fill(),d.fillStyle=Bt.skin,d.beginPath(),d.ellipse(A,0,T*.08,T*.062,0,0,Math.PI*2),d.fill();for(let _=0;_<3;_++){let y=(-.03+_*.03)*T;d.beginPath(),d.ellipse(A-R*T*.02,y,T*.05,T*.017,0,0,Math.PI*2),d.fill()}}d.restore()}function m(d,v,M){let{cx:b,dialY:T,dialR:S,dialDx:R}=c,A=(y,E)=>(-210+y/E*240)*Math.PI/180,_=(y,E)=>{d.save(),d.translate(y,T),d.rotate(E),d.strokeStyle=Bt.needle,d.lineWidth=Math.max(2,S*.075),d.lineCap="round",d.beginPath(),d.moveTo(-S*.16,0),d.lineTo(S*.8,0),d.stroke(),d.fillStyle="#1b232b",d.beginPath(),d.arc(0,0,S*.11,0,Math.PI*2),d.fill(),d.restore()};_(b-R,A(Math.max(0,Math.min(240,v)),240)),_(b+R,A(Math.max(0,Math.min(8e3,M)),8e3))}function g(){let d=s()||{},v=c.live;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height),i.setTransform(a,0,0,a,-v.x*a,-v.y*a),m(i,d.speed||0,d.rpm||0),p(i,d.steer||0)}let x=0;return window.addEventListener("resize",()=>{clearTimeout(x),x=setTimeout(u,180)}),u(),{canvas:e,update(){l&&g()},setVisible(d){d!==l&&(l=d,e.style.opacity=d?"1":"0",t.style.opacity=d?"1":"0",d&&g())},relayout:u}}var k0=(s,e,t)=>s<e?e:s>t?t:s;function G0(s){let e=new ze;e.name="player",e.visible=!1;let t=(v,M=.9)=>new oe({color:v,roughness:M,metalness:0}),n=t(13208924,.82),i=t(3108751,.9),r=t(2437435,.94),o=t(1645086,.8),a=t(1906709,.95),l=t(1380366,.6),c=(v,M,b,T,S,R)=>{let A=new ne(M,b);return A.position.set(T,S,R),A.castShadow=!0,v.add(A),A},u=new ze;u.position.y=.92,e.add(u),c(u,new te(.33,.19,.23),r,0,0,0),c(u,new te(.4,.5,.25),i,0,.34,0),c(u,new te(.42,.06,.27),i,0,.58,0);let h=new ze;h.position.set(0,.63,0),u.add(h),c(h,new qe(.055,.06,.09,8),n,0,.02,0),c(h,new te(.2,.23,.21),n,0,.16,0),c(h,new te(.215,.08,.225),a,0,.27,-.005),c(h,new te(.215,.1,.05),a,0,.19,-.1),c(h,new te(.035,.028,.02),l,-.05,.19,.106),c(h,new te(.035,.028,.02),l,.05,.19,.106);let f=(v,M,b)=>{let T=new ze;T.position.set(v,M,0),u.add(T);for(let S of b)c(T,S[0],S[1],S[2],S[3],S[4]);return T},p=f(.245,.55,[[new te(.12,.34,.13),i,0,-.17,0],[new te(.105,.3,.115),n,0,-.49,0],[new te(.1,.09,.12),n,0,-.68,.005]]),m=f(-.245,.55,[[new te(.12,.34,.13),i,0,-.17,0],[new te(.105,.3,.115),n,0,-.49,0],[new te(.1,.09,.12),n,0,-.68,.005]]),g=f(.105,-.05,[[new te(.16,.42,.17),r,0,-.21,0],[new te(.14,.38,.15),r,0,-.61,0],[new te(.155,.1,.27),o,0,-.845,.045]]),x=f(-.105,-.05,[[new te(.16,.42,.17),r,0,-.21,0],[new te(.14,.38,.15),r,0,-.61,0],[new te(.155,.1,.27),o,0,-.845,.045]]);return s.add(e),{root:e,pos:new N(0,0,0),yaw:0,speed:0,walkPhase:0,active:!1,_grid:null,_hits:[],_camWant:new N,_look:new N,place(v,M,b){this.pos.set(v,0,M),this.yaw=b,this.speed=0,this.walkPhase=0,e.position.copy(this.pos),e.rotation.y=b},setActive(v){this.active=!!v,e.visible=this.active,this.active||(this.speed=0)},setColliders(v){this._grid=v},update(v,M){let T=!!M.handbrake?6:3.3,S=M.throttle?T:M.brake?-T*.42:0;this.speed+=(S-this.speed)*Math.min(1,v*7.5),Math.abs(this.speed)<.02&&(this.speed=0);let R=2.35*(.45+.55*Math.min(1,Math.abs(this.speed)/T));this.yaw+=M.steer*R*v*(this.speed<-.15?-1:1);let A=Math.sin(this.yaw),_=Math.cos(this.yaw);if(this.pos.x+=A*this.speed*v,this.pos.z+=_*this.speed*v,this._grid){let H=this._grid.query(this.pos.x,this.pos.z,1,this._hits),F=.42;for(let U of H){let B=k0(this.pos.x,U.x0,U.x1),k=k0(this.pos.z,U.z0,U.z1),O=this.pos.x-B,z=this.pos.z-k,X=O*O+z*z;if(X<F*F){let de=Math.sqrt(X)||.001,ye=F-de;this.pos.x+=O/de*ye,this.pos.z+=z/de*ye,this.speed*=.4}}}e.position.copy(this.pos),e.rotation.y=this.yaw;let y=Math.abs(this.speed),E=Math.min(1,y/3);this.walkPhase+=v*(2.2+y*1.15)*(y>.05?1:0);let P=Math.sin(this.walkPhase)*.62*E;g.rotation.x=P,x.rotation.x=-P,p.rotation.x=-P*.75,m.rotation.x=P*.75,p.rotation.z=-.06,m.rotation.z=.06;let D=Math.abs(Math.sin(this.walkPhase))*.035*E;u.position.y=.92+D,h.rotation.y=Math.sin(this.walkPhase*.5)*.05*E,y<.05&&(g.rotation.x=x.rotation.x=0,p.rotation.x=m.rotation.x=0,u.position.y=.92)},updateCamera(v,M){let b=Math.sin(this.yaw),T=Math.cos(this.yaw),S=this._camWant.set(this.pos.x-b*3.9,2,this.pos.z-T*3.9),R=1-Math.pow(.0015,Math.max(.001,M));v.position.lerp(S,R);let A=this._look.set(this.pos.x+b*1.4,1.25,this.pos.z+T*1.4);v.lookAt(A)}}}var fM={len:4.5,width:1.8,height:1.45,wheelbase:2.7,wheelD:.65,wheelW:.22},$i=.2,tl=.33;function V0(s,e,t,n,i,r=14){let o=[];for(let a=0;a<=r;a++){let l=n+(i-n)*(a/r);o.push([s+Math.cos(l)*t,e+Math.sin(l)*t])}return o}function pM(s,e){let t=e.len/2,n=e.wheelbase/2,i=e.wheelD/2+.095,r=s==="van"?1.62:.99,o=[];return o.push([t-.1,$i]),o.push([t-.02,.34]),o.push([t,.56]),o.push([t-.03,.74]),o.push([t-.13,.88]),o.push([1.02,.965]),s==="van"?(o.push([2,.99]),o.push([2.03,1.58]),o.push([-t+.16,1.6]),o.push([-t+.02,1.44]),o.push([-t+.01,.7])):s==="pickup"?(o.push([.98,r]),o.push([-.28,r]),o.push([-.34,.92]),o.push([-t+.16,.9]),o.push([-t+.05,.82]),o.push([-t+.02,.62])):(o.push([-1.28,r]),o.push([-1.9,r-.02]),o.push([-t+.1,r-.1]),o.push([-t+.01,.72])),o.push([-t+.02,.34]),o.push([-t+.1,$i]),o.push([-n-i-.42,$i]),o.push([-n-i,$i]),o.push([-n-i,tl]),o.push(...V0(-n,tl,i,Math.PI,0)),o.push([-n+i,$i]),o.push([n-i,$i]),o.push([n-i,tl]),o.push(...V0(n,tl,i,Math.PI,0)),o.push([n+i,$i]),o.push([n+i+.42,$i]),o}function mM(s){return s==="van"?null:s==="pickup"?[[1.02,.93],[.3,1.6],[-.26,1.6],[-.3,.93]]:s==="hatch"?[[.96,.93],[.22,1.4],[-1.2,1.4],[-1.62,.93]]:[[.98,.93],[.22,1.4],[-.78,1.4],[-1.3,.93]]}function W0(s,e,t=.02){let n=new Gi;n.moveTo(s[0][0],s[0][1]);for(let r=1;r<s.length;r++)n.lineTo(s[r][0],s[r][1]);n.closePath();let i=new ys(n,{depth:e-t*2,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelSegments:2,curveSegments:6});return i.rotateY(-Math.PI/2),i.translate(e/2-t,0,0),i}function xM(s,e){let t=s.attributes.position,n=s.attributes.normal;for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i);t.setX(i,r*e(o))}return t.needsUpdate=!0,n&&(n.needsUpdate=!0),s}function X0(s={}){let e=s.kind||"sedan",t={...fM,...s.dim||{}};e==="hatch"&&(t.len=3.95),e==="pickup"&&(t.len=5.05),e==="van"&&(t.len=5.25,t.height=2.05,t.wheelbase=3.05);let n=s.paint||15922159,i=new ze;i.name="car-model";let r={body:new oe({color:n,roughness:.34,metalness:.12,name:"body_p"}),glass:new oe({color:2503741,roughness:.07,metalness:.25,name:"glass"}),dark:new oe({color:2763566,roughness:.75,metalness:.15,name:"dark"}),rubber:new oe({color:1316121,roughness:.95,name:"rubber"}),rim:new oe({color:14672872,roughness:.3,metalness:.35,name:"rim"}),lamp:new oe({color:16774878,emissive:6971196,roughness:.18,name:"lamp"}),amber:new oe({color:16753191,emissive:6961672,roughness:.3,name:"amber"}),red:new oe({color:14038058,emissive:4853e3,roughness:.3,name:"red"}),plate:new oe({color:16250866,roughness:.6,name:"plate"}),chrome:new oe({color:13620441,roughness:.25,metalness:.6,name:"chrome"})},o=(x,d,v)=>{let M=new ne(x,d);return v&&(M.name=v),M.castShadow=!0,M.receiveShadow=!0,i.add(M),M},a=(x,d,v,M,b,T,S,R)=>{let A=new ne(new te(x,d,v),M);return A.position.set(b,T,S),R&&(A.name=R),A.castShadow=!0,A.receiveShadow=!0,i.add(A),A},l=t.width/2,c=t.wheelbase/2,u=t.wheelD/2,h=t.len/2,f=-t.len/2,p=e==="van"?1.02:.99;o(W0(pM(e,t),t.width,.022),r.body,"body"),a(t.width-.26,.16,t.wheelbase+.3,r.dark,0,.22,0,"rocker");for(let x of[-1,1])a(.03,.04,t.len-.95,r.body,x*(l-.01),p-.01,.02,"shoulder");let m=mM(e);if(m){let x=xM(W0(m,t.width-.15,.012),M=>1-.15*Math.max(0,Math.min(1,(M-.93)/.67)));o(x,r.glass,"glass");let d=Math.abs(m[1][0]-m[2][0])+.16;a(t.width-.34,.05,d,r.body,0,m[1][1]+.02,(m[1][0]+m[2][0])/2,"roof");let v=(M,b,T,S,R=.1)=>{let A=T-M,_=S-b,y=Math.hypot(A,_);for(let E of[-1,1]){let P=new ne(new te(.05,y,R),r.body);P.position.set(E*.8,(b+S)/2,(M+T)/2),P.rotation.x=Math.atan2(A,_),P.rotation.z=E*.09,P.castShadow=!0,i.add(P)}};v(m[0][0],m[0][1],m[1][0],m[1][1]),v((m[1][0]+m[2][0])/2,m[1][1],(m[1][0]+m[2][0])/2,m[2][1],.07),v(m[2][0],m[2][1],m[3][0],m[3][1])}else{a(t.width-.36,.5,.04,r.glass,0,1.3,2.045,"windscreen");for(let x of[-1,1])a(.02,.48,1.24,r.glass,x*(l+.006),1.3,.3,"van-window-f"),a(.02,.48,1.52,r.glass,x*(l+.006),1.3,-1.14,"van-window-r"),a(.02,.42,.46,r.glass,x*(l+.006),1.3,-2.16,"van-window-r2"),a(.035,.52,.2,r.body,x*(l+.004),1.3,-.34,"van-pillar-b");for(let x of[-1,1])a(.62,.44,.02,r.glass,x*.44,1.34,f-.004,"van-rear-window");a(.02,1.1,.014,r.dark,0,1.04,f-.008,"van-doorline")}for(let x of[-1,1]){for(let b of[.14,-.99])a(.014,.58,.012,r.dark,x*(l-.004),.64,b,"doorline");a(.028,.05,.19,r.rim,x*(l+.008),.87,.44,"handle"),a(.028,.05,.19,r.rim,x*(l+.008),.87,-.62,"handle");let d=e==="van"?1.42:1,v=e==="van"?.06:.1;a(v,.022,.022,r.dark,x*(l+.03),d,.88,"mirror-stalk");let M=a(.05,.13,.17,r.body,x*(l+.03+v/2),d,.85,"mirror");M.rotation.y=x*.18,a(.4,.15,.07,r.lamp,x*.58,.8,h-.075,"headlight"),a(.13,.1,.06,r.amber,x*.8,.7,h-.07,"indicator"),a(.32,.13,.035,r.red,x*.58,.86,f+.055,"taillight")}if(a(.7,.17,.06,r.dark,0,.62,h-.06,"grille"),a(.72,.025,.07,r.chrome,0,.7,h-.055,"grille-trim"),a(t.width-.06,.2,.12,r.body,0,.4,h-.07,"bumper-f"),a(t.width-.1,.26,.1,r.dark,0,.17,h-.09,"valance-f"),a(.36,.11,.025,r.plate,0,.52,h+.002,"plate-f"),a(t.width-.06,.2,.12,r.body,0,.4,f+.07,"bumper-r"),a(t.width-.1,.26,.1,r.dark,0,.17,f+.09,"valance-r"),a(.36,.11,.025,r.plate,0,.6,f-.002,"plate-r"),e==="pickup"){a(t.width-.1,.1,t.len*.42,r.body,0,.86,f+t.len*.24,"bed-floor");for(let x of[-1,1])a(.07,.34,t.len*.42,r.body,x*(l-.06),1.03,f+t.len*.24,"bed-wall");a(t.width-.1,.34,.07,r.body,0,1.03,f+.1,"tailgate")}let g=[];for(let x of[1,-1])for(let d of[-1,1]){let v=new ze;v.name="wheel";let M=new ne(new qe(u,u,t.wheelW,16,1,!0),r.rubber);M.rotation.z=Math.PI/2,M.castShadow=!0,v.add(M);let b=new ne(new bn(u-.018,.032,6,16),r.rubber);b.rotation.y=Math.PI/2,b.position.x=d*(t.wheelW/2-.018),v.add(b);let T=b.clone();T.position.x=-d*(t.wheelW/2-.018),v.add(T);let S=d*(t.wheelW/2-.055),R=new ne(new qe(u*.66,u*.66,.03,16),r.rim);R.rotation.z=Math.PI/2,R.position.x=S,v.add(R);let A=new ne(new qe(u*.68,u*.62,.05,16,1,!0),r.rim);A.rotation.z=Math.PI/2,A.position.x=S+d*.025,v.add(A);for(let y=0;y<5;y++){let E=y/5*Math.PI*2+.3,P=new ne(new qe(u*.145,u*.145,.05,6),r.dark);P.rotation.z=Math.PI/2,P.position.set(S+d*.02,Math.sin(E)*u*.34,Math.cos(E)*u*.34),v.add(P)}let _=new ne(new qe(u*.18,u*.18,.055,10),r.rim);if(_.rotation.z=Math.PI/2,_.position.x=S+d*.025,v.add(_),v.position.set(d*(l-t.wheelW/2-.005),u,x*c),i.add(v),x===1){let y=new ne(new bn(u+.055,.05,6,14,Math.PI*1.05),r.body);y.position.set(d*(l-t.wheelW/2-.005),u,x*c+t.wheelW/2+.015),y.scale.x=.45,y.castShadow=!0,i.add(y)}g.push(v)}return i.userData.dim=t,i.userData.kind=e,i.userData.wheels=g,i}var Ii="1797461767";var gM=[14606046,2830134,9051935,2047851,11580600,7040884,13214247,2445375,8014378,4013373,10134440,14207400];function yM(){let s=[],e=new te(1.78,.72,4.15);e.translate(0,.72,0),s.push(e);let t=new te(1.58,.6,1.95);t.translate(0,1.34,-.15),s.push(t);let n=new qe(.33,.33,.22,6);n.rotateZ(Math.PI/2);for(let[r,o]of[[-.86,1.32],[.86,1.32],[-.86,-1.32],[.86,-1.32]]){let a=n.clone();a.translate(r,.33,o),s.push(a)}let i=st(s,!1);return i.computeVertexNormals(),i}var zn=[{kind:"sedan",len:4.55},{kind:"hatch",len:3.95},{kind:"pickup",len:5.05},{kind:"van",len:5.25}];var q0=gM.map(s=>new Ae(s)),nl=s=>q0[s%q0.length].clone();function Y0(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute("uv",new gt(new Float32Array(e.attributes.position.count*2),2)),e}function _M(s,e){s.updateMatrixWorld(!0);let t=new Ct().setFromObject(s),n=t.getSize(new N);n.x>n.z&&(s.rotation.y=Math.PI/2,s.updateMatrixWorld(!0),t=new Ct().setFromObject(s),t.getSize(n)),s.scale.multiplyScalar(e/n.z),s.rotation.y+=Math.PI,s.updateMatrixWorld(!0),t=new Ct().setFromObject(s);let i=t.getCenter(new N);return s.position.x-=i.x,s.position.z-=i.z,s.position.y-=t.min.y,s.updateMatrixWorld(!0),s}var il=null;function MM(){if(il)return il;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.55,"rgba(0,0,0,0.30)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new dt(s);return n.colorSpace=$e,il=new ut({map:n,transparent:!0,depthWrite:!1,opacity:.85}),il}async function Z0(s,e=12,t=null,n={x:0,z:-160}){e=Math.max(0,Math.min(e|0,24));let i=[];for(let R of We.aveX)for(let A=-250;A<250;A+=9+Math.random()*8){if(Math.random()<.82||Math.abs(R-n.x)>200&&Math.random()<.6||We.stZ.some(y=>Math.abs(A-y)<Ht(y)/2+9))continue;let _=Math.random()<.5?1:-1;i.push({x:R+_*(We.aveW/2-1.3),z:A,ry:_>0?Math.PI:0})}for(let R of We.stZ)for(let A=-250;A<250;A+=9+Math.random()*8){if(Math.random()<.82||Math.abs(R-n.z)>200&&Math.random()<.6||We.aveX.some(y=>Math.abs(A-y)<We.aveW/2+9))continue;let _=Math.random()<.5?1:-1;i.push({x:A,z:R+_*(Ht(R)/2-1.3),ry:_>0?-Math.PI/2:Math.PI/2})}let r=e+i.length,o=new ze;o.name="traffic";let a=zn.map(()=>[]),l=[];for(let R=0;R<zn.length;R++){let A=zn[R],_=_M(X0({kind:A.kind}),A.len);{_.updateMatrixWorld(!0);let E=[],P=[];_.traverse(H=>{H.isMesh&&(/^(tyre|tire)/i.test(H.name||"")?E.push(H):/^rim/i.test(H.name||"")&&P.push(H))});let D=new oe({color:2763566,roughness:.9,metalness:.1});for(let H of P){let F=new Ct().setFromObject(H),U=F.getCenter(new N),B=F.getSize(new N),k=null,O=1e9;for(let _e of E){let Ce=new Ct().setFromObject(_e),J=Ce.getCenter(new N),ce=Ce.getSize(new N),Re=Math.hypot(J.x-U.x,J.z-U.z);Re<O&&(O=Re,k={tc:J,ts:ce})}if(!k||O>.6)continue;let z=U.x>=0?1:-1,X=k.tc.x+z*(k.ts.x/2+B.x/2+.006);H.position.x+=X-U.x,H.updateMatrixWorld(!0);let de=X+z*(B.x/2+.004),ye=B.y*.26;for(let _e=0;_e<5;_e++){let Ce=_e/5*Math.PI*2,J=new ne(new qe(B.y*.075,B.y*.075,.012,8),D);J.rotation.z=Math.PI/2,J.position.set(de,U.y+Math.sin(Ce)*ye,U.z+Math.cos(Ce)*ye),_.add(J)}}}let y=new Map;_.traverse(E=>{if(!E.isMesh||!E.geometry||!E.material)return;let P=E.material.uuid;y.has(P)||y.set(P,{mat:E.material,geos:[]});let D=Y0(E.geometry.clone());D.applyMatrix4(E.matrixWorld),y.get(P).geos.push(D)});{let E=new Ke(2.9,5.1);E.rotateX(-Math.PI/2),E.translate(0,.035,0),y.set("blob",{mat:MM(),geos:[E],blob:!0})}for(let[,E]of y){if(!E.geos.length)continue;let P=st(E.geos,!1);if(!P)continue;let D=E.mat.clone();D.side=_n,D.metalness>.2&&(D.metalness=.12,D.roughness=.45),/^rim/i.test(D.name||"")&&(D.color=new Ae(15133164),D.roughness=.34,D.metalness=.28,D.emissive=new Ae(1316378));let H=new Et(P,D,r);H.castShadow=!E.blob&&!/^(plate|lamp|amber|red|chrome|dark)$/.test(D.name||""),H.frustumCulled=!1,E.blob&&(H.renderOrder=2,H.name="traffic-blob-"+R),H.userData.tint=/_(p|pd)$/.test(D.name||""),a[R].push(H),o.add(H)}try{let E=[],P=new Ae;_.updateMatrixWorld(!0),_.traverse(F=>{if(!F.isMesh||!F.geometry)return;let U=Y0(F.geometry.clone());U.applyMatrix4(F.matrixWorld),P.copy(F.material.color||new Ae(16777215));let B=U.attributes.position.count,k=new Float32Array(B*3);for(let O=0;O<B;O++)k[O*3]=P.r,k[O*3+1]=P.g,k[O*3+2]=P.b;U.setAttribute("color",new gt(k,3)),E.push(U)});let D=E.length?st(E,!1):yM(),H=new Et(D,new oe({vertexColors:!0,roughness:.55,metalness:.05}),r);H.frustumCulled=!1,H.castShadow=!1,H.name="traffic-lod-"+R,l.push(H),o.add(H)}catch(E){console.warn("traffic lod",A.kind,E)}}let c=[];{let R=new ke,A=new xt,_=new Nt,y=new N,E=new N(1,1,1);i.forEach(P=>{_.set(0,P.ry,0),A.setFromEuler(_),y.set(P.x,0,P.z),R.compose(y,A,E),c.push(R.clone())});for(let P=0;P<zn.length;P++){let D=0;for(let F=0;F<r;F++)if(!(F<e||F%zn.length!==P)){for(let U of a[P])U.setMatrixAt(D,c[F-e]),U.userData.tint&&U.setColorAt(D,nl(F));D++}for(let F of a[P])F.count=D,F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0);let H=l[P];if(H){let F=0;for(let U=0;U<r;U++)U<e||U%zn.length!==P||(H.setMatrixAt(F,c[U-e]),H.setColorAt(F,nl(U)),F++);H.count=F,H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0}}}s.add(o);let u=We,h=[],f=[-330,120],p=[-330,330];for(let R=0;R<e;R++){let A=Math.random()<.62,_,y,E,P;if(A){let D=Math.random()<.45?u.aveX.reduce((F,U)=>Math.abs(U-n.x)<Math.abs(F-n.x)?U:F,u.aveX[0]):u.aveX[Math.random()*u.aveX.length|0];E=Math.random()<.5?1:-1;let H=Math.random()<.5?2.9:6.2;_=D+(E>0?-H:H),y=Math.random()<.7?n.z+(Math.random()-.5)*240:f[0]+Math.random()*(f[1]-f[0]),P="z"}else{let D=Math.random()<.45?u.stZ.reduce((F,U)=>Math.abs(U-n.z)<Math.abs(F-n.z)?U:F,u.stZ[0]):u.stZ[Math.random()*u.stZ.length|0];E=Math.random()<.5?1:-1;let H=Math.random()<.5?2.4:4.8;y=D+(E>0?H:-H),_=Math.random()<.7?n.x+(Math.random()-.5)*240:p[0]+Math.random()*(p[1]-p[0]),P="x"}Math.hypot(_-n.x,y-n.z)<28&&(_+=40*(Math.random()<.5?1:-1)),h.push({x:_,z:y,dir:E,axis:P,speed:7+Math.random()*6,baseSpeed:7+Math.random()*6,type:R%zn.length})}{let R=u.aveX.reduce((_,y)=>Math.abs(y-n.x)<Math.abs(_-n.x)?y:_,u.aveX[0]),A=Math.min(7,h.length);for(let _=0;_<A;_++){let y=_%2===0?-1:1;h[_].axis="z",h[_].dir=y,h[_].x=R+(y>0?-2.9:2.9),h[_].z=n.z+y*(14+_*11)}}let m=new Nt,g=new xt,x=new N,d=new N(1,1,1),v=42,M=16900,b=v*v,T=h.map(()=>new ke);function S(R,A,_){for(let U=0;U<h.length;U++){let B=h[U],k=!1;for(let X of h){if(X===B||X.axis!==B.axis||Math.sign(X.dir)!==Math.sign(B.dir)||!(B.axis==="z"?Math.abs(X.x-B.x)<1.6:Math.abs(X.z-B.z)<1.6))continue;let ye=B.axis==="z"?(X.z-B.z)*B.dir:(X.x-B.x)*B.dir;if(ye>0&&ye<13){k=!0;break}}!k&&_&&_.stopFor(B)&&(k=!0);let O=k?0:B.baseSpeed;B.speed+=(O-B.speed)*Math.min(1,R*1.6),B.axis==="z"?(B.z+=B.dir*B.speed*R,B.z>f[1]&&(B.z=f[0]),B.z<f[0]&&(B.z=f[1])):(B.x+=B.dir*B.speed*R,B.x>p[1]&&(B.x=p[0]),B.x<p[0]&&(B.x=p[1]));let z=B.axis==="z"?B.dir>0?0:Math.PI:B.dir>0?Math.PI/2:-Math.PI/2;m.set(0,z,0),g.setFromEuler(m),x.set(B.x,0,B.z),T[U].compose(x,g,d)}let y=A?A.x:0,E=A?A.z:0,P=zn.map(()=>[]),D=zn.map(()=>[]),H=6,F=[];for(let U=0;U<r;U++){let B=U<e,k=B?h[U].x:i[U-e].x,O=B?h[U].z:i[U-e].z,z=k-y,X=O-E,de=z*z+X*X;if(de>M)continue;let ye=U%zn.length;B?de>b?D[ye].push(U):F.push([de,U]):de>b?D[ye].push(U):P[ye].push(U)}F.sort((U,B)=>U[0]-B[0]);for(let U=0;U<F.length;U++){let B=F[U][1],k=B%zn.length;U<H?P[k].push(B):D[k].push(B)}for(let U=0;U<zn.length;U++){let B=P[U];for(let O of a[U]){for(let z=0;z<B.length;z++){let X=B[z];O.setMatrixAt(z,X<e?T[X]:c[X-e]),O.userData.tint&&O.setColorAt(z,nl(X))}O.count=B.length,O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0)}let k=l[U];if(k){let O=D[U];for(let z=0;z<O.length;z++){let X=O[z];k.setMatrixAt(z,X<e?T[X]:c[X-e]),k.setColorAt(z,nl(X))}k.count=O.length,k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0}}}return S(.016),{group:o,cars:h,update:S,typeMeshes:a,typeLod:l,types:zn.length}}function K0(s){let e=new Map,t=new Map,n=s.clone();return $0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)$0(s.children[n],e.children[n],t)}var bM=2236446,J0=1315343,vM=9062978,EM=16184042;function Ji(s,e){let t=new Ae(e),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=t.r,i[r*3+1]=t.g,i[r*3+2]=t.b;s.setAttribute("color",new gt(i,3));for(let r of Object.keys(s.attributes))["position","normal","uv","color"].includes(r)||s.deleteAttribute(r);return s.attributes.uv||s.setAttribute("uv",new gt(new Float32Array(n*2),2)),s}function ti(s,e,t){let n=s.length,i=[],r=[];for(let h=0;h<n;h++){let f=s[h],p=f.x||0,m=f.z||0;for(let g=0;g<e;g++){let x=g/e*Math.PI*2;i.push(p+Math.cos(x)*f.rx,f.y,m+Math.sin(x)*f.rz)}}for(let h=0;h<n-1;h++)for(let f=0;f<e;f++){let p=h*e+f,m=h*e+(f+1)%e,g=(h+1)*e+f,x=(h+1)*e+(f+1)%e;r.push(p,g,m,m,g,x)}let o=s[0],a=s[n-1],l=i.length/3;i.push(o.x||0,o.y,o.z||0);let c=i.length/3;i.push(a.x||0,a.y,a.z||0);for(let h=0;h<e;h++){r.push(l,(h+1)%e,h);let f=(n-1)*e;r.push(c,f+h,f+(h+1)%e)}let u=new Ut;return u.setAttribute("position",new Mt(i,3)),u.setIndex(r),u.computeVertexNormals(),Ji(u,t)}function Ar(s,e,t,n,i,r,o,a){let l=new te(s,e,t);return a&&(l.rotateX(a[0]||0),l.rotateY(a[1]||0),l.rotateZ(a[2]||0)),l.translate(n,i,r),Ji(l,o)}function sl(s,e,t,n,i,r=1,o=1,a=1){let l=new yt(s,12,9);return l.scale(r,o,a),l.translate(e,t,n),Ji(l,i)}var j0=new oe({vertexColors:!0,roughness:.82,metalness:.02}),rl=.91;var qt=1.44,yu=1.545,SM=.25,TM=.18,wM=.22;function Q0(s,e){let{cloth:t,pants:n,skin:i,hair:r,hairKind:o,h:a=1.75,build:l=1}=e,c=s()<.5?-1:1,u=.1+s()*.1,h=n||t,f=new ze,p=[],m=l,g=1.625;p.push(ti([{y:rl-.07,rx:.166*m,rz:.106*m},{y:rl,rx:.178*m,rz:.112*m},{y:1,rx:.16*m,rz:.102*m},{y:1.085,rx:.145*m,rz:.094*m},{y:1.2,rx:.166*m,rz:.104*m},{y:1.312,rx:.185*m,rz:.112*m},{y:qt-.02,rx:.196*m,rz:.108*m},{y:qt+.015,rx:.172*m,rz:.1*m},{y:qt+.04,rx:.132*m,rz:.09*m},{y:qt+.058,rx:.08*m,rz:.076*m}],16,t)),p.push(ti([{y:qt+.02,rx:.058,rz:.056},{y:yu+.005,rx:.05,rz:.05}],10,i));let x=new yt(.1,16,12);x.scale(TM/2/.1,SM/2/.1,wM/2/.1),x.translate(0,g,.004),p.push(Ji(x,i)),p.push(ti([{y:g-.03,rx:.062,rz:.072,z:.006},{y:g-.085,rx:.05,rz:.058,z:.004},{y:g-.115,rx:.03,rz:.036,z:.004}],12,i));let d=.033,v=g+.004,M=.107;for(let _ of[-1,1])p.push(sl(.0145,_*d,v,M,EM,1,.82,.5)),p.push(sl(.0098,_*d,v,M+.004,1905936,1,1,.55)),p.push(Ar(.052,.016,.018,_*d,v+.036,.112,r,[0,0,_*.14])),p.push(Ar(.05,.008,.006,_*d,v+.024,.111,0)),p.push(sl(.021,_*.083,g-.006,.006,i,.5,1,.85));p.push(ti([{y:g+.03,rx:.013,rz:.013,z:.11},{y:g-.002,rx:.017,rz:.024,z:.121},{y:g-.034,rx:.019,rz:.026,z:.121}],8,i)),p.push(Ar(.046,.011,.012,0,g-.068,.114,vM));let b=g+.014,T=-.036;if(o==="hijab"){let _=new yt(.1,16,12);_.scale(.086/.1,.128/.1,.108/.1),_.translate(0,b+.004,-.03),p.push(Ji(_,r)),p.push(ti([{y:yu-.02,rx:.09,rz:.098,z:-.02},{y:qt-.06,rx:.1,rz:.104,z:-.038},{y:qt-.16,rx:.106,rz:.1,z:-.048}],12,r))}else if(o==="cap"){let _=new yt(.1,14,10,0,Math.PI*2,0,Math.PI*.55);_.scale(.084/.1,.128/.1,.106/.1),_.translate(0,b+.008,-.004),p.push(Ji(_,r)),p.push(Ar(.17,.014,.085,0,b+.03,.086,r,[-.06,0,0]))}else if(o==="taqiyah"){let _=new yt(.1,14,10,0,Math.PI*2,0,Math.PI*.5);_.scale(.083/.1,.126/.1,.105/.1),_.translate(0,b+.012,-.006),p.push(Ji(_,r))}else if(o!=="bald"){let _=o==="longhair"?.075:0,y=new yt(.1,14,11);y.scale(.084/.1,(.122+_)/.1,.104/.1),y.translate(0,b+.006,T),p.push(Ji(y,r));for(let E of[-1,1])p.push(sl(.026,E*.074,g+.03,-.01,r,.55,1.15,.75));_>0&&p.push(ti([{y:g-.02,rx:.086,rz:.098,z:-.026},{y:yu-.1,rx:.078,rz:.086,z:-.036}],12,r))}for(let _ of[-1,1]){let y=_*.14*m,E=_*.196*m,P=_*.192*m;p.push(ti([{y:qt-.01,x:_*.132*m,rx:.074,rz:.076},{y:qt-.045,x:_*.175*m,rx:.064,rz:.066},{y:qt-.12,x:E*.92,rx:.055,rz:.057},{y:qt-.3,x:E,rx:.045,rz:.047},{y:qt-.43,x:E+_*.006,z:.008,rx:.043,rz:.045}],10,t)),p.push(ti([{y:qt-.415,x:E+_*.005,z:.008+(_===c?.05:0),rx:.042,rz:.044},{y:qt-.545,x:P,z:.014+(_===c?.1:0),rx:.031,rz:.03},{y:qt-.585,x:P+_*.002,z:.016,rx:.036,rz:.019},{y:qt-.66,x:P+_*.003,z:.018,rx:.038,rz:.018},{y:qt-.7,x:P+_*.004,z:.019,rx:.034,rz:.016},{y:qt-.728,x:P+_*.004,z:.02,rx:.026,rz:.013}],10,i)),p.push(ti([{y:qt-.575,x:P-_*.03,z:.022,rx:.014,rz:.014},{y:qt-.625,x:P-_*.034,z:.03,rx:.013,rz:.013},{y:qt-.66,x:P-_*.032,z:.036,rx:.01,rz:.01}],6,i))}let S=st(p,!1),R=new ne(S,j0);R.castShadow=!1,R.receiveShadow=!1,f.add(R);let A=[];for(let _ of[-1,1]){let y=[],E=_*.1*m;y.push(ti([{y:.03,x:E,rx:.078*m,rz:.082*m},{y:-.1,x:E,rx:.073*m,rz:.077*m},{y:-.3,x:E,rx:.062*m,rz:.064*m},{y:-.42,x:E,rx:.056*m,rz:.058*m},{y:-.5,x:E,rx:.059*m,rz:.061*m},{y:-.7,x:E,rx:.047*m,rz:.049*m},{y:-.82,x:E,rx:.04*m,rz:.042*m}],10,h)),y.push(ti([{y:-.8,x:E,z:.004,rx:.044*m,rz:.046},{y:-.84,x:E,z:.014,rx:.046*m,rz:.07},{y:-.872,x:E,z:.048,rx:.046*m,rz:.098},{y:-.888,x:E,z:.052,rx:.04*m,rz:.086}],12,bM)),y.push(Ar(.07*m,.03,.075,E,-.884,-.03,J0)),y.push(Ar(.092*m,.018,.25,E,-.899,.045,J0));let P=st(y,!1),D=new ne(P,j0);D.castShadow=!1,D.position.set(0,rl,0),f.add(D),A.push(D)}return f.scale.setScalar(a/1.75),A[0].rotation.x=u,A[1].rotation.x=-u*.7,f.userData.legs=A,f.userData.stance=u,f.userData.hipY=rl*(a/1.75),f.userData.height=a,f}function ep(s,e,t){let n=s.userData.legs;if(!n)return;let i=Math.min(.55,.18+t*.2),r=Math.sin(e),o=s.userData.stance||0;n[0].rotation.x=o+r*i,n[1].rotation.x=-o*.7-r*i}var RM=[16052712,15328470,14673642,14144196,13226710,15722194],tp=[8363972,14209732,11058384,12898504,14270640,9413304,14735560],AM=[14242639,4161471,5217914,14723132,9067176,15000804,3108751,12867407],CM=[3095112,3947584,4866104,2832947,3488063],IM=[11553386,6965898,4161418,12610122,9079472,13676608,3099242],PM=[2039590,2829107,3813183,2767428,4865850,5917266],LM=[1842210,2832986,7027274,14208960,9071178,3824202,11575488,4868690,13220008],DM=[1709072,2365970,3811866,4864554,2038296],NM=[10132118,12104876,13683908],UM=[3099242,9056047,3815994,14209728,3107402],HM=[13081195,11565906,9263674,14726282,7029542,11040848],FM=[{url:"assets/models/char-m1.glb?v="+Ii,clip:/^walk$/,gender:"m"},{url:"assets/models/char-m2.glb?v="+Ii,clip:/^walk$/,gender:"m"},{url:"assets/models/char-m3.glb?v="+Ii,clip:/^walk$/,gender:"m"},{url:"assets/models/char-f1.glb?v="+Ii,clip:/^walk$/,gender:"f"},{url:"assets/models/char-f2.glb?v="+Ii,clip:/^walk$/,gender:"f"},{url:"assets/models/char-f3.glb?v="+Ii,clip:/^walk$/,gender:"f"}];var xn=s=>s[Math.random()*s.length|0],_u=s=>Math.random()<s;function BM(s){let e=null;return s.traverse(t=>{if(!t.isBone)return;let n=t.name.toLowerCase();n.includes("head")&&(n.includes("end")||(e=t))}),e}async function np(s,e=32,t={x:0,z:-160}){let n=new wr,i=[];for(let m of FM)try{let g=await n.loadAsync(m.url),x=m.clip&&g.animations.find(b=>m.clip.test(b.name))||g.animations[0];if(!x)continue;let d=new Ct().setFromObject(g.scene),v=d.max.y-d.min.y,M=v>.01?1.72/v:1;i.push({scene:g.scene,clip:x,scale:M,gender:m.gender})}catch(g){console.warn("ped model failed",m.url,g)}let r=!1;r||console.warn("pedestrians: no rigged models yet, billboards only");let o=new ze;o.name="pedestrians",s.add(o);let a=[],l={x0:t.x-165,x1:t.x+165,z0:t.z-150,z1:t.z+185};for(let m=0;m<e;m++){let g=r?i[m%i.length]:{gender:m%2?"f":"m",scene:null,clip:null,scale:1},x=g.gender==="f",d=r?K0(g.scene):new ze,v=_u(.22)?"old":_u(.2)?"young":"adult",M=xn(x?["abaya","abaya","dress","shirt","hijabplain"]:["thobe","thobe","shirt","tshirt","suit"]),b=xn(x?["hijab","hijab","hijab","hijab","longhair","hair"]:["hair","hair","hair","cap","taqiyah","bald"]),T;M==="thobe"?T=xn(RM):M==="abaya"?T=xn(PM):M==="dress"?T=xn(IM):M==="shirt"?T=xn(tp):M==="tshirt"?T=xn(AM):M==="suit"?T=xn(CM):T=xn(tp);let S=xn(b==="hijab"?LM:v==="old"?NM:b==="cap"?UM:DM);d.traverse(X=>{if(!X.isMesh||(X.castShadow=!1,X.receiveShadow=!1,X.frustumCulled=!0,!X.material))return;let de=X.material.clone(),ye=new Ae(T);de.color=new Ae(16777215).lerp(ye,.62),de.roughness=.85,de.metalness=.02,X.material=de});let R=null;if(!r){let X=v==="old"?1.6+Math.random()*.06:1.63+Math.random()*.22,de=.86+Math.random()*.34,ye=b==="hair"?(_u(.3),"short"):b,_e=M==="thobe"||M==="abaya"||M==="dress"||M==="hijabplain",Ce=Re=>{let Ie=new Ae(Re);return .299*Ie.r+.587*Ie.g+.114*Ie.b},J=[2238522,4014928,7037266,10260340,1778480,4866104,13222836,3095370],ce=T;if(!_e){let Re=Ce(T),Ie=J[0],De=-1;for(let q of J){let he=Math.abs(Ce(q)-Re);he>De&&(De=he,Ie=q)}ce=Ie}R=Q0(Math.random,{cloth:T,pants:ce,skin:xn(HM),hair:S,hairKind:ye,h:X,build:de}),d.add(R)}let A=v==="old"?.92+Math.random()*.05:.95+Math.random()*.11,_=.94+Math.random()*.14,y=g.scale;r&&d.scale.set(y*_,y*A,y*_);let E=new ze;E.scale.setScalar(1/(y*A)),d.add(E),d.updateMatrixWorld(!0);let P=BM(d);if(P){let X=.94+Math.random()*.12;P.scale.multiplyScalar(X)}let D=new So(d),H=null;g.clip&&(H=D.clipAction(g.clip),H.play(),H.time=Math.random()*g.clip.duration,H.timeScale=v==="old"?.72+Math.random()*.16:.9+Math.random()*.35);let F=Math.random()<.55,U=2.5+Math.random()*1.7,B,k,O;if(F){let X=We.aveX[Math.random()*We.aveX.length|0],de=Math.random()<.5?1:-1;k=X+de*(We.aveW/2+U),O=t.z+(Math.random()-.5)*155,B=!1}else{let X=We.stZ[Math.random()*We.stZ.length|0],de=Math.random()<.5?1:-1;k=X+de*(Ht(X)/2+U),O=t.x+(Math.random()-.5)*175,B=!0}let z={obj:d,legModel:R,phase:Math.random()*6.28,mixer:D,action:H,alongX:B,fixed:k,t:O,dir:Math.random()<.5?1:-1,speed:v==="old"?.7+Math.random()*.3:1+Math.random()*.55,bounds:l};o.add(d),z.bill=null,a.push(z)}let c=new xt,u=new Nt;function h(m,g){let x=We.aveX[0],d=1e9;for(let T of We.aveX){let S=Math.abs(T-g.x);S<d&&(d=S,x=T)}let v=We.stZ[0],M=1e9;for(let T of We.stZ){let S=Math.abs(T-g.z);S<M&&(M=S,v=T)}let b=2.5+Math.random()*1.7;Math.random()<.55||M>140?(m.alongX=!1,m.fixed=x+(Math.random()<.5?1:-1)*(We.aveW/2+b),m.t=g.z+(Math.random()-.5)*130):(m.alongX=!0,m.fixed=v+(Math.random()<.5?1:-1)*(Ht(v)/2+b),m.t=g.x+(Math.random()-.5)*130);for(let T=0;T<12;T++){let S=m.alongX?m.t:m.fixed,R=m.alongX?m.fixed:m.t;if(!On(S,R,9))break;m.t+=(Math.random()<.5?-1:1)*(12+Math.random()*20)}}function f(m,g){for(let x of We.aveX){let d=We.aveW/2+.9;Math.abs(m-x)<d&&(m=x+(Math.sign(m-x)||1)*d)}for(let x of We.stZ){let d=Ht(x)/2+.9;Math.abs(g-x)<d&&(g=x+(Math.sign(g-x)||1)*d)}return{x:m,z:g}}function p(m,g){for(let x of a){let d=x.t;x.t+=x.dir*x.speed*m;let v=x.alongX?[x.bounds.x0,x.bounds.x1]:[x.bounds.z0,x.bounds.z1];x.t>v[1]&&(x.t=v[1],x.dir=-1),x.t<v[0]&&(x.t=v[0],x.dir=1);let M=x.alongX?x.t:x.fixed,b=x.alongX?x.fixed:x.t;if(On(M,b,7)){x.dir=-x.dir;for(let R=0;R<40;R++){x.t+=x.dir*2.5;let A=x.alongX?x.t:x.fixed,_=x.alongX?x.fixed:x.t;if(!On(A,_,7))break}M=x.alongX?x.t:x.fixed,b=x.alongX?x.fixed:x.t}if(x.alongX){let R=We.stZ[0],A=1e9;for(let y of We.stZ){let E=Math.abs(b-y);E<A&&(A=E,R=y)}let _=Ht(R)/2+1;A<_&&(x.fixed=R+(Math.sign(b-R)||1)*_,b=x.fixed)}else{let R=We.aveX[0],A=1e9;for(let y of We.aveX){let E=Math.abs(M-y);E<A&&(A=E,R=y)}let _=We.aveW/2+1;A<_&&(x.fixed=R+(Math.sign(M-R)||1)*_,M=x.fixed)}let T=f(M,b);if((T.x!==M||T.z!==b)&&(M=T.x,b=T.z,x.alongX?(x.t=M,x.fixed=b):(x.fixed=M,x.t=b)),x.obj.position.set(M,.16,b),g){let R=M-g.x,A=b-g.z;R*R+A*A>16900&&h(x,g)}let S=x.alongX?x.dir>0?Math.PI/2:-Math.PI/2:x.dir>0?0:Math.PI;u.set(0,S,0),c.setFromEuler(u),x.obj.quaternion.copy(c),x.action&&x.mixer.update(m),x.legModel&&(x.phase+=m*(2.2+x.speed*2.1),ep(x.legModel,x.phase,x.speed))}if(g){for(let x of a){let d=x.obj.position.x-g.x,v=x.obj.position.z-g.z;x.d2=d*d+v*v,x.bill&&x.bill.position.set(x.obj.position.x,.16+.88,x.obj.position.z)}for(let x of a){let d=x.d2<3364;x.obj.visible!==d&&(x.obj.visible=d),x.action&&(x.action.paused=x.d2>1600)}}}return p(.016),{group:o,peds:a,update:p,layout:{aveX:We.aveX.slice(),aveW:We.aveW,stZ:We.stZ.slice(),roadW:Ht}}}var Cr=[{z:2,x:0,t:11},{z:1,x:0,t:2.6},{z:0,x:2,t:11},{z:0,x:1,t:2.6}],OM=16722458,zM=16756768,kM=3072106;function ip(s){let e=[];for(let g of We.aveX)for(let x of We.stZ)e.push({x:g,z:x,w:We.aveW,d:Ht(x)});let t=new te(.15,.19,.07),n={x:{0:[],1:[],2:[]},z:{0:[],1:[],2:[]}},i=new ke,r=new xt,o=new Nt,a=new N,l=new N(1,1,1);for(let g of e){let x=g.w/2+.75,d=g.d/2+.75,v=[{x:g.x-x,z:g.z-d,ry:Math.PI*.5,axis:"x"},{x:g.x+x,z:g.z+d,ry:-Math.PI*.5,axis:"x"},{x:g.x+x,z:g.z-d,ry:Math.PI,axis:"z"},{x:g.x-x,z:g.z+d,ry:0,axis:"z"}];for(let M of v){let b=Math.cos(M.ry),T=Math.sin(M.ry),S=[{lz:.4,rows:[[5.36,0],[5,1],[4.64,2]]},{lz:3.32,rows:[[5.33,0],[5,1],[4.67,2]]}];for(let R of S)for(let[A,_]of R.rows){let y=R.lz,E=0,P=M.x+E*b+y*T,D=M.z-E*T+y*b;o.set(0,M.ry,0),r.setFromEuler(o),a.set(P,A,D),i.compose(a,r,l),n[M.axis][_].push(i.clone())}}}let c={},u=new ze;u.name="signals";let h={0:OM,1:zM,2:kM};for(let g of["x","z"])for(let x of[0,1,2]){let d=n[g][x];if(!d.length)continue;let v=new ut({color:h[x]}),M=new Et(t,v,d.length);d.forEach((b,T)=>M.setMatrixAt(T,b)),M.instanceMatrix.needsUpdate=!0,M.frustumCulled=!1,c[g+x]=M,u.add(M)}s.add(u);let f=0,p=0,m=()=>{let g=Cr[f];for(let x of["x","z"])for(let d of[0,1,2]){let v=c[x+d];v&&(v.visible=g[x]===d)}};return m(),{group:u,intersections:e,get phase(){return Cr[f]},state(g){return Cr[f][g]},stopFor(g){if(Cr[f][g.axis]===2)return!1;for(let x of e)if(g.axis==="z"){if(Math.abs(x.x-g.x)>13)continue;let d=(x.z-g.z)*g.dir;if(d>0&&d<11)return!0}else{if(Math.abs(x.z-g.z)>13)continue;let d=(x.x-g.x)*g.dir;if(d>0&&d<11)return!0}return!1},update(g){p+=g,p>=Cr[f].t&&(p=0,f=(f+1)%Cr.length,m())}}}var GM=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"],zo=s=>String(Math.round(s)).split("").map(e=>GM[+e]??e).join("");function VM(){let s=new ze,e=n=>new oe({color:n,roughness:.92}),t=(n,i,r,o,a,l,c)=>{let u=new ne(new te(n,i,r),e(c));return u.position.set(o,a,l),u.castShadow=!0,s.add(u),u};return t(.42,.6,.24,0,1.18,0,10242618),t(.36,.44,.22,0,.62,0,2831940),t(.15,.42,.17,-.1,.22,0,2239286),t(.15,.42,.17,.1,.22,0,2239286),t(.11,.4,.13,-.27,1.18,0,10242618),t(.11,.4,.13,.27,1.18,0,10242618),t(.19,.21,.19,0,1.58,0,13208924),t(.21,.08,.21,0,1.71,0,2365973),s}function sp(s,e=2.4){let t=new ne(new bn(e,.14,8,28),new ut({color:s,transparent:!0,opacity:.85}));return t.rotation.x=-Math.PI/2,t}function rp(s){let e=new ze,t=new ne(new xs(.45,1,4),new ut({color:s}));t.rotation.x=Math.PI,t.position.y=3.2,e.add(t);let n=new ne(new yt(.34,10,8),new ut({color:s}));return n.position.y=3.9,e.add(n),e}function op(s,e={}){let t={money:0,phase:"pickup",target:new N,distance:0,trips:0,onMessage:null},n=sp(16765286),i=sp(3072106);n.visible=!1,i.visible=!1,s.add(n),s.add(i);let r=rp(16765286),o=rp(3072106);r.visible=!1,o.visible=!1,s.add(r),s.add(o);let a=VM();a.visible=!1,s.add(a);let l=m=>{t.onMessage&&t.onMessage(m)},c=(m,g,x,d)=>{for(let v=0;v<40;v++){let M=Math.random()*Math.PI*2,b=x+Math.random()*(d-x),T=m+Math.cos(M)*b,S=g+Math.sin(M)*b,R=We.aveX[0],A=1e9;for(let y of We.aveX){let E=Math.abs(T-y);E<A&&(A=E,R=y)}if(A<40)return new N(R+(Math.random()<.5?-1:1)*7.5,0,S);let _=We.stZ[0];A=1e9;for(let y of We.stZ){let E=Math.abs(S-y);E<A&&(A=E,_=y)}if(A<30)return new N(T,0,_+(Math.random()<.5?-1:1)*5.5)}return new N(m+7.5,0,g+40)},u=null,h=m=>{t.phase="pickup";let g=c(m.x,m.z,55,130);t.target.copy(g),n.position.set(g.x,.07,g.z),r.position.set(g.x,0,g.z),a.position.set(g.x+1.6,0,g.z+1.2),n.visible=r.visible=a.visible=!0,i.visible=o.visible=!1,l("\u062A\u0627\u0643\u0633\u064A \u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629 \u2014 \u0631\u0627\u0643\u0628 \u0645\u0633\u062A\u0646\u064A \u0639\u0644\u0649 \u0628\u0639\u062F "+zo(m.distanceTo(g))+" \u0645\u062A\u0631")},f=m=>{t.phase="drop";let g=c(m.x,m.z,140,260);t.target.copy(g),i.position.set(g.x,.07,g.z),o.position.set(g.x,0,g.z),i.visible=o.visible=!0,n.visible=r.visible=a.visible=!1,t.distance=m.distanceTo(g),l("\u0627\u0644\u0631\u0627\u0643\u0628 \u0631\u0643\u0628 \u2014 \u0648\u062F\u0651\u064A\u0647 \u0639\u0644\u0649 \u0628\u0639\u062F "+zo(t.distance)+" \u0645\u062A\u0631")},p=0;return{state:t,get money(){return t.money},get phase(){return t.phase},set onMessage(m){t.onMessage=m},start(m){h(m)},update(m,g,x=0){p+=m;let d=1+Math.sin(p*3)*.06;if(n.visible&&(n.scale.setScalar(d),r.position.y=.4+Math.sin(p*2.2)*.25),i.visible&&(i.scale.setScalar(d),o.position.y=.4+Math.sin(p*2.2)*.25),a.visible&&(a.position.y=Math.sin(p*2)*.03),t.phase==="pickup")g.distanceTo(t.target)<5.5&&x<8&&f(g);else if(t.phase==="drop"&&g.distanceTo(t.target)<6.5&&x<8){let v=20+Math.round(t.distance/18)*5;t.money+=v,t.trips++,i.visible=o.visible=!1,t.phase="idle",l("\u0648\u0635\u0644\u062A \u2014 "+zo(v)+" \u062C.\u0645 \u0641\u064A \u0627\u0644\u062C\u064A\u0628"),u=g.clone(),setTimeout(()=>{t.phase==="idle"&&h(u||g)},3500)}}}}var WM=String(Ii),Ln=s=>document.querySelector(s);function XM(s){console.error(s),Ln("#fatal").classList.remove("hidden"),Ln("#fatalmsg").textContent=s&&(s.stack||s.message)||String(s)}function Ir(s,e){let t=Ln("#bootbar");t&&(t.style.width=Math.round(s*100)+"%"),e&&(Ln("#bootstatus").textContent=e)}async function qM(){let s=new URLSearchParams(location.search).has("test"),e=Ln("#c"),t=new Yc(e),n=new Zc;Ir(.08,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u062E\u0637\u0648\u0637\u2026");try{await Promise.race([document.fonts.load("700 64px Cairo","\u0645\u064A\u062F\u0627\u0646"),new Promise(Q=>setTimeout(Q,2500))])}catch{}Ir(.16,"\u0628\u0646\u062D\u0645\u0651\u0644 \u062E\u0627\u0645\u0627\u062A \u0627\u0644\u062D\u064A\u0637\u0629\u2026");let i=[];try{let Q=new bs;i=await Promise.all(["wall-painted","wall-concrete","wall-brick"].map(async ge=>{let se=await Q.loadAsync(`assets/tex/${ge}.jpg?v=1`);return se.wrapS=se.wrapT=$t,se.colorSpace=$e,se.anisotropy=4,se}))}catch(Q){console.warn("wall textures failed",Q)}Ir(.2,"\u0628\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u2026"),await new Promise(Q=>setTimeout(Q,30));let r=performance.now(),o;if(s){Qc(t.scene,{single:!0},i);let Q=new ne(new Ke(140,140),new oe({color:9409174,roughness:.96,metalness:0}));Q.rotation.x=-Math.PI/2,Q.receiveShadow=!0,t.scene.add(Q),o={spawn:{x:0,z:0,yaw:0},colliders:[],counts:{}}}else o=C0(t.scene,t,i);let a=performance.now()-r;Ir(.55,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u2026");let l;try{l=await Oo.load("assets/models/car-player.glb?v="+WM,Q=>Ir(.55+Q*.35,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u2026"))}catch(Q){throw new Error("\u0641\u0634\u0644 \u062A\u062D\u0645\u064A\u0644 \u0645\u0648\u062F\u064A\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629: "+Q.message)}let c=new Oo(l.root,l.parts,l.inner),u=null;try{u=z0(()=>({speed:c.speedKmh,rpm:c.rpm,steer:c.steer||0}))}catch(Q){console.warn("cabin2d failed",Q)}c.attach(t.scene),c.buildWheelPivots(),c.setColliders(gu(o.colliders)),c.reset(o.spawn.x,o.spawn.z,o.spawn.yaw),t.scene.add(c.root);let h=null;try{h=G0(t.scene),h.setColliders(gu(o.colliders)),h.place(o.spawn.x,o.spawn.z,o.spawn.yaw)}catch(Q){console.warn("player failed",Q),h=null}let f=!1;c.updateCamera(t.camera,.016),t.camera.position.set(o.spawn.x,3,o.spawn.z-9),s&&(c.reset(22,0,14),c.updateCamera=Q=>{Q.position.set(0,1.75,17),Q.lookAt(0,5.6,0)},c.updateCamera(t.camera,.016));let p=null;if(!s)try{p=ip(t.scene)}catch(Q){console.warn("signals failed",Q)}let m=null;if(!s)try{m=await Z0(t.scene,24,void 0,o.spawn)}catch(Q){console.warn("traffic failed",Q)}let g=null;if(!s)try{g=await np(t.scene,44,o.spawn)}catch(Q){console.warn("pedestrians failed",Q)}Ir(1,"\u062C\u0627\u0647\u0632"),setTimeout(()=>{Ln("#boot").classList.add("gone"),Ln("#hud").classList.remove("hidden")},220);let x=Ln("#spd"),d=Ln("#gear"),v=Ln("#camlabel"),M=Ln("#mission"),b=document.getElementById("btn-tilt"),T=document.getElementById("btn-exit"),S=Ln("#money"),R=null;if(!s)try{R=op(t.scene),R.onMessage=Q=>{M.textContent=Q,M.classList.remove("fade")},R.start(c.pos)}catch(Q){console.warn("taxi failed",Q),R=null}let A=Math.min(window.devicePixelRatio||1,2),_=Ln("#dial"),y=_.getContext("2d");_.width=104*A,_.height=104*A,y.scale(A,A);let E=Ln("#minimap"),P=E.getContext("2d");E.width=84*A,E.height=84*A,P.scale(A,A);let D=Math.PI*.75,H=Math.PI*2.25;function F(Q,ge){let se=y,re=104,Z=re/2,we=re/2;se.clearRect(0,0,re,re),se.beginPath(),se.arc(Z,we,48,0,Math.PI*2),se.fillStyle="#0b1722cc",se.fill(),se.lineWidth=1,se.strokeStyle="#ffffff24",se.stroke(),se.beginPath(),se.arc(Z,we,41,D,D+(H-D)*Math.max(.02,Math.min(1,ge))),se.lineWidth=5,se.lineCap="round",se.strokeStyle=ge>.82?"#ef4444":ge>.6?"#f59e0b":"#38bdf8",se.stroke(),se.beginPath(),se.arc(Z,we,41,D,H),se.lineWidth=5,se.strokeStyle="#ffffff12",se.stroke();for(let ot=0;ot<=240;ot+=20){let at=D+(H-D)*(ot/240),Yt=ot%40===0,hn=34,ko=Yt?28:31;se.beginPath(),se.moveTo(Z+Math.cos(at)*hn,we+Math.sin(at)*hn),se.lineTo(Z+Math.cos(at)*ko,we+Math.sin(at)*ko),se.lineWidth=Yt?1.6:1,se.strokeStyle=Yt?"#ffffffcc":"#ffffff66",se.stroke(),Yt&&(se.font="600 7px Cairo, sans-serif",se.fillStyle="#cfe0ec",se.textAlign="center",se.textBaseline="middle",se.fillText(String(ot),Z+Math.cos(at)*22,we+Math.sin(at)*22))}let Oe=D+(H-D)*Math.max(0,Math.min(1,Q/240));se.beginPath(),se.moveTo(Z+Math.cos(Oe)*12,we+Math.sin(Oe)*12),se.lineTo(Z+Math.cos(Oe)*32,we+Math.sin(Oe)*32),se.lineWidth=2.4,se.lineCap="round",se.strokeStyle="#ff6b4a",se.stroke(),se.beginPath(),se.arc(Z,we,3,0,Math.PI*2),se.fillStyle="#ff6b4a",se.fill()}let U=84,B=95,k=-700,O=700,z=-560,X=580,de=document.createElement("canvas");de.width=O-k,de.height=X-z,(function(){let ge=de.getContext("2d");ge.fillStyle="#1a2a34",ge.fillRect(0,0,de.width,de.height);let se=We.cornicheZ-We.cornicheW/2-z;ge.fillStyle="#1e5a7a",ge.fillRect(0,0,de.width,se),ge.fillStyle="#6d8290";for(let re of We.aveX)ge.fillRect(re-We.aveW/2-k,0,We.aveW,de.height);for(let re of We.stZ){let Z=re===We.cornicheZ?We.cornicheW:We.stW;ge.fillRect(0,re-Z/2-z,de.width,Z)}ge.strokeStyle="#ffffff18",ge.lineWidth=1,ge.strokeRect(-k+.5,-z+.5,.1,.1)})();function ye(Q,ge,se,re){let Z=P,we=U/2,Oe=U/2,ot=U/2-1;Z.clearRect(0,0,U,U),Z.save(),Z.beginPath(),Z.arc(we,Oe,ot,0,Math.PI*2),Z.clip(),Z.fillStyle="#122029",Z.fillRect(0,0,U,U);let at=Q-B-k,Yt=ge-B-z;Z.drawImage(de,at,Yt,B*2,B*2,0,0,U,U),Z.restore();let hn=Math.atan2(se,-re);Z.save(),Z.translate(we,Oe),Z.rotate(hn),Z.beginPath(),Z.moveTo(0,-7),Z.lineTo(5,5.5),Z.lineTo(0,2.8),Z.lineTo(-5,5.5),Z.closePath(),Z.fillStyle="#ff6b4a",Z.fill(),Z.lineWidth=1,Z.strokeStyle="#ffffffcc",Z.stroke(),Z.restore(),Z.beginPath(),Z.arc(we,Oe,ot,0,Math.PI*2),Z.lineWidth=1.5,Z.strokeStyle="#ffffff2e",Z.stroke()}let _e=new N,Ce=0,J=0,ce=0,Re=0,Ie=document.createElement("div");Ie.style.cssText="position:fixed;bottom:calc(70px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);font:11px monospace;color:#9fb4c6;z-index:30;pointer-events:auto;direction:ltr;opacity:.85;padding:4px 6px;border-radius:6px;background:rgba(8,14,20,.35)",window.__hudFull=!1;let De=()=>(window.__hudFull=!window.__hudFull,Ie.style.opacity=window.__hudFull?"1":".85",window.__hudFull);Ie.addEventListener("pointerdown",Q=>{Q.preventDefault(),De()}),Ie.addEventListener("click",Q=>{Q.preventDefault(),De()}),window.__hudToggle=De,Ie.id="stats",document.body.appendChild(Ie);let q=t.scene.getObjectByName("services");if(q)try{zh(q)}catch(Q){console.warn("merge services",Q)}let he=t.scene.getObjectByName("shops");if(he){let Q=0,ge=0;for(let se of he.children.slice()){if(!se.isGroup)continue;let re=0;se.traverse(we=>{(we.isMesh||we.isInstancedMesh)&&re++}),Q+=re;try{zh(se)}catch{}let Z=0;se.traverse(we=>{(we.isMesh||we.isInstancedMesh)&&Z++}),ge+=Z}typeof window<"u"&&(window.__shopMerge={shopBefore:Q,shopAfter:ge})}let ve=t.scene.getObjectByName("shops"),K=(t.scene.getObjectByName("buildings")||{}).userData?.windowMats||[],C=[];c.root.traverse(Q=>{Q.isMesh&&Q.material&&!Array.isArray(Q.material)&&/^palette/i.test(Q.material.name||"")&&C.push(Q.material)});let ae=.28,me=300,fe=t.scene.getObjectByName("props"),be=fe&&fe.userData.lampMat,Le=fe&&fe.userData.poolMat,Te=fe&&fe.userData.glowMat,Pe=fe&&fe.userData.boardMat,L=fe&&fe.userData.lampPositions||[],w=(t.scene.getObjectByName("buildings")||{}).userData?.signMats||[],Y=[];for(let Q=0;Q<6;Q++){let ge=new vn(16757348,0,30,2);ge.castShadow=!1,t.scene.add(ge),Y.push(ge)}let V=[];t.scene.traverse(Q=>{Q.isMesh&&Q.userData.lod==="detail"&&(Q.geometry.computeBoundingSphere(),V.push({m:Q,c:Q.geometry.boundingSphere.center.clone()}))});let ee=()=>{for(let Q of V){let ge=Math.hypot(Q.c.x-c.pos.x,Q.c.z-c.pos.z)<25;Q.m.visible!==ge&&(Q.m.visible=ge)}},W=(Q,ge,se)=>{let re=Math.min(1,Math.max(0,(se-Q)/(ge-Q)));return re*re*(3-2*re)},xe=0,ie=0,Me=0,Ee=()=>{if(!L.length)return;let Q=c.pos.x,ge=c.pos.z,se=[];for(let re=0;re<L.length;re++){let Z=L[re],we=Z.x-Q,Oe=Z.z-ge,ot=we*we+Oe*Oe;ot<6400&&se.push([ot,re])}se.sort((re,Z)=>re[0]-Z[0]);for(let re=0;re<Y.length;re++){let Z=Y[re];if(!se[re]){Z.intensity=0;continue}let we=L[se[re][1]];Z.position.set(we.x,6.5,we.z),Z.intensity=14*ie}},pe=Q=>{let ge=t.setTimeOfDay(Q);xe=ge;let se=W(.45,.8,ge);ie=se;for(let Oe of K)Oe.mat.emissiveIntensity=Oe.base*ge;for(let Oe of w)Oe.emissiveIntensity=1.5*ge;for(let Oe of C)Oe.emissive.setRGB(.022*ge,.026*ge,.034*ge);be&&be.color.setRGB(.23+.77*se,.2+.72*se,.16+.5*se),Le&&(Le.opacity=.85*se),Te&&(Te.opacity=.75*se),Pe&&(Pe.emissiveIntensity=1.2*ge);let re=c.root.userData.cabinLights;re&&(re[0].intensity=.72-.6*ge,re[1].intensity=.42-.34*ge);let Z=c.root.userData.headlights;if(Z)for(let Oe of Z)Oe.intensity=15*se;let we=c.root.userData.headPool;return we&&(we.opacity=.75*se),ge};pe(ae);let Se=null,Ze=0,Xe=0,Fe=[],Qe=0,G=0;new URLSearchParams(location.search).get("perf")==="1"&&(Se=document.createElement("div"),Se.id="perf",Se.style.cssText='position:fixed;z-index:9999;left:0;bottom:0;margin:0;padding:8px 12px calc(8px + env(safe-area-inset-bottom)) 12px;background:rgba(0,0,0,.74);color:#7ef9ff;font:700 clamp(15px,4.3vw,20px)/1.5 "Courier New",monospace;direction:rtl;text-align:right;pointer-events:none;border-top-right-radius:8px;text-shadow:0 1px 2px #000;white-space:nowrap',Se.textContent="\u0642\u064A\u0627\u0633 \u0627\u0644\u0623\u062F\u0627\u0621\u2026",document.body.appendChild(Se)),t.onUpdate(Q=>{if(ae=(ae+Q/me)%1,pe(ae),Me+=Q,Me>.35&&(Me=0,Ee(),ee()),t.renderer.shadowMap.needsUpdate=++t._shadowTick%4===0,Se&&(Ze++,Xe+=Q,G++,Qe+=Q,Qe>=1&&(Fe.push(G/Qe),Fe.length>5&&Fe.shift(),G=0,Qe=0),Xe>.4)){let re=t.renderer.info.render,Z=Fe.length?Math.round(Math.min.apply(null,Fe)):Math.round(Ze/Xe);Se.textContent="FPS "+Math.round(Ze/Xe)+" \xB7 \u0623\u0633\u0648\u0623 "+Z+" \xB7 \u0646\u062F\u0627\u0621\u0627\u062A "+re.calls+" \xB7 \u0645\u062B\u0644\u062B\u0627\u062A "+Math.round(re.triangles/1e3)+"k",Ze=0,Xe=0}if(p&&p.update(Q),R)try{R.update(Q,c.pos,c.speedKmh)}catch(re){console.warn("taxi update",re),R=null}ve&&ve.userData.update&&ve.userData.update(f&&h?h.pos:c.pos);for(let re of n.drain()){if(re==="camera"&&(c.camMode=(c.camMode+1)%c.camModes.length,v.textContent="\u0643\u0627\u0645\u064A\u0631\u0627: "+c.camModes[c.camMode]),re==="reset"&&c.reset(o.spawn.x,o.spawn.z,o.spawn.yaw),re==="exit"&&h)if(f){let Z=h.pos.x-c.pos.x,we=h.pos.z-c.pos.z;Z*Z+we*we<20?(f=!1,c.openDoor(!1),h.setActive(!1),T&&(T.textContent="\u0627\u0646\u0632\u0644"),c.updateCamera(t.camera,.016),M.textContent="\u0631\u0643\u0628\u062A \u0627\u0644\u0639\u0631\u0628\u064A\u0629",M.classList.remove("fade")):(M.textContent="\u0642\u0631\u0651\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0648\u0644",M.classList.remove("fade"))}else if(c.speedKmh>6)M.textContent="\u0648\u0642\u0651\u0641 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0648\u0644",M.classList.remove("fade");else{f=!0,c.openDoor(!0);let Z=Math.cos(c.yaw),we=-Math.sin(c.yaw);h.place(c.pos.x+Z*1.35,c.pos.z+we*1.35,c.yaw+Math.PI/2),h.setActive(!0),c.speed=0,c.root.visible=!0,T&&(T.textContent="\u0627\u0631\u0643\u0628"),M.textContent="\u0646\u0627\u0632\u0644 \u0639\u0644\u0649 \u0631\u062C\u0644\u064A\u0643 \u2014 \u0642\u0631\u0651\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0636\u063A\u0637 \u0627\u0631\u0643\u0628",M.classList.remove("fade")}re==="tilt"&&(n.tiltOn?(n.disableTilt(),b&&b.classList.remove("on")):n.enableTilt().then(Z=>{Z==="on"&&b?b.classList.add("on"):b&&(b.textContent=Z==="denied"?"\u0645\u0631\u0641\u0648\u0636":"\u0645\u0634 \u0645\u062F\u0639\u0648\u0645")}))}if(m){try{m.update(Q,c.pos,p)}catch(re){console.warn("traffic update",re),m=null}if(m&&m.cars)for(let re of m.cars){let Z=c.pos.x-re.x,we=c.pos.z-re.z,Oe=Z*Z+we*we,ot=2.7;if(Oe<ot*ot&&Oe>1e-4){let at=Math.sqrt(Oe),Yt=ot-at;c.pos.x+=Z/at*Yt,c.pos.z+=we/at*Yt,c.speed*=.22,re.speed=Math.min(re.speed,1.5),re.baseSpeed=Math.min(re.baseSpeed,3)}}}let ge=f&&h,se=ge?h.pos:c.pos;if(g)try{g.update(Q,se)}catch(re){console.warn("peds update",re),g=null}if(ge?(c.updateDoor(Q),h.update(Q,n),h.updateCamera(t.camera,Q),u&&u.setVisible(!1),c.root.visible=!0):(c.update(Q,n),c.updateCamera(t.camera,Q),u&&(u.setVisible(c.camMode===2),u.update())),t.followShadows(se),t.sky.position.copy(t.camera.position),x.textContent=Math.round(c.speedKmh),d.textContent=c.gear,Ce+=Q,Ce>.08){Ce=0,F(c.speedKmh,c.rpm),S&&R&&(S.textContent=zo(R.money)+" \u062C.\u0645");let re=ge?h.yaw:c.yaw;_e.set(-Math.sin(re),0,-Math.cos(re)),ye(c.pos.x,c.pos.z,_e.x,_e.z)}if(J+=Q,ce++,J>.5){Re=Math.round(ce/J),J=0,ce=0;let re=t.stats();Ie.textContent=window.__hudFull?`${Re} fps \xB7 ${re.calls} calls \xB7 ${(re.tris/1e3).toFixed(0)}k tris \xB7 dpr ${Math.min(window.devicePixelRatio||1,1.5).toFixed(2)}`:`${Re} fps`}}),t.start(),window.__midan={engine:t,car:c,city:o,cityMs:a,traffic:m,peds:g,get signals(){return p},get taxi(){return R},get player(){return h},get onFoot(){return f},toggleFoot:()=>n.events.push("exit"),testMode:s,applyTime:pe,setTime:Q=>(ae=Q,pe(Q)),wheels:c.parts.wheels.length,counts:o.counts},R?setTimeout(()=>M.classList.add("fade"),6e3):(M.textContent="\u0645\u062F\u064A\u0646\u0629 \u0645\u0641\u062A\u0648\u062D\u0629 \u2014 \u0627\u062A\u0641\u0633\u062D \u0628\u0631\u0627\u062D\u062A\u0643",setTimeout(()=>M.classList.add("fade"),3500))}qM().catch(XM);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=game.js.map
