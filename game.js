(()=>{var cu=0,tl=1,lu=2;var nl=1,so=2,si=3,Rn=0,sn=1,St=2,ri=0,ji=1,Oi=2,il=3,sl=4,hu=5,Di=100,uu=101,du=102,fu=103,pu=104,mu=200,xu=201,gu=202,_u=203,Oa=204,Ha=205,yu=206,vu=207,Mu=208,bu=209,Su=210,Eu=211,Tu=212,wu=213,Au=214,ro=0,ao=1,oo=2,Qi=3,co=4,lo=5,ho=6,uo=7,fo=0,Ru=1,Cu=2,Mi=0,Iu=1,Pu=2,Lu=3,po=4,Du=5,Nu=6,Uu=7,Yc="attached",Fu="detached",rl=300,ds=301,fs=302,mo=303,xo=304,Jr=306,$t=1e3,Dn=1001,Hs=1002,en=1003,go=1004;var ps=1005;var tn=1006,er=1007;var qn=1008;var Yn=1009,al=1010,ol=1011,tr=1012,_o=1013,Hi=1014,Un=1015,ms=1016,yo=1017,vo=1018,nr=1020,cl=35902,ll=35899,hl=1021,ul=1022,Cn=1023,zs=1026,ir=1027,Mo=1028,bo=1029,So=1030,Eo=1031;var To=1033,jr=33776,Qr=33777,ea=33778,ta=33779,wo=35840,Ao=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Lo=37496,Do=37808,No=37809,Uo=37810,Fo=37811,Bo=37812,Oo=37813,Ho=37814,zo=37815,ko=37816,Go=37817,Vo=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Zo=36494,Ko=36495,$o=36283,Jo=36284,jo=36285,Qo=36286,Bu=2200,Ou=2201,Hu=2202,es=2300,ts=2301,Ba=2302,$i=2400,Ji=2401,wr=2402,ec=2500,zu=2501,dl=0,na=1,sr=2,ku=3200,Gu=3201;var tc=0,Vu=1,bi="",Ze="srgb",nn="srgb-linear",Ar="linear",bt="srgb";var Ki=7680;var Zc=519,Wu=512,Xu=513,qu=514,fl=515,Yu=516,Zu=517,Ku=518,$u=519,za=35044;var pl="300 es",Wn=2e3,Rr=2001;function ml(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ju(){let s=ks("canvas");return s.style.display="block",s}var wh={},Gs=null;function Cr(...s){let e="THREE."+s.shift();Gs?Gs("log",e,...s):console.log(e,...s)}function Ve(...s){let e="THREE."+s.shift();Gs?Gs("warn",e,...s):console.warn(e,...s)}function rt(...s){let e="THREE."+s.shift();Gs?Gs("error",e,...s):console.error(e,...s)}function Vs(...s){let e=s.join(" ");e in wh||(wh[e]=!0,Ve(...s))}function ju(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,Er=Math.PI/180,ns=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function xl(s,e){return(s%e+e)%e}function tp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function np(s,e,t){return s!==e?(t-s)/(e-s):0}function Tr(s,e,t){return(1-t)*s+t*e}function ip(s,e,t,n){return Tr(s,e,1-Math.exp(-t*n))}function sp(s,e=1){return e-Math.abs(xl(s,e*2)-e)}function rp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ap(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function op(s,e){return s+Math.floor(Math.random()*(e-s+1))}function cp(s,e){return s+Math.random()*(e-s)}function lp(s){return s*(.5-Math.random())}function hp(s){s!==void 0&&(Ah=s);let e=Ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(s){return s*Er}function dp(s){return s*ns}function fp(s){return(s&s-1)===0&&s!==0}function pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*f,o*c);break;case"YZY":s.set(l*f,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*f,o*u,o*c);break;case"XZX":s.set(o*u,l*x,l*p,o*c);break;case"YXY":s.set(l*p,o*u,l*x,o*c);break;case"ZYZ":s.set(l*x,l*p,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ia={DEG2RAD:Er,RAD2DEG:ns,generateUUID:Xn,clamp:at,euclideanModulo:xl,mapLinear:tp,inverseLerp:np,lerp:Tr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:cp,randFloatSpread:lp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:xp,normalize:Mt,denormalize:Vn},it=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(h!==g||l!==f||c!==p||u!==x){let m=l*f+c*p+u*x+h*g;m<0&&(f=-f,p=-p,x=-x,g=-g,m=-m);let d=1-o;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);d=Math.sin(d*M)/v,o=Math.sin(o*M)/v,l=l*d+f*o,c=c*d+p*o,u=u*d+x*o,h=h*d+g*o}else{l=l*d+f*o,c=c*d+p*o,u=u*d+x*o,h=h*d+g*o;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*p-c*f,e[t+1]=l*x+u*f+c*h-o*p,e[t+2]=c*x+u*p+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),f=l(n/2),p=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"YZX":this._x=f*u*h+c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h-f*p*x;break;case"XZY":this._x=f*u*h-c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h+f*p*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new U,Rh=new ut,tt=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],x=n[8],g=i[0],m=i[3],d=i[6],M=i[1],v=i[4],b=i[7],E=i[2],S=i[5],A=i[8];return r[0]=a*g+o*M+l*E,r[3]=a*m+o*v+l*S,r[6]=a*d+o*b+l*A,r[1]=c*g+u*M+h*E,r[4]=c*m+u*v+h*S,r[7]=c*d+u*b+h*A,r[2]=f*g+p*M+x*E,r[5]=f*m+p*v+x*S,r[8]=f*d+p*b+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,x=t*h+n*f+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(o*n-i*a)*g,e[3]=f*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new tt,Ch=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:Ch,fromXYZ:Ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Ch,fromXYZ:Ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),s}var ht=gp();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Es,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=ks("canvas")),Es.width=e.width,Es.height=e.height;let i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,Ws=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(bc(i[a].image)):r.push(bc(i[a]))}else r=bc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var yp=0,Sc=new U,Xt=class s extends Jn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=tn,a=qn,o=Cn,l=Yn,c=s.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xn(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=rl;Xt.DEFAULT_ANISOTROPY=1;var xt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,E=(d+1)/2,S=(u+f)/4,A=(h+g)/4,R=(x+m)/4;return v>b&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=A/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=S/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=R/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Xt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),pa.subVectors(this.max,xr),Ts.subVectors(e.a,xr),ws.subVectors(e.b,xr),As.subVectors(e.c,xr),wi.subVectors(ws,Ts),Ai.subVectors(As,ws),Xi.subVectors(Ts,As);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!Ec(t,Ts,ws,As,pa)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Ts,ws,As,pa))?!1:(ma.crossVectors(wi,Ai),t=[ma.x,ma.y,ma.z],Ec(t,Ts,ws,As,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,fa=new Lt,Ts=new U,ws=new U,As=new U,wi=new U,Ai=new U,Xi=new U,xr=new U,pa=new U,ma=new U,qi=new U;function Ec(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qi.fromArray(s,r);let o=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var vp=new Lt,gr=new U,Tc=new U,_n=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Tc)),this.expandByPoint(gr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new U,wc=new U,xa=new U,Ri=new U,Ac=new U,ga=new U,Rc=new U,is=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xa),o=Ri.dot(this.direction),l=-Ri.dot(xa),c=Ri.lengthSq(),u=Math.abs(1-a*a),h,f,p,x;if(u>0)if(h=a*l-o,f=a*o-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(wc).addScaledVector(xa,f),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){Ac.subVectors(t,e),ga.subVectors(n,e),Rc.crossVectors(Ac,ga);let a=this.direction.dot(Rc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(ga.crossVectors(Ri,ga));if(l<0)return null;let c=o*this.direction.dot(Ac.cross(Ri));if(c<0||l+c>a)return null;let u=-o*Ri.dot(Rc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class s{constructor(e,t,n,i,r,a,o,l,c,u,h,f,p,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,f,p,x,g,m)}set(e,t,n,i,r,a,o,l,c,u,h,f,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,x=c*u,g=c*h;t[0]=f+g*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,x=c*u,g=c*h;t[0]=f-g*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=x*c-p,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=g-f*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+x,t[10]=f-g*h}else if(e.order==="XZY"){let f=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,bp)}lookAt(e,t,n){let i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ci.crossVectors(n,wn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ci.crossVectors(n,wn)),Ci.normalize(),_a.crossVectors(wn,Ci),i[0]=Ci.x,i[4]=_a.x,i[8]=wn.x,i[1]=Ci.y,i[5]=_a.y,i[9]=wn.y,i[2]=Ci.z,i[6]=_a.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],M=n[3],v=n[7],b=n[11],E=n[15],S=i[0],A=i[4],R=i[8],y=i[12],_=i[1],w=i[5],P=i[9],L=i[13],N=i[2],O=i[6],F=i[10],k=i[14],G=i[3],z=i[7],H=i[11],$=i[15];return r[0]=a*S+o*_+l*N+c*G,r[4]=a*A+o*w+l*O+c*z,r[8]=a*R+o*P+l*F+c*H,r[12]=a*y+o*L+l*k+c*$,r[1]=u*S+h*_+f*N+p*G,r[5]=u*A+h*w+f*O+p*z,r[9]=u*R+h*P+f*F+p*H,r[13]=u*y+h*L+f*k+p*$,r[2]=x*S+g*_+m*N+d*G,r[6]=x*A+g*w+m*O+d*z,r[10]=x*R+g*P+m*F+d*H,r[14]=x*y+g*L+m*k+d*$,r[3]=M*S+v*_+b*N+E*G,r[7]=M*A+v*w+b*O+E*z,r[11]=M*R+v*P+b*F+E*H,r[15]=M*y+v*L+b*k+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+r*l*h-i*c*h-r*o*f+n*c*f+i*o*p-n*l*p)+g*(+t*l*p-t*c*f+r*a*f-i*a*p+i*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+n*a*p+r*o*u-n*c*u)+d*(-i*o*u-t*l*h+t*o*f+i*a*h-n*a*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],M=h*m*c-g*f*c+g*l*p-o*m*p-h*l*d+o*f*d,v=x*f*c-u*m*c-x*l*p+a*m*p+u*l*d-a*f*d,b=u*g*c-x*h*c+x*o*p-a*g*p-u*o*d+a*h*d,E=x*h*l-u*g*l-x*o*f+a*g*f+u*o*m-a*h*m,S=t*M+n*v+i*b+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=M*A,e[1]=(g*f*r-h*m*r-g*i*p+n*m*p+h*i*d-n*f*d)*A,e[2]=(o*m*r-g*l*r+g*i*c-n*m*c-o*i*d+n*l*d)*A,e[3]=(h*l*r-o*f*r-h*i*c+n*f*c+o*i*p-n*l*p)*A,e[4]=v*A,e[5]=(u*m*r-x*f*r+x*i*p-t*m*p-u*i*d+t*f*d)*A,e[6]=(x*l*r-a*m*r-x*i*c+t*m*c+a*i*d-t*l*d)*A,e[7]=(a*f*r-u*l*r+u*i*c-t*f*c-a*i*p+t*l*p)*A,e[8]=b*A,e[9]=(x*h*r-u*g*r-x*n*p+t*g*p+u*n*d-t*h*d)*A,e[10]=(a*g*r-x*o*r+x*n*c-t*g*c-a*n*d+t*o*d)*A,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*p-t*o*p)*A,e[12]=E*A,e[13]=(u*g*i-x*h*i+x*n*f-t*g*f-u*n*m+t*h*m)*A,e[14]=(x*o*i-a*g*i-x*n*l+t*g*l+a*n*m-t*o*m)*A,e[15]=(a*h*i-u*o*i+u*n*l-t*h*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,x=r*h,g=a*u,m=a*h,d=o*h,M=l*c,v=l*u,b=l*h,E=n.x,S=n.y,A=n.z;return i[0]=(1-(g+d))*E,i[1]=(p+b)*E,i[2]=(x-v)*E,i[3]=0,i[4]=(p-b)*S,i[5]=(1-(f+d))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(x+v)*A,i[9]=(m-M)*A,i[10]=(1-(f+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Rs.set(i[0],i[1],i[2]).length(),a=Rs.set(i[4],i[5],i[6]).length(),o=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let c=1/r,u=1/a,h=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Wn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),x,g;if(l)x=r/(a-r),g=a*r/(a-r);else if(o===Wn)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Rr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Wn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),x,g;if(l)x=1/(a-r),g=a/(a-r);else if(o===Wn)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Rr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rs=new U,kn=new Fe,Mp=new U(0,0,0),bp=new U(1,1,1),Ci=new U,_a=new U,wn=new U,Ph=new Fe,Lh=new ut,Ct=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sp=0,Dh=new U,Cs=new ut,ui=new Fe,ya=new U,_r=new U,Ep=new U,Tp=new ut,Nh=new U(1,0,0),Uh=new U(0,1,0),Fh=new U(0,0,1),Bh={type:"added"},wp={type:"removed"},Is={type:"childadded",child:null},Cc={type:"childremoved",child:null},At=class s extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Ct,n=new ut,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new tt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(_r,ya,this.up):ui.lookAt(ya,_r,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(ui),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),Is.child=e,this.dispatchEvent(Is),Is.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new U(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new U,di=new U,Ic=new U,fi=new U,Ps=new U,Ls=new U,Oh=new U,Pc=new U,Lc=new U,Dc=new U,Nc=new xt,Uc=new xt,Fc=new xt,Li=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),di.subVectors(n,t),Ic.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(di),l=Gn.dot(Ic),c=di.dot(di),u=di.dot(Ic),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,x=(a*u-o*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),di.subVectors(e,t),Gn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ps.subVectors(i,n),Ls.subVectors(r,n),Pc.subVectors(e,n);let l=Ps.dot(Pc),c=Ls.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,i);let u=Ps.dot(Lc),h=Ls.dot(Lc);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ps,a);Dc.subVectors(e,r);let p=Ps.dot(Dc),x=Ls.dot(Dc);if(x>=0&&p<=x)return t.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Ls,o);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return Oh.subVectors(r,i),o=(h-u)/(h-u+(p-x)),t.copy(i).addScaledVector(Oh,o);let d=1/(m+g+f);return a=g*d,o=f*d,t.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},va={h:0,s:0,l:0};function Bc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=xl(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bc(a,r,e+1/3),this.g=Bc(a,r,e),this.b=Bc(a,r,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return ht.workingToColorSpace(an.copy(this),e),Math.round(at(an.r*255,0,255))*65536+Math.round(at(an.g*255,0,255))*256+Math.round(at(an.b*255,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ze){ht.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(va);let n=Tr(Ii.h,va.h,t),i=Tr(Ii.s,va.s,t),r=Tr(Ii.l,va.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new fe;fe.NAMES=Qu;var Ap=0,dn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=ji,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ha,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new U,Ma=new it,Rp=0,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==za&&(e.usage=this.usage),e}};var Lr=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=0,Ln=new Fe,Oc=new At,Ds=new U,An=new Lt,yr=new Lt,Kt=new U,Ht=class s extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ml(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(An.min,yr.min),An.expandByPoint(Kt),Kt.addVectors(An.max,yr.max),An.expandByPoint(Kt)):(An.expandByPoint(yr.min),An.expandByPoint(yr.max))}An.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),Kt.add(Ds)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let c=new U,u=new U,h=new U,f=new it,p=new it,x=new it,g=new U,m=new U;function d(R,y,_){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,_),u.sub(c),h.sub(c),p.sub(f),x.sub(f);let w=1/(p.x*x.y-x.x*p.y);isFinite(w)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(w),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(w),o[R].add(g),o[y].add(g),o[_].add(g),l[R].add(m),l[y].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,y=M.length;R<y;++R){let _=M[R],w=_.start,P=_.count;for(let L=w,N=w+P;L<N;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new U,b=new U,E=new U,S=new U;function A(R){E.fromBufferAttribute(i,R),S.copy(E);let y=o[R];v.copy(y),v.sub(E.multiplyScalar(E.dot(y))).normalize(),b.crossVectors(S,y);let w=b.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,w)}for(let R=0,y=M.length;R<y;++R){let _=M[R],w=_.start,P=_.count;for(let L=w,N=w+P;L<N;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let d=0;d<u;d++)f[x++]=c[p++]}return new Pt(f,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new Fe,Yi=new is,ba=new _n,zh=new U,Sa=new U,Ea=new U,Ta=new U,Hc=new U,wa=new U,kh=new U,Aa=new U,de=class extends At{constructor(e=new Ht,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Hc.fromBufferAttribute(h,e),a?wa.addScaledVector(Hc,u):wa.addScaledVector(Hc.sub(t),u))}t.add(wa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ba.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ba,zh)===null||Yi.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,E=v;b<E;b+=3){let S=o.getX(b),A=o.getX(b+1),R=o.getX(b+2);i=Ra(this,d,e,n,c,u,h,S,A,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let M=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);i=Ra(this,a,e,n,c,u,h,M,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,E=v;b<E;b+=3){let S=b,A=b+1,R=b+2;i=Ra(this,d,e,n,c,u,h,S,A,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let M=m,v=m+1,b=m+2;i=Ra(this,a,e,n,c,u,h,M,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Ip(s,e,t,n,i,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Rn,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:s}}function Ra(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Sa),s.getVertexPosition(l,Ea),s.getVertexPosition(c,Ta);let u=Ip(s,e,t,n,Sa,Ea,Ta,kh);if(u){let h=new U;Li.getBarycoord(kh,Sa,Ea,Ta,h),i&&(u.uv=Li.getInterpolatedAttribute(i,o,l,c,h,new it)),r&&(u.uv1=Li.getInterpolatedAttribute(r,o,l,c,h,new it)),a&&(u.normal=Li.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Li.getNormal(Sa,Ea,Ta,f.normal),u.face=f,u.barycoord=h}return u}var oe=class s extends Ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function x(g,m,d,M,v,b,E,S,A,R,y){let _=b/A,w=E/R,P=b/2,L=E/2,N=S/2,O=A+1,F=R+1,k=0,G=0,z=new U;for(let H=0;H<F;H++){let $=H*w-L;for(let le=0;le<O;le++){let be=le*_-P;z[g]=be*M,z[m]=$*v,z[d]=N,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[d]=S>0?1:-1,u.push(z.x,z.y,z.z),h.push(le/A),h.push(1-H/R),k+=1}}for(let H=0;H<R;H++)for(let $=0;$<A;$++){let le=f+$+O*H,be=f+$+O*(H+1),Pe=f+($+1)+O*(H+1),Be=f+($+1)+O*H;l.push(le,be,Be),l.push(be,Pe,Be),G+=6}o.addGroup(p,G,y),p+=G,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){let e={};for(let t=0;t<s.length;t++){let n=xs(s[t]);for(let i in n)e[i]=n[i]}return e}function Pp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var ed={clone:xs,merge:cn},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,Gh=new it,Vh=new it,Vt=class extends Nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,Vh),t.subVectors(Vh,Gh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Us=1,Wa=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Ns,Us,e,t);i.layers=this.layers,this.add(i);let r=new Vt(Ns,Us,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Ns,Us,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ns,Us,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ns,Us,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ns,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ur=class extends Xt{constructor(e=[],t=ds,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oe(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ri});r.uniforms.tEquirect.value=t;let a=new de(i,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=tn),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},qe=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ct,this.environmentIntensity=1,this.environmentRotation=new Ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new U,Ys=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Wh=new U,Xh=new xt,qh=new xt,Up=new U,Yh=new Fe,Ca=new U,zc=new _n,Zh=new Fe,kc=new is,Or=class extends de{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1&&(Zh.copy(i).invert(),kc.copy(e.ray).applyMatrix4(Zh),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Xh.fromBufferAttribute(i.attributes.skinIndex,e),qh.fromBufferAttribute(i.attributes.skinWeight,e),Wh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=qh.getComponent(r);if(a!==0){let o=Xh.getComponent(r);Yh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Up.copy(Wh).applyMatrix4(Yh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends Xt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=en,u=en,h,f){super(null,a,o,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kh=new Fe,Fp=new Fe,Hr=class s{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fp;Kh.multiplyMatrices(o,t[r]),Kh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ks(t,e,e,Cn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Zs),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ni=class extends Pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Fe,$h=new Fe,Ia=[],Jh=new Lt,Bp=new Fe,vr=new de,Mr=new _n,gt=class extends de{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Jh.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Mr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fs),$h.multiplyMatrices(n,Fs),vr.matrixWorld=$h,vr.raycast(e,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(i*this.count),i,this.count,Mo,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gc=new U,Op=new U,Hp=new tt,Kn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gc.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hp.getNormalMatrix(e),i=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new _n,zp=new it(.5,.5),Pa=new U,$s=class{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],g=r[9],m=r[10],d=r[11],M=r[12],v=r[13],b=r[14],E=r[15];if(i[0].setComponents(c-a,p-u,d-x,E-M).normalize(),i[1].setComponents(c+a,p+u,d+x,E+M).normalize(),i[2].setComponents(c+o,p+h,d+g,E+v).normalize(),i[3].setComponents(c-o,p-h,d-g,E-v).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,p-f,d-m,E-b).normalize();else if(i[4].setComponents(c-l,p-f,d-m,E-b).normalize(),t===Wn)i[5].setComponents(c+l,p+f,d+m,E+b).normalize();else if(t===Rr)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=zp.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pa.x=i.normal.x>0?e.max.x:e.min.x,Pa.y=i.normal.y>0?e.max.y:e.min.y,Pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ui=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new U,Ya=new U,jh=new Fe,br=new is,La=new _n,Vc=new U,Qh=new U,ss=class extends At{constructor(e=new Ht,t=new Ui){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)qa.fromBufferAttribute(t,i-1),Ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new vt(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;jh.copy(i).invert(),br.copy(e.ray).applyMatrix4(jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=c){let d=u.getX(g),M=u.getX(g+1),v=Da(this,e,br,l,d,M,g);v&&t.push(v)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(p),d=Da(this,e,br,l,g,m,x-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=c){let d=Da(this,e,br,l,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=Da(this,e,br,l,x-1,p,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(qa.fromBufferAttribute(o,i),Ya.fromBufferAttribute(o,r),t.distanceSqToSegment(qa,Ya,Vc,Qh)>n)return;Vc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:Qh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var eu=new U,tu=new U,rs=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)eu.fromBufferAttribute(t,i),tu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+eu.distanceTo(tu);e.setAttribute("lineDistance",new vt(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Js=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new Fe,Kc=new is,Na=new _n,Ua=new U,kr=class extends At{constructor(e=new Ht,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;nu.copy(i).invert(),Kc.copy(e.ray).applyMatrix4(nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=f,g=p;x<g;x++){let m=c.getX(x);Ua.fromBufferAttribute(h,m),iu(Ua,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p;x<g;x++)Ua.fromBufferAttribute(h,x),iu(Ua,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(s,e,t,n,i,r,a){let o=Kc.distanceSqToPoint(s);if(o<t){let l=new U;Kc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _t=class extends Xt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gr=class extends Xt{constructor(e,t,n=Hi,i,r,a,o=en,l=en,c,u=zs,h=1){if(u!==zs&&u!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qn=class s extends Ht{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,x=n*2+r,g=i+1,m=new U,d=new U;for(let M=0;M<=x;M++){let v=0,b=0,E=0,S=0;if(M<=n){let y=M/n,_=y*Math.PI/2;b=-u-e*Math.cos(_),E=e*Math.sin(_),S=-e*Math.cos(_),v=y*h}else if(M<=n+r){let y=(M-n)/r;b=-u+y*t,E=e,S=0,v=h+y*f}else{let y=(M-n-r)/n,_=y*Math.PI/2;b=u+e*Math.sin(_),E=e*Math.cos(_),S=e*Math.sin(_),v=h+f+y*h}let A=Math.max(0,Math.min(1,v/p)),R=0;M===0?R=.5/i:M===x&&(R=-.5/i);for(let y=0;y<=i;y++){let _=y/i,w=_*Math.PI*2,P=Math.sin(w),L=Math.cos(w);d.x=-E*L,d.y=b,d.z=E*P,o.push(d.x,d.y,d.z),m.set(-E*L,S,E*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(_+R,A)}if(M>0){let y=(M-1)*g;for(let _=0;_<i;_++){let w=y+_,P=y+_+1,L=M*g+_,N=M*g+_+1;a.push(w,P,L),a.push(P,N,L)}}}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},as=class s extends Ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,u=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class s extends Ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],x=0,g=[],m=n/2,d=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(p,2));function M(){let b=new U,E=new U,S=0,A=(t-e)/n;for(let R=0;R<=r;R++){let y=[],_=R/r,w=_*(t-e)+e;for(let P=0;P<=i;P++){let L=P/i,N=L*l+o,O=Math.sin(N),F=Math.cos(N);E.x=w*O,E.y=-_*n+m,E.z=w*F,h.push(E.x,E.y,E.z),b.set(O,A,F).normalize(),f.push(b.x,b.y,b.z),p.push(L,1-_),y.push(x++)}g.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){let _=g[y][R],w=g[y+1][R],P=g[y+1][R+1],L=g[y][R+1];(e>0||y!==0)&&(u.push(_,w,L),S+=3),(t>0||y!==r-1)&&(u.push(w,P,L),S+=3)}c.addGroup(d,S,0),d+=S}function v(b){let E=x,S=new it,A=new U,R=0,y=b===!0?e:t,_=b===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),x++;let w=x;for(let P=0;P<=i;P++){let N=P/i*l+o,O=Math.cos(N),F=Math.sin(N);A.x=y*F,A.y=m*_,A.z=y*O,h.push(A.x,A.y,A.z),f.push(0,_,0),S.x=O*.5+.5,S.y=F*.5*_+.5,p.push(S.x,S.y),x++}for(let P=0;P<i;P++){let L=E+P,N=w+P;b===!0?u.push(N,N+1,L):u.push(N+1,N,L),R+=3}c.addGroup(d,R,b===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class s extends nt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $e=class s extends Ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,f=t/l,p=[],x=[],g=[],m=[];for(let d=0;d<u;d++){let M=d*f-a;for(let v=0;v<c;v++){let b=v*h-r;x.push(b,-M,0),g.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let v=M+c*d,b=M+c*(d+1),E=M+1+c*(d+1),S=M+1+c*d;p.push(v,b,S),p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var kt=class s extends Ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,f=new U,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){let M=[],v=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(i+S*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(i+S*r)*Math.sin(a+v*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(S+b,1-v),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let v=u[d][M+1],b=u[d][M],E=u[d+1][M],S=u[d+1][M+1];(d!==0||a>0)&&p.push(v,b,S),(d!==n-1||l<Math.PI)&&p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class s extends Ht{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],u=new U,h=new U,f=new U;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){let g=x/i*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){let g=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,d=(i+1)*(p-1)+x,M=(i+1)*p+x;a.push(g,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var he=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends he{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},js=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new fe(16777215),this.specular=new fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Za=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function su(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function td(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ji:r=e,o=2*t-n;break;case wr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ji:a=e,l=2*n-t;break;case wr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,d=-f*m+2*f*g-f*x,M=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,v=(-1-p)*m+(1.5+p)*g+.5*x,b=p*m-p*g;for(let E=0;E!==o;++E)r[E]=d*a[u+E]+M*a[c+E]+v*a[l+E]+b*a[h+E];return r}},Wr=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Ja=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&kp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let x=0;x!==n;++x){let g=t[h+x];if(g!==t[f+x]||g!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ts;var _i=class extends vn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=es;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="color";var ei=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="number";var ja=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},ti=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends vn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=es;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="vector";var os=class{constructor(e="",t=-1,n=[],i=ec){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wp(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Gp(l);l=su(l,1,u),c=su(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ei(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Ve("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return rt("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,x,g){if(p.length!==0){let m=[],d=[];td(p,m,d,x),m.length!==0&&g.push(new h(f,m,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let g=0;g<f[x].morphTargets.length;g++)p[f[x].morphTargets[g]]=-1;for(let g in p){let m=[],d=[];for(let M=0;M!==f[x].morphTargets.length;++M){let v=f[x];m.push(v.time),d.push(v.morphTarget===g?1:0)}i.push(new ei(".morphTargetInfluence["+g+"]",m,d))}l=p.length*a}else{let p=".bones["+t[h].name+"]";n(ni,p+".position",f,"pos",i),n(ti,p+".quaternion",f,"rot",i),n(ni,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return Xr;case"quaternion":return ti;case"bool":case"boolean":return _i;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Wp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vp(s.type);if(s.times===void 0){let t=[],n=[];td(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $n={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Qa=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nd=new Qa,ii=class{constructor(e){this.manager=e!==void 0?e:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},$c=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$n.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:i});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=pi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,g=0,m=new ReadableStream({start(d){M();function M(){h.read().then(({done:v,value:b})=>{if(v)d.close();else{g+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:p});for(let S=0,A=u.length;S<A;S++){let R=u[S];R.onProgress&&R.onProgress(E)}d.enqueue(b),M()}},v=>{d.error(v)})}}});return new Response(m)}else throw new $c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{$n.add(`file:${e}`,c);let u=pi[e];delete pi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=pi[e];if(u===void 0)throw this.manager.itemError(e),c;delete pi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bs=new WeakMap,eo=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$n.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Bs.get(a);h===void 0&&(h=[],Bs.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=ks("img");function l(){u(),t&&t(this);let h=Bs.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),$n.remove(`image:${e}`);let f=Bs.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(h)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var cs=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new Xt,a=new eo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ls=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qr=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wc=new Fe,ru=new U,au=new U,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(ru),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jc=class extends Yr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},hs=class extends ls{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ou=new Fe,Sr=new U,Xc=new U,jc=class extends Yr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),Xc.copy(n.position),Xc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xc),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,n.coordinateSystem,n.reversedDepth)}},Nn=class extends ls{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends Nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends Yr{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qc=new WeakMap,Zr=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$n.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(qc.has(a)===!0)i&&i(qc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $n.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),qc.set(l,c),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var to=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Kr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var no=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){ut.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;ut.multiplyQuaternionsFlat(e,a,e,t,e,n),ut.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},_l="\\[\\]\\.:\\/",Xp=new RegExp("["+_l+"]","g"),yl="[^"+_l+"]",qp="[^"+_l.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",yl),Zp=/(WCOD+)?/.source.replace("WCOD",qp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),Jp=new RegExp("^"+Yp+Zp+Kp+$p+"$"),jp=["material","materials","bones","map"],el=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=Jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=el;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var io=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:$i,endingEnd:$i};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ou,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zu:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case ec:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Hu;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Bu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ji,i.endingEnd=Ji):(e?i.endingStart=this.zeroSlopeAtStart?Ji:$i:i.endingStart=wr,t?i.endingEnd=this.zeroSlopeAtEnd?Ji:$i:i.endingEnd=wr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Qp=new Float32Array(1),$r=class extends Jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],p=f.name,x=u[p];if(x!==void 0)++x.referenceCount,a[h]=x;else{if(x=a[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,p));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;x=new no(wt.create(n,p,g),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,p),a[h]=x}o[h].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Wr(new Float32Array(2),new Float32Array(2),1,Qp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?os.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ec),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new io(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?os.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function vl(s,e,t,n){let i=e0(n);switch(t){case hl:return s*e;case Mo:return s*e/i.components*i.byteLength;case bo:return s*e/i.components*i.byteLength;case So:return s*e*2/i.components*i.byteLength;case Eo:return s*e*2/i.components*i.byteLength;case ul:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case To:return s*e*4/i.components*i.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Co:return Math.max(s,16)*Math.max(e,8)/4;case wo:case Ro:return Math.max(s,8)*Math.max(e,8)/2;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Zo:case Ko:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $o:case Jo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jo:case Qo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(s){switch(s){case Yn:case al:return{byteLength:1,components:1};case tr:case ol:case ms:return{byteLength:2,components:1};case yo:case vo:return{byteLength:2,components:4};case Hi:case _o:case Un:return{byteLength:4,components:1};case cl:case ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Td(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function n0(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<h.length;p++){let x=h[f],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:c0,aomap_fragment:l0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:x0,bumpmap_pars_fragment:g0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:S0,color_pars_vertex:E0,color_vertex:T0,common:w0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:I0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:B0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:K0,envmap_vertex:H0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:G0,fog_pars_fragment:V0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:$0,lights_toon_pars_fragment:J0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:em,lights_physical_pars_fragment:tm,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:cm,map_fragment:lm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:xm,morphnormal_vertex:gm,morphtarget_pars_vertex:_m,morphtarget_vertex:ym,normal_fragment_begin:vm,normal_fragment_maps:Mm,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Hm,shadowmap_vertex:zm,shadowmask_pars_fragment:km,skinbase_vertex:Gm,skinning_pars_vertex:Vm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Km,transmission_fragment:$m,transmission_pars_fragment:Jm,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ax,cube_frag:ox,depth_vert:cx,depth_frag:lx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:xx,meshbasic_frag:gx,meshlambert_vert:_x,meshlambert_frag:yx,meshmatcap_vert:vx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:Ex,meshphong_frag:Tx,meshphysical_vert:wx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Ux},we={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ai={basic:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new fe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:cn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:cn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new fe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:cn([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:cn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:cn([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:cn([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:cn([we.common,we.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:cn([we.lights,we.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ai.physical={uniforms:cn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var nc={r:0,b:0,g:0},gs=new Ct,Fx=new Fe;function Bx(s,e,t,n,i,r,a){let o=new fe(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function x(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function g(v){let b=!1,E=x(v);E===null?d(o,l):E&&E.isColor&&(d(E,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,b){let E=x(b);E&&(E.isCubeTexture||E.mapping===Jr)?(u===void 0&&(u=new de(new oe(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:xs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),gs.copy(b.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(gs)),u.material.toneMapped=ht.getTransfer(E.colorSpace)!==bt,(h!==E||f!==E.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new de(new $e(2,2),new on({name:"BackgroundMaterial",uniforms:xs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ht.getTransfer(E.colorSpace)!==bt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,b){v.getRGB(nc,gl(s)),n.buffers.color.setClear(nc.r,nc.g,nc.b,b,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:g,addToRenderList:m,dispose:M}}function Ox(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(_,w,P,L,N){let O=!1,F=h(L,P,w);r!==F&&(r=F,c(r.object)),O=p(_,L,P,N),O&&x(_,L,P,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(_,w,P,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function u(_){return s.deleteVertexArray(_)}function h(_,w,P){let L=P.wireframe===!0,N=n[_.id];N===void 0&&(N={},n[_.id]=N);let O=N[w.id];O===void 0&&(O={},N[w.id]=O);let F=O[L];return F===void 0&&(F=f(l()),O[L]=F),F}function f(_){let w=[],P=[],L=[];for(let N=0;N<t;N++)w[N]=0,P[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:L,object:_,attributes:{},index:null}}function p(_,w,P,L){let N=r.attributes,O=w.attributes,F=0,k=P.getAttributes();for(let G in k)if(k[G].location>=0){let H=N[G],$=O[G];if($===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function x(_,w,P,L){let N={},O=w.attributes,F=0,k=P.getAttributes();for(let G in k)if(k[G].location>=0){let H=O[G];H===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),N[G]=$,F++}r.attributes=N,r.attributesNum=F,r.index=L}function g(){let _=r.newAttributes;for(let w=0,P=_.length;w<P;w++)_[w]=0}function m(_){d(_,0)}function d(_,w){let P=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;P[_]=1,L[_]===0&&(s.enableVertexAttribArray(_),L[_]=1),N[_]!==w&&(s.vertexAttribDivisor(_,w),N[_]=w)}function M(){let _=r.newAttributes,w=r.enabledAttributes;for(let P=0,L=w.length;P<L;P++)w[P]!==_[P]&&(s.disableVertexAttribArray(P),w[P]=0)}function v(_,w,P,L,N,O,F){F===!0?s.vertexAttribIPointer(_,w,P,N,O):s.vertexAttribPointer(_,w,P,L,N,O)}function b(_,w,P,L){g();let N=L.attributes,O=P.getAttributes(),F=w.defaultAttributeValues;for(let k in O){let G=O[k];if(G.location>=0){let z=N[k];if(z===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let H=z.normalized,$=z.itemSize,le=e.get(z);if(le===void 0)continue;let be=le.buffer,Pe=le.type,Be=le.bytesPerElement,Q=Pe===s.INT||Pe===s.UNSIGNED_INT||z.gpuType===_o;if(z.isInterleavedBufferAttribute){let te=z.data,ye=te.stride,ke=z.offset;if(te.isInstancedInterleavedBuffer){for(let Ue=0;Ue<G.locationSize;Ue++)d(G.location+Ue,te.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)m(G.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,be);for(let Ue=0;Ue<G.locationSize;Ue++)v(G.location+Ue,$/G.locationSize,Pe,H,ye*Be,(ke+$/G.locationSize*Ue)*Be,Q)}else{if(z.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)d(G.location+te,z.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);s.bindBuffer(s.ARRAY_BUFFER,be);for(let te=0;te<G.locationSize;te++)v(G.location+te,$/G.locationSize,Pe,H,$*Be,$/G.locationSize*te*Be,Q)}}else if(F!==void 0){let H=F[k];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(G.location,H);break;case 3:s.vertexAttrib3fv(G.location,H);break;case 4:s.vertexAttrib4fv(G.location,H);break;default:s.vertexAttrib1fv(G.location,H)}}}}M()}function E(){R();for(let _ in n){let w=n[_];for(let P in w){let L=w[P];for(let N in L)u(L[N].object),delete L[N];delete w[P]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let P in w){let L=w[P];for(let N in L)u(L[N].object),delete L[N];delete w[P]}delete n[_.id]}function A(_){for(let w in n){let P=n[w];if(P[_.id]===void 0)continue;let L=P[_.id];for(let N in L)u(L[N].object),delete L[N];delete P[_.id]}}function R(){y(),a=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Hx(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],u[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*f[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Cn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!R)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:E,maxSamples:S}}function kx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Kn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||x===null||x.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,v=M*4,b=d.clippingState||null;l.value=b,b=u(x,f,v,p);for(let E=0;E!==v;++E)b[E]=t[E];d.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=p+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,b=p;v!==g;++v,b+=4)a.copy(h[v]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Gx(s){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=ds:o===xo&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mo||o===xo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xa(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zi=4,id=[.125,.215,.35,.446,.526,.582],ys=20,Vx=512,sa=new us,sd=new fe,Ml=null,bl=0,Sl=0,El=!1,Wx=new U,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Wx}=r;Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),this._renderer.xr.enabled=El,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:ms,format:Cn,colorSpace:nn,depthBuffer:!1},i=rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Xx(r)),this._blurMaterial=Yx(r,e,t)}return i}_compileMaterial(e){let t=new de(new Ht,e);this._renderer.compile(t,sa)}_sceneToCubeUV(e,t,n,i,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(sd),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new de(new oe,new pt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,d=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(sd),d=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let E=this._cubeSize;rr(i,b*E,v>2?E:0,E,E),h.setRenderTarget(i),d&&h.render(g,l),h.render(e,l)}h.toneMapping=p,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ds||e.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;rr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,sa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let M=3*Math.max(this._cubeSize,16),v=4*this._cubeSize;this._ggxMaterial=qx(this._lodMax,M,v)}let a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=.05+c*.95,p=h*f,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-zi?n-x+zi:0),d=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,rr(r,m,d,3*g,2*g),i.setRenderTarget(r),i.render(o,sa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,rr(e,m,d,3*g,2*g),i.setRenderTarget(e),i.render(o,sa)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[i];h.material=c;let f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ys-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):ys;m>ys&&Ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let d=[],M=0;for(let A=0;A<ys;++A){let R=A/g,y=Math.exp(-R*R/2);d.push(y),A===0?M+=y:A<m&&(M+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let b=this._sizeLods[i],E=3*b*(i>v-zi?i-v+zi:0),S=4*(this._cubeSize-b);rr(t,E,S,3*b,2*b),l.setRenderTarget(t),l.render(h,sa)}};function Xx(s){let e=[],t=[],n=[],i=s,r=s-zi+1+id.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-zi?l=id[a-s+zi-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,g=3,m=2,d=1,M=new Float32Array(g*x*p),v=new Float32Array(m*x*p),b=new Float32Array(d*x*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,R=S>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(y,g*x*S),v.set(f,m*x*S);let _=[S,S,S,S,S,S];b.set(_,d*x*S)}let E=new Ht;E.setAttribute("position",new Pt(M,g)),E.setAttribute("uv",new Pt(v,m)),E.setAttribute("faceIndex",new Pt(b,d)),n.push(new de(E,null)),i>zi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function rd(s,e,t){let n=new jn(s,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function qx(s,e,t){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ac(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Yx(s,e,t){let n=new Float32Array(ys),i=new U(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ac(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ad(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function od(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function Zx(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===mo||l===xo,u=l===ds||l===fs;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new sc(s)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new sc(s)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Kx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Vs("WebGLRenderer: "+n+" extension not supported."),i}}}function $x(s,e,t,n){let i={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,x=h.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let v=0,b=M.length;v<b;v+=3){let E=M[v+0],S=M[v+1],A=M[v+2];f.push(E,S,S,A,A,E)}}else if(x!==void 0){let M=x.array;g=x.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let E=v+0,S=v+1,A=v+2;f.push(E,S,S,A,A,E)}}else return;let m=new(ml(f)?Dr:Lr)(f,1);m.version=g;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Jx(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,x){x!==0&&(s.drawElementsInstanced(n,p,r,f*a,x),t.update(p,n,x))}function u(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function h(f,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,x);let d=0;for(let M=0;M<x;M++)d+=p[M]*g[M];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qx(s,e,t){let n=new WeakMap,i=new xt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let b=o.attributes.position.count*v,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*h),A=new Ir(S,b,E,h);A.type=Un,A.needsUpdate=!0;let R=v*4;for(let _=0;_<h;_++){let w=m[_],P=d[_],L=M[_],N=b*E*4*_;for(let O=0;O<w.count;O++){let F=O*R;p===!0&&(i.fromBufferAttribute(w,O),S[N+F+0]=i.x,S[N+F+1]=i.y,S[N+F+2]=i.z,S[N+F+3]=0),x===!0&&(i.fromBufferAttribute(P,O),S[N+F+4]=i.x,S[N+F+5]=i.y,S[N+F+6]=i.z,S[N+F+7]=0),g===!0&&(i.fromBufferAttribute(L,O),S[N+F+8]=i.x,S[N+F+9]=i.y,S[N+F+10]=i.z,S[N+F+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new it(b,E)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function eg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var wd=new Xt,cd=new Gr(1,1),Ad=new Ir,Rd=new Va,Cd=new Ur,ld=[],hd=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ld[i];if(r===void 0&&(r=new Float32Array(i),ld[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function oc(s,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function tg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ng(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function rg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;fd.set(n),s.uniformMatrix2fv(this.addr,!1,fd),Yt(t,n)}}function ag(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;dd.set(n),s.uniformMatrix3fv(this.addr,!1,dd),Yt(t,n)}}function og(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;ud.set(n),s.uniformMatrix4fv(this.addr,!1,ud),Yt(t,n)}}function cg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function dg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function fg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function xg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cd.compareFunction=fl,r=cd):r=wd,t.setTexture2D(e||r,i)}function gg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rd,i)}function _g(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cd,i)}function yg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ad,i)}function vg(s){switch(s){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function Mg(s,e){s.uniform1fv(this.addr,e)}function bg(s,e){let t=or(e,this.size,2);s.uniform2fv(this.addr,t)}function Sg(s,e){let t=or(e,this.size,3);s.uniform3fv(this.addr,t)}function Eg(s,e){let t=or(e,this.size,4);s.uniform4fv(this.addr,t)}function Tg(s,e){let t=or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wg(s,e){let t=or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ag(s,e){let t=or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Rg(s,e){s.uniform1iv(this.addr,e)}function Cg(s,e){s.uniform2iv(this.addr,e)}function Ig(s,e){s.uniform3iv(this.addr,e)}function Pg(s,e){s.uniform4iv(this.addr,e)}function Lg(s,e){s.uniform1uiv(this.addr,e)}function Dg(s,e){s.uniform2uiv(this.addr,e)}function Ng(s,e){s.uniform3uiv(this.addr,e)}function Ug(s,e){s.uniform4uiv(this.addr,e)}function Fg(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||wd,r[a])}function Bg(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Rd,r[a])}function Og(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Cd,r[a])}function Hg(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ad,r[a])}function zg(s){switch(s){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return Eg;case 35674:return Tg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Hg}}var wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vg(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function pd(s,e){s.seq.push(e),s.map[e.id]=e}function kg(s,e,t){let n=s.name,i=n.length;for(Tl.lastIndex=0;;){let r=Tl.exec(n),a=Tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){pd(t,c===void 0?new wl(o,s,e):new Al(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Rl(o),pd(t,h)),t=h}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);kg(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function md(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Gg=37297,Vg=0;function Wg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xd=new tt;function Xg(s){ht._getMatrix(xd,ht.workingColorSpace,s);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case Ar:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function gd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wg(s.getShaderSource(e),o)}else return r}function qg(s,e){let t=Xg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yg(s,e){let t;switch(e){case Iu:t="Linear";break;case Pu:t="Reinhard";break;case Lu:t="Cineon";break;case po:t="ACESFilmic";break;case Nu:t="AgX";break;case Uu:t="Neutral";break;case Du:t="Custom";break;default:Ve("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new U;function Zg(){ht.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function $g(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ra(s){return s!==""}function _d(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(s){return s.replace(jg,e_)}var Qg=new Map;function e_(s,e){let t=st[e];if(t===void 0){let n=Qg.get(e);if(n!==void 0)t=st[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cl(t)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(s){return s.replace(t_,n_)}function n_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Md(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function i_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===so?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function s_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function a_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fo:e="ENVMAP_BLENDING_MULTIPLY";break;case Ru:e="ENVMAP_BLENDING_MIX";break;case Cu:e="ENVMAP_BLENDING_ADD";break}return e}function o_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=i_(t),c=s_(t),u=r_(t),h=a_(t),f=o_(t),p=Kg(t),x=$g(r),g=i.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ra).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ra).join(`
`),d.length>0&&(d+=`
`)):(m=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),d=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?st.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,qg("linearToOutputTexel",t.outputColorSpace),Zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=Cl(a),a=_d(a,t),a=yd(a,t),o=Cl(o),o=_d(o,t),o=yd(o,t),a=vd(a),o=vd(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+m+a,b=M+d+o,E=md(i,i.VERTEX_SHADER,v),S=md(i,i.FRAGMENT_SHADER,b);i.attachShader(g,E),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function A(w){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(E)||"",N=i.getShaderInfoLog(S)||"",O=P.trim(),F=L.trim(),k=N.trim(),G=!0,z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,S);else{let H=gd(i,E,"vertex"),$=gd(i,S,"fragment");rt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+H+`
`+$)}else O!==""?Ve("WebGLProgram: Program Info Log:",O):(F===""||k==="")&&(z=!1);z&&(w.diagnostics={runnable:G,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:d}})}i.deleteShader(E),i.deleteShader(S),R=new ar(i,g),y=Jg(i,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(g,Gg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var l_=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function h_(s,e,t,n,i,r,a){let o=new Pr,l=new Il,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,w,P,L){let N=P.fog,O=L.geometry,F=y.isMeshStandardMaterial?P.environment:null,k=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),G=k&&k.mapping===Jr?k.image.height:null,z=x[y.type];y.precision!==null&&(p=i.getMaxPrecision(y.precision),p!==y.precision&&Ve("WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let H=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=H!==void 0?H.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let be,Pe,Be,Q;if(z){let Et=ai[z];be=Et.vertexShader,Pe=Et.fragmentShader}else be=y.vertexShader,Pe=y.fragmentShader,l.update(y),Be=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);let te=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),ke=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,Y=!!y.map,me=!!y.matcap,Ee=!!k,Se=!!y.aoMap,D=!!y.lightMap,Re=!!y.bumpMap,Xe=!!y.normalMap,je=!!y.displacementMap,Ae=!!y.emissiveMap,ct=!!y.metalnessMap,ve=!!y.roughnessMap,Te=y.anisotropy>0,I=y.clearcoat>0,T=y.dispersion>0,X=y.iridescence>0,ne=y.sheen>0,re=y.transmission>0,ee=Te&&!!y.anisotropyMap,Oe=I&&!!y.clearcoatMap,Me=I&&!!y.clearcoatNormalMap,Ge=I&&!!y.clearcoatRoughnessMap,Z=X&&!!y.iridescenceMap,K=X&&!!y.iridescenceThicknessMap,q=ne&&!!y.sheenColorMap,ae=ne&&!!y.sheenRoughnessMap,ie=!!y.specularMap,ce=!!y.specularColorMap,Ce=!!y.specularIntensityMap,B=re&&!!y.transmissionMap,xe=re&&!!y.thicknessMap,pe=!!y.gradientMap,ge=!!y.alphaMap,ue=y.alphaTest>0,se=!!y.alphaHash,He=!!y.extensions,et=Mi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(et=s.toneMapping);let Dt={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:be,fragmentShader:Pe,defines:y.defines,customVertexShaderID:Be,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:ke,instancingColor:ke&&L.instanceColor!==null,instancingMorph:ke&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:nn,alphaToCoverage:!!y.alphaToCoverage,map:Y,matcap:me,envMap:Ee,envMapMode:Ee&&k.mapping,envMapCubeUVHeight:G,aoMap:Se,lightMap:D,bumpMap:Re,normalMap:Xe,displacementMap:f&&je,emissiveMap:Ae,normalMapObjectSpace:Xe&&y.normalMapType===Vu,normalMapTangentSpace:Xe&&y.normalMapType===tc,metalnessMap:ct,roughnessMap:ve,anisotropy:Te,anisotropyMap:ee,clearcoat:I,clearcoatMap:Oe,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ge,dispersion:T,iridescence:X,iridescenceMap:Z,iridescenceThicknessMap:K,sheen:ne,sheenColorMap:q,sheenRoughnessMap:ae,specularMap:ie,specularColorMap:ce,specularIntensityMap:Ce,transmission:re,transmissionMap:B,thicknessMap:xe,gradientMap:pe,opaque:y.transparent===!1&&y.blending===ji&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ue,alphaHash:se,combine:y.combine,mapUv:Y&&g(y.map.channel),aoMapUv:Se&&g(y.aoMap.channel),lightMapUv:D&&g(y.lightMap.channel),bumpMapUv:Re&&g(y.bumpMap.channel),normalMapUv:Xe&&g(y.normalMap.channel),displacementMapUv:je&&g(y.displacementMap.channel),emissiveMapUv:Ae&&g(y.emissiveMap.channel),metalnessMapUv:ct&&g(y.metalnessMap.channel),roughnessMapUv:ve&&g(y.roughnessMap.channel),anisotropyMapUv:ee&&g(y.anisotropyMap.channel),clearcoatMapUv:Oe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:q&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&g(y.sheenRoughnessMap.channel),specularMapUv:ie&&g(y.specularMap.channel),specularColorMapUv:ce&&g(y.specularColorMap.channel),specularIntensityMapUv:Ce&&g(y.specularIntensityMap.channel),transmissionMapUv:B&&g(y.transmissionMap.channel),thicknessMapUv:xe&&g(y.thicknessMap.channel),alphaMapUv:ge&&g(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Xe||Te),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Y||ge),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Y&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:Ae&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===St,flipSided:y.side===sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function d(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)_.push(w),_.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(M(_,y),v(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function M(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function v(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let _=x[y.type],w;if(_){let P=ai[_];w=ed.clone(P.uniforms)}else w=y.uniforms;return w}function E(y,_){let w;for(let P=0,L=u.length;P<L;P++){let N=u[P];if(N.cacheKey===_){w=N,++w.usedTimes;break}}return w===void 0&&(w=new c_(s,_,y,r),u.push(w)),w}function S(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:R}}function u_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function d_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,f,p,x,g,m){let d=s[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=g,d.group=m),e++,d}function o(h,f,p,x,g,m){let d=a(h,f,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(h,f,p,x,g,m){let d=a(h,f,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||d_),n.length>1&&n.sort(f||bd),i.length>1&&i.sort(f||bd)}function u(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function f_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Sd,s.set(n,[a])):i>=r.length?(a=new Sd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function p_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new fe};break;case"SpotLight":t={position:new U,direction:new U,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function m_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var x_=0;function g_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function __(s){let e=new p_,t=m_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Fe,a=new Fe;function o(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,M=0,v=0,b=0,E=0,S=0,A=0;c.sort(g_);for(let y=0,_=c.length;y<_;y++){let w=c[y],P=w.color,L=w.intensity,N=w.distance,O=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*L,h+=P.g*L,f+=P.b*L;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],L);A++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let k=w.shadow,G=t.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=w.shadow.matrix,M++}n.directional[p]=F,p++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(P).multiplyScalar(L),F.distance=N,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[g]=F;let k=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,k.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[g]=k.matrix,w.castShadow){let G=t.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=O,b++}g++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(P).multiplyScalar(L),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=F,m++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let k=w.shadow,G=t.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=w.shadow.matrix,v++}n.point[x]=F,x++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(L),F.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[d]=F,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=E,R.numLightProbes=A,n.version=x_++)}function l(c,u){let h=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let v=c[d];if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ed(s){let e=new __(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function y_(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ed(s),e.set(i,[o])):r>=a.length?(o=new Ed(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`;function b_(s,e,t){let n=new $s,i=new it,r=new it,a=new xt,o=new Za({depthPacking:Gu}),l=new Ka,c={},u=t.maxTextureSize,h={[Rn]:sn,[sn]:Rn,[St]:St},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:v_,fragmentShader:M_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new de(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let d=this.type;this.render=function(S,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ri),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=d!==si&&this.type===si,N=d===si&&this.type!==si;for(let O=0,F=S.length;O<F;O++){let k=S[O],G=k.shadow;if(G===void 0){Ve("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let z=G.getFrameExtents();if(i.multiply(z),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/z.x),i.x=r.x*z.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/z.y),i.y=r.y*z.y,G.mapSize.y=r.y)),G.map===null||L===!0||N===!0){let $=this.type!==si?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new jn(i.x,i.y,$),G.map.texture.name=k.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let H=G.getViewportCount();for(let $=0;$<H;$++){let le=G.getViewport($);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),P.viewport(a),G.updateMatrices(k,$),n=G.getFrustum(),b(A,R,G.camera,k,this.type)}G.isPointLightShadow!==!0&&this.type===si&&M(G,R),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(y,_,w)};function M(S,A){let R=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,R,f,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,R,p,g,null)}function v(S,A,R,y){let _=null,w=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)_=w;else if(_=R.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=_.uuid,L=A.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let O=N[L];O===void 0&&(O=_.clone(),N[L]=O,A.addEventListener("dispose",E)),_=O}if(_.visible=A.visible,_.wireframe=A.wireframe,y===si?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=s.properties.get(_);P.light=R}return _}function b(S,A,R,y,_){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===si)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=e.update(S),N=S.material;if(Array.isArray(N)){let O=L.groups;for(let F=0,k=O.length;F<k;F++){let G=O[F],z=N[G.materialIndex];if(z&&z.visible){let H=v(S,z,y,_);S.onBeforeShadow(s,S,A,R,L,H,G),s.renderBufferDirect(R,null,L,H,S,G),S.onAfterShadow(s,S,A,R,L,H,G)}}}else if(N.visible){let O=v(S,N,y,_);S.onBeforeShadow(s,S,A,R,L,O,null),s.renderBufferDirect(R,null,L,O,S,null),S.onAfterShadow(s,S,A,R,L,O,null)}}let P=S.children;for(let L=0,N=P.length;L<N;L++)b(P[L],A,R,y,_)}function E(S){S.target.removeEventListener("dispose",E);for(let R in c){let y=c[R],_=S.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var S_={[ro]:ao,[oo]:ho,[co]:uo,[Qi]:lo,[ao]:ro,[ho]:oo,[uo]:co,[lo]:Qi};function E_(s,e){function t(){let B=!1,xe=new xt,pe=null,ge=new xt(0,0,0,0);return{setMask:function(ue){pe!==ue&&!B&&(s.colorMask(ue,ue,ue,ue),pe=ue)},setLocked:function(ue){B=ue},setClear:function(ue,se,He,et,Dt){Dt===!0&&(ue*=et,se*=et,He*=et),xe.set(ue,se,He,et),ge.equals(xe)===!1&&(s.clearColor(ue,se,He,et),ge.copy(xe))},reset:function(){B=!1,pe=null,ge.set(-1,0,0,0)}}}function n(){let B=!1,xe=!1,pe=null,ge=null,ue=null;return{setReversed:function(se){if(xe!==se){let He=e.get("EXT_clip_control");se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),xe=se;let et=ue;ue=null,this.setClear(et)}},getReversed:function(){return xe},setTest:function(se){se?te(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(se){pe!==se&&!B&&(s.depthMask(se),pe=se)},setFunc:function(se){if(xe&&(se=S_[se]),ge!==se){switch(se){case ro:s.depthFunc(s.NEVER);break;case ao:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case Qi:s.depthFunc(s.LEQUAL);break;case co:s.depthFunc(s.EQUAL);break;case lo:s.depthFunc(s.GEQUAL);break;case ho:s.depthFunc(s.GREATER);break;case uo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=se}},setLocked:function(se){B=se},setClear:function(se){ue!==se&&(xe&&(se=1-se),s.clearDepth(se),ue=se)},reset:function(){B=!1,pe=null,ge=null,ue=null,xe=!1}}}function i(){let B=!1,xe=null,pe=null,ge=null,ue=null,se=null,He=null,et=null,Dt=null;return{setTest:function(Et){B||(Et?te(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(Et){xe!==Et&&!B&&(s.stencilMask(Et),xe=Et)},setFunc:function(Et,Zn,Hn){(pe!==Et||ge!==Zn||ue!==Hn)&&(s.stencilFunc(Et,Zn,Hn),pe=Et,ge=Zn,ue=Hn)},setOp:function(Et,Zn,Hn){(se!==Et||He!==Zn||et!==Hn)&&(s.stencilOp(Et,Zn,Hn),se=Et,He=Zn,et=Hn)},setLocked:function(Et){B=Et},setClear:function(Et){Dt!==Et&&(s.clearStencil(Et),Dt=Et)},reset:function(){B=!1,xe=null,pe=null,ge=null,ue=null,se=null,He=null,et=null,Dt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,v=null,b=null,E=null,S=null,A=new fe(0,0,0),R=0,y=!1,_=null,w=null,P=null,L=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=k>=2);let z=null,H={},$=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),be=new xt().fromArray($),Pe=new xt().fromArray(le);function Be(B,xe,pe,ge){let ue=new Uint8Array(4),se=s.createTexture();s.bindTexture(B,se),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<pe;He++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(xe,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(xe+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return se}let Q={};Q[s.TEXTURE_2D]=Be(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=Be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=Be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=Be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(Qi),Re(!1),Xe(tl),te(s.CULL_FACE),Se(ri);function te(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function ye(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function ke(B,xe){return h[B]!==xe?(s.bindFramebuffer(B,xe),h[B]=xe,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=xe),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ue(B,xe){let pe=p,ge=!1;if(B){pe=f.get(xe),pe===void 0&&(pe=[],f.set(xe,pe));let ue=B.textures;if(pe.length!==ue.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let se=0,He=ue.length;se<He;se++)pe[se]=s.COLOR_ATTACHMENT0+se;pe.length=ue.length,ge=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,ge=!0);ge&&s.drawBuffers(pe)}function Y(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let me={[Di]:s.FUNC_ADD,[uu]:s.FUNC_SUBTRACT,[du]:s.FUNC_REVERSE_SUBTRACT};me[fu]=s.MIN,me[pu]=s.MAX;let Ee={[mu]:s.ZERO,[xu]:s.ONE,[gu]:s.SRC_COLOR,[Oa]:s.SRC_ALPHA,[Su]:s.SRC_ALPHA_SATURATE,[Mu]:s.DST_COLOR,[yu]:s.DST_ALPHA,[_u]:s.ONE_MINUS_SRC_COLOR,[Ha]:s.ONE_MINUS_SRC_ALPHA,[bu]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[Eu]:s.CONSTANT_COLOR,[Tu]:s.ONE_MINUS_CONSTANT_COLOR,[wu]:s.CONSTANT_ALPHA,[Au]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(B,xe,pe,ge,ue,se,He,et,Dt,Et){if(B===ri){g===!0&&(ye(s.BLEND),g=!1);return}if(g===!1&&(te(s.BLEND),g=!0),B!==hu){if(B!==m||Et!==y){if((d!==Di||b!==Di)&&(s.blendEquation(s.FUNC_ADD),d=Di,b=Di),Et)switch(B){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFunc(s.ONE,s.ONE);break;case il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",B);break}else switch(B){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case il:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",B);break}M=null,v=null,E=null,S=null,A.set(0,0,0),R=0,m=B,y=Et}return}ue=ue||xe,se=se||pe,He=He||ge,(xe!==d||ue!==b)&&(s.blendEquationSeparate(me[xe],me[ue]),d=xe,b=ue),(pe!==M||ge!==v||se!==E||He!==S)&&(s.blendFuncSeparate(Ee[pe],Ee[ge],Ee[se],Ee[He]),M=pe,v=ge,E=se,S=He),(et.equals(A)===!1||Dt!==R)&&(s.blendColor(et.r,et.g,et.b,Dt),A.copy(et),R=Dt),m=B,y=!1}function D(B,xe){B.side===St?ye(s.CULL_FACE):te(s.CULL_FACE);let pe=B.side===sn;xe&&(pe=!pe),Re(pe),B.blending===ji&&B.transparent===!1?Se(ri):Se(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ge=B.stencilWrite;o.setTest(ge),ge&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(B){_!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),_=B)}function Xe(B){B!==cu?(te(s.CULL_FACE),B!==w&&(B===tl?s.cullFace(s.BACK):B===lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),w=B}function je(B){B!==P&&(F&&s.lineWidth(B),P=B)}function Ae(B,xe,pe){B?(te(s.POLYGON_OFFSET_FILL),(L!==xe||N!==pe)&&(s.polygonOffset(xe,pe),L=xe,N=pe)):ye(s.POLYGON_OFFSET_FILL)}function ct(B){B?te(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function ve(B){B===void 0&&(B=s.TEXTURE0+O-1),z!==B&&(s.activeTexture(B),z=B)}function Te(B,xe,pe){pe===void 0&&(z===null?pe=s.TEXTURE0+O-1:pe=z);let ge=H[pe];ge===void 0&&(ge={type:void 0,texture:void 0},H[pe]=ge),(ge.type!==B||ge.texture!==xe)&&(z!==pe&&(s.activeTexture(pe),z=pe),s.bindTexture(B,xe||Q[B]),ge.type=B,ge.texture=xe)}function I(){let B=H[z];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ne(){try{s.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function re(){try{s.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Oe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Me(){try{s.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Ge(){try{s.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Z(){try{s.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function K(){try{s.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function q(B){be.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),be.copy(B))}function ae(B){Pe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Pe.copy(B))}function ie(B,xe){let pe=c.get(xe);pe===void 0&&(pe=new WeakMap,c.set(xe,pe));let ge=pe.get(B);ge===void 0&&(ge=s.getUniformBlockIndex(xe,B.name),pe.set(B,ge))}function ce(B,xe){let ge=c.get(xe).get(B);l.get(xe)!==ge&&(s.uniformBlockBinding(xe,ge,B.__bindingPointIndex),l.set(xe,ge))}function Ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},z=null,H={},h={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,v=null,b=null,E=null,S=null,A=new fe(0,0,0),R=0,y=!1,_=null,w=null,P=null,L=null,N=null,be.set(0,0,s.canvas.width,s.canvas.height),Pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ye,bindFramebuffer:ke,drawBuffers:Ue,useProgram:Y,setBlending:Se,setMaterial:D,setFlipSided:Re,setCullFace:Xe,setLineWidth:je,setPolygonOffset:Ae,setScissorTest:ct,activeTexture:ve,bindTexture:Te,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:X,texImage2D:Z,texImage3D:K,updateUBOMapping:ie,uniformBlockBinding:ce,texStorage2D:Me,texStorage3D:Ge,texSubImage2D:ne,texSubImage3D:re,compressedTexSubImage2D:ee,compressedTexSubImage3D:Oe,scissor:q,viewport:ae,reset:Ce}}function T_(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return p?new OffscreenCanvas(I,T):ks("canvas")}function g(I,T,X){let ne=1,re=Te(I);if((re.width>X||re.height>X)&&(ne=X/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(ne*re.width),Oe=Math.floor(ne*re.height);h===void 0&&(h=x(ee,Oe));let Me=T?x(ee,Oe):h;return Me.width=ee,Me.height=Oe,Me.getContext("2d").drawImage(I,0,0,ee,Oe),Ve("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ee+"x"+Oe+")."),Me}else return"data"in I&&Ve("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){s.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(I,T,X,ne,re=!1){if(I!==null){if(s[I]!==void 0)return s[I];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=T;if(T===s.RED&&(X===s.FLOAT&&(ee=s.R32F),X===s.HALF_FLOAT&&(ee=s.R16F),X===s.UNSIGNED_BYTE&&(ee=s.R8)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ee=s.R8UI),X===s.UNSIGNED_SHORT&&(ee=s.R16UI),X===s.UNSIGNED_INT&&(ee=s.R32UI),X===s.BYTE&&(ee=s.R8I),X===s.SHORT&&(ee=s.R16I),X===s.INT&&(ee=s.R32I)),T===s.RG&&(X===s.FLOAT&&(ee=s.RG32F),X===s.HALF_FLOAT&&(ee=s.RG16F),X===s.UNSIGNED_BYTE&&(ee=s.RG8)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ee=s.RG8UI),X===s.UNSIGNED_SHORT&&(ee=s.RG16UI),X===s.UNSIGNED_INT&&(ee=s.RG32UI),X===s.BYTE&&(ee=s.RG8I),X===s.SHORT&&(ee=s.RG16I),X===s.INT&&(ee=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),X===s.UNSIGNED_INT&&(ee=s.RGB32UI),X===s.BYTE&&(ee=s.RGB8I),X===s.SHORT&&(ee=s.RGB16I),X===s.INT&&(ee=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),X===s.UNSIGNED_INT&&(ee=s.RGBA32UI),X===s.BYTE&&(ee=s.RGBA8I),X===s.SHORT&&(ee=s.RGBA16I),X===s.INT&&(ee=s.RGBA32I)),T===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),T===s.RGBA){let Oe=re?Ar:ht.getTransfer(ne);X===s.FLOAT&&(ee=s.RGBA32F),X===s.HALF_FLOAT&&(ee=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ee=Oe===bt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(I,T){let X;return I?T===null||T===Hi||T===nr?X=s.DEPTH24_STENCIL8:T===Un?X=s.DEPTH32F_STENCIL8:T===tr&&(X=s.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===nr?X=s.DEPTH_COMPONENT24:T===Un?X=s.DEPTH_COMPONENT32F:T===tr&&(X=s.DEPTH_COMPONENT16),X}function E(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&u.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),_(T)}function R(I){let T=n.get(I);if(T.__webglInit===void 0)return;let X=I.source,ne=f.get(X);if(ne){let re=ne[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&y(I),Object.keys(ne).length===0&&f.delete(X)}n.remove(I)}function y(I){let T=n.get(I);s.deleteTexture(T.__webglTexture);let X=I.source,ne=f.get(X);delete ne[T.__cacheKey],a.memory.textures--}function _(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let re=0;re<T.__webglFramebuffer[ne].length;re++)s.deleteFramebuffer(T.__webglFramebuffer[ne][re]);else s.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)s.deleteFramebuffer(T.__webglFramebuffer[ne]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=I.textures;for(let ne=0,re=X.length;ne<re;ne++){let ee=n.get(X[ne]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(X[ne])}n.remove(I)}let w=0;function P(){w=0}function L(){let I=w;return I>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),w+=1,I}function N(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function O(I,T){let X=n.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let ne=I.image;if(ne===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function F(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Q(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function k(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Q(X,I,T);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function G(I,T){let X=n.get(I);if(I.version>0&&X.__version!==I.version){te(X,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}let z={[$t]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Hs]:s.MIRRORED_REPEAT},H={[en]:s.NEAREST,[go]:s.NEAREST_MIPMAP_NEAREST,[ps]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[er]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},$={[Wu]:s.NEVER,[$u]:s.ALWAYS,[Xu]:s.LESS,[fl]:s.LEQUAL,[qu]:s.EQUAL,[Ku]:s.GEQUAL,[Yu]:s.GREATER,[Zu]:s.NOTEQUAL};function le(I,T){if(T.type===Un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===er||T.magFilter===ps||T.magFilter===qn||T.minFilter===tn||T.minFilter===er||T.minFilter===ps||T.minFilter===qn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,z[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,z[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,z[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,H[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==ps&&T.minFilter!==qn||T.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function be(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let ne=T.source,re=f.get(ne);re===void 0&&(re={},f.set(ne,re));let ee=N(T);if(ee!==I.__cacheKey){re[ee]===void 0&&(re[ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[ee].usedTimes++;let Oe=re[I.__cacheKey];Oe!==void 0&&(re[I.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(T)),I.__cacheKey=ee,I.__webglTexture=re[ee].texture}return X}function Pe(I,T,X){return Math.floor(Math.floor(I/X)/T)}function Be(I,T,X,ne){let ee=I.updateRanges;if(ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,X,ne,T.data);else{ee.sort((K,q)=>K.start-q.start);let Oe=0;for(let K=1;K<ee.length;K++){let q=ee[Oe],ae=ee[K],ie=q.start+q.count,ce=Pe(ae.start,T.width,4),Ce=Pe(q.start,T.width,4);ae.start<=ie+1&&ce===Ce&&Pe(ae.start+ae.count-1,T.width,4)===ce?q.count=Math.max(q.count,ae.start+ae.count-q.start):(++Oe,ee[Oe]=ae)}ee.length=Oe+1;let Me=s.getParameter(s.UNPACK_ROW_LENGTH),Ge=s.getParameter(s.UNPACK_SKIP_PIXELS),Z=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let K=0,q=ee.length;K<q;K++){let ae=ee[K],ie=Math.floor(ae.start/4),ce=Math.ceil(ae.count/4),Ce=ie%T.width,B=Math.floor(ie/T.width),xe=ce,pe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Ce,B,xe,pe,X,ne,T.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,Z)}}function Q(I,T,X){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);let re=be(I,T),ee=T.source;t.bindTexture(ne,I.__webglTexture,s.TEXTURE0+X);let Oe=n.get(ee);if(ee.version!==Oe.__version||re===!0){t.activeTexture(s.TEXTURE0+X);let Me=ht.getPrimaries(ht.workingColorSpace),Ge=T.colorSpace===bi?null:ht.getPrimaries(T.colorSpace),Z=T.colorSpace===bi||Me===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let K=g(T.image,!1,i.maxTextureSize);K=ve(T,K);let q=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),ie=v(T.internalFormat,q,ae,T.colorSpace,T.isVideoTexture);le(ne,T);let ce,Ce=T.mipmaps,B=T.isVideoTexture!==!0,xe=Oe.__version===void 0||re===!0,pe=ee.dataReady,ge=E(T,K);if(T.isDepthTexture)ie=b(T.format===ir,T.type),xe&&(B?t.texStorage2D(s.TEXTURE_2D,1,ie,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,ie,K.width,K.height,0,q,ae,null));else if(T.isDataTexture)if(Ce.length>0){B&&xe&&t.texStorage2D(s.TEXTURE_2D,ge,ie,Ce[0].width,Ce[0].height);for(let ue=0,se=Ce.length;ue<se;ue++)ce=Ce[ue],B?pe&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ce.width,ce.height,q,ae,ce.data):t.texImage2D(s.TEXTURE_2D,ue,ie,ce.width,ce.height,0,q,ae,ce.data);T.generateMipmaps=!1}else B?(xe&&t.texStorage2D(s.TEXTURE_2D,ge,ie,K.width,K.height),pe&&Be(T,K,q,ae)):t.texImage2D(s.TEXTURE_2D,0,ie,K.width,K.height,0,q,ae,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,ie,Ce[0].width,Ce[0].height,K.depth);for(let ue=0,se=Ce.length;ue<se;ue++)if(ce=Ce[ue],T.format!==Cn)if(q!==null)if(B){if(pe)if(T.layerUpdates.size>0){let He=vl(ce.width,ce.height,T.format,T.type);for(let et of T.layerUpdates){let Dt=ce.data.subarray(et*He/ce.data.BYTES_PER_ELEMENT,(et+1)*He/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,et,ce.width,ce.height,1,q,Dt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ce.width,ce.height,K.depth,q,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,ie,ce.width,ce.height,K.depth,0,ce.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ce.width,ce.height,K.depth,q,ae,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,ie,ce.width,ce.height,K.depth,0,q,ae,ce.data)}else{B&&xe&&t.texStorage2D(s.TEXTURE_2D,ge,ie,Ce[0].width,Ce[0].height);for(let ue=0,se=Ce.length;ue<se;ue++)ce=Ce[ue],T.format!==Cn?q!==null?B?pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,ce.width,ce.height,q,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,ie,ce.width,ce.height,0,ce.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pe&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ce.width,ce.height,q,ae,ce.data):t.texImage2D(s.TEXTURE_2D,ue,ie,ce.width,ce.height,0,q,ae,ce.data)}else if(T.isDataArrayTexture)if(B){if(xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,ie,K.width,K.height,K.depth),pe)if(T.layerUpdates.size>0){let ue=vl(K.width,K.height,T.format,T.type);for(let se of T.layerUpdates){let He=K.data.subarray(se*ue/K.data.BYTES_PER_ELEMENT,(se+1)*ue/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,K.width,K.height,1,q,ae,He)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,q,ae,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ie,K.width,K.height,K.depth,0,q,ae,K.data);else if(T.isData3DTexture)B?(xe&&t.texStorage3D(s.TEXTURE_3D,ge,ie,K.width,K.height,K.depth),pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,q,ae,K.data)):t.texImage3D(s.TEXTURE_3D,0,ie,K.width,K.height,K.depth,0,q,ae,K.data);else if(T.isFramebufferTexture){if(xe)if(B)t.texStorage2D(s.TEXTURE_2D,ge,ie,K.width,K.height);else{let ue=K.width,se=K.height;for(let He=0;He<ge;He++)t.texImage2D(s.TEXTURE_2D,He,ie,ue,se,0,q,ae,null),ue>>=1,se>>=1}}else if(Ce.length>0){if(B&&xe){let ue=Te(Ce[0]);t.texStorage2D(s.TEXTURE_2D,ge,ie,ue.width,ue.height)}for(let ue=0,se=Ce.length;ue<se;ue++)ce=Ce[ue],B?pe&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,q,ae,ce):t.texImage2D(s.TEXTURE_2D,ue,ie,q,ae,ce);T.generateMipmaps=!1}else if(B){if(xe){let ue=Te(K);t.texStorage2D(s.TEXTURE_2D,ge,ie,ue.width,ue.height)}pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,q,ae,K)}else t.texImage2D(s.TEXTURE_2D,0,ie,q,ae,K);m(T)&&d(ne),Oe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function te(I,T,X){if(T.image.length!==6)return;let ne=be(I,T),re=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);let ee=n.get(re);if(re.version!==ee.__version||ne===!0){t.activeTexture(s.TEXTURE0+X);let Oe=ht.getPrimaries(ht.workingColorSpace),Me=T.colorSpace===bi?null:ht.getPrimaries(T.colorSpace),Ge=T.colorSpace===bi||Oe===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Z=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,q=[];for(let se=0;se<6;se++)!Z&&!K?q[se]=g(T.image[se],!0,i.maxCubemapSize):q[se]=K?T.image[se].image:T.image[se],q[se]=ve(T,q[se]);let ae=q[0],ie=r.convert(T.format,T.colorSpace),ce=r.convert(T.type),Ce=v(T.internalFormat,ie,ce,T.colorSpace),B=T.isVideoTexture!==!0,xe=ee.__version===void 0||ne===!0,pe=re.dataReady,ge=E(T,ae);le(s.TEXTURE_CUBE_MAP,T);let ue;if(Z){B&&xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Ce,ae.width,ae.height);for(let se=0;se<6;se++){ue=q[se].mipmaps;for(let He=0;He<ue.length;He++){let et=ue[He];T.format!==Cn?ie!==null?B?pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,0,0,et.width,et.height,ie,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,Ce,et.width,et.height,0,et.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,0,0,et.width,et.height,ie,ce,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,Ce,et.width,et.height,0,ie,ce,et.data)}}}else{if(ue=T.mipmaps,B&&xe){ue.length>0&&ge++;let se=Te(q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Ce,se.width,se.height)}for(let se=0;se<6;se++)if(K){B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,q[se].width,q[se].height,ie,ce,q[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ce,q[se].width,q[se].height,0,ie,ce,q[se].data);for(let He=0;He<ue.length;He++){let Dt=ue[He].image[se].image;B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,0,0,Dt.width,Dt.height,ie,ce,Dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,Ce,Dt.width,Dt.height,0,ie,ce,Dt.data)}}else{B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ie,ce,q[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ce,ie,ce,q[se]);for(let He=0;He<ue.length;He++){let et=ue[He];B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,0,0,ie,ce,et.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,Ce,ie,ce,et.image[se])}}}m(T)&&d(s.TEXTURE_CUBE_MAP),ee.__version=re.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ye(I,T,X,ne,re,ee){let Oe=r.convert(X.format,X.colorSpace),Me=r.convert(X.type),Ge=v(X.internalFormat,Oe,Me,X.colorSpace),Z=n.get(T),K=n.get(X);if(K.__renderTarget=T,!Z.__hasExternalTextures){let q=Math.max(1,T.width>>ee),ae=Math.max(1,T.height>>ee);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ee,Ge,q,ae,T.depth,0,Oe,Me,null):t.texImage2D(re,ee,Ge,q,ae,0,Oe,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Ae(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,re,K.__webglTexture,0,je(T)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,re,K.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(I,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let ne=T.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,ee=b(T.stencilBuffer,re),Oe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=je(T);Ae(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,ee,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,I)}else{let ne=T.textures;for(let re=0;re<ne.length;re++){let ee=ne[re],Oe=r.convert(ee.format,ee.colorSpace),Me=r.convert(ee.type),Ge=v(ee.internalFormat,Oe,Me,ee.colorSpace),Z=je(T);X&&Ae(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,Ge,T.width,T.height):Ae(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Z,Ge,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ge,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(T.depthTexture);ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let re=ne.__webglTexture,ee=je(T);if(T.depthTexture.format===zs)Ae(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(T.depthTexture.format===ir)Ae(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Y(I){let T=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ne}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let ne=I.texture.mipmaps;ne&&ne.length>0?Ue(T.__webglFramebuffer[0],I):Ue(T.__webglFramebuffer,I)}else if(X){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),ke(T.__webglDepthbuffer[ne],I,!1);else{let re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ee)}}else{let ne=I.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ke(T.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ee)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(I,T,X){let ne=n.get(I);T!==void 0&&ye(ne.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Y(I)}function Ee(I){let T=I.texture,X=n.get(I),ne=n.get(T);I.addEventListener("dispose",A);let re=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Oe=re.length>1;if(Oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,a.memory.textures++),ee){X.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[Me]=[];for(let Ge=0;Ge<T.mipmaps.length;Ge++)X.__webglFramebuffer[Me][Ge]=s.createFramebuffer()}else X.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)X.__webglFramebuffer[Me]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let Me=0,Ge=re.length;Me<Ge;Me++){let Z=n.get(re[Me]);Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&Ae(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Me=0;Me<re.length;Me++){let Ge=re[Me];X.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Me]);let Z=r.convert(Ge.format,Ge.colorSpace),K=r.convert(Ge.type),q=v(Ge.internalFormat,Z,K,Ge.colorSpace,I.isXRRenderTarget===!0),ae=je(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,q,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,X.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),le(s.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ge=0;Ge<T.mipmaps.length;Ge++)ye(X.__webglFramebuffer[Me][Ge],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge);else ye(X.__webglFramebuffer[Me],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(T)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Me=0,Ge=re.length;Me<Ge;Me++){let Z=re[Me],K=n.get(Z),q=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,K.__webglTexture),le(q,Z),ye(X.__webglFramebuffer,I,Z,s.COLOR_ATTACHMENT0+Me,q,0),m(Z)&&d(q)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,ne.__webglTexture),le(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Ge=0;Ge<T.mipmaps.length;Ge++)ye(X.__webglFramebuffer[Ge],I,T,s.COLOR_ATTACHMENT0,Me,Ge);else ye(X.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,Me,0);m(T)&&d(Me),t.unbindTexture()}I.depthBuffer&&Y(I)}function Se(I){let T=I.textures;for(let X=0,ne=T.length;X<ne;X++){let re=T[X];if(m(re)){let ee=M(I),Oe=n.get(re).__webglTexture;t.bindTexture(ee,Oe),d(ee),t.unbindTexture()}}}let D=[],Re=[];function Xe(I){if(I.samples>0){if(Ae(I)===!1){let T=I.textures,X=I.width,ne=I.height,re=s.COLOR_BUFFER_BIT,ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(I),Me=T.length>1;if(Me)for(let Z=0;Z<T.length;Z++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Ge=I.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Z=0;Z<T.length;Z++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Z]);let K=n.get(T[Z]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,K,0)}s.blitFramebuffer(0,0,X,ne,0,0,X,ne,re,s.NEAREST),l===!0&&(D.length=0,Re.length=0,D.push(s.COLOR_ATTACHMENT0+Z),I.depthBuffer&&I.resolveDepthBuffer===!1&&(D.push(ee),Re.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Z=0;Z<T.length;Z++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Z]);let K=n.get(T[Z]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,K,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function je(I){return Math.min(i.maxSamples,I.samples)}function Ae(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function ve(I,T){let X=I.colorSpace,ne=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==nn&&X!==bi&&(ht.getTransfer(X)===bt?(ne!==Cn||re!==Yn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",X)),T}function Te(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=G,this.rebindTextures=me,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae}function w_(s,e){function t(n,i=bi){let r,a=ht.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ll)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return s.BYTE;if(n===ol)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===_o)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===ms)return s.HALF_FLOAT;if(n===hl)return s.ALPHA;if(n===ul)return s.RGB;if(n===Cn)return s.RGBA;if(n===zs)return s.DEPTH_COMPONENT;if(n===ir)return s.DEPTH_STENCIL;if(n===Mo)return s.RED;if(n===bo)return s.RED_INTEGER;if(n===So)return s.RG;if(n===Eo)return s.RG_INTEGER;if(n===To)return s.RGBA_INTEGER;if(n===jr||n===Qr||n===ea||n===ta)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Ao||n===Ro||n===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===Ho||n===zo||n===ko||n===Go||n===Vo||n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Jo||n===jo||n===Qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Jn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new Ll,d={},M=t.getContextAttributes(),v=null,b=null,E=[],S=[],A=new it,R=null,y=new Vt;y.viewport=new xt;let _=new Vt;_.viewport=new xt;let w=[y,_],P=new to,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=E[Q];return te===void 0&&(te=new Xs,E[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=E[Q];return te===void 0&&(te=new Xs,E[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=E[Q];return te===void 0&&(te=new Xs,E[Q]=te),te.getHandSpace()};function O(Q){let te=S.indexOf(Q.inputSource);if(te===-1)return;let ye=E[te];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,c||a),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",k);for(let Q=0;Q<E.length;Q++){let te=S[Q];te!==null&&(S[Q]=null,E[Q].disconnect(te))}L=null,N=null,m.reset();for(let Q in d)delete d[Q];e.setRenderTarget(v),p=null,f=null,h=null,i=null,b=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",F),i.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,Ue=null;M.depth&&(Ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=M.stencil?ir:zs,ke=M.stencil?nr:Hi);let Y={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Y),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new jn(f.textureWidth,f.textureHeight,{format:Cn,type:Yn,depthTexture:new Gr(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new jn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Q){for(let te=0;te<Q.removed.length;te++){let ye=Q.removed[te],ke=S.indexOf(ye);ke>=0&&(S[ke]=null,E[ke].disconnect(ye))}for(let te=0;te<Q.added.length;te++){let ye=Q.added[te],ke=S.indexOf(ye);if(ke===-1){for(let Y=0;Y<E.length;Y++)if(Y>=S.length){S.push(ye),ke=Y;break}else if(S[Y]===null){S[Y]=ye,ke=Y;break}if(ke===-1)break}let Ue=E[ke];Ue&&Ue.connect(ye)}}let G=new U,z=new U;function H(Q,te,ye){G.setFromMatrixPosition(te.matrixWorld),z.setFromMatrixPosition(ye.matrixWorld);let ke=G.distanceTo(z),Ue=te.projectionMatrix.elements,Y=ye.projectionMatrix.elements,me=Ue[14]/(Ue[10]-1),Ee=Ue[14]/(Ue[10]+1),Se=(Ue[9]+1)/Ue[5],D=(Ue[9]-1)/Ue[5],Re=(Ue[8]-1)/Ue[0],Xe=(Y[8]+1)/Y[0],je=me*Re,Ae=me*Xe,ct=ke/(-Re+Xe),ve=ct*-Re;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ve),Q.translateZ(ct),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ue[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Te=me+ct,I=Ee+ct,T=je-ve,X=Ae+(ke-ve),ne=Se*Ee/I*Te,re=D*Ee/I*Te;Q.projectionMatrix.makePerspective(T,X,ne,re,Te,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function $(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let te=Q.near,ye=Q.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),P.near=_.near=y.near=te,P.far=_.far=y.far=ye,(L!==P.near||N!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,N=P.far),P.layers.mask=Q.layers.mask|6,y.layers.mask=P.layers.mask&3,_.layers.mask=P.layers.mask&5;let ke=Q.parent,Ue=P.cameras;$(P,ke);for(let Y=0;Y<Ue.length;Y++)$(Ue[Y],ke);Ue.length===2?H(P,y,_):P.projectionMatrix.copy(y.projectionMatrix),le(Q,P,ke)};function le(Q,te,ye){ye===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ns*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Q){return d[Q]};let be=null;function Pe(Q,te){if(u=te.getViewerPose(c||a),x=te,u!==null){let ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ke=!1;ye.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let Ee=0;Ee<ye.length;Ee++){let Se=ye[Ee],D=null;if(p!==null)D=p.getViewport(Se);else{let Xe=h.getViewSubImage(f,Se);D=Xe.viewport,Ee===0&&(e.setRenderTargetTextures(b,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(b))}let Re=w[Ee];Re===void 0&&(Re=new Vt,Re.layers.enable(Ee),Re.viewport=new xt,w[Ee]=Re),Re.matrix.fromArray(Se.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Se.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(D.x,D.y,D.width,D.height),Ee===0&&(P.matrix.copy(Re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(Re)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Ee=h.getDepthInformation(ye[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,i.renderState)}if(Ue&&Ue.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Ee=0;Ee<ye.length;Ee++){let Se=ye[Ee].camera;if(Se){let D=d[Se];D||(D=new Vr,d[Se]=D);let Re=h.getCameraImage(Se);D.sourceTexture=Re}}}}for(let ye=0;ye<E.length;ye++){let ke=S[ye],Ue=E[ye];ke!==null&&Ue!==void 0&&Ue.update(ke,te,c||a)}be&&be(Q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let Be=new Td;Be.setAnimationLoop(Pe),this.setAnimationLoop=function(Q){be=Q},this.dispose=function(){}}},_s=new Ct,C_=new Fe;function I_(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,gl(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,M,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),v=M.envMap,b=M.envMapRotation;v&&(m.envMap.value=v,_s.copy(b),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(_s)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function P_(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let b=v.program;n.uniformBlockBinding(M,b)}function c(M,v){let b=i[M.id];b===void 0&&(x(M),b=u(M),i[M.id]=b,M.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(M,E);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function u(M){let v=h();M.__bindingPointIndex=v;let b=s.createBuffer(),E=M.__size,S=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=i[M.id],b=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,A=b.length;S<A;S++){let R=Array.isArray(b[S])?b[S]:[b[S]];for(let y=0,_=R.length;y<_;y++){let w=R[y];if(p(w,S,y,E)===!0){let P=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],N=0;for(let O=0;O<L.length;O++){let F=L[O],k=g(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,P+N,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,v,b,E){let S=M.value,A=v+"_"+b;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let R=E[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function x(M){let v=M.uniforms,b=0,E=16;for(let A=0,R=v.length;A<R;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,w=y.length;_<w;_++){let P=y[_],L=Array.isArray(P.value)?P.value:[P.value];for(let N=0,O=L.length;N<O;N++){let F=L[N],k=g(F),G=b%E,z=G%k.boundary,H=G+z;b+=z,H!==0&&E-H<k.storage&&(b+=E-H),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=k.storage}}}let S=b%E;return S>0&&(b+=E-S),M.__size=b,M.__cache={},this}function g(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ve("WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(let M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}var L_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Si=null;function D_(){return Si===null&&(Si=new Ks(L_,32,32,So,ms),Si.minFilter=tn,Si.magFilter=tn,Si.wrapS=Dn,Si.wrapT=Dn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var rc=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Set([To,Eo,bo]),g=new Set([Yn,Hi,tr,nr,yo,vo]),m=new Uint32Array(4),d=new Int32Array(4),M=null,v=null,b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=Ze;let R=0,y=0,_=null,w=-1,P=null,L=new xt,N=new xt,O=null,F=new fe(0),k=0,G=t.width,z=t.height,H=1,$=null,le=null,be=new xt(0,0,G,z),Pe=new xt(0,0,G,z),Be=!1,Q=new $s,te=!1,ye=!1,ke=new Fe,Ue=new U,Y=new xt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Se(){return _===null?H:1}let D=n;function Re(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",He,!1),D===null){let V="webgl2";if(D=Re(V,C),D===null)throw Re(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Xe,je,Ae,ct,ve,Te,I,T,X,ne,re,ee,Oe,Me,Ge,Z,K,q,ae,ie,ce,Ce,B,xe;function pe(){Xe=new Kx(D),Xe.init(),Ce=new w_(D,Xe),je=new zx(D,Xe,e,Ce),Ae=new E_(D,Xe),je.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),ct=new jx(D),ve=new u_,Te=new T_(D,Xe,Ae,ve,je,Ce,ct),I=new Gx(S),T=new Zx(S),X=new n0(D),B=new Ox(D,X),ne=new $x(D,X,ct,B),re=new eg(D,ne,X,ct),ae=new Qx(D,je,Te),Z=new kx(ve),ee=new h_(S,I,T,Xe,je,B,Z),Oe=new I_(S,ve),Me=new f_,Ge=new y_(Xe),q=new Bx(S,I,T,Ae,re,p,l),K=new b_(S,re,je),xe=new P_(D,ct,je,Ae),ie=new Hx(D,Xe,ct),ce=new Jx(D,Xe,ct),ct.programs=ee.programs,S.capabilities=je,S.extensions=Xe,S.properties=ve,S.renderLists=Me,S.shadowMap=K,S.state=Ae,S.info=ct}pe();let ge=new Dl(S,D);this.xr=ge,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(G,z,!1))},this.getSize=function(C){return C.set(G,z)},this.setSize=function(C,V,J=!0){if(ge.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,z=V,t.width=Math.floor(C*H),t.height=Math.floor(V*H),J===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(G*H,z*H).floor()},this.setDrawingBufferSize=function(C,V,J){G=C,z=V,H=J,t.width=Math.floor(C*J),t.height=Math.floor(V*J),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(be)},this.setViewport=function(C,V,J,j){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,V,J,j),Ae.viewport(L.copy(be).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Pe)},this.setScissor=function(C,V,J,j){C.isVector4?Pe.set(C.x,C.y,C.z,C.w):Pe.set(C,V,J,j),Ae.scissor(N.copy(Pe).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(C){Ae.setScissorTest(Be=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,J=!0){let j=0;if(C){let W=!1;if(_!==null){let _e=_.texture.format;W=x.has(_e)}if(W){let _e=_.texture.type,Ie=g.has(_e),ze=q.getClearColor(),De=q.getClearAlpha(),Ke=ze.r,Qe=ze.g,We=ze.b;Ie?(m[0]=Ke,m[1]=Qe,m[2]=We,m[3]=De,D.clearBufferuiv(D.COLOR,0,m)):(d[0]=Ke,d[1]=Qe,d[2]=We,d[3]=De,D.clearBufferiv(D.COLOR,0,d))}else j|=D.COLOR_BUFFER_BIT}V&&(j|=D.DEPTH_BUFFER_BIT),J&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",He,!1),q.dispose(),Me.dispose(),Ge.dispose(),ve.dispose(),I.dispose(),T.dispose(),re.dispose(),B.dispose(),xe.dispose(),ee.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",yh),ge.removeEventListener("sessionend",vh),Vi.stop()};function ue(C){C.preventDefault(),Cr("WebGLRenderer: Context Lost."),A=!0}function se(){Cr("WebGLRenderer: Context Restored."),A=!1;let C=ct.autoReset,V=K.enabled,J=K.autoUpdate,j=K.needsUpdate,W=K.type;pe(),ct.autoReset=C,K.enabled=V,K.autoUpdate=J,K.needsUpdate=j,K.type=W}function He(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function et(C){let V=C.target;V.removeEventListener("dispose",et),Dt(V)}function Dt(C){Et(C),ve.remove(C)}function Et(C){let V=ve.get(C).programs;V!==void 0&&(V.forEach(function(J){ee.releaseProgram(J)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,J,j,W,_e){V===null&&(V=me);let Ie=W.isMesh&&W.matrixWorld.determinant()<0,ze=Kf(C,V,J,j,W);Ae.setMaterial(j,Ie);let De=J.index,Ke=1;if(j.wireframe===!0){if(De=ne.getWireframeAttribute(J),De===void 0)return;Ke=2}let Qe=J.drawRange,We=J.attributes.position,lt=Qe.start*Ke,Tt=(Qe.start+Qe.count)*Ke;_e!==null&&(lt=Math.max(lt,_e.start*Ke),Tt=Math.min(Tt,(_e.start+_e.count)*Ke)),De!==null?(lt=Math.max(lt,0),Tt=Math.min(Tt,De.count)):We!=null&&(lt=Math.max(lt,0),Tt=Math.min(Tt,We.count));let Bt=Tt-lt;if(Bt<0||Bt===1/0)return;B.setup(W,j,ze,J,De);let Ot,Rt=ie;if(De!==null&&(Ot=X.get(De),Rt=ce,Rt.setIndex(Ot)),W.isMesh)j.wireframe===!0?(Ae.setLineWidth(j.wireframeLinewidth*Se()),Rt.setMode(D.LINES)):Rt.setMode(D.TRIANGLES);else if(W.isLine){let Ye=j.linewidth;Ye===void 0&&(Ye=1),Ae.setLineWidth(Ye*Se()),W.isLineSegments?Rt.setMode(D.LINES):W.isLineLoop?Rt.setMode(D.LINE_LOOP):Rt.setMode(D.LINE_STRIP)}else W.isPoints?Rt.setMode(D.POINTS):W.isSprite&&Rt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Vs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ye=W._multiDrawStarts,Ut=W._multiDrawCounts,mt=W._multiDrawCount,En=De?X.get(De).bytesPerElement:1,Ss=ve.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<mt;Tn++)Ss.setValue(D,"_gl_DrawID",Tn),Rt.render(Ye[Tn]/En,Ut[Tn])}else if(W.isInstancedMesh)Rt.renderInstances(lt,Bt,W.count);else if(J.isInstancedBufferGeometry){let Ye=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Ye);Rt.renderInstances(lt,Bt,Ut)}else Rt.render(lt,Bt)};function Zn(C,V,J){C.transparent===!0&&C.side===St&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,da(C,V,J),C.side=Rn,C.needsUpdate=!0,da(C,V,J),C.side=St):da(C,V,J)}this.compile=function(C,V,J=null){J===null&&(J=C),v=Ge.get(J),v.init(V),E.push(v),J.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),C!==J&&C.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();let j=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let ze=_e[Ie];Zn(ze,J,W),j.add(ze)}else Zn(_e,J,W),j.add(_e)}),v=E.pop(),j},this.compileAsync=function(C,V,J=null){let j=this.compile(C,V,J);return new Promise(W=>{function _e(){if(j.forEach(function(Ie){ve.get(Ie).currentProgram.isReady()&&j.delete(Ie)}),j.size===0){W(C);return}setTimeout(_e,10)}Xe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Hn=null;function Zf(C){Hn&&Hn(C)}function yh(){Vi.stop()}function vh(){Vi.start()}let Vi=new Td;Vi.setAnimationLoop(Zf),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(C){Hn=C,ge.setAnimationLoop(C),C===null?Vi.stop():Vi.start()},ge.addEventListener("sessionstart",yh),ge.addEventListener("sessionend",vh),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(V),V=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,V,_),v=Ge.get(C,E.length),v.init(V),E.push(v),ke.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q.setFromProjectionMatrix(ke,Wn,V.reversedDepth),ye=this.localClippingEnabled,te=Z.init(this.clippingPlanes,ye),M=Me.get(C,b.length),M.init(),b.push(M),ge.enabled===!0&&ge.isPresenting===!0){let _e=S.xr.getDepthSensingMesh();_e!==null&&_c(_e,V,-1/0,S.sortObjects)}_c(C,V,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort($,le),Ee=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ee&&q.addToRenderList(M,C),this.info.render.frame++,te===!0&&Z.beginShadows();let J=v.state.shadowsArray;K.render(J,C,V),te===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=M.opaque,W=M.transmissive;if(v.setupLights(),V.isArrayCamera){let _e=V.cameras;if(W.length>0)for(let Ie=0,ze=_e.length;Ie<ze;Ie++){let De=_e[Ie];bh(j,W,C,De)}Ee&&q.render(C);for(let Ie=0,ze=_e.length;Ie<ze;Ie++){let De=_e[Ie];Mh(M,C,De,De.viewport)}}else W.length>0&&bh(j,W,C,V),Ee&&q.render(C),Mh(M,C,V);_!==null&&y===0&&(Te.updateMultisampleRenderTarget(_),Te.updateRenderTargetMipmap(_)),C.isScene===!0&&C.onAfterRender(S,C,V),B.resetDefaultState(),w=-1,P=null,E.pop(),E.length>0?(v=E[E.length-1],te===!0&&Z.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?M=b[b.length-1]:M=null};function _c(C,V,J,j){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){j&&Y.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ke);let Ie=re.update(C),ze=C.material;ze.visible&&M.push(C,Ie,ze,J,Y.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let Ie=re.update(C),ze=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Y.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Y.copy(Ie.boundingSphere.center)),Y.applyMatrix4(C.matrixWorld).applyMatrix4(ke)),Array.isArray(ze)){let De=Ie.groups;for(let Ke=0,Qe=De.length;Ke<Qe;Ke++){let We=De[Ke],lt=ze[We.materialIndex];lt&&lt.visible&&M.push(C,Ie,lt,J,Y.z,We)}}else ze.visible&&M.push(C,Ie,ze,J,Y.z,null)}}let _e=C.children;for(let Ie=0,ze=_e.length;Ie<ze;Ie++)_c(_e[Ie],V,J,j)}function Mh(C,V,J,j){let{opaque:W,transmissive:_e,transparent:Ie}=C;v.setupLightsView(J),te===!0&&Z.setGlobalState(S.clippingPlanes,J),j&&Ae.viewport(L.copy(j)),W.length>0&&ua(W,V,J),_e.length>0&&ua(_e,V,J),Ie.length>0&&ua(Ie,V,J),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function bh(C,V,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[j.id]===void 0&&(v.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?ms:Yn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let _e=v.state.transmissionRenderTarget[j.id],Ie=j.viewport||L;_e.setSize(Ie.z*S.transmissionResolutionScale,Ie.w*S.transmissionResolutionScale);let ze=S.getRenderTarget(),De=S.getActiveCubeFace(),Ke=S.getActiveMipmapLevel();S.setRenderTarget(_e),S.getClearColor(F),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),Ee&&q.render(J);let Qe=S.toneMapping;S.toneMapping=Mi;let We=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),v.setupLightsView(j),te===!0&&Z.setGlobalState(S.clippingPlanes,j),ua(C,J,j),Te.updateMultisampleRenderTarget(_e),Te.updateRenderTargetMipmap(_e),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Tt=0,Bt=V.length;Tt<Bt;Tt++){let Ot=V[Tt],{object:Rt,geometry:Ye,material:Ut,group:mt}=Ot;if(Ut.side===St&&Rt.layers.test(j.layers)){let En=Ut.side;Ut.side=sn,Ut.needsUpdate=!0,Sh(Rt,J,j,Ye,Ut,mt),Ut.side=En,Ut.needsUpdate=!0,lt=!0}}lt===!0&&(Te.updateMultisampleRenderTarget(_e),Te.updateRenderTargetMipmap(_e))}S.setRenderTarget(ze,De,Ke),S.setClearColor(F,k),We!==void 0&&(j.viewport=We),S.toneMapping=Qe}function ua(C,V,J){let j=V.isScene===!0?V.overrideMaterial:null;for(let W=0,_e=C.length;W<_e;W++){let Ie=C[W],{object:ze,geometry:De,group:Ke}=Ie,Qe=Ie.material;Qe.allowOverride===!0&&j!==null&&(Qe=j),ze.layers.test(J.layers)&&Sh(ze,V,J,De,Qe,Ke)}}function Sh(C,V,J,j,W,_e){C.onBeforeRender(S,V,J,j,W,_e),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(S,V,J,j,C,_e),W.transparent===!0&&W.side===St&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,S.renderBufferDirect(J,V,j,W,C,_e),W.side=Rn,W.needsUpdate=!0,S.renderBufferDirect(J,V,j,W,C,_e),W.side=St):S.renderBufferDirect(J,V,j,W,C,_e),C.onAfterRender(S,V,J,j,W,_e)}function da(C,V,J){V.isScene!==!0&&(V=me);let j=ve.get(C),W=v.state.lights,_e=v.state.shadowsArray,Ie=W.state.version,ze=ee.getParameters(C,W.state,_e,V,J),De=ee.getProgramCacheKey(ze),Ke=j.programs;j.environment=C.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(C.isMeshStandardMaterial?T:I).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",et),Ke=new Map,j.programs=Ke);let Qe=Ke.get(De);if(Qe!==void 0){if(j.currentProgram===Qe&&j.lightsStateVersion===Ie)return Th(C,ze),Qe}else ze.uniforms=ee.getUniforms(C),C.onBeforeCompile(ze,S),Qe=ee.acquireProgram(ze,De),Ke.set(De,Qe),j.uniforms=ze.uniforms;let We=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=Z.uniform),Th(C,ze),j.needsLights=Jf(C),j.lightsStateVersion=Ie,j.needsLights&&(We.ambientLightColor.value=W.state.ambient,We.lightProbe.value=W.state.probe,We.directionalLights.value=W.state.directional,We.directionalLightShadows.value=W.state.directionalShadow,We.spotLights.value=W.state.spot,We.spotLightShadows.value=W.state.spotShadow,We.rectAreaLights.value=W.state.rectArea,We.ltc_1.value=W.state.rectAreaLTC1,We.ltc_2.value=W.state.rectAreaLTC2,We.pointLights.value=W.state.point,We.pointLightShadows.value=W.state.pointShadow,We.hemisphereLights.value=W.state.hemi,We.directionalShadowMap.value=W.state.directionalShadowMap,We.directionalShadowMatrix.value=W.state.directionalShadowMatrix,We.spotShadowMap.value=W.state.spotShadowMap,We.spotLightMatrix.value=W.state.spotLightMatrix,We.spotLightMap.value=W.state.spotLightMap,We.pointShadowMap.value=W.state.pointShadowMap,We.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Qe,j.uniformsList=null,Qe}function Eh(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ar.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Th(C,V){let J=ve.get(C);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Kf(C,V,J,j,W){V.isScene!==!0&&(V=me),Te.resetTextureUnits();let _e=V.fog,Ie=j.isMeshStandardMaterial?V.environment:null,ze=_===null?S.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:nn,De=(j.isMeshStandardMaterial?T:I).get(j.envMap||Ie),Ke=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!J.morphAttributes.position,lt=!!J.morphAttributes.normal,Tt=!!J.morphAttributes.color,Bt=Mi;j.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Bt=S.toneMapping);let Ot=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rt=Ot!==void 0?Ot.length:0,Ye=ve.get(j),Ut=v.state.lights;if(te===!0&&(ye===!0||C!==P)){let hn=C===P&&j.id===w;Z.setState(j,C,hn)}let mt=!1;j.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ut.state.version||Ye.outputColorSpace!==ze||W.isBatchedMesh&&Ye.batching===!1||!W.isBatchedMesh&&Ye.batching===!0||W.isBatchedMesh&&Ye.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ye.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ye.instancing===!1||!W.isInstancedMesh&&Ye.instancing===!0||W.isSkinnedMesh&&Ye.skinning===!1||!W.isSkinnedMesh&&Ye.skinning===!0||W.isInstancedMesh&&Ye.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ye.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ye.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ye.instancingMorph===!1&&W.morphTexture!==null||Ye.envMap!==De||j.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Z.numPlanes||Ye.numIntersection!==Z.numIntersection)||Ye.vertexAlphas!==Ke||Ye.vertexTangents!==Qe||Ye.morphTargets!==We||Ye.morphNormals!==lt||Ye.morphColors!==Tt||Ye.toneMapping!==Bt||Ye.morphTargetsCount!==Rt)&&(mt=!0):(mt=!0,Ye.__version=j.version);let En=Ye.currentProgram;mt===!0&&(En=da(j,V,W));let Ss=!1,Tn=!1,mr=!1,Ft=En.getUniforms(),xn=Ye.uniforms;if(Ae.useProgram(En.program)&&(Ss=!0,Tn=!0,mr=!0),j.id!==w&&(w=j.id,Tn=!0),Ss||P!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ft.setValue(D,"projectionMatrix",C.projectionMatrix),Ft.setValue(D,"viewMatrix",C.matrixWorldInverse);let gn=Ft.map.cameraPosition;gn!==void 0&&gn.setValue(D,Ue.setFromMatrixPosition(C.matrixWorld)),je.logarithmicDepthBuffer&&Ft.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,Tn=!0,mr=!0)}if(W.isSkinnedMesh){Ft.setOptional(D,W,"bindMatrix"),Ft.setOptional(D,W,"bindMatrixInverse");let hn=W.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ft.setValue(D,"boneTexture",hn.boneTexture,Te))}W.isBatchedMesh&&(Ft.setOptional(D,W,"batchingTexture"),Ft.setValue(D,"batchingTexture",W._matricesTexture,Te),Ft.setOptional(D,W,"batchingIdTexture"),Ft.setValue(D,"batchingIdTexture",W._indirectTexture,Te),Ft.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&Ft.setValue(D,"batchingColorTexture",W._colorsTexture,Te));let Pn=J.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ae.update(W,J,En),(Tn||Ye.receiveShadow!==W.receiveShadow)&&(Ye.receiveShadow=W.receiveShadow,Ft.setValue(D,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(xn.envMap.value=De,xn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=D_()),Tn&&(Ft.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ye.needsLights&&$f(xn,mr),_e&&j.fog===!0&&Oe.refreshFogUniforms(xn,_e),Oe.refreshMaterialUniforms(xn,j,H,z,v.state.transmissionRenderTarget[C.id]),ar.upload(D,Eh(Ye),xn,Te)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ar.upload(D,Eh(Ye),xn,Te),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(D,"center",W.center),Ft.setValue(D,"modelViewMatrix",W.modelViewMatrix),Ft.setValue(D,"normalMatrix",W.normalMatrix),Ft.setValue(D,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let hn=j.uniformsGroups;for(let gn=0,yc=hn.length;gn<yc;gn++){let Wi=hn[gn];xe.update(Wi,En),xe.bind(Wi,En)}}return En}function $f(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Jf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(C,V,J){let j=ve.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ve.get(C.texture).__webglTexture=V,ve.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let J=ve.get(C);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0};let jf=D.createFramebuffer();this.setRenderTarget=function(C,V=0,J=0){_=C,R=V,y=J;let j=!0,W=null,_e=!1,Ie=!1;if(C){let De=ve.get(C);if(De.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(De.__webglFramebuffer===void 0)Te.setupRenderTarget(C);else if(De.__hasExternalTextures)Te.rebindTextures(C,ve.get(C.texture).__webglTexture,ve.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(De.__boundDepthTexture!==We){if(We!==null&&ve.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(C)}}let Ke=C.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ie=!0);let Qe=ve.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[V])?W=Qe[V][J]:W=Qe[V],_e=!0):C.samples>0&&Te.useMultisampledRTT(C)===!1?W=ve.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[J]:W=Qe,L.copy(C.viewport),N.copy(C.scissor),O=C.scissorTest}else L.copy(be).multiplyScalar(H).floor(),N.copy(Pe).multiplyScalar(H).floor(),O=Be;if(J!==0&&(W=jf),Ae.bindFramebuffer(D.FRAMEBUFFER,W)&&j&&Ae.drawBuffers(C,W),Ae.viewport(L),Ae.scissor(N),Ae.setScissorTest(O),_e){let De=ve.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,J)}else if(Ie){let De=V;for(let Ke=0;Ke<C.textures.length;Ke++){let Qe=ve.get(C.textures[Ke]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ke,Qe.__webglTexture,J,De)}}else if(C!==null&&J!==0){let De=ve.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(C,V,J,j,W,_e,Ie,ze=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ve.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De){Ae.bindFramebuffer(D.FRAMEBUFFER,De);try{let Ke=C.textures[ze],Qe=Ke.format,We=Ke.type;if(!je.textureFormatReadable(Qe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(We)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-j&&J>=0&&J<=C.height-W&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ze),D.readPixels(V,J,j,W,Ce.convert(Qe),Ce.convert(We),_e))}finally{let Ke=_!==null?ve.get(_).__webglFramebuffer:null;Ae.bindFramebuffer(D.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,V,J,j,W,_e,Ie,ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ve.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De)if(V>=0&&V<=C.width-j&&J>=0&&J<=C.height-W){Ae.bindFramebuffer(D.FRAMEBUFFER,De);let Ke=C.textures[ze],Qe=Ke.format,We=Ke.type;if(!je.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ze),D.readPixels(V,J,j,W,Ce.convert(Qe),Ce.convert(We),0);let Tt=_!==null?ve.get(_).__webglFramebuffer:null;Ae.bindFramebuffer(D.FRAMEBUFFER,Tt);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ju(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.deleteBuffer(lt),D.deleteSync(Bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,J=0){let j=Math.pow(2,-J),W=Math.floor(C.image.width*j),_e=Math.floor(C.image.height*j),Ie=V!==null?V.x:0,ze=V!==null?V.y:0;Te.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Ie,ze,W,_e),Ae.unbindTexture()};let Qf=D.createFramebuffer(),ep=D.createFramebuffer();this.copyTextureToTexture=function(C,V,J=null,j=null,W=0,_e=null){_e===null&&(W!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=W,W=0):_e=0);let Ie,ze,De,Ke,Qe,We,lt,Tt,Bt,Ot=C.isCompressedTexture?C.mipmaps[_e]:C.image;if(J!==null)Ie=J.max.x-J.min.x,ze=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,Qe=J.min.y,We=J.isBox3?J.min.z:0;else{let Pn=Math.pow(2,-W);Ie=Math.floor(Ot.width*Pn),ze=Math.floor(Ot.height*Pn),C.isDataArrayTexture?De=Ot.depth:C.isData3DTexture?De=Math.floor(Ot.depth*Pn):De=1,Ke=0,Qe=0,We=0}j!==null?(lt=j.x,Tt=j.y,Bt=j.z):(lt=0,Tt=0,Bt=0);let Rt=Ce.convert(V.format),Ye=Ce.convert(V.type),Ut;V.isData3DTexture?(Te.setTexture3D(V,0),Ut=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Te.setTexture2DArray(V,0),Ut=D.TEXTURE_2D_ARRAY):(Te.setTexture2D(V,0),Ut=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let mt=D.getParameter(D.UNPACK_ROW_LENGTH),En=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ss=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),mr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ot.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ot.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,We);let Ft=C.isDataArrayTexture||C.isData3DTexture,xn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Pn=ve.get(C),hn=ve.get(V),gn=ve.get(Pn.__renderTarget),yc=ve.get(hn.__renderTarget);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let Wi=0;Wi<De;Wi++)Ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.get(C).__webglTexture,W,We+Wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.get(V).__webglTexture,_e,Bt+Wi)),D.blitFramebuffer(Ke,Qe,Ie,ze,lt,Tt,Ie,ze,D.DEPTH_BUFFER_BIT,D.NEAREST);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||ve.has(C)){let Pn=ve.get(C),hn=ve.get(V);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,Qf),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,ep);for(let gn=0;gn<De;gn++)Ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pn.__webglTexture,W,We+gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pn.__webglTexture,W),xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,_e,Bt+gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,_e),W!==0?D.blitFramebuffer(Ke,Qe,Ie,ze,lt,Tt,Ie,ze,D.COLOR_BUFFER_BIT,D.NEAREST):xn?D.copyTexSubImage3D(Ut,_e,lt,Tt,Bt+gn,Ke,Qe,Ie,ze):D.copyTexSubImage2D(Ut,_e,lt,Tt,Ke,Qe,Ie,ze);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ut,_e,lt,Tt,Bt,Ie,ze,De,Rt,Ye,Ot.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Ut,_e,lt,Tt,Bt,Ie,ze,De,Rt,Ot.data):D.texSubImage3D(Ut,_e,lt,Tt,Bt,Ie,ze,De,Rt,Ye,Ot):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,lt,Tt,Ie,ze,Rt,Ye,Ot.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,lt,Tt,Ot.width,Ot.height,Rt,Ot.data):D.texSubImage2D(D.TEXTURE_2D,_e,lt,Tt,Ie,ze,Rt,Ye,Ot);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,En),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ss),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,mr),_e===0&&V.generateMipmaps&&D.generateMipmap(Ut),Ae.unbindTexture()},this.initRenderTarget=function(C){ve.get(C).__webglFramebuffer===void 0&&Te.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Te.setTextureCube(C,0):C.isData3DTexture?Te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Te.setTexture2DArray(C,0):Te.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){R=0,y=0,_=null,Ae.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var N_=`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`,U_=`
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
}`,cc=class{constructor(e){this.canvas=e,this.renderer=new rc({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Ze,this.renderer.toneMapping=po,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=so,this.renderer.shadowMap.autoUpdate=!1,this._shadowTick=0,this.scene=new Br,this.scene.fog=new Fr(14148330,280,1250),this.camera=new Vt(62,1,.15,3e3),this.camera.position.set(0,6,-14),this.clock=new Kr,this.updaters=[],this._acc=0,this.sunDir=new U(-.62,.34,.71).normalize(),this._setupSky(),this._setupLights(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),200))}_setupSky(){let e=new kt(2200,32,20);this.skyMat=new on({vertexShader:N_,fragmentShader:U_,side:sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new fe(2973586)},horizon:{value:new fe(16765860)},bottom:{value:new fe(11045488)},sunDir:{value:this.sunDir.clone()},sunColor:{value:new fe(16764820)},night:{value:0},time:{value:0}}}),this.sky=new de(e,this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky)}_setupLights(){let e=new qr(16769728,8022614,1.6);this.hemi=e,this.scene.add(e);let t=new Bi(16764820,2.6);t.position.copy(this.sunDir).multiplyScalar(120),t.castShadow=!0;let n=22;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.camera.near=1,t.shadow.camera.far=260,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-4e-4,t.shadow.normalBias=.05,this.sun=t,this.scene.add(t),this.scene.add(t.target);let i=new Bi(16758904,.42);i.position.set(.5,-.4,-.6),this.scene.add(i)}setTimeOfDay(e){let t=[{t:0,elev:.24,sun:16761994,sunI:2.2,hs:16766644,hg:7035980,hi:.8,top:2778022,hor:16763290,fog:15124646,exp:1.05,night:.4},{t:.25,elev:.88,sun:16774888,sunI:3.4,hs:12442096,hg:9406328,hi:1.05,top:3113164,hor:14084598,fog:13624046,exp:1.06,night:0},{t:.5,elev:.42,sun:16766886,sunI:2.9,hs:16769220,hg:8220254,hi:.92,top:2845870,hor:16767150,fog:14468262,exp:1.05,night:.12},{t:.7,elev:.14,sun:12618408,sunI:1.2,hs:6974098,hg:4341840,hi:1.45,top:1317939,hor:6965850,fog:3814472,exp:1.16,night:.6},{t:.82,elev:.16,sun:16756848,sunI:.8,hs:8153686,hg:3813928,hi:1.55,top:1317932,hor:3025464,fog:2367270,exp:1.3,night:1},{t:.95,elev:.14,sun:12619888,sunI:.6,hs:6969930,hg:2761756,hi:1.05,top:1186344,hor:3419188,fog:2498602,exp:1.2,night:.88}],n=(e%1+1)%1,i=t[t.length-1],r=t[0],a=0;for(let u=0;u<t.length;u++){let h=t[u],f=t[(u+1)%t.length],p=h.t,x=f.t>h.t?f.t:f.t+1;if(n>=p&&n<x){i=h,r=f,a=(n-p)/(x-p);break}}let o=(u,h)=>u+(h-u)*a,l=(u,h)=>new fe(u).lerp(new fe(h),a),c=o(i.elev,r.elev);return this.sunDir.set(-.62,c,.71).normalize(),this.sun.color.copy(l(i.sun,r.sun)),this.sun.intensity=o(i.sunI,r.sunI),this.hemi&&(this.hemi.color.copy(l(i.hs,r.hs)),this.hemi.groundColor.copy(l(i.hg,r.hg)),this.hemi.intensity=o(i.hi,r.hi)),this.skyMat.uniforms.top.value.copy(l(i.top,r.top)),this.skyMat.uniforms.horizon.value.copy(l(i.hor,r.hor)),this.skyMat.uniforms.sunColor.value.copy(this.sun.color),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.scene.fog.color.copy(l(i.fog,r.fog)),this.renderer.toneMappingExposure=o(i.exp,r.exp),this.nightness=o(i.night,r.night),this.skyMat&&(this.skyMat.uniforms.night.value=this.nightness),this.nightness}followShadows(e){let t=this.sun;t.position.copy(e).addScaledVector(this.sunDir,110),t.target.position.copy(e),t.target.updateMatrixWorld()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))}onUpdate(e){this.updaters.push(e)}start(){let e=()=>{requestAnimationFrame(e);let t=Math.min(this.clock.getDelta(),.05);this.skyMat&&(this.skyMat.uniforms.time.value+=t);for(let n of this.updaters)n(t);this.renderer.render(this.scene,this.camera)};e()}stats(){let e=this.renderer.info;return{calls:e.render.calls,tris:e.render.triangles,geoms:e.memory.geometries,tex:e.memory.textures}}};var lc=class{constructor(){this.keys=new Set,this.touch={left:!1,right:!1,gas:!1,brake:!1,hand:!1},this.tilt=0,this.tiltOn=!1,this.tiltDead=.1,this.events=[],window.addEventListener("keydown",i=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(i.key)&&i.preventDefault(),this.keys.add(i.key.toLowerCase()),i.key.toLowerCase()==="c"&&this.events.push("camera"),i.key.toLowerCase()==="r"&&this.events.push("reset"),i.key.toLowerCase()==="h"&&this.events.push("horn"),i.key.toLowerCase()==="f"&&this.events.push("exit")}),window.addEventListener("keyup",i=>this.keys.delete(i.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),document.querySelectorAll("[data-k]").forEach(i=>{let r=i.dataset.k,a=l=>{l.preventDefault(),this.touch[r]=!0,i.classList.add("on")},o=l=>{l.preventDefault(),this.touch[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",a),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("pointerleave",o)});let e=document.getElementById("btn-cam");e&&e.addEventListener("click",()=>this.events.push("camera"));let t=document.getElementById("btn-exit");t&&t.addEventListener("click",()=>this.events.push("exit"));let n=document.getElementById("btn-tilt");n&&n.addEventListener("click",()=>this.events.push("tilt")),this._onOrient=i=>{if(!this.tiltOn)return;let r=typeof i.gamma=="number"?i.gamma:0;i.screenOrientation&&typeof i.screenOrientation.angle=="number"&&i.screenOrientation.angle===90&&(r=-r);let a=3.5,o=26,l=0;Math.abs(r)>a&&(l=(r-Math.sign(r)*a)/(o-a)),this.tilt=Math.max(-1,Math.min(1,l))},window.addEventListener("deviceorientation",this._onOrient)}get throttle(){let e=this.keys;return e.has("w")||e.has("arrowup")||this.touch.gas?1:0}get brake(){let e=this.keys;return e.has("s")||e.has("arrowdown")||this.touch.brake?1:0}get steer(){let e=this.keys,t=e.has("a")||e.has("arrowleft")||this.touch.left,n=e.has("d")||e.has("arrowright")||this.touch.right,i=(t?1:0)-(n?1:0);return this.tiltOn&&Math.abs(this.tilt)>.06?-this.tilt:i}get handbrake(){return this.keys.has(" ")||this.touch.hand}async enableTilt(){try{let e=window.DeviceOrientationEvent;return e?typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted"?"denied":(this.tiltOn=!0,"on"):"unsupported"}catch{return"error"}}disableTilt(){this.tiltOn=!1,this.tilt=0}drain(){let e=this.events;return this.events=[],e}};function ft(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ht,c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Id(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let g=0;g<a[u].length;++g)p.push(a[u][g][f]);let x=Id(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Id(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Pt(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let x=0;x<t;x++){let g=u.getComponent(f,x);o.setComponent(f+h,x,g)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Nl(s,e){if(e===dl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===sr||e===na){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===sr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Mn(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function F_(s,e,t,n,i){let r=s.getImageData(0,0,e,t),a=r.data;for(let o=0;o<a.length;o+=4){let l=(Math.random()-.5)*n;a[o]+=l,a[o+1]+=l,a[o+2]+=l,i!=null&&(a[o+3]=i)}s.putImageData(r,0,0)}function Pd(){let e=Mn(512,512),t=e.getContext("2d");t.fillStyle="#6b6963",t.fillRect(0,0,512,512);for(let i=0;i<26;i++){let r=Math.random()*512,a=Math.random()*512,o=50+Math.random()*140,c=Math.random()<.55?"78,76,71":"124,121,113",u=.1+Math.random()*.12;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){let p=t.createRadialGradient(r+h*512,a+f*512,0,r+h*512,a+f*512,o);p.addColorStop(0,`rgba(${c},${u})`),p.addColorStop(1,`rgba(${c},0)`),t.fillStyle=p,t.beginPath(),t.arc(r+h*512,a+f*512,o,0,7),t.fill()}}for(let i=0;i<7;i++){let r=50+Math.random()*130,a=40+Math.random()*110,o=Math.random()*(512-r),l=Math.random()*(512-a);t.save(),t.beginPath(),t.moveTo(o,l);for(let u=0;u<=8;u++)t.lineTo(o+r*u/8,l+(Math.random()-.5)*6);for(let u=0;u<=8;u++)t.lineTo(o+r+(Math.random()-.5)*6,l+a*u/8);for(let u=8;u>=0;u--)t.lineTo(o+r*u/8,l+a+(Math.random()-.5)*6);for(let u=8;u>=0;u--)t.lineTo(o+(Math.random()-.5)*6,l+a*u/8);t.closePath();let c=Math.random()<.5?"96,93,87":"84,82,77";t.fillStyle=`rgba(${c},${.16+Math.random()*.14})`,t.fill(),t.restore()}for(let i=0;i<2600;i++){let r=1.4+Math.random()*2.8,a=78+Math.random()*52;t.fillStyle=`rgba(${a},${a-2},${a-6},${.1+Math.random()*.16})`,t.beginPath(),t.arc(Math.random()*512,Math.random()*512,r,0,7),t.fill()}for(let i=0;i<5e3;i++){let r=70+Math.random()*70;t.fillStyle=`rgba(${r},${r-2},${r-5},0.35)`,t.fillRect(Math.random()*512,Math.random()*512,1,1)}for(let i=0;i<5;i++){t.strokeStyle=`rgba(42,40,38,${.1+Math.random()*.08})`,t.lineWidth=1+Math.random()*1;let r=512*.25+Math.random()*512*.5,a=512*.25+Math.random()*512*.5;t.beginPath(),t.moveTo(r,a);for(let o=0;o<5;o++)r+=(Math.random()-.5)*40,a+=(Math.random()-.5)*40,t.lineTo(r,a);t.stroke()}let n=new _t(e);return n.wrapS=n.wrapT=$t,n.colorSpace=Ze,n.anisotropy=4,n}function Ld(){let e=Mn(256,256),t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,256,256);for(let i=0;i<90;i++){let r=Math.random()*256,a=Math.random()*256,o=18+Math.random()*70,l=t.createRadialGradient(r,a,0,r,a,o),c=Math.random()<.6?233:252;l.addColorStop(0,`rgba(${c},${c-3},${c-10},0.55)`),l.addColorStop(1,`rgba(${c},${c-3},${c-10},0)`),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,7),t.fill()}for(let i=0;i<40;i++){t.strokeStyle=`rgba(214,209,199,${.07+Math.random()*.09})`,t.lineWidth=1+Math.random()*2.6;let r=Math.random()*256;t.beginPath(),t.moveTo(0,r),t.lineTo(256,r+(Math.random()-.5)*12),t.stroke()}for(let i=0;i<600;i++){let r=198+Math.random()*44;t.fillStyle=`rgba(${r},${r},${r-8},0.3)`,t.fillRect(Math.random()*256,Math.random()*256,1.7,1.7)}let n=new _t(e);return n.wrapS=n.wrapT=$t,n.colorSpace=Ze,n.anisotropy=4,n}function Dd(){let e=Mn(512,512),t=e.getContext("2d");t.fillStyle="#6e6960",t.fillRect(0,0,512,512);let n=64,i=3,r=512/n,a=512/n,o=new Array(r*a).fill(!1),l=(h,f)=>(h%r+r)%r+(f%a+a)%a*r,c=(h,f,p,x,g)=>{let m=158+g*46;t.fillStyle=`rgb(${m},${m-7},${m-16})`,t.fillRect(h+i/2,f+i/2,p-i,x-i),t.fillStyle="rgba(255,255,255,0.16)",t.fillRect(h+i/2,f+i/2,p-i,2),t.fillStyle="rgba(0,0,0,0.20)",t.fillRect(h+i/2,f+x-i/2-2,p-i,2)};for(let h=0;h<a;h++)for(let f=0;f<r;f++){if(o[l(f,h)])continue;let p=(f+h)%2===0,x=(f*7+h*13)%5/5-.5;p?(c(f*n,h*n,n*2,n,x),o[l(f,h)]=!0,o[l(f+1,h)]=!0):(c(f*n,h*n,n,n*2,x),o[l(f,h)]=!0,o[l(f,h+1)]=!0)}F_(t,512,512,10);let u=new _t(e);return u.wrapS=u.wrapT=$t,u.colorSpace=Ze,u.anisotropy=8,u}function Nd(){let t=Mn(128,160),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,128,160),n.fillStyle="#cfc7b6",n.fillRect(6,6,116,148);let i=n.createLinearGradient(0,0,128,160);i.addColorStop(0,"#8fa9bd"),i.addColorStop(.42,"#4d6678"),i.addColorStop(.55,"#33454f"),i.addColorStop(1,"#20303a"),n.fillStyle=i,n.fillRect(12,12,104,136),n.globalAlpha=.28,n.fillStyle="#dfeefb",n.beginPath(),n.moveTo(16,12),n.lineTo(58,12),n.lineTo(30,148),n.lineTo(12,148),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd",n.fillRect(128/2-3,12,6,136),n.fillRect(12,160*.42,104,5),n.fillStyle="rgba(0,0,0,0.18)",n.fillRect(6,148,116,6);let r=new _t(t);return r.colorSpace=Ze,r.anisotropy=4,r}var Ud=[["\u0645\u0637\u0639\u0645 \u0627\u0644\u0623\u0635\u064A\u0644","#8f2f1f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0646\u0648\u0631","#1f6b45"],["\u0635\u064A\u062F\u0644\u064A\u0629 \u0627\u0644\u0634\u0641\u0627\u0621","#1b5f8f"],["\u062D\u0644\u0627\u0642 \u0627\u0644\u0623\u0633\u0637\u0649 \u0645\u062D\u0645\u0648\u062F","#4a2c6b"],["\u0643\u0634\u0631\u064A \u0623\u0628\u0648 \u0637\u0627\u0631\u0642","#a4561a"],["\u0645\u0648\u0628\u0627\u064A\u0644\u0627\u062A \u0627\u0644\u0633\u0644\u0627\u0645","#173f6b"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u062C\u0631","#8a6b1f"],["\u0643\u0627\u0641\u064A\u0647 \u0646\u062C\u0645\u0629","#6b1f4a"],["\u0648\u0631\u0634\u0629 \u0625\u0637\u0627\u0631\u0627\u062A","#2f2f33"],["\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0631\u062D\u0645\u0629","#1f4f6b"],["\u0641\u0643\u0647\u0627\u0646\u064A \u0627\u0644\u0628\u0631\u0643\u0629","#2f7a2f"],["\u0639\u0635\u064A\u0631 \u0627\u0644\u0645\u0627\u0646\u062C\u0648","#b06b12"],["\u0633\u0645\u0643 \u0628\u062D\u0631\u064A","#12506b"],["\u0643\u0648\u0627\u0641\u064A\u0631 \u0645\u0644\u0643\u0629","#7a1f5f"],["\u0623\u062F\u0648\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629","#5a4a2f"],["\u062C\u0632\u0627\u0631 \u0627\u0644\u0637\u064A\u0628","#8f1f2f"],["\u0633\u0648\u0628\u0631 \u0645\u0627\u0631\u0643\u062A \u0627\u0644\u0645\u062F\u064A\u0646\u0629","#166b6b"],["\u062A\u0648\u0643 \u062A\u0648\u0643","#b5860f"],["\u0645\u0644\u062D\u0645\u0629 \u0627\u0644\u062D\u0627\u062C \u0633\u064A\u062F","#7f2b1f"],["\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0644\u0645","#2b3f6b"],["\u0646\u0638\u0627\u0631\u0627\u062A \u0627\u0644\u0639\u064A\u0648\u0646","#1f5f5f"],["\u0639\u0637\u0627\u0631\u0629 \u0627\u0628\u0646 \u0633\u064A\u0646\u0627","#4f6b1f"],["\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u0634\u0627\u0631\u0639","#a33a12"],["\u0641\u0648\u0644 \u0648\u0637\u0639\u0645\u064A\u0629","#6b4a12"],["\u0645\u0634\u0648\u064A\u0627\u062A \u0627\u0644\u0634\u0631\u0642","#7a2418"],["\u0642\u0647\u0648\u0629 \u0627\u0644\u0628\u0627\u0634\u0627","#3f2a18"],["\u0645\u062D\u0644 \u0630\u0647\u0628","#8a7320"],["\u062C\u0632\u0645 \u0648\u0623\u062D\u0630\u064A\u0629","#33455f"],["\u0645\u0641\u0631\u0648\u0634\u0627\u062A \u0627\u0644\u0646\u064A\u0644","#5f2f5f"],["\u062F\u0647\u0627\u0646\u0627\u062A \u0648\u062F\u064A\u0643\u0648\u0631","#1f6b3a"],["\u0633\u0628\u0627\u0643\u0629 \u0648\u0643\u0647\u0631\u0628\u0627\u0621","#2f4f7f"],["\u062F\u0644\u064A\u0641\u0631\u064A \u0633\u0631\u064A\u0639","#b03020"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u062D\u0631\u0645\u064A\u0646","#7f5f1f"],["\u0623\u064A\u0633 \u0643\u0631\u064A\u0645","#b03f6b"],["\u0633\u0627\u0646\u062F\u0648\u064A\u062A\u0634 \u0634\u0627\u0648\u0631\u0645\u0627","#8f4f1f"],["\u0645\u0637\u0639\u0645 \u0628\u062D\u0631\u064A","#124a6b"],["\u062A\u0644\u064A\u0641\u0648\u0646\u0627\u062A \u0635\u064A\u0627\u0646\u0629","#2a2a2f"],["\u0642\u0637\u0639 \u063A\u064A\u0627\u0631","#3f3f1f"],["\u0645\u0643\u062A\u0628\u0629 \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A","#1f4a7a"],["\u062D\u0644\u0648\u0627\u0646\u064A","#a02f4f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u062A\u0648\u0641\u064A\u0642","#1f7a3f"],["\u0645\u0637\u0639\u0645 \u0647\u0646\u062F\u064A","#8f5f1f"],["\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0643\u0648\u0631\u0646\u064A\u0634","#1f5a6b"],["\u0645\u062D\u0644 \u0648\u0631\u062F","#7a1f3f"],["\u0633\u0645\u0643\u0629 \u0648\u0637\u0639\u0645\u064A\u0629","#a04a12"],["\u0645\u0631\u0643\u0632 \u062E\u062F\u0645\u0629 \u0633\u064A\u0627\u0631\u0627\u062A","#2f3f4f"],["\u0645\u0639\u0631\u0636 \u0633\u064A\u0627\u0631\u0627\u062A","#1f2f5f"],["\u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0648\u0623\u062F\u0648\u0627\u062A","#4f5f2f"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0622\u063A\u0627","#8a5a1f"],["\u0639\u0635\u0627\u0626\u0631 \u0637\u0628\u064A\u0639\u064A\u0629","#3f7a1f"],["\u0634\u0627\u0648\u0631\u0645\u0627 \u0627\u0644\u0634\u0627\u0645","#8f2a2a"],["\u0645\u0637\u0639\u0645 \u0628\u064A\u062A\u0632\u0627","#a03030"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u062D\u0627\u062C \u0639\u0644\u064A","#1f6b55"],["\u0645\u062D\u0644 \u0639\u0637\u0648\u0631","#6b1f6b"],["\u0633\u0627\u0639\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631","#2a3a5f"],["\u062F\u0648\u0627\u0621 \u0628\u064A\u0637\u0631\u064A","#1f5f3f"],["\u0623\u062F\u0648\u0627\u062A \u0645\u062F\u0631\u0633\u064A\u0629","#2f5f8f"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u0644\u0627\u062D","#7f6a2f"],["\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0634\u0628\u0627\u0628","#3f1f5f"],["\u0645\u0637\u0639\u0645 \u0633\u0645\u0643","#12406b"],["\u0645\u062D\u0644 \u0623\u0644\u0639\u0627\u0628","#a03f1f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0623\u0645\u0627\u0646\u0629","#1f7a5f"],["\u063A\u064A\u0627\u0631 \u0632\u064A\u062A","#2f2f2f"],["\u0645\u062D\u0644 \u0646\u0638\u0627\u0631\u0627\u062A","#1f4f5f"],["\u062D\u0644\u0627\u0642 \u0633\u062A\u0627\u064A\u0644","#4a1f6b"]];function cr(){let t=Mn(2048,2048),n=t.getContext("2d");n.fillStyle="#111",n.fillRect(0,0,2048,2048);let i=512,r=128;Ud.forEach(([o,l],c)=>{let u=c%4,h=Math.floor(c/4),f=u*i,p=h*r;n.save(),n.beginPath(),n.rect(f,p,i,r),n.clip(),n.fillStyle=l,n.fillRect(f,p,i,r),n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=5,n.strokeRect(f+8,p+8,i-16,r-16),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.direction="rtl";let x=62;for(n.font=`700 ${x}px Cairo, sans-serif`;n.measureText(o).width>i-46&&x>24;)x-=3,n.font=`700 ${x}px Cairo, sans-serif`;n.shadowColor="rgba(0,0,0,0.35)",n.shadowBlur=6,n.translate(f+i/2,p+r/2+2),n.scale(-1,1),n.fillText(o,0,0),n.restore()});let a=new _t(t);return a.colorSpace=Ze,a.anisotropy=8,a}function hc(s){let n=s%4,i=Math.floor(s/4),r=n*.25,a=1-(i+1)*.0625;return[r,a,r+.25,a+.0625]}var uc=Ud.length;function Fd(s,e,t,n,i){let r=s.createLinearGradient(e,t,e+n*.6,t+i);return r.addColorStop(0,"#9db6c8"),r.addColorStop(.4,"#4e6878"),r.addColorStop(.6,"#2d3f49"),r.addColorStop(1,"#1e2d36"),r}function Bd(){let t=Mn(96,96),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,96,96),n.fillStyle="#cfc7b6",n.fillRect(5,5,86,86),n.fillStyle=Fd(n,10,10,76,76),n.fillRect(10,10,76,76),n.globalAlpha=.3,n.fillStyle="#e6f2fb",n.beginPath(),n.moveTo(12,10),n.lineTo(44,10),n.lineTo(22,86),n.lineTo(10,86),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd",n.fillRect(10,96/2-2,76,4);let i=new _t(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Ul(){let t=Mn(192,128),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,192,128),n.fillStyle="#cfc7b6",n.fillRect(5,5,182,118);for(let r=0;r<3;r++)n.fillStyle=Fd(n,8+r*56,10,56,108),n.fillRect(8+r*56+1,10,54,108);n.globalAlpha=.26,n.fillStyle="#e6f2fb",n.beginPath(),n.moveTo(12,10),n.lineTo(52,10),n.lineTo(30,118),n.lineTo(10,118),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd";for(let r=1;r<3;r++)n.fillRect(8+r*(168/3)-2,10,5,108);let i=new _t(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Od(){let t=Mn(128,150),n=t.getContext("2d");n.fillStyle="#e6dfd0",n.fillRect(0,0,128,150),n.fillStyle="#8a6a4a",n.fillRect(6,6,116,138);for(let r=8;r<142;r+=7)n.fillStyle=r/7%2===0?"#a8835c":"#97744f",n.fillRect(8,r,112,5);n.fillStyle="#6f533a",n.fillRect(128/2-2,6,4,138),n.fillStyle="#4a3a2a",n.fillRect(6,22,10,8),n.fillRect(6,118,10,8);let i=new _t(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Hd(){let t=Mn(128,160),n=t.getContext("2d");n.fillStyle="#6b4a2a",n.fillRect(0,0,128,160),n.fillStyle="#2a1c10";for(let r=6;r<154;r+=10)for(let a=6;a<122;a+=10)n.beginPath(),n.moveTo(a+5,r),n.lineTo(a+10,r+5),n.lineTo(a+5,r+10),n.lineTo(a,r+5),n.closePath(),n.fill();n.strokeStyle="#8a6236",n.lineWidth=4,n.strokeRect(2,2,124,156);let i=new _t(t);return i.colorSpace=Ze,i.anisotropy=4,i}function zd(){let t=Mn(64,128),n=t.getContext("2d");n.clearRect(0,0,64,128);let i=n.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(60,48,38,0.55)"),i.addColorStop(.35,"rgba(60,48,38,0.3)"),i.addColorStop(1,"rgba(60,48,38,0)"),n.fillStyle=i,n.fillRect(0,0,64,128);for(let o=0;o<26;o++){let l=Math.random()*64;n.strokeStyle=`rgba(50,40,30,${.05+Math.random()*.14})`,n.lineWidth=1+Math.random()*2.5,n.beginPath(),n.moveTo(l,0),n.lineTo(l+(Math.random()-.5)*6,128*(.4+Math.random()*.6)),n.stroke()}let r=n.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.2,"rgba(0,0,0,1)"),r.addColorStop(.8,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,64,128),n.globalCompositeOperation="source-over";let a=new _t(t);return a.colorSpace=Ze,a}function Fl(){let e=Mn(128,128),t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,226,180,0.95)"),n.addColorStop(.45,"rgba(255,214,150,0.45)"),n.addColorStop(1,"rgba(255,200,130,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new _t(e);return i.colorSpace=Ze,i}function kd(){let t=Mn(256,96),n=t.getContext("2d");n.clearRect(0,0,256,96),n.strokeStyle="#4e7a34",n.lineWidth=5,n.beginPath(),n.moveTo(4,96/2),n.lineTo(250,96/2),n.stroke();for(let r=0;r<44;r++){let a=r/44,o=8+a*234,l=(1-Math.abs(a-.45)*1.25)*40+8;for(let c of[-1,1]){let u=92+Math.random()*55;n.strokeStyle=`rgb(${38+Math.random()*30},${u},${34+Math.random()*26})`,n.lineWidth=2.4+Math.random()*1.8,n.beginPath(),n.moveTo(o,96/2),n.quadraticCurveTo(o+8,96/2+c*l*.55,o+20,96/2+c*l),n.stroke()}}let i=new _t(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Gd(){let t=Mn(64,256),n=t.getContext("2d");n.fillStyle="#7a6549",n.fillRect(0,0,64,256);for(let r=0;r<256;r+=12)n.fillStyle=`rgba(60,48,34,${.25+Math.random()*.3})`,n.fillRect(0,r,64,5+Math.random()*3),n.fillStyle=`rgba(150,130,100,${.15+Math.random()*.2})`,n.fillRect(0,r+6,64,2);let i=new _t(t);return i.wrapS=i.wrapT=$t,i.colorSpace=Ze,i}function Vd(){let t=Mn(256,128),n=t.getContext("2d");n.clearRect(0,0,256,128),n.strokeStyle="#2b2f33",n.lineWidth=9;for(let r=16;r<256;r+=44)n.beginPath(),n.moveTo(r,8),n.lineTo(r,120),n.stroke();n.lineWidth=14,n.beginPath(),n.moveTo(0,12),n.lineTo(256,12),n.stroke(),n.beginPath(),n.moveTo(0,116),n.lineTo(256,116),n.stroke();let i=new _t(t);return i.colorSpace=Ze,i.anisotropy=4,i}var Ne={aveX:[-450,-300,-150,0,150,300,450],stZ:[-300,-195,-90,15,120,225,330],aveW:22,stW:14,cornicheZ:-300,cornicheW:30,sidewalk:4.5,curbH:.16};function B_(s){return s===Ne.cornicheZ}function It(s){return B_(s)?Ne.cornicheW:Ne.stW}function vs(s,e,t,n,i,r=8){let a=new $e(s,e,1,1);a.rotateX(-Math.PI/2),a.translate(t,i,n);let o=a.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*(s/r),o.getY(l)*(e/r));return a}function Ms(s,e,t,n,i,r){let a=new oe(s,e,t);return a.translate(n,i,r),a}function Wd(s){let e=Ne,t=[],n=[],i=[],r=[],a=[],o=[],l=e.aveX[0]-70,c=e.aveX[e.aveX.length-1]+70,u=e.stZ[0]-34,h=e.stZ[e.stZ.length-1]+70,f=vs(c-l+400,h-u+400,(l+c)/2,(u+h)/2,-.05,30),p=new he({color:7300439,roughness:1}),x=new de(f,p);x.receiveShadow=!0,s.add(x);for(let y of e.aveX)t.push(vs(e.aveW,h-u,y,(u+h)/2,0,16));for(let y of e.stZ){let _=It(y);t.push(vs(c-l,_,(l+c)/2,y,0,16))}let g=[];for(let y=0;y<e.aveX.length-1;y++)for(let _=0;_<e.stZ.length-1;_++){let w=e.aveX[y]+e.aveW/2,P=e.aveX[y+1]-e.aveW/2,L=e.stZ[_]+It(e.stZ[_])/2,N=e.stZ[_+1]-It(e.stZ[_+1])/2;g.push({x0:w,x1:P,z0:L,z1:N,i:y,j:_});let O=P-w,F=N-L,k=(w+P)/2,G=(L+N)/2;n.push(vs(O,F,k,G,e.curbH,2.2)),i.push(Ms(O,e.curbH,.28,k,e.curbH/2,L+.14)),i.push(Ms(O,e.curbH,.28,k,e.curbH/2,N-.14)),i.push(Ms(.28,e.curbH,F,w+.14,e.curbH/2,G)),i.push(Ms(.28,e.curbH,F,P-.14,e.curbH/2,G))}let m=2.2;for(let y of e.aveX)for(let _=0;_<e.stZ.length-1;_++){let w=e.stZ[_]+It(e.stZ[_])/2+5,P=e.stZ[_+1]-It(e.stZ[_+1])/2-5;if(P-w<6)continue;let L=(w+P)/2,N=P-w;a.push(Ms(m,.28,N,y,.14,L)),o.push({x0:y-m/2,x1:y+m/2,z0:L-N/2,z1:L+N/2}),a.push(Ms(m+.1,.3,.6,y,.15,w+.3)),a.push(Ms(m+.1,.3,.6,y,.15,P-.3))}let d=(y,_,w,P)=>{let L=vs(P==="z"?.16:w,P==="z"?w:.16,y,_,.015,1e3);r.push(L)};for(let y of e.aveX)for(let _=u;_<h;_+=9){if(Fn(y,_,12))continue;let w=2.4+Math.random()*1.4;d(y-5.6,_,w,"z"),d(y+5.6,_,2.4+Math.random()*1.4,"z")}for(let y of e.stZ)for(let _=l;_<c;_+=9)Fn(_,y,12)||d(_,y,2.4+Math.random()*1.4,"x");for(let y of e.aveX)for(let _ of e.stZ){let w=e.aveW/2,P=It(_)/2,L=8;for(let N of[-1,1]){let O=_+N*(P+2.4);for(let F=0;F<L;F++){let k=y-w+1.2+F*((e.aveW-2.4)/(L-1));r.push(vs(.55,3.2,k,O,.016,1e3))}}for(let N of[-1,1]){let O=y+N*(w+2.4);for(let F=0;F<L;F++){let k=_-P+1+F*((It(_)-2)/(L-1));r.push(vs(3.2,.55,O,k,.016,1e3))}}}let M=new he({map:Pd(),color:15920354,roughness:.9,metalness:.02}),v=new he({map:Dd(),color:16777215,roughness:.92}),b=new he({color:12170150,roughness:.9}),E=new he({color:14275261,roughness:.86,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),S=new he({color:10262154,roughness:.95}),A=(y,_,w=!1)=>{let P=new de(ft(y,!1),_);return P.receiveShadow=!0,P.castShadow=w,s.add(P),P};A(t,M),A(n,v),A(i,b,!0),A(a,S,!0),A(r,E);let R=[];for(let y of e.aveX)for(let _ of e.stZ)R.push({x:y,z:_,w:e.aveW,d:It(_)});return{blocks:g,medians:o,intersections:R,bounds:{X0:l,X1:c,Z0:u,Z1:h}}}function Fn(s,e,t=12){let n=Ne;for(let i of n.aveX)if(!(Math.abs(s-i)>n.aveW/2+t)){for(let r of n.stZ)if(Math.abs(e-r)<It(r)/2+t)return!0}return!1}var bn=(s,e)=>s+Math.random()*(e-s),Bl=s=>s[Math.random()*s.length|0],O_=[13778751,14723132,4161359,14209732,4157375,11550832,9067176,14711356,4890792,13221962,15787730,6982218],Xd={grocery:{wall:14209212,floor:10130568,shelf:10122312,goods:O_,glass:!0,rail:!1},pharmacy:{wall:15002340,floor:12106936,shelf:14342870,goods:[15921906,4169583,10475200,14215408,4885098],glass:!0,rail:!1},juice:{wall:15258796,floor:11049080,shelf:13215850,goods:[14711324,15777824,13778751,9093194,15786144],glass:!0,rail:!1},clothes:{wall:14208214,floor:10523800,shelf:9079442,goods:[11553386,4876954,14209732,6982250,14729328,3816004],glass:!0,rail:!0},cafe:{wall:14206120,floor:9071178,shelf:6965810,goods:[9067066,13215850,4864554,14209732],glass:!1,rail:!1},bakery:{wall:14865076,floor:10522744,shelf:13213802,goods:[14198880,12618314,15255696,11040832],glass:!0,rail:!1}};function yt(s,e,t,n,i,r,a,o,l=0){let c=new oe(e,t,n),u=new fe(o),h=c.attributes.position.count,f=new Float32Array(h*3);for(let p=0;p<h;p++)f[p*3]=u.r,f[p*3+1]=u.g,f[p*3+2]=u.b;c.setAttribute("color",new Pt(f,3)),l&&c.rotateY(l),c.translate(i,r,a),s.push(c)}function dc(s,e,t,n,i,r,a,o=10){let l=new nt(e,e,t,o),c=new fe(a),u=l.attributes.position.count,h=new Float32Array(u*3);for(let f=0;f<u;f++)h[f*3]=c.r,h[f*3+1]=c.g,h[f*3+2]=c.b;l.setAttribute("color",new Pt(h,3)),l.translate(n,i,r),s.push(l)}function H_(s,e,t,n,i,r,a){let o=Xd[e]||Xd.grocery,l=1.15,c=Math.min(s,7);if(yt(t,c,.06,l,0,.03,l/2,o.floor),yt(t,c,.06,l,0,2.86,l/2,12104356),yt(t,c,2.86,.06,0,1.43,.03,o.wall),yt(t,.06,2.86,l,-c/2+.03,1.43,l/2,o.wall),yt(t,.06,2.86,l,c/2-.03,1.43,l/2,o.wall),yt(t,c-.12,.9,.02,0,.45,l-.02,9076592),yt(t,c-.12,.04,.02,0,.9,l-.02,6248012),yt(a,.13,2.95,.13,-c/2,1.47,l+.02,3817284),yt(a,.13,2.95,.13,c/2,1.47,l+.02,3817284),yt(a,c+.13,.16,.16,0,2.95,l+.02,3817284),yt(a,c+.13,.12,.16,0,.06,l+.02,3817284),o.rail){yt(t,c-.5,.05,.05,0,2.05,.5,9079442);let h=Math.max(4,Math.floor(c/.45));for(let f=0;f<h;f++){let p=-c/2+.45+f*((c-.9)/Math.max(1,h-1));yt(t,bn(.22,.4),bn(.7,1),bn(.12,.2),p,1.5,.5,Bl(o.goods),bn(-.1,.1))}yt(t,Math.min(1.4,c*.5),.92,.42,c*.15,.46,l-.45,9071178)}else if(e==="cafe"){for(let h=0;h<2;h++){let f=-c/2+1+h*Math.max(.9,c-2);dc(t,.32,.05,f,.74,.6,14207920,12),dc(t,.05,.72,f,.36,.6,5921370,8),yt(t,.34,.05,.34,f-.5,.45,.6,6965810),yt(t,.34,.05,.34,f+.5,.45,.6,6965810)}yt(t,Math.min(1.6,c*.55),1,.45,c*.18,.5,.35,6965810)}else{yt(t,c-.3,2.2,.04,0,1.4,.1,6971992);let h=3;for(let f=0;f<h;f++){let p=.75+f*.62;yt(t,c-.5,.05,.34,0,p,.25,o.shelf);let x=Math.max(4,Math.floor((c-.6)/.36));for(let g=0;g<x;g++){if(Math.random()<.2)continue;let m=-c/2+.35+g*((c-.7)/Math.max(1,x-1))+bn(-.03,.03),d=.22+bn(-.03,.05),M=Bl(o.goods),v=Math.random();if(v<.5){let b=bn(.13,.24),E=bn(.16,.26),S=bn(.16,.34);yt(t,b,S,E,m,p+.03+S/2,d,M,bn(-.14,.14))}else if(v<.8){let b=bn(.18,.3);dc(t,bn(.045,.07),b,m,p+.03+b/2,d,M,8)}else{let b=bn(.26,.42);dc(t,bn(.03,.045),b,m,p+.03+b/2,d,M,6)}}}if(yt(t,Math.min(1.9,c*.55),.92,.45,c*.12,.46,l-.42,4151882),yt(t,Math.min(1.9,c*.55)+.1,.06,.52,c*.12,.95,l-.42,14605008),e==="juice"||e==="grocery")for(let f=0;f<3;f++){let p=-c/2+.6+f*.62;yt(t,.5,.3,.34,p,.16,l-.25,11042890),yt(t,.44,.16,.28,p,.38,l-.25,Bl(o.goods))}}e==="pharmacy"&&(yt(t,.12,.62,.03,0,2.1,.07,3120991),yt(t,.62,.12,.03,0,2.1,.07,3120991)),yt(n,c*.5,.05,.2,0,2.78,.6,16773324),yt(n,.45,.14,.45,0,2.56,.6,16769192);let u=new $e(c*.8,1.3);if(u.rotateX(-Math.PI/2),u.translate(0,.055,l+.5),i.push(u),o.glass){let h=new $e(c-.28,2.55);h.translate(0,1.4,l+.03),r.push(h),yt(a,.06,2.55,.06,0,1.4,l+.04,9080982),yt(a,c-.28,.06,.06,0,2.68,l+.04,9080982),yt(a,c-.28,.06,.06,0,.14,l+.04,9080982)}}function qd(s,e){if(!e.length)return null;let t=190,n=new Map;for(let h of e){let f=Math.floor(h.x/t)+":"+Math.floor(h.z/t);n.has(f)||n.set(f,{x:0,z:0,n:0,parts:[],lights:[],pools:[],glass:[],frames:[]});let p=n.get(f),x=[],g=[],m=[],d=[],M=[];H_(h.w,h.type,x,g,m,d,M);let v=new Fe().compose(new U(h.x,0,h.z),new ut().setFromEuler(new Ct(0,h.ry,0)),new U(1,1,1)),b=(E,S)=>{if(!E.length)return;let A=ft(E,!1);A&&(A.applyMatrix4(v),S.push(A))};b(x,p.parts),b(g,p.lights),b(m,p.pools),b(d,p.glass),b(M,p.frames),p.x+=h.x,p.z+=h.z,p.n++}let i=new qe;i.name="shops";let r=new he({vertexColors:!0,roughness:.88,metalness:.02,side:St}),a=new he({vertexColors:!0,roughness:.5,metalness:.15}),o=new pt({vertexColors:!0}),l=new he({color:10468556,roughness:.06,metalness:.2,transparent:!0,opacity:.13,side:St}),c=new pt({color:16770744,transparent:!0,opacity:.18,depthWrite:!1}),u=[];for(let[,h]of n){let f=new qe,p=(x,g,m)=>{if(!x.length)return;let d=ft(x,!1);if(!d)return;let M=new de(d,g);M.castShadow=!!m,f.add(M)};p(h.parts,r,!1),p(h.frames,a,!1),p(h.lights,o,!1),p(h.glass,l,!1),p(h.pools,c,!1),i.add(f),u.push({grp:f,x:h.x/Math.max(1,h.n),z:h.z/Math.max(1,h.n)})}return s.add(i),i.userData.update=h=>{if(!h)return;let f=62;for(let p of u){let x=Math.hypot(p.x-h.x,p.z-h.z)<f;p.grp.visible!==x&&(p.grp.visible=x)}},i}function Yd(){let s=Math.random();return s<.72?0:s<.9?1:2}function Je(s,e){return s+Math.random()*(e-s)}function ln(s){return s[Math.random()*s.length|0]}function fn(s){return Math.random()<s}var fc={warm:[14271136,13216126,14930096,12559234,13808780,13349777],cool:[12174023,10990522,13620952,10135469,12766157],terracotta:[11891023,11034434,12615004,10246719,12089946],cream:[15261124,15787730,14602934,14997693],pink:[14270389,13216156,14731453,13874088],white:[15329250,15921388,14605526],olive:[11578764,10328697,12368282],grey:[10132119,9145224,11053220],modern:[15527921,14278883,12831953,11450816,14870762,13621468]},VM=Object.keys(fc),Zd=["std","std","std","small","wide","shutter","mash"],Kd=["grocery","grocery","grocery","pharmacy","juice","clothes","cafe","bakery"],$d=["concrete","concrete","iron","iron","enclosed","french","none","none"],z_=["wide","wide","double","double","residential"],Jd={grocery:[1,10,15,16,18,14,9,27,5],pharmacy:[2,20,6,21],juice:[11,33,22,7],clothes:[9,13,27,28,30],cafe:[0,4,24,25,7,34,35,23,17],bakery:[6,32,22,33]};function jd(s){let e=Jd[s]||Jd.grocery;return e[Math.random()*e.length|0]}var zl=class{constructor(){this.bodies=[],this.windows={std:[],small:[],wide:[],shutter:[],mash:[],ribbon:[]},this.balconies={concrete:[],iron:[],enclosed:[],french:[]},this.acs=[],this.tanks=[],this.antennas=[],this.dishes=[],this.clothes=[],this.awnings=[],this.shopfronts=[],this.signGeos=[],this.grime=[],this.doors=[],this.bands=[],this.shops=[],this.surrounds=[],this.colliders=[]}addCollider(e,t,n,i,r){let a=Math.round(r/(Math.PI/2))%2!==0,o=a?i:n,l=a?n:i;this.colliders.push({x0:e-o/2,x1:e+o/2,z0:t-l/2,z1:t+l/2})}},Qd=new Ct,ef=new ut,tf=new U,nf=new U;function zt(s,e,t,n,i,r,a){return Qd.set(0,n,0),ef.setFromEuler(Qd),tf.set(s,e,t),nf.set(i,r,a),new Fe().compose(tf,ef,nf)}function Zt(s,e,t,n,i){let r=Math.cos(t),a=Math.sin(t);return[s+n*r+i*a,e-n*a+i*r]}function Ol(s,e,t,n,i,r,a,o){let[l,c,u,h]=hc(o),f=new $e(i,r),p=f.attributes.uv;p.setXY(0,u,h),p.setXY(1,l,h),p.setXY(2,u,c),p.setXY(3,l,c),f.rotateY(a),f.translate(e,t,n),s.signGeos.push(f);let x=new $e(i,r),g=x.attributes.uv;g.setXY(0,l,h),g.setXY(1,u,h),g.setXY(2,l,c),g.setXY(3,u,c),x.rotateY(a+Math.PI),x.translate(e,t,n),s.signGeos.push(x)}function Hl(s,e,t,n,i,r,a){let o=a.floors,c=a.ground!=="residential"?4.4:3.6,u=3.15,h=c+(o-1)*u+.6,f=new fe(a.color),p=a.texIdx??0;s.bodies.push({m:zt(e,h/2,t,r,n,h,i),c:f,t:p}),s.addCollider(e,t,n,i,r);let x=.32,g=.85;for(let[R,y,_,w]of[[0,i/2-x/2,n,x],[0,-i/2+x/2,n,x],[n/2-x/2,0,x,i],[-n/2+x/2,0,x,i]]){let[P,L]=Zt(e,t,r,R,y);s.bodies.push({m:zt(P,h+g/2,L,r,_,g,w),c:f.clone().multiplyScalar(.9),t:p})}if(fn(.88)){let R=Je(2.2,3.8),y=Je(2,3.2),_=Je(2.1,2.9),[w,P]=Zt(e,t,r,Je(-n/2+R,n/2-R)*.7,Je(-i/2+y,i/2-y)*.6);s.bodies.push({m:zt(w,h+_/2,P,r,R,_,y),c:f.clone().multiplyScalar(.86),t:p})}let m=1+Math.floor(Math.random()*3);for(let R=0;R<m;R++){let[y,_]=Zt(e,t,r,Je(-n/2+1,n/2-1),Je(-i/2+1,i/2-1)),w=Math.random();w<.45?s.tanks.push(zt(y,h+.65,_,0,Je(.85,1.15),1,Je(.85,1.15))):w<.7?s.dishes.push(zt(y,h+Je(.3,.9),_,Je(0,6.28),Je(.8,1.3),1,1)):s.antennas.push(zt(y,h+2.2,_,0,1,Je(.7,1.4),1))}let d=a.window,M=a.balcony,v=Math.max(1,Math.floor((n-1.4)/2.9)),b=(n-1.6)/v,E={std:{w:1.55,h:1.95},small:{w:1,h:1.15},wide:{w:2.35,h:1.7},shutter:{w:1.5,h:1.85},mash:{w:1.7,h:2.1}}[d];if(a.style==="modern")for(let R=1;R<o;R++){let y=c+(R-1)*u+u/2,[_,w]=Zt(e,t,r,0,i/2+.03);s.windows.ribbon.push(zt(_,y,w,r,n-1,Math.min(1.7,u*.66),1)),s.bands.push({m:zt(e,c+(R-1)*u,t,r,n+.06,.1,i+.06),c:f.clone().multiplyScalar(.92)})}else for(let R=1;R<o;R++){let y=c+(R-1)*u+u/2;s.bands.push({m:zt(e,c+(R-1)*u,t,r,n+.1,.16,i+.1),c:f.clone().multiplyScalar(.8)});for(let _=0;_<v;_++){let w=-n/2+.8+b*(_+.5),[P,L]=Zt(e,t,r,w,i/2+.035),N=d==="small"?1:Je(.94,1.06);s.windows[d].push(zt(P,y,L,r,E.w*N,E.h*N,1));let[O,F]=Zt(e,t,r,w,i/2+.012);if(s.surrounds.push({m:zt(O,y,F,r,E.w*N*1.16,E.h*N*1.13,1),c:f.clone().multiplyScalar(.72)}),M!=="none"){let[k,G]=Zt(e,t,r,w,i/2+(M==="french"?.22:.52)),z=Math.min(E.w+1,b*.96)*Je(.82,1),H=M==="french"?y-.5:y-1.05,$=Je(.82,1.18);M==="concrete"?s.balconies.concrete.push(zt(k,H,G,r,z/2.4,1,$)):M==="iron"?s.balconies.iron.push(zt(k,H,G,r,z/2.4,1,$)):M==="enclosed"?s.balconies.enclosed.push(zt(k,H,G,r,z/2.4,1,$)):s.balconies.french.push(zt(k,H,G,r,z/2,1,$))}if(fn(.34)){let[k,G]=Zt(e,t,r,w+(fn(.5)?.55:-.55),i/2+.26),z=y+Je(-.75,.55);if(s.acs.push(zt(k,z,G,r,1,1,1)),fn(.55)){let[H,$]=Zt(e,t,r,w+(fn(.5)?.55:-.55),i/2+.02);s.grime.push(zt(H,z-Je(.8,1.6),$,r,Je(.7,1.3),Je(1.2,2.6),1))}}if(fn(.1)){let[k,G]=Zt(e,t,r,w+Je(-.4,.4),i/2+.6);s.clothes.push(zt(k,y-1.42,G,r,Je(.28,.6),Je(.3,.5),1))}}}if(a.grime)for(let R=0;R<3;R++){let[y,_]=Zt(e,t,r,Je(-n/2+1,n/2-1),i/2+.015);s.grime.push(zt(y,Je(c,h-1),_,r,Je(1.5,3.5),Je(1.5,4),1))}let A=a.ground;if(A==="wide"){let[R,y]=Zt(e,t,r,0,i/2+.02),_=ln(Kd);s.shops.push({x:R,z:y,ry:r,w:Math.min(n-.8,6.4),type:_});let w=Math.min(n-1,Je(3.6,6.5)),[P,L]=Zt(e,t,r,Je(-(n-w)/2,(n-w)/2),i/2+.13);if(Ol(s,P,c-.78,L,w,1.15,r,jd(_)),fn(.6)){let[N,O]=Zt(e,t,r,0,i/2+.12);s.awnings.push(zt(N,c-1.75,O,r,Math.max(.45,(n-1.4)/4.2),1,1))}}else if(A==="double"&&n>9){let R=n/2;for(let y of[-1,1]){let[_,w]=Zt(e,t,r,y*R/2,i/2+.02),P=ln(Kd);s.shops.push({x:_,z:w,ry:r,w:Math.min(R-.9,6.4),type:P});let L=Math.min(R-.8,Je(2.8,4.6)),[N,O]=Zt(e,t,r,y*R/2,i/2+.13);if(Ol(s,N,c-.78,O,L,1,r,jd(P)),fn(.5)){let[F,k]=Zt(e,t,r,y*R/2,i/2+.12);s.awnings.push(zt(F,c-1.75,k,r,Math.max(.4,(R-1.6)/4.2),1,1))}}}else{let[R,y]=Zt(e,t,r,Je(-n/4,n/4),i/2+.08);s.doors.push(zt(R,c/2-.55,y,r,1.35,c-1.6,1));let[_,w]=Zt(e,t,r,0,i/2+.12);Ol(s,_,c-.75,w,Math.min(n-1.2,3.2),.8,r,Math.random()*uc|0)}}function pc(s,e,t=[]){let n=new zl,i=4.5;if(e&&e.single)Hl(n,0,0,12,10,0,{floors:5,color:14206632,window:"std",balcony:"concrete",texIdx:0,ground:"wide",grime:!0});else for(let z of e){if(z.service)continue;let H=z.x0+i,$=z.x1-i,le=z.z0+i,be=z.z1-i,Pe=$-H,Be=be-le;if(Pe<8||Be<8)continue;let Q=(H+$)/2,te=(le+be)/2,ke=Math.hypot(Q,te-30)<260,Ue=te<-180,Y=ln(Ue?["white","cool","cream","pink"]:ke?["warm","terracotta","cream","grey"]:["warm","terracotta","pink","olive","cream"]),me=fc[Y],Ee=[{ry:0,len:Pe,ax:"x",x:Q,z:be,dir:1},{ry:Math.PI,len:Pe,ax:"x",x:Q,z:le,dir:-1},{ry:Math.PI/2,len:Be,ax:"z",x:$,z:te,dir:1},{ry:-Math.PI/2,len:Be,ax:"z",x:H,z:te,dir:-1}];for(let Se of Ee){let D=0;for(;D<Se.len-4;){let Re=Math.min(Je(8.5,17),Se.len-D);if(Re<6)break;let Xe=Math.min(Je(11,18),(Se.ax==="x"?Be:Pe)/2-1),je=Math.random(),Ae;ke?Ae=je<.22?Je(9,14)|0:je<.6?Je(4,8)|0:Je(2,4)|0:Ue?Ae=je<.25?Je(7,12)|0:je<.65?Je(4,7)|0:Je(2,4)|0:Ae=je<.15?Je(7,11)|0:je<.55?Je(3,6)|0:Je(2,4)|0;let ct,ve;Se.ax==="x"?(ct=Se.x-Se.len/2+D+Re/2,ve=Se.z-Se.dir*(Xe/2)):(ve=Se.z-Se.len/2+D+Re/2,ct=Se.x-Se.dir*(Xe/2));let Te=fn(.24);Hl(n,ct,ve,Se.ax==="x"?Re:Xe,Se.ax==="x"?Xe:Re,Se.ry,{floors:Math.max(2,Ae),color:ln(Te?fc.modern:me),window:Te?"ribbon":ln(Zd),balcony:Te?"none":ln($d),texIdx:Yd(),ground:ln(z_),grime:fn(Te?.22:.55),style:Te?"modern":"classic"}),D+=Re+Je(.1,1.1)}}if(Pe>34&&Be>30&&fn(.85)){let Se=Je(16,Math.min(30,Pe-22)),D=Je(14,Math.min(26,Be-22)),Re=Q+Je(-(Pe-Se)/2+6,(Pe-Se)/2-6),Xe=te+Je(-(Be-D)/2+6,(Be-D)/2-6),je=fn(.3);Hl(n,Re,Xe,Se,D,0,{floors:Math.max(2,Je(3,8)|0),color:ln(je?fc.modern:me),window:je?"ribbon":ln(Zd),balcony:je?"none":ln($d),texIdx:Yd(),ground:"residential",grime:fn(je?.25:.6),style:je?"modern":"classic"})}}let r=new qe;r.name="buildings";let a=new oe(1,1,1),l=(t.length?t:[Ld()]).map(z=>{let H=new he({map:z,roughness:.93,metalness:.02});return H.onBeforeCompile=$=>{$.vertexShader=$.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        #ifdef USE_INSTANCING
          vec3 wsc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vMapUv = uv * vec2(max(1.0, max(wsc.x, wsc.z) / 3.2), max(1.0, wsc.y / 3.2));
        #endif`)},H}),c=l.map(()=>[]);n.bodies.forEach((z,H)=>c[(z.t||0)%l.length].push(z)),c.forEach((z,H)=>{if(!z.length)return;let $=new gt(a,l[H],z.length);$.count=z.length,$.castShadow=!0,$.receiveShadow=!0,z.forEach((le,be)=>{$.setMatrixAt(be,le.m),$.setColorAt(be,le.c)}),$.instanceMatrix.needsUpdate=!0,r.add($)});for(let[z,H]of[[n.bands,{rough:.92,cast:!1}],[n.surrounds,{rough:.9,cast:!1}]]){if(!z.length)continue;let $=new he({roughness:H.rough,metalness:.02}),le=new gt(new $e(1,1),$,z.length);le.castShadow=H.cast,le.receiveShadow=!0,z.forEach((be,Pe)=>{le.setMatrixAt(Pe,be.m),le.setColorAt(Pe,be.c)}),le.instanceMatrix.needsUpdate=!0,r.add(le)}let u=new $e(1,1),h={std:Nd(),small:Bd(),wide:Ul(),shutter:Od(),mash:Hd(),ribbon:Ul()},f=[{em:0,base:0,tint:16777215},{em:16756832,base:.55,tint:16180943},{em:16763e3,base:1.55,tint:16773852},{em:12571903,base:1.25,tint:15266047}],p=[],x=[];for(let z of Object.keys(h)){let H=n.windows[z];if(!H.length)continue;let $=[[],[],[],[]];for(let le of H){let be=Math.random(),Pe=be<.36?0:be<.63?1:be<.9?2:3;$[Pe].push(le)}$.forEach((le,be)=>{if(!le.length)return;let Pe=f[be],Be=new he({map:h[z],roughness:.4,metalness:.12});Be.emissive=new fe(Pe.em),Be.emissiveMap=h[z],Be.emissiveIntensity=0,Be.color=new fe(Pe.tint),p.push({mat:Be,base:Pe.base});let Q=new gt(u,Be,le.length);le.forEach((te,ye)=>Q.setMatrixAt(ye,te)),Q.instanceMatrix.needsUpdate=!0,r.add(Q)})}let g=z=>{let H=[];if(z==="concrete"){let $=new oe(2.4,.16,1.05);$.translate(0,-.05,0),H.push($);let le=new oe(2.4,.62,.1);le.translate(0,.31,.48),H.push(le);let be=new oe(2.44,.06,.14);be.translate(0,.65,.48),H.push(be);let Pe=new oe(.1,.62,1.05);Pe.translate(-1.15,.31,0),H.push(Pe);let Be=new oe(.1,.62,1.05);Be.translate(1.15,.31,0),H.push(Be)}else if(z==="iron"){let $=new oe(2.4,.14,1);$.translate(0,-.05,0),H.push($);let le=new $e(2.4,.95);le.translate(0,.52,.5),H.push(le);let be=new $e(1,.95);be.rotateY(Math.PI/2),be.translate(-1.2,.52,0),H.push(be);let Pe=new $e(1,.95);Pe.rotateY(Math.PI/2),Pe.translate(1.2,.52,0),H.push(Pe)}else if(z==="enclosed"){let $=new oe(2.4,.14,1.15);H.push($);let le=new oe(2.3,1.5,.06);le.translate(0,.85,.55),H.push(le);let be=new oe(.06,1.5,1.1);be.translate(-1.12,.85,0),H.push(be);let Pe=new oe(.06,1.5,1.1);Pe.translate(1.12,.85,0),H.push(Pe);let Be=new oe(2.5,.1,1.2);Be.translate(0,1.6,0),H.push(Be)}else{let $=new oe(2,.85,.05);$.translate(0,.42,0),H.push($);let le=new oe(2.1,.06,.07);le.translate(0,.86,0),H.push(le)}return ft(H,!1)},m={concrete:new he({color:14605008,roughness:.88}),iron:new he({map:Vd(),alphaTest:.45,side:St,color:12830926,roughness:.62,metalness:.08}),enclosed:new he({color:10466496,roughness:.18,metalness:.35,transparent:!0,opacity:.55}),french:new he({color:9146774,roughness:.62,metalness:.08})};for(let z of Object.keys(n.balconies)){let H=n.balconies[z];if(!H.length)continue;let $=new gt(g(z),m[z],H.length);$.castShadow=z!=="enclosed",$.userData.lod="detail",H.forEach((le,be)=>$.setMatrixAt(be,le)),$.instanceMatrix.needsUpdate=!0,r.add($)}let d=[new oe(.78,.56,.44)],M=new oe(.66,.44,.02);M.translate(0,0,.23),d.push(M);let v=new gt(ft(d,!1),new he({color:14605266,roughness:.7,metalness:.1}),Math.max(1,n.acs.length));v.count=n.acs.length,v.userData.lod="detail",n.acs.forEach((z,H)=>v.setMatrixAt(H,z)),v.instanceMatrix.needsUpdate=!0,r.add(v);let b=new gt(new nt(.55,.55,1.25,10),new he({color:2830131,roughness:.75}),Math.max(1,n.tanks.length));b.count=n.tanks.length,b.userData.lod="detail",b.castShadow=!0,n.tanks.forEach((z,H)=>b.setMatrixAt(H,z)),b.instanceMatrix.needsUpdate=!0,r.add(b);let E=[],S=new kt(.42,10,6,0,Math.PI*2,0,Math.PI/2.6);S.rotateX(Math.PI/2.6),E.push(S);let A=new nt(.03,.03,.7,4);A.translate(0,-.35,0),E.push(A);let R=new gt(ft(E,!1),new he({color:14210508,roughness:.7,metalness:.2}),Math.max(1,n.dishes.length));R.count=n.dishes.length,R.userData.lod="detail",n.dishes.forEach((z,H)=>R.setMatrixAt(H,z)),R.instanceMatrix.needsUpdate=!0,r.add(R);let y=new gt(new nt(.03,.03,4.4,4),new he({color:4868682,roughness:.6}),Math.max(1,n.antennas.length));y.count=n.antennas.length,y.userData.lod="detail",n.antennas.forEach((z,H)=>y.setMatrixAt(H,z)),y.instanceMatrix.needsUpdate=!0,r.add(y);let _=new gt(new $e(1,1),new he({roughness:.9,side:St}),Math.max(1,n.clothes.length));_.count=n.clothes.length,_.userData.lod="detail";let w=[12080703,4612492,14209732,6127459,13217898,9072540,7314080];n.clothes.forEach((z,H)=>{_.setMatrixAt(H,z),_.setColorAt(H,new fe(ln(w)))}),_.instanceMatrix.needsUpdate=!0,r.add(_);let P=new gt(new oe(1,1,.18),new he({color:3820117,roughness:.6,metalness:.25}),Math.max(1,n.doors.length));P.count=n.doors.length,P.userData.lod="detail",n.doors.forEach((z,H)=>P.setMatrixAt(H,z)),P.instanceMatrix.needsUpdate=!0,r.add(P);let L=[],N=new oe(4.2,.07,1.5);N.rotateX(.34),N.translate(0,0,.72),L.push(N);let O=new oe(4.2,.3,.06);O.translate(0,-.32,1.42),L.push(O);let F=ft(L,!1),k=new gt(F,new he({roughness:.9}),Math.max(1,n.awnings.length));k.count=n.awnings.length,k.userData.lod="detail";let G=[10305587,3498058,3102064,10119722,6965872,10508851];if(n.awnings.forEach((z,H)=>{k.setMatrixAt(H,z),k.setColorAt(H,new fe(ln(G)))}),k.instanceMatrix.needsUpdate=!0,k.castShadow=!0,r.add(k),n.grime.length){let z=new gt(new $e(1,1),new pt({map:zd(),transparent:!0,opacity:.55,depthWrite:!1,color:6971218}),n.grime.length);z.userData.lod="detail",n.grime.forEach((H,$)=>z.setMatrixAt($,H)),z.instanceMatrix.needsUpdate=!0,r.add(z)}if(n.signGeos.length){let z=ft(n.signGeos,!1),H=new he({map:cr(),roughness:.55,metalness:.05,emissiveMap:cr(),emissive:16777215,emissiveIntensity:0});x.push(H);let $=new de(z,H);r.add($)}return r.userData.windowMats=p,r.userData.signMats=x,qd(s,n.shops),s.add(r),{group:r,colliders:n.colliders,counts:{bodies:n.bodies.length,windows:Object.values(n.windows).reduce((z,H)=>z+H.length,0),balconies:Object.values(n.balconies).reduce((z,H)=>z+H.length,0),acs:n.acs.length,signs:n.signGeos.length,grime:n.grime.length}}}function dt(s,e){return s+Math.random()*(e-s)}function k_(s){return s[Math.random()*s.length|0]}var sf=new Ct,rf=new ut,af=new U,of=new U(1,1,1);function Jt(s,e,t,n=0,i=1){return sf.set(0,n,0),rf.setFromEuler(sf),af.set(s,e,t),of.set(i,i,i),new Fe().compose(af,rf,of)}function oi(s,e,t,n={}){let i=new gt(s,e,Math.max(1,t.length));return i.count=t.length,t.forEach((r,a)=>i.setMatrixAt(a,r)),i.instanceMatrix.needsUpdate=!0,i.castShadow=n.cast??!0,i.receiveShadow=!1,i}function G_(){let s=[],e=new nt(.09,.13,7.2,6);e.translate(0,3.6,0),s.push(e);let t=new nt(.07,.07,1.9,5);t.rotateZ(Math.PI/2),t.translate(.95,7.1,0),s.push(t);let n=new oe(.75,.16,.34);return n.translate(1.85,7,0),s.push(n),ft(s,!1)}function V_(){let s=[];for(let o=0;o<9;o++){let l=.19-o*.012,c=.19-(o+1)*.012,u=new nt(Math.max(.1,c),l,1,7);u.translate(Math.sin(o*.42)*.11,1*.5+o*1,Math.cos(o*.42)*.05),s.push(u)}let n=9,i=[],r=14;for(let o=0;o<r;o++){let l=o/r*Math.PI*2+dt(-.12,.12),c=2.2+Math.random()*.7,u=new $e(c,.58,8,1),h=u.attributes.position,f=1.1+Math.random()*1.5,p=dt(-.3,.3);for(let x=0;x<h.count;x++){let g=(h.getX(x)+c/2)/c;h.setY(x,h.getY(x)-g*g*f),h.setZ(x,Math.sin(g*Math.PI)*.1+g*p)}u.computeVertexNormals(),u.translate(c/2,0,0),u.rotateZ(.42-Math.random()*1.5),u.rotateY(l),u.translate(Math.sin(9*.42)*.11,n+.1,Math.cos(9*.42)*.05),i.push(u)}for(let o=0;o<7;o++){let l=o/7*Math.PI*2+.3+dt(-.15,.15),c=1.4+Math.random()*.6,u=new $e(c,.46,6,1),h=u.attributes.position;for(let f=0;f<h.count;f++){let p=(h.getX(f)+c/2)/c;h.setY(f,h.getY(f)-p*p*(1.8+Math.random()*.7)),h.setZ(f,Math.sin(p*Math.PI)*.1)}u.computeVertexNormals(),u.translate(c/2,0,0),u.rotateZ(-.5-Math.random()*.7),u.rotateY(l),u.translate(Math.sin(9*.42)*.11,n-.15,Math.cos(9*.42)*.05),i.push(u)}let a=[];for(let o=0;o<5;o++){let l=new kt(.14,6,5);l.translate(Math.sin(o*1.3)*.22,n-.05,Math.cos(o*1.3)*.22),a.push(l)}return{trunk:ft(s,!1),fronds:ft(i,!1),nuts:ft(a,!1),top:n}}function W_(){let s=[],e=new nt(.11,.14,5.6,6);e.translate(0,2.8,0),s.push(e);let t=new oe(.42,1.15,.34);t.translate(0,5,.2),s.push(t);let n=new nt(.06,.06,3.2,5);n.rotateX(Math.PI/2),n.translate(0,5.5,1.6),s.push(n);let i=new oe(.34,1,.42);return i.translate(0,5,3.1),s.push(i),ft(s,!1)}function X_(){let s=[],e=new oe(2.4,2.5,2);e.translate(0,1.25,0),s.push(e);let t=new oe(2.9,.16,2.5);t.translate(0,2.6,0),s.push(t);let n=new oe(2.4,.1,.5);return n.translate(0,1.15,1.05),s.push(n),ft(s,!1)}function q_(s){let e=[],t=new oe(s,.07,.07);t.translate(0,1,0),e.push(t);let n=new oe(s,.06,.06);n.translate(0,.62,0),e.push(n);for(let i=-s/2;i<=s/2;i+=2.2){let r=new oe(.09,1.1,.09);r.translate(i,.55,0),e.push(r)}return ft(e,!1)}function Y_(s){let e=[];for(let[n,i,r]of s){let o=null;for(let l=0;l<=9;l++){let c=l/9,u=n[0]+(i[0]-n[0])*c,h=n[2]+(i[2]-n[2])*c,f=n[1]+(i[1]-n[1])*c-Math.sin(c*Math.PI)*r,p=[u,f,h];o&&e.push(o[0],o[1],o[2],p[0],p[1],p[2]),o=p}}let t=new Ht;return t.setAttribute("position",new vt(e,3)),t}function cf(s,e,t){let n=new qe;n.name="props";let i=Ne,r=new he({color:7041914,roughness:.6,metalness:.1}),a=new he({map:Gd(),color:13154202,roughness:.95}),o=new he({map:kd(),alphaTest:.45,side:St,roughness:.85}),l=new he({color:3107691,roughness:.85}),c=[];for(let Y of i.aveX)for(let me=i.stZ[0];me<i.stZ[i.stZ.length-1];me+=34)Fn(Y,me,8)||(c.push(Jt(Y-i.aveW/2+1,0,me,Math.PI/2)),c.push(Jt(Y+i.aveW/2-1,0,me+17,-Math.PI/2)));for(let Y of i.stZ)for(let me=i.aveX[0];me<i.aveX[i.aveX.length-1];me+=38)Fn(me,Y,8)||c.push(Jt(me,0,Y-It(Y)/2+1,Math.PI));n.add(oi(G_(),r,c));let u=new oe(.78,.18,.36);u.translate(1.85,6.98,0);let h=new pt({color:3814442}),f=new gt(u,h,c.length);c.forEach((Y,me)=>f.setMatrixAt(me,Y)),f.instanceMatrix.needsUpdate=!0,n.add(f);let p=new as(9.5,18);p.rotateX(-Math.PI/2);let x=new pt({map:Fl(),color:16773334,transparent:!0,opacity:0,blending:Oi,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),g=new gt(p,x,c.length),m=new Fe().makeTranslation(1.85,.11,0);c.forEach((Y,me)=>g.setMatrixAt(me,new Fe().multiplyMatrices(Y,m))),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,g.renderOrder=3,n.add(g);let d=[],M=new $e(3.8,3.8);M.rotateX(-Math.PI/2),M.translate(1.85,6.94,0),d.push(M);let v=new $e(3.4,3.4);v.rotateY(Math.PI/2),v.translate(1.85,6.9,0),d.push(v);let b=new pt({map:Fl(),color:16766880,transparent:!0,opacity:0,blending:Oi,depthWrite:!1,fog:!1,toneMapped:!1}),E=new gt(ft(d,!1),b,c.length);c.forEach((Y,me)=>E.setMatrixAt(me,Y)),E.instanceMatrix.needsUpdate=!0,E.frustumCulled=!1,E.renderOrder=4,n.add(E),n.userData.lampMat=h,n.userData.poolMat=x,n.userData.glowMat=b,n.userData.lampPositions=c.map(Y=>new U(1.85,.11,0).applyMatrix4(Y));let S=[];for(let Y of i.aveX)for(let me=0;me<i.stZ.length-1;me++){let Ee=i.stZ[me]+It(i.stZ[me])/2+8,Se=i.stZ[me+1]-It(i.stZ[me+1])/2-8;for(let D=Ee;D<Se;D+=16)S.push(Jt(Y,.28,D,dt(0,6.28),dt(.85,1.15)))}for(let Y=i.aveX[0]-40;Y<i.aveX[i.aveX.length-1]+40;Y+=13)S.push(Jt(Y,.2,i.cornicheZ-i.cornicheW/2-5.5,dt(0,6.28),dt(.95,1.25)));let A=V_();n.add(oi(A.trunk,a,S)),n.add(oi(A.fronds,o,S)),n.add(oi(A.nuts,new he({color:7035434,roughness:.9}),S,{cast:!1}));let R=[];for(let Y of t){let me=Y.w/2+2.6,Ee=Y.d/2+2.6;R.push(Jt(Y.x-me,0,Y.z-Ee,Math.PI*.5)),R.push(Jt(Y.x+me,0,Y.z+Ee,-Math.PI*.5)),R.push(Jt(Y.x+me,0,Y.z-Ee,Math.PI)),R.push(Jt(Y.x-me,0,Y.z+Ee,0))}n.add(oi(W_(),r,R));{let Y=(ve,Te,I)=>t.some(T=>Math.abs(T.x-ve)<T.w/2+I&&Math.abs(T.z-Te)<T.d/2+I),me=new nt(.46,.46,.07,16),Ee=new he({color:4540748,roughness:.78,metalness:.14}),Se=[];for(let ve of i.aveX)for(let Te=-300;Te<=300;Te+=21){let I=ve+(Math.random()<.5?-1:1)*dt(3.2,5.6);Y(I,Te,3)||Se.push(Jt(I,.035,Te,dt(0,6.28)))}for(let ve of i.stZ)for(let Te=-300;Te<=300;Te+=25){let I=ve+(Math.random()<.5?-1:1)*dt(2.4,3.6);Y(Te,I,3)||Se.push(Jt(Te,.035,I,dt(0,6.28)))}n.add(oi(me,Ee,Se));let D=new oe(.9,.1,.44),Re=new he({color:3882818,roughness:.8,metalness:.12}),Xe=[];for(let ve of i.aveX)for(let Te=-300;Te<=300;Te+=17){if(Y(ve,Te,4))continue;let I=Math.random()<.5?-1:1;Xe.push(Jt(ve+I*(i.aveW/2-.45),.045,Te,0))}for(let ve of i.stZ)for(let Te=-300;Te<=300;Te+=19){if(Y(Te,ve,4))continue;let I=Math.random()<.5?-1:1;Xe.push(Jt(Te,.045,ve+I*(It(ve)/2-.45),Math.PI/2))}n.add(oi(D,Re,Xe));let je=new nt(.46,.46,.02,16),Ae=new he({color:1316634,roughness:1}),ct=new nt(.46,.46,.07,16);for(let ve=0;ve<8&&ve<Se.length;ve++){let Te=Se[Math.random()*Se.length|0],I=new U().setFromMatrixPosition(Te),T=new de(je,Ae);T.position.set(I.x,.02,I.z),n.add(T);let X=new de(ct,Ee);X.position.set(I.x+1.05,.05,I.z+.25),X.rotation.z=.06,X.castShadow=!0,n.add(X)}}let y=[];for(let Y of e){if(Math.random()>.5)continue;let me=Math.random()*4|0,Ee,Se,D;me===0?(Ee=dt(Y.x0+6,Y.x1-6),Se=Y.z0+1.6,D=Math.PI):me===1?(Ee=dt(Y.x0+6,Y.x1-6),Se=Y.z1-1.6,D=0):me===2?(Ee=Y.x0+1.6,Se=dt(Y.z0+6,Y.z1-6),D=-Math.PI/2):(Ee=Y.x1-1.6,Se=dt(Y.z0+6,Y.z1-6),D=Math.PI/2),y.push(Jt(Ee,i.curbH,Se,D))}let _=oi(X_(),l,y);n.add(_);let w=new he({color:13620955,roughness:.45,metalness:.12}),P=i.aveX[i.aveX.length-1]-i.aveX[0]+160,L=new de(q_(P),w);L.position.set((i.aveX[0]+i.aveX[i.aveX.length-1])/2,i.curbH,i.cornicheZ-i.cornicheW/2-1.2),n.add(L);let N=[],O=new nt(.34,.3,.86,9);O.translate(0,.43,0),N.push(O);let F=new nt(.37,.37,.07,9);F.translate(0,.89,0),N.push(F);let k=[];for(let Y of e){let me=1+(Math.random()*3|0);for(let Ee=0;Ee<me;Ee++){let Se=Math.random()*4|0,D,Re;Se===0?(D=dt(Y.x0+4,Y.x1-4),Re=Y.z0+2.4):Se===1?(D=dt(Y.x0+4,Y.x1-4),Re=Y.z1-2.4):Se===2?(D=Y.x0+2.4,Re=dt(Y.z0+4,Y.z1-4)):(D=Y.x1-2.4,Re=dt(Y.z0+4,Y.z1-4)),k.push(Jt(D,i.curbH,Re,dt(0,6.28)))}}n.add(oi(ft(N,!1),new he({color:3955782,roughness:.85}),k));let G=[],z=[];for(let Y of e){if(Math.random()<.45)continue;let me=Math.random()*4|0,Ee=dt(.2,.8),Se,D;me===0?(Se=Y.x0+(Y.x1-Y.x0)*Ee,D=Y.z0+2.9):me===1?(Se=Y.x0+(Y.x1-Y.x0)*Ee,D=Y.z1-2.9):me===2?(Se=Y.x0+2.9,D=Y.z0+(Y.z1-Y.z0)*Ee):(Se=Y.x1-2.9,D=Y.z0+(Y.z1-Y.z0)*Ee);for(let Re=0;Re<3;Re++)G.push(Jt(Se+dt(-.7,.7),i.curbH+.22+(Re===2?.44:0),D+dt(-.7,.7),dt(0,6.28))),z.push(k_([11569738,10122304,13215850,9071162,7176026]))}let H=new gt(new oe(.62,.44,.5),new he({roughness:.9}),Math.max(1,G.length));H.count=G.length,H.castShadow=!0,G.forEach((Y,me)=>{H.setMatrixAt(me,Y),H.setColorAt(me,new fe(z[me]))}),H.instanceMatrix.needsUpdate=!0,n.add(H);let $=[];for(let Y of i.aveX)for(let me=i.stZ[0]+20;me<i.stZ[i.stZ.length-1];me+=dt(22,46)){if(Fn(Y,me,10))continue;let Ee=dt(7.5,11.5);$.push([[Y-i.aveW/2-1.5,Ee,me],[Y+i.aveW/2+1.5,Ee-dt(0,1.2),me],dt(1.2,2.6)]),$.push([[Y-i.aveW/2-1.5,Ee-.5,me+1.2],[Y+i.aveW/2+1.5,Ee-.7,me+1.2],dt(1.4,2.8)])}for(let Y of i.stZ)for(let me=i.aveX[0]+20;me<i.aveX[i.aveX.length-1];me+=dt(26,50)){if(Fn(me,Y,10))continue;let Ee=dt(7.5,11);$.push([[me,Ee,Y-It(Y)/2-1.5],[me,Ee-dt(0,1),Y+It(Y)/2+1.5],dt(1.2,2.6)])}let le=new rs(Y_($),new Ui({color:2367775,transparent:!0,opacity:.85}));n.add(le);let be=[],Pe=new nt(.055,.055,3.1,6);Pe.translate(0,1.55,0),be.push(Pe);let Be=new oe(1.5,.34,.05);Be.translate(0,2.95,0),be.push(Be);let Q=new oe(.05,.34,1.5);Q.translate(0,2.55,0),be.push(Q);let te=[];for(let Y of t)te.push(Jt(Y.x+Y.w/2+3.4,i.curbH,Y.z+Y.d/2+3.4,dt(-.2,.2)));n.add(oi(ft(be,!1),new he({color:2051962,roughness:.6}),te));let ye=[],ke=[],Ue=[];for(let Y of i.aveX)for(let me=i.stZ[0]+26;me<i.stZ[i.stZ.length-1]-10;me+=dt(48,78)){if(Fn(Y,me,20))continue;let Ee=Math.random()<.5?-1:1;ke.push(Jt(Y+Ee*(i.aveW/2+2.6),i.curbH,me,Ee>0?-Math.PI/2:Math.PI/2)),Ue.push(Math.random()*uc|0)}if(ke.length){let Se=new nt(.07,.07,2.2,6);Se.translate(0,2.2/2,0),ye.push(Se.clone().translate(-3.4/2+.3,0,0)),ye.push(Se.clone().translate(3.4/2-.3,0,0));let D=new oe(3.4,2.1,.14);D.translate(0,2.2+2.1/2,0),ye.push(D);let Re=new oe(3.4+.12,2.1+.12,.06);Re.translate(0,2.2+2.1/2,-.09),ye.push(Re);let Xe=ft(ye,!1),je=new he({map:cr(),emissiveMap:cr(),emissive:16777215,emissiveIntensity:0,roughness:.6,metalness:.05,side:St}),Ae=new he({color:3093560,roughness:.7,metalness:.25}),ct=new gt(Xe,Ae,ke.length);ke.forEach((I,T)=>ct.setMatrixAt(T,I)),ct.instanceMatrix.needsUpdate=!0,n.add(ct);let ve=[];ke.forEach((I,T)=>{let X=new $e(3.16,1.86),[ne,re,ee,Oe]=hc(Ue[T]),Me=X.attributes.uv;Me.setXY(0,ee,Oe),Me.setXY(1,ne,Oe),Me.setXY(2,ee,re),Me.setXY(3,ne,re),X.translate(0,2.2+2.1/2,.08),X.applyMatrix4(I),ve.push(X)});let Te=new de(ft(ve,!1),je);n.add(Te),n.userData.boardMat=je}return s.add(n),n}function hf(s,e,t){let r=document.createElement("canvas");r.width=512,r.height=128;let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,512,128),a.strokeStyle=t,a.lineWidth=7,a.strokeRect(9,9,494,110),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.direction="rtl";let o=72;for(a.font=`700 ${o}px Cairo, sans-serif`;a.measureText(s).width>468&&o>24;)o-=3,a.font=`700 ${o}px Cairo, sans-serif`;a.fillText(s,512/2,128/2+3);let l=new _t(r);return l.colorSpace=Ze,l.anisotropy=8,l}var aa=(s,e=.92)=>new he({color:s,roughness:e,metalness:.02});function Le(s,e,t,n,i,r,a,o,l){let c=new de(new oe(e,t,n),o.isMaterial?o:aa(o,l));return c.position.set(i,r,a),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function Ei(s,e,t,n,i,r,a,o,l=12){let c=new de(new nt(e,t,n,l),aa(o,.85));return c.position.set(i,r,a),c.castShadow=!0,s.add(c),c}function hr(s,e,t,n,i,r,a,o,l){let c=hf(e,o,l),u=new de(new $e(r,a),new he({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.18,roughness:.7}));return u.position.set(t,n,i),s.add(u),u}function Z_(s){Le(s,18.6,.6,13.6,0,.3,0,14603453),Le(s,8,.25,1.4,0,.72,7,15130057),Le(s,6,.25,1,0,.95,7.3,15525074),Le(s,16,7,11,0,3.5,0,15327695),Le(s,16.4,.5,11.4,0,7.1,0,14603453);for(let n of[3.2,5.3])for(let i of[-5.2,-2.6,2.6,5.2])Le(s,1.15,1.9,.22,i,n,5.55,2902591,.5);for(let n of[-4.4,0,4.4])Le(s,1.1,1.8,.22,n,3.4,-5.55,2902591,.5);for(let n of[-2.6,.6,3.4])Le(s,.22,1.8,1.1,8.05,3.4,n,2902591,.5),Le(s,.22,1.8,1.1,-8.05,3.4,n,2902591,.5);Ei(s,4.55,4.55,.9,0,7.7,0,14866626);let e=new de(new kt(3.95,18,10,0,Math.PI*2,0,Math.PI/2),aa(3051373,.7));e.position.set(0,8.1,0),e.scale.y=.88,e.castShadow=!0,s.add(e),Ei(s,.16,.16,1.3,0,12,0,13214247),Ei(s,1.5,1.75,1.1,-11.2,.55,4.2,14603453),Ei(s,1.15,1.3,18,-11.2,9,4.2,15327695),Ei(s,1.8,1.8,.35,-11.2,14.1,4.2,14603453),Ei(s,1.35,1.35,.3,-11.2,18.1,4.2,14603453);let t=new de(new kt(1.35,12,8,0,Math.PI*2,0,Math.PI/2),aa(3051373,.7));t.position.set(-11.2,18.2,4.2),t.castShadow=!0,s.add(t),Ei(s,.12,.12,1.3,-11.2,20.2,4.2,13214247);for(let n of[8.6,11.2])Le(s,.9,.25,.22,-10.4,n,4.2,2902591,.5);return Le(s,5,5.2,.3,0,2.6,5.45,14866626),Le(s,4.2,4.6,.4,0,2.3,5.6,3956562),Le(s,1.5,3.2,.35,6.6,1.6,5.5,3103306,.6),Le(s,5.2,.35,.6,0,4.85,5.6,14603453),hr(s,"\u0645\u0633\u062C\u062F \u0627\u0644\u0646\u0648\u0631",0,6.05,5.75,7.4,1.85,"#123f30","#eaf3e8"),{label:"\u0645\u0633\u062C\u062F",x:7.6,z:3.8}}function K_(s){return Le(s,12,8,10,0,4,0,15987178),Le(s,12.4,.5,10.4,0,8.2,0,14999764),Le(s,3.4,15,3.4,-4.2,7.5,-2.2,15987178),Le(s,3.8,.4,3.8,-4.2,15.1,-2.2,14999764),Le(s,.28,2.4,.28,-4.2,16.4,-2.2,14271098),Le(s,1.3,.28,.28,-4.2,17.2,-2.2,14271098),Le(s,3,3.6,.4,1.6,1.8,5,5978666),hr(s,"\u0643\u0646\u064A\u0633\u0629 \u0645\u0627\u0631 \u062C\u0631\u062C\u0633",1.6,6.2,5.06,8.2,1.9,"#2a3550","#f4f2e6"),{label:"\u0643\u0646\u064A\u0633\u0629",x:-4.2,z:-2.2}}function $_(s){Le(s,20,11,12,0,5.5,0,16119800),Le(s,20.4,.6,12.4,0,11.2,0,15133162),Le(s,3.4,1,.35,0,8.4,6.1,14169130,.6),Le(s,1,3.4,.35,0,8.4,6.1,14169130,.6),Le(s,8,.35,3.2,0,3.4,7.2,14673126),Le(s,.4,3.4,.4,-3.6,1.7,8.4,13620953),Le(s,.4,3.4,.4,3.6,1.7,8.4,13620953),hr(s,"\u0645\u0633\u062A\u0634\u0641\u0649 \u0627\u0644\u0623\u0645\u0644",0,5.6,6.06,9.5,2,"#8f1f1f","#ffffff"),Le(s,4.6,2.2,2.1,-5.2,1.1,8.6,16250871),Le(s,4.6,.35,2.14,-5.2,1.35,8.6,14169130,.6),Le(s,1.6,.9,2.12,-3.6,2,8.6,2832965);for(let[e,t]of[[-6.6,9.5],[-3.8,9.5]]){let n=new de(new nt(.45,.45,.3,10),aa(1776415,.8));n.rotation.z=Math.PI/2,n.position.set(e,.45,t),s.add(n)}return{label:"\u0645\u0633\u062A\u0634\u0641\u0649",x:0,z:0}}function J_(s){Le(s,22,9,12,0,4.5,0,15194557),Le(s,22.4,.5,12.4,0,9.2,0,14207400);for(let e=-4;e<=4;e++)Le(s,1.9,1.5,.25,e*2.2,6.4,6.05,2899274,.5),Le(s,1.9,1.5,.25,e*2.2,3.4,6.05,2899274,.5);return Le(s,1,3.6,1,-5.4,1.8,8.6,14207400),Le(s,1,3.6,1,5.4,1.8,8.6,14207400),Le(s,11.6,1.9,.5,0,4.3,8.6,2054790),hr(s,"\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0646\u064A\u0644",0,4.3,8.88,9.4,1.6,"#1f5a86","#ffffff"),Ei(s,.1,.1,9,8.4,4.5,8.2,12567752),Le(s,2,.42,.06,9.4,8.4,8.2,13504806,.8),Le(s,2,.42,.06,9.4,7.98,8.2,16777215,.8),Le(s,2,.42,.06,9.4,7.56,8.2,1118481,.8),{label:"\u0645\u062F\u0631\u0633\u0629",x:8.4,z:8.2}}function j_(s){return Le(s,16,9,11,0,4.5,0,14673902),Le(s,16.4,.5,11.4,0,9.2,0,13490401),Le(s,16.2,1.6,.3,0,8.1,5.56,1915484,.7),hr(s,"\u0642\u0633\u0645 \u0634\u0631\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",0,5.4,5.62,9.8,2,"#16294a","#e8eef7"),Le(s,3.4,.5,1,0,9.6,0,2240572),Le(s,1.4,.42,.9,-1,9.9,0,2060240,.5),Le(s,1.4,.42,.9,1,9.9,0,14169130,.5),Le(s,6,.9,.3,0,.9,7.4,15790320,.7),Le(s,6,.35,.32,0,1.2,7.4,2060240,.6),{label:"\u0634\u0631\u0637\u0629",x:0,z:0}}function Q_(s){Le(s,26,.16,20,0,.08,0,10462891,.95),Le(s,18,.7,9,0,5.4,0,15922421),Le(s,18.4,.35,9.4,0,5,0,14147041);for(let[n,i]of[[-7,-3.4],[7,-3.4],[-7,3.4],[7,3.4]])Le(s,.55,5.2,.55,n,2.6,i,14147041);for(let n of[-3.2,3.2])Le(s,1.1,2,.7,n,1,0,16251129,.7),Le(s,.8,.55,.1,n,1.5,.36,2240572,.4),Le(s,.22,.9,.22,n+.75,1.1,0,2240572,.6);Le(s,6,3.2,5,10.5,1.6,-5.6,15790057),Le(s,6.4,.3,5.4,10.5,3.35,-5.6,3107691),Le(s,3.2,1.5,.15,10.5,1.9,-3.05,2899274,.45),Ei(s,.18,.18,7.5,-9.4,3.75,-6.6,12567752),Le(s,5.2,2.4,.28,-9.4,8.2,-6.6,1195883),hr(s,"\u0645\u062D\u0637\u0629 \u0628\u0646\u0632\u064A\u0646",-9.4,8.6,-6.45,4.6,1.2,"#123f6b","#ffffff");let e=hf("\u0669\u066B\u0667\u0665","#123f6b","#ffd166"),t=new de(new $e(3.2,.8),new he({map:e,roughness:.7}));return t.position.set(-9.4,7.7,-6.45),s.add(t),{label:"\u0628\u0646\u0632\u064A\u0646",x:-9.4,z:-6.6}}var lf={mosque:Z_,church:K_,hospital:$_,school:J_,police:j_,fuel:Q_},lr=14275266,ey=5139258;function uf(s,e){let t=new qe;t.name="services";let n=[],i=new he({color:ey,roughness:1}),r=new he({color:lr,roughness:.92}),a=new he({color:7033398,roughness:.95}),o=new he({color:4156210,roughness:.9});for(let l of e){if(!l.service||!lf[l.service])continue;let c=l.x1-l.x0,u=l.z1-l.z0,h=(l.x0+l.x1)/2,f=Math.min(c-12,30),p=Math.min(u-12,24),x=l.z1-5-p/2,g=Ne.curbH,m=new de(new $e(c-3,u-3),i);m.rotation.x=-Math.PI/2,m.position.set(h,g+.008,(l.z0+l.z1)/2),m.receiveShadow=!0,t.add(m);let d=new de(new oe(f,.16,p),new he({color:13617080,roughness:.95}));d.position.set(h,g+.08,x),d.receiveShadow=!0,t.add(d);let M=new qe;M.position.set(h,g+.16,x),t.add(M);let v=1,b=.32,E=8,S=Math.max(1,(f-E)/2);Le(M,f,v,b,0,v/2,-p/2,lr),Le(M,b,v,p,-f/2,v/2,0,lr),Le(M,b,v,p,f/2,v/2,0,lr),Le(M,S,v,b,-(E/2+S/2),v/2,p/2,lr),Le(M,S,v,b,E/2+S/2,v/2,p/2,lr),Le(M,.75,2.3,.75,-E/2,1.15,p/2,14208958),Le(M,.75,2.3,.75,E/2,1.15,p/2,14208958),Le(M,E+1.6,.4,.8,0,2.45,p/2,14208958);let A=(P,L)=>{let N=new qe,O=new de(new nt(.22,.3,3.4,7),a);O.position.set(0,1.7,0),N.add(O);let F=new de(new kt(1.7,9,7),o);F.position.set(0,3.9,0),F.castShadow=!0,N.add(F),N.position.set(P,g+.02,L),t.add(N)},R=7919+Math.round(Math.abs(l.x0)*13+Math.abs(l.z0)*29),y=()=>(R=R*1103515245+12345&2147483647,R/2147483647),_=0;for(let P=0;P<26&&_<10;P++){let L=l.x0+7+y()*(c-14),N=l.z0+7+y()*(u-14);Math.abs(L-h)<f/2+5&&Math.abs(N-x)<p/2+5||Math.abs(L-h)<9&&N>x||(A(L,N),_++)}let w=lf[l.service](M);n.push({type:l.service,label:w.label,x:h,z:x})}return s.add(t),{group:t,services:n}}function df(s,e,t,n=512,i=256){let r=document.createElement("canvas");r.width=n,r.height=i;let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,i),a.strokeStyle=t,a.lineWidth=10,a.strokeRect(12,12,n-24,i-24),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.direction="rtl";let o=150;for(a.font=`700 ${o}px Cairo, sans-serif`;a.measureText(s).width>n-60&&o>40;)o-=6,a.font=`700 ${o}px Cairo, sans-serif`;a.fillText(s,n/2,i/2+6);let l=new _t(r);return l.colorSpace=Ze,l.anisotropy=8,l}var pf=(s,e=.9)=>new he({color:s,roughness:e,metalness:.03});function jt(s,e,t,n,i,r,a,o,l){let c=new de(new oe(e,t,n),pf(o,l));return c.position.set(i,r,a),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function ff(s,e,t,n){let i=new qe;return i.position.set(e,0,t),i.rotation.y=n,jt(i,.46,.62,.26,0,1.16,0,1780292),jt(i,.4,.42,.24,0,.62,0,1581882),jt(i,.16,.4,.18,-.11,.24,0,1318191),jt(i,.16,.4,.18,.11,.24,0,1318191),jt(i,.12,.42,.14,-.29,1.16,0,1780292),jt(i,.12,.42,.14,.29,1.16,0,1780292),jt(i,.2,.22,.2,0,1.58,0,13208924),jt(i,.24,.09,.24,0,1.72,0,1055276),jt(i,.3,.05,.26,0,1.67,.03,1055276),jt(i,.5,.06,.28,0,.86,0,988450),s.add(i),i}function mf(s,e,t){let n=new qe;n.position.set(e,0,t),jt(n,3,2.5,2.2,6.6,1.25,0,15262936),jt(n,3.3,.18,2.5,6.6,2.58,0,10134440),jt(n,1.7,.9,.08,6.6,1.75,1.12,2899274,.4),jt(n,.7,1.7,.08,7.9,.85,1.12,3360348);let i=df("\u0643\u0645\u064A\u0646 \u0634\u0631\u0637\u0629","#16294a","#ffffff"),r=new de(new $e(2.9,1),new he({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.15,roughness:.7}));r.position.set(6.6,3.1,1.14),n.add(r);let a=[[-1.6,-2.6,.05],[1.4,-2.2,-.06],[4,-1.6,.04],[-1.6,2.4,-.04],[1.2,2,.05],[3.6,1.5,-.03]],o=[];for(let[h,f,p]of a){let x=jt(n,2.4,.85,.62,h,.42,f,14210508);x.rotation.y=p;let g=jt(n,2.42,.22,.64,h,.72,f,14169130,.8);g.rotation.y=p,o.push({x0:e+h-1.3,x1:e+h+1.3,z0:t+f-.45,z1:t+f+.45})}for(let h=0;h<6;h++)jt(n,.9,.32,.5,4.9+h%2*.1,.16+h*0,-3.4+h%3*.55,12167303,1),jt(n,.9,.32,.5,4.9,.16,-3.4+h%3*.55,12167303,1);let l=new de(new nt(.08,.08,2.6,8),pf(12567752,.6));l.position.set(-3.4,1.3,.2),n.add(l);let c=df("\u0642\u0641","#c1121f","#ffffff",256,256),u=new de(new $e(1.1,1.1),new he({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.2,roughness:.7}));return u.position.set(-3.4,2.5,.28),n.add(u),ff(n,-2.4,3.6,.4),ff(n,5.2,2.6,-.5),s.add(n),{group:n,x:e,z:t,colliders:o}}var Qt=(s,e)=>s+Math.random()*(e-s),kl=s=>s[Math.random()*s.length|0],xf=new Ct,gf=new ut,_f=new U,yf=new U(1,1,1);function oa(s,e,t,n=0,i=1){return xf.set(0,n,0),gf.setFromEuler(xf),_f.set(s,e,t),yf.set(i,i,i),new Fe().compose(_f,gf,yf)}function mc(s,e,t,n=!0){let i=new gt(s,e,Math.max(1,t.length));return i.count=t.length,t.forEach((r,a)=>i.setMatrixAt(a,r)),i.instanceMatrix.needsUpdate=!0,i.castShadow=n,i.receiveShadow=!0,i}function ty(){let s=[],e=new nt(.05,.05,2.35,6);e.translate(0,1.17,0),s.push(e);let t=new Fi(1.45,.5,10,1,!0);t.translate(0,2.45,0),s.push(t);let n=new nt(1.45,1.45,.06,10,1,!0);return n.translate(0,2.2,0),s.push(n),ft(s,!1)}function ny(){let s=[],e=new oe(.66,.09,1.9);e.translate(0,.36,0),s.push(e);for(let[n,i]of[[-.26,-.78],[.26,-.78],[-.26,.78],[.26,.78]]){let r=new oe(.06,.32,.06);r.translate(n,.16,i),s.push(r)}let t=new oe(.66,.09,.62);return t.rotateX(-.7),t.translate(0,.56,-.86),s.push(t),ft(s,!1)}function iy(){let s=[],e=new oe(1.9,.72,5.2);e.translate(0,.36,0),s.push(e);let t=new Fi(.95,1.6,4);t.rotateX(Math.PI/2),t.rotateZ(Math.PI/4),t.translate(0,.4,3.3),s.push(t);let n=new oe(1.3,.85,1.7);n.translate(0,1.1,-.5),s.push(n);let i=new nt(.05,.05,3.2,5);return i.translate(0,2.4,1.4),s.push(i),ft(s,!1)}function sy(){let s=[],e=new oe(3.2,2.3,2.6);e.translate(0,1.15,0),s.push(e);let t=new oe(3.7,.14,3.1);t.translate(0,2.4,0),s.push(t);let n=new oe(3.4,.08,1.5);return n.rotateX(.22),n.translate(0,2.1,1.9),s.push(n),ft(s,!1)}function vf(s){let e=Ne,t=new qe;t.name="beach";let n=e.cornicheZ-e.cornicheW/2-12,i=n-6,r=i-46,a=r-4,o=[],l=2400,c=new oe(l,.42,.55);c.translate(0,.62,0),o.push(c);let u=new oe(l,.9,.4);u.translate(0,.15,0),o.push(u);for(let N=-1200;N<1200;N+=6){let O=new oe(.5,1.15,.7);O.translate(N,.5,0),o.push(O)}let h=new he({color:14275266,roughness:.92}),f=new de(ft(o,!1),h);f.position.set(0,e.curbH,n),f.castShadow=!0,f.receiveShadow=!0,t.add(f);let p=new $e(2400,10);p.rotateX(-Math.PI/2);let x=new de(p,new he({color:12562060,roughness:.85}));x.position.set(0,.015,a+5),x.receiveShadow=!0,t.add(x);let g=[],m=[15260864,3112854,14242639,14723132,15921126,4161359],d=[];for(let N=-560;N<560;N+=Qt(9,15)){let O=1+(Math.random()*2|0);for(let F=0;F<O;F++)g.push(oa(N+Qt(-3,3),.05,i-Qt(4,34),Qt(0,6.28),Qt(.9,1.1))),d.push(new fe(kl(m)))}let M=new he({roughness:.85,side:St}),v=mc(ty(),M,g);g.forEach((N,O)=>v.setColorAt(O,d[O])),v.instanceColor&&(v.instanceColor.needsUpdate=!0),t.add(v);let b=[];for(let N=0;N<g.length;N++){let O=new U().setFromMatrixPosition(g[N]);b.push(oa(O.x+Qt(-1.6,1.6),.05,O.z-Qt(1.4,2.6),Qt(-.5,.5))),Math.random()<.7&&b.push(oa(O.x+Qt(-1.6,1.6),.05,O.z-Qt(1.4,2.6),Qt(-.5,.5)))}let E=new he({color:15788765,roughness:.9});t.add(mc(ny(),E,b));let S=[];for(let N=-420;N<420;N+=Qt(70,120))S.push(oa(N,.05,i-Qt(10,18),Qt(-.3,.3)));let A=new he({color:15130056,roughness:.9}),R=mc(sy(),A,S),y=[3112854,14242639,14723132,4161359];S.forEach((N,O)=>R.setColorAt(O,new fe(kl(y)))),R.instanceColor&&(R.instanceColor.needsUpdate=!0),t.add(R);let _=[],w=[];for(let N=0;N<9;N++)_.push(oa(Qt(-460,460),0,a-Qt(14,70),Qt(0,6.28),Qt(.85,1.25))),w.push(new fe(kl([15921126,3107727,14242639,15260864,4161391])));let P=new he({roughness:.7,metalness:.05}),L=mc(iy(),P,_);return _.forEach((N,O)=>L.setColorAt(O,w[O])),L.instanceColor&&(L.instanceColor.needsUpdate=!0),t.add(L),s.add(t),{group:t,waterline:a,sandStart:i,sandEnd:r}}var ry=`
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
}`,ay=`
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
}`;function oy(s,e){let t=new $e(6e3,4e3,90,60);t.rotateX(-Math.PI/2);let n=4e3,i=Ne.cornicheZ-Ne.cornicheW/2-78,r=new on({vertexShader:ry,fragmentShader:ay,uniforms:{time:{value:0},sunDir:{value:e.sunDir.clone()},deep:{value:new fe(1327708)},shallow:{value:new fe(3112854)},sunColor:{value:new fe(16774102)}}}),a=new de(t,r);return a.position.set(0,-.18,i-n/2),s.add(a),r}function Mf(s,e,t=[]){{let d=new $e(820,620);d.rotateX(-Math.PI/2);let M=new he({color:3881526,roughness:1}),v=new de(d,M);v.position.set(0,-.07,-100),v.receiveShadow=!0,s.add(v)}let n=Wd(s);{let d=["mosque","hospital","school","police","church","fuel"],M={x:5.6,z:-160},v=n.blocks.filter(E=>E.x1-E.x0>42&&E.z1-E.z0>36).sort((E,S)=>Math.hypot((E.x0+E.x1)/2-M.x,(E.z0+E.z1)/2-M.z)-Math.hypot((S.x0+S.x1)/2-M.x,(S.z0+S.z1)/2-M.z)),b=[];for(let E of v){let S=(E.x0+E.x1)/2,A=(E.z0+E.z1)/2;if(!b.some(R=>Math.hypot(R.x-S,R.z-A)<105)&&(b.push({b:E,x:S,z:A}),b.length===d.length))break}b.forEach((E,S)=>{E.b.service=d[S]})}let i=pc(s,n.blocks,t);cf(s,n.blocks,n.intersections);let r=uf(s,n.blocks),a=mf(s,Ne.aveX[3]+3,-128),o=Ne,l=50,c=new $e(2400,l,1,1);c.rotateX(-Math.PI/2);let u=new he({color:14140571,roughness:1}),h=new de(c,u);h.position.set(0,.02,o.cornicheZ-o.cornicheW/2-l/2-8),h.receiveShadow=!0,s.add(h);let f=new $e(2400,12);f.rotateX(-Math.PI/2);let p=new he({color:12169892,roughness:.95}),x=new de(f,p);x.position.set(0,o.curbH,o.cornicheZ-o.cornicheW/2-6),x.receiveShadow=!0,s.add(x),vf(s);let g=oy(s,e);e.onUpdate(d=>{g.uniforms.time.value+=d});let m=i.colliders.slice();for(let d of n.blocks)m.push({x0:d.x0,x1:d.x1,z0:d.z0,z1:d.z1,curb:!0});for(let d of n.medians||[])m.push({x0:d.x0,x1:d.x1,z0:d.z0,z1:d.z1,curb:!0});for(let d of a.colliders||[])m.push(d);return{colliders:m,services:r.services,checkpoint:{x:a.x,z:a.z},counts:i.counts,spawn:{x:5.6,z:-160,yaw:Math.PI},seaMat:g}}var Ti=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ch(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vi.extractUrlBase(e);a=vi.resolveURL(c,this.path)}else a=vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wf){try{a[ot.KHR_BINARY_GLTF]=new lh(e)}catch(h){i&&i(h);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:a[h]=new ql;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[h]=new hh(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[h]=new uh;break;case ot.KHR_MESH_QUANTIZATION:a[h]=new dh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function cy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xl=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],nn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Nn(u),c.distance=h;break;case"spot":c=new hs(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ql=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,n){let i=[];e.color=new fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ze))}return Promise.all(i)}},Yl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Zl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(o,o)}return Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ze)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ze)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rh=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ah=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},oh=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},ch=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let x of h){let g=new Fe,m=new U,d=new ut,M=new U(1,1,1),v=new gt(x.geometry,x.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,b),l.SCALE&&M.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,g.compose(m,d,M));for(let b in l)if(b==="_COLOR_0"){let E=l[b];v.instanceColor=new Ni(E.array,E.itemSize,E.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&x.geometry.setAttribute(b,l[b]);At.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},wf="glTF",ca=12,bf={JSON:1313821514,BIN:5130562},lh=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ca,r=new DataView(e,ca),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===bf.JSON){let c=new Uint8Array(e,ca+a,o);this.content=n.decode(c)}else if(l===bf.BIN){let c=ca+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=ph[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=ph[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=ur[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let x in p.attributes){let g=p.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}h(p)},o,c,nn,f)})})}},uh=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dh=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},xc=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,x=e*c,g=x-c,m=-2*p+3*f,d=p-f,M=1-m,v=d-f+h;for(let b=0;b!==o;b++){let E=a[g+b+o],S=a[g+b+l]*u,A=a[x+b+o],R=a[x+b]*u;r[b]=M*E+v*S+m*A+d*R}return r}},ly=new ut,fh=class extends xc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ly.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sf={9728:en,9729:tn,9984:go,9985:er,9986:ps,9987:qn},Ef={33071:Dn,33648:Hs,10497:$t},Gl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ph={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hy={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},Vl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new he({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),s.DefaultMaterial}function bs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function fy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function py(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wl(t.attributes):e=s.indices+":"+Wl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wl(s.targets[n]);return e}function Wl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function mh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function my(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xy=new Fe,xh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new cs(this.options.manager):this.textureLoader=new Zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return bs(r,o,i),ci(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(vi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Gl[i.type],o=ur[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Pt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Gl[i.type],c=ur[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(p&&p!==h){let d=Math.floor(f/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,v=t.cache.get(M);v||(g=new c(o,d*p,i.count*p/u),v=new qs(g,p/u),t.cache.add(M,v)),m=new Ys(v,l,f%p/u,x)}else o===null?g=new c(i.count*l):g=new c(o,f,i.count*l),m=new Pt(g,l,x);if(i.sparse!==void 0){let d=Gl.SCALAR,M=ur[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,E=new M(a[1],v,i.sparse.count*d),S=new c(a[2],b,i.sparse.count*l);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=E.length;A<R;A++){let y=E[A];if(m.setX(y,S[A*l]),l>=2&&m.setY(y,S[A*l+1]),l>=3&&m.setZ(y,S[A*l+2]),l>=4&&m.setW(y,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Sf[f.magFilter]||tn,u.minFilter=Sf[f.minFilter]||qn,u.wrapS=Ef[f.wrapS]||$t,u.wrapT=Ef[f.wrapT]||$t,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==tn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Xt(g);m.needsUpdate=!0,f(m)}),t.load(vi.resolveURL(h,r.path),x,void 0,p)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),ci(h,a),h.userData.mimeType=a.mimeType||my(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Js,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ui,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return he}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let h=i[ot.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],nn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ze)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=St);let u=r.alphaMode||Vl.OPAQUE;if(u===Vl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Vl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==pt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==pt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==pt){let h=r.emissiveFactor;o.emissive=new fe().setRGB(h[0],h[1],h[2],nn)}return r.emissiveTexture!==void 0&&a!==pt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ze)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&bs(i,h,r),h})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Tf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=py(c),h=i[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Tf(new Ht,c,t),i[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?uy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[p],d,M=c[p];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Or(g,M):new de(g,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Bn.TRIANGLE_STRIP?d.geometry=Nl(d.geometry,na):m.mode===Bn.TRIANGLE_FAN&&(d.geometry=Nl(d.geometry,sr));else if(m.mode===Bn.LINES)d=new rs(g,M);else if(m.mode===Bn.LINE_STRIP)d=new ss(g,M);else if(m.mode===Bn.LINE_LOOP)d=new zr(g,M);else if(m.mode===Bn.POINTS)d=new kr(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&fy(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),ci(d,r),m.extensions&&bs(i,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,x=h.length;p<x;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&bs(i,h[0],r),h[0];let f=new qe;r.extensions&&bs(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=h.length;p<x;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(ia.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new us(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],x=i.samplers[p.sampler],g=p.target,m=g.node,d=i.parameters!==void 0?i.parameters[x.input]:x.input,M=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",M)),c.push(x),u.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],x=h[2],g=h[3],m=h[4],d=[];for(let v=0,b=f.length;v<b;v++){let E=f[v],S=p[v],A=x[v],R=g[v],y=m[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let _=n._createAnimationTracks(E,S,A,R,y);if(_)for(let w=0;w<_.length;w++)d.push(_[w])}let M=new os(r,void 0,d);return ci(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,xy)});for(let p=0,x=h.length;p<x;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Zs:c.length>1?u=new qe:c.length===1?u=c[0]:u=new At,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ci(u,r),r.extensions&&bs(n,u,r),r.matrix!==void 0){let h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qe;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&bs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof dn||f instanceof Xt)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];ki[r.path]===ki.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ki[r.path]){case ki.weights:c=ei;break;case ki.rotation:c=ti;break;case ki.translation:case ki.scale:c=ni;break;default:n.itemSize===1?c=ei:c=ni;break}let u=i.interpolation!==void 0?hy[i.interpolation]:ts,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new c(l[f]+"."+ki[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?fh:xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gy(s,e,t){let n=e.attributes,i=new Lt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let u=mh(ur[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let g=mh(ur[f.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new _n;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Tf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=ph[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ht.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),ci(s,e),gy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?dy(s,e.targets,t):s})}function _y(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#17181a",n.fillRect(0,0,1024,512);let i=(o,l,c,u,h,f,p,x)=>{let g=n.createRadialGradient(o,l-c*.3,c*.1,o,l,c);g.addColorStop(0,"#24262a"),g.addColorStop(1,"#101113"),n.fillStyle=g,n.beginPath(),n.arc(o,l,c,0,7),n.fill(),n.strokeStyle="#3a3d42",n.lineWidth=6,n.stroke();let m=Math.PI*.75,d=Math.PI*2.25;for(let M=0;M<=u;M+=h){let v=M/u,b=m+(d-m)*v,E=Math.round(M)%(h*2)===0;n.strokeStyle=x!=null&&M>=x?"#d8443a":"#e8e6df",n.lineWidth=E?5:2.5,n.beginPath(),n.moveTo(o+Math.cos(b)*c*(E?.78:.85),l+Math.sin(b)*c*(E?.78:.85)),n.lineTo(o+Math.cos(b)*c*.94,l+Math.sin(b)*c*.94),n.stroke(),E&&(n.fillStyle="#e8e6df",n.font="600 34px Cairo, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(M)),o+Math.cos(b)*c*.63,l+Math.sin(b)*c*.63))}n.fillStyle="#9aa0a6",n.font="600 26px Cairo, sans-serif",n.textAlign="center",n.fillText(f,o,l+c*.45),n.fillStyle="#6f757b",n.font="500 20px Cairo, sans-serif",n.fillText(p,o,l+c*.62)};i(300,256,200,140,10,"\u0627\u0644\u0633\u0631\u0639\u0629","\u0643\u0645/\u0633",110),i(724,256,200,8,1,"\u0627\u0644\u0623\u0631 \u0628\u064A \u0625\u0645","x1000",6),i(300,256,0,0,1,"","",null);let r=(o,l,c,u,h)=>{n.fillStyle="#101113",n.beginPath(),n.arc(o,l,c,0,7),n.fill(),n.strokeStyle="#3a3d42",n.lineWidth=4,n.stroke(),n.strokeStyle=h,n.lineWidth=6,n.beginPath(),n.arc(o,l,c*.8,Math.PI*.8,Math.PI*1.4),n.stroke(),n.fillStyle="#9aa0a6",n.font="600 22px Cairo, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(u,o,l+c*.5)};r(60,60,42,"\u0628\u0646\u0632\u064A\u0646","#4ea3d8"),r(964,60,42,"\u062D\u0631\u0627\u0631\u0629","#d8843a");let a=new _t(t);return a.colorSpace=Ze,a.anisotropy=8,a}function Af(s,e){let t=new oe(s,.018,.008);t.translate(s/2,0,0);let n=new he({color:e,emissive:e,emissiveIntensity:.35,roughness:.4});return new de(t,n)}function Rf(s){let e=new qe;e.name="interior";let t=new he({color:1974307,roughness:.85}),n=new he({color:2829617,roughness:.7,metalness:.2}),i=new pt({map:_y()}),r=new de(new $e(.34,.17),i);r.position.set(.36,.9,.86),r.rotation.y=Math.PI,r.rotation.z=0,e.add(r);let a=Af(.072,14173242);a.position.set(.36+.05,.9,.855),a.rotation.y=Math.PI,e.add(a);let o=Af(.072,15263455);o.position.set(.36-.05,.9,.855),o.rotation.y=Math.PI,e.add(o);let l=new qe;l.position.set(.36,.8,.94),l.rotation.x=-.42;let c=new he({color:1316120,roughness:.55}),u=new de(new xi(.165,.019,10,32),c);l.add(u);let h=new de(new nt(.045,.05,.035,12),n);h.rotation.x=Math.PI/2,l.add(h);for(let R of[0,Math.PI,-Math.PI/2]){let y=new de(new oe(.16,.018,.014),n);y.position.set(Math.cos(R)*.09,Math.sin(R)*.09,0),y.rotation.z=R,l.add(y)}let f=new de(new xi(.062,.006,6,20),new he({color:9080724,metalness:.15,roughness:.35}));f.position.z=.012,l.add(f),e.add(l);let p=new he({color:11565906,roughness:.75}),x=new he({color:3095110,roughness:.9}),g=[];for(let R of[-1,1]){let y=new qe,_=new de(new kt(.038,10,8),p);_.scale.set(1,.85,1.15),y.add(_);let w=new de(new Qn(.032,.1,4,8),p);w.position.set(R*.055,-.06,-.03),w.rotation.z=R*.5,y.add(w);let P=new de(new Qn(.045,.28,4,8),x);P.position.set(R*.11,-.22,-.1),P.rotation.z=R*.35,P.rotation.x=-.25,y.add(P),y.position.set(R*.165,.02,0),y.rotation.z=R*.1,l.add(y),g.push(y)}let m=new de(new nt(.05,.06,.06,10),t);m.position.set(.18,.58,.55),e.add(m);let d=new de(new nt(.012,.014,.26,8),n);d.position.set(.18,.71,.55),d.rotation.x=.22,e.add(d);let M=new de(new kt(.032,10,8),new he({color:1118740,roughness:.5}));M.position.set(.18,.84,.58),e.add(M);let v=new de(new oe(.02,.02,.12),n);v.position.set(.36,1.36,.5),e.add(v);let b=new de(new oe(.19,.05,.016),new he({color:10465468,roughness:.18,metalness:.12}));b.position.set(.36,1.33,.5),e.add(b);let E=new Nn(16769976,1.5,3.2,2);E.position.set(.36,1.24,.75),e.add(E),s.inner.add(e);let S=0,A=0;return{group:e,update(R,y){l.rotation.z=-R.steer*5.4;let _=Math.min(1,R.speedKmh/140),w=Math.min(1,R.rpm);S+=(_-S)*Math.min(1,y*12),A+=(w-A)*Math.min(1,y*14),a.rotation.z=Math.PI*.75+S*Math.PI*1.5,o.rotation.z=Math.PI*.75+A*Math.PI*1.5}}}var gh=512;function yy(s,e,t){let n=document.createElement("canvas");n.width=gh,n.height=gh;let i=n.getContext("2d"),r=gh/2,a=i.createRadialGradient(r,r*.72,r*.08,r,r,r);a.addColorStop(0,"#2b3036"),a.addColorStop(.72,"#1b1f24"),a.addColorStop(1,"#0d1013"),i.fillStyle=a,i.beginPath(),i.arc(r,r,r,0,7),i.fill(),i.strokeStyle="#3b4149",i.lineWidth=7,i.beginPath(),i.arc(r,r,r-4,0,7),i.stroke(),i.strokeStyle="#0d0f11",i.lineWidth=3,i.beginPath(),i.arc(r,r,r-14,0,7),i.stroke();let o=s==="speed",l=o?240:8,c=o?20:.5,u=o?60:2,h=o?190:6.5,f=Math.PI*.72,p=Math.PI*1.45,x=d=>d*p-f;i.strokeStyle="#c4392f",i.lineWidth=12,i.beginPath(),i.arc(r,r,r-30,x(h),x(l)),i.stroke();for(let d=0;d<=l+1e-6;d+=c){let M=x(d),v=Math.abs(d/u-Math.round(d/u))<1e-6,b=v?r*.7:r*.76;if(i.strokeStyle=d>=h?"#e0554a":v?"#f2efe6":"#9aa1a8",i.lineWidth=v?9:4,i.beginPath(),i.moveTo(r+Math.cos(M)*b,r+Math.sin(M)*b),i.lineTo(r+Math.cos(M)*(r-34),r+Math.sin(M)*(r-34)),i.stroke(),v){let E=r*.52;i.save(),i.translate(r+Math.cos(M)*E,r+Math.sin(M)*E),i.fillStyle=d>=h?"#ef6156":"#f4f1e8",i.font="700 82px Cairo, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(String(Math.round(d)),0,0),i.restore()}}i.fillStyle="#8e959c",i.font="600 34px Cairo, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(o?"\u0643\u0645/\u0633":"x1000",r,r*1.34);let g=i.createRadialGradient(r,r,2,r,r,26);g.addColorStop(0,"#4a5057"),g.addColorStop(1,"#15181b"),i.fillStyle=g,i.beginPath(),i.arc(r,r,26,0,7),i.fill();let m=new _t(n);return m.colorSpace=Ze,m.anisotropy=8,m.wrapS=$t,m.wrapT=$t,e&&(m.repeat.x=-1,m.offset.x=1),t&&(m.repeat.y=-1,m.offset.y=1),m}function Cf(s,e,t){let n={};s.traverse(f=>{f.name&&(n[f.name]=f)});let i=[n.dial,n.dial2].filter(Boolean);if(!i.length)return null;let r=i[0].parent;if(r&&r.parent){r.updateWorldMatrix(!0,!1);let f=new U(0,1,0).transformDirection(new Fe().copy(r.parent.matrixWorld).invert()).normalize();r.position.addScaledVector(f,.055),r.updateMatrixWorld(!0)}let a=i[0].parent,o=e.steeringWheel;if(a&&o){a.updateWorldMatrix(!0,!1),o.updateWorldMatrix(!0,!1);let f=i[0].getWorldPosition(new U),x=o.getWorldPosition(new U).clone().sub(f);x.y=0,x.normalize();let g=ia.degToRad(18),m=x.multiplyScalar(Math.cos(g)).add(new U(0,Math.sin(g),0)).normalize(),d=new U(0,1,0).projectOnPlane(m).normalize(),M=new U().crossVectors(d,m).normalize(),v=new Fe().makeBasis(M,d,m),b=new ut().setFromRotationMatrix(v),E=a.parent.getWorldQuaternion(new ut);a.quaternion.copy(E.invert().multiply(b)),a.updateMatrixWorld(!0)}i[0].updateWorldMatrix(!0,!1);let l=new ut;i[0].getWorldQuaternion(l);let c=new U(1,0,0).applyQuaternion(l).x>0,u=new U(0,1,0).applyQuaternion(l).y<0,h=[];return i.forEach((f,p)=>{let x=.045;f.geometry&&(f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),x=f.geometry.boundingSphere.radius||x);let g=yy(p===0?"speed":"rpm",c,u);f.geometry.dispose(),f.geometry=new as(x,48);let m=f.material;f.material=new pt({map:g,side:St}),m&&m.dispose&&m.dispose(),f.name=p===0?"gaugeSpeed":"gaugeRpm",h.push(f)}),{faces:h,needleDir:c?1:-1}}var vy=12159843;function If(s,e,t){let n=new qe,i=new de(new kt(.036,12,10),e);i.scale.set(1,.85,1.1),n.add(i);for(let o=0;o<4;o++){let l=new de(new Qn(.0095,.026,3,6),e);l.position.set(-.02+o*.013,.004,-.03),l.rotation.x=Math.PI/2,n.add(l)}let r=new de(new Qn(.03,.07,4,8),e);r.position.set(.004*s,-.012,.055),r.rotation.x=Math.PI/2,n.add(r);let a=new de(new Qn(.043,.24,4,8),t);return a.position.set(.014*s,-.028,.215),a.rotation.x=Math.PI/2,a.rotation.z=s*.1,n.add(a),n}function Pf(s,e,t){let n=t.wheelMesh||t.steeringWheel;if(!n)return null;let i=null;e.traverse(A=>{!i&&A.name==="gear"&&(i=A)}),n.updateWorldMatrix(!0,!1);let r=new U;n.getWorldScale(r);let a=.165,o=0;n.traverse(A=>{A.isMesh&&A.geometry&&(A.geometry.boundingSphere||A.geometry.computeBoundingSphere(),a=Math.max(o,A.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z)),o=a)});let l=a*.9,c=new he({color:vy,roughness:.78}),u=new he({color:2831424,roughness:.9}),h=If(-1,c,u),f=If(1,c,u);e.add(h),e.add(f);let p=new Fe,x=new U,g=new U,m=new U,d=new U,M=new U,v=s.gear,b=0,E=0,S=0;return{update(A){e.updateWorldMatrix(!0,!1),p.copy(e.matrixWorld).invert(),n.updateWorldMatrix(!0,!1);let R=n.matrixWorld;d.set(-Math.sin(s.yaw),.1,-Math.cos(s.yaw)).normalize();let y=(_,w)=>{x.set(w*l,0,0).applyMatrix4(R),g.copy(x).addScaledVector(d,.045),_.position.copy(g).applyMatrix4(p),m.copy(g).add(d).applyMatrix4(p),_.lookAt(m)};y(h,-1),y(f,1),s.gear!==v&&(v=s.gear,i&&(E=1,S=.22)),S>0?S-=A:E=0,b+=(E-b)*Math.min(1,A*10),b>.01&&i&&(i.updateWorldMatrix(!0,!1),M.setFromMatrixPosition(i.matrixWorld).addScaledVector(d,.05).applyMatrix4(p),f.position.lerp(M,b))}}}var My=2.42,by=4.15;function Gi(s,e,t){return Math.max(e,Math.min(t,s))}function dr(s,e,t){return s+(e-s)*t}function Sy(s,e){let t=s;for(;t;){if(t===e)return!0;t=t.parent}return!1}function _h(s,e=24){let t=new Map,n=(i,r)=>i+","+r;for(let i of s){let r=Math.floor(i.x0/e),a=Math.floor(i.x1/e),o=Math.floor(i.z0/e),l=Math.floor(i.z1/e);for(let c=r;c<=a;c++)for(let u=o;u<=l;u++){let h=n(c,u);t.has(h)||t.set(h,[]),t.get(h).push(i)}}return{query(i,r,a,o){o.length=0;let l=Math.floor((i-a)/e),c=Math.floor((i+a)/e),u=Math.floor((r-a)/e),h=Math.floor((r+a)/e);for(let f=l;f<=c;f++)for(let p=u;p<=h;p++){let x=t.get(n(f,p));if(x)for(let g of x)o.includes(g)||o.push(g)}return o}}}var la=class s{constructor(e,t,n){this.root=e,this.parts=t,this.inner=n||e,this.pos=new U,this.yaw=0,this.speed=0,this.steer=0,this.wheelSpin=0,this.accelSmooth=0,this.roll=0,this.pitch=0,this.camMode=0,this.camModes=["\u0645\u0637\u0627\u0631\u062F\u0629","\u0628\u0639\u064A\u062F\u0629","\u062C\u0648\u0651\u0627"],this._tmp=[],this._colliders=null,this._camPos=new U(0,3,-9),this._camLook=new U,this._hornTime=0,this.speedKmh=0,this.rpm=0,this.gear="N",this.interior=null;try{this.parts.hands=Pf(this,this.inner,this.parts)}catch(i){console.warn("hands failed",i)}if(!this.parts.steeringWheel)try{this.interior=Rf(this)}catch(i){console.warn("interior failed",i)}}static async load(e,t){let i=await new Ti().loadAsync(e,r=>{t&&r.total&&t(r.loaded/r.total)});return s.prepare(i.scene)}static prepare(e){e.updateMatrixWorld(!0);let t=new Lt().setFromObject(e),n=t.getSize(new U),i=new qe;i.add(e),n.x>n.z&&(e.rotation.y=Math.PI/2,e.updateMatrixWorld(!0),t=new Lt().setFromObject(e),t.getSize(n)),e.updateMatrixWorld(!0),t=new Lt().setFromObject(e),t.getSize(n);let r=by/n.z;e.scale.multiplyScalar(r),e.updateMatrixWorld(!0),t=new Lt().setFromObject(e);let a=t.getCenter(new U);e.position.x-=a.x,e.position.z-=a.z,e.position.y-=t.min.y,e.updateMatrixWorld(!0);let o={wheels:[],steeringWheel:null,needles:[],doors:[],lights:[]},l={};e.traverse(y=>{y.name&&(l[y.name]=y)}),o.steeringWheel=l.SteeringWheel||null,o.steeringWheel&&(o.steeringWheel.position.x*=-1,o.steeringWheel.scale.x*=-1),l.Dashboard&&(l.Dashboard.position.x*=-1),l.col&&(l.col.position.x*=-1),l.gear&&(l.gear.position.x*=-1);{let y=new js({color:1319724,transparent:!0,opacity:.22,shininess:110,specular:10470621,depthWrite:!1,side:St}),_=new js({color:1184276,shininess:26,specular:2763310}),w=new de(new $e(1.2,.46),y);w.position.set(0,1.21,.5),w.lookAt(0,1.86,3.4),w.renderOrder=3,w.name="windscreen",e.add(w);let P=new de(new oe(1.235,.032,.04),_);P.position.set(0,1.435,.435),P.rotation.x=-.3,P.name="ws_header",e.add(P);for(let O of[.6,-.6]){let F=new de(new oe(.038,.48,.04),_);F.position.set(O,1.225,.505),F.rotation.x=-.3,F.name="ws_pillar",e.add(F)}let L=new de(new oe(.19,.048,.022),_);L.position.set(0,1.4,.445),L.name="rearview",e.add(L);let N=new de(new oe(.018,.03,.018),_);N.position.set(0,1.428,.44),e.add(N)}for(let y of["arrowSpeed","arrowTahom"])l[y]&&o.needles.push(l[y]);o.dashboard=l.Dashboard||null;let c=[];if(e.traverse(y=>{if(/^Wheel[\s_]+[PL][\s_]+[PZ]/i.test(y.name)&&y.children.length){let _=new Lt().setFromObject(y);c.push({node:y,center:_.getCenter(new U),size:_.getSize(new U)})}}),c.length>=4){o.wheels=c,o.wheelsByName=!0;for(let y of c){let _=y.center.x;y.node.position.x+=(_>0?1:-1)*.03}}else{let y=[];e.traverse(L=>{if(!L.children||L.children.length===0)return;let N=new Lt().setFromObject(L);if(N.isEmpty())return;let O=N.getSize(new U),F=N.getCenter(new U),k=Math.max(O.x,O.z),G=Math.min(O.x,O.z);O.y>.4&&O.y<.85&&k>.4&&k<.9&&G<.4&&F.y<.45&&y.push({node:L,center:F,size:O,volume:O.x*O.y*O.z,depth:(()=>{let z=0,H=L;for(;H.parent;)z++,H=H.parent;return z})()})}),y.sort((L,N)=>L.depth-N.depth);let _=[];for(let L of y)_.some(N=>N.node===L.node||Sy(L.node,N.node))||_.push(L);let w=[];for(let L of _)w.some(N=>N.center.distanceTo(L.center)<.35)||w.push(L);let P=w;if(w.length>4){let L=new Map;for(let N of w){let O=(N.center.x>0?"R":"L")+(N.center.z>0?"F":"B"),F=L.get(O);(!F||N.center.y<F.center.y)&&L.set(O,N)}P=[...L.values()]}o.wheels=P}e.traverse(y=>{if(!y.isMesh)return;y.castShadow=!0,y.receiveShadow=!0;let _=y.material;if(!_||Array.isArray(_))return;let w=(_.name||"").toLowerCase();/^paint$/.test(w)?(_.color=new fe(15922159),_.roughness=.38,_.metalness=.05):/glass|steclo|window/.test(w)?(_.transparent=!0,_.opacity=.46,_.roughness=.05,_.color=new fe(10467012),_.metalness=.05,_.depthWrite=!1,_.side=St):/hrom|chrome/.test(w)?(_.roughness=.3,_.metalness=.35,_.color=new fe(14673642)):/rezina|tire/.test(w)?(_.roughness=.95,_.color=new fe(1316122)):/^body1|^body2|^primary|cuzov|kuzov|basecolor/.test(w)?(_.color=new fe(15921126),_.roughness=.34,_.metalness=.12):/^palette/.test(w)?(_.metalness=.12,_.roughness=.42):/svet|fari|stopari|indicator|povorot/.test(w)&&(_.emissive=new fe(0),_.roughness=.25),/dashboard/i.test(w)?(_.color.multiplyScalar(.34),_.emissive=new fe(0),_.emissiveIntensity=0,_.roughness=Math.max(_.roughness||.6,.55)):/^screen|smal_screen/i.test(w)?(_.emissive=new fe(10470621),_.emissiveIntensity=.18):/steering_wheel/i.test(w)?(_.color.multiplyScalar(1.35),_.roughness=.45):/fabric_high|headliner|pillar/i.test(w)?_.color.multiplyScalar(.42):/car_plastic_grainy_gray|dark_plastic_grainy/i.test(w)&&_.color.multiplyScalar(.6),_.metalness!==void 0&&_.metalness>.18&&(_.metalness=.15),_.roughness!==void 0&&_.roughness<.12&&(_.roughness=.16),_.envMapIntensity=.35});let u=new qe;u.add(i);let h=new Nn(16771536,1.6,3.6,2);h.position.set(0,1.72,-.05),u.add(h);let f=new Nn(16773856,.9,2.6,2);f.position.set(0,1.28,.55),u.add(f);let p=[];for(let y of[-.56,.56]){let _=new hs(16773330,0,46,.46,.55,1.3);_.position.set(y,.72,1.9);let w=new At;w.position.set(y*1.3,.05,26),i.add(w),_.target=w,i.add(_),p.push(_)}let x=document.createElement("canvas");x.width=128,x.height=256;let g=x.getContext("2d"),m=g.createLinearGradient(0,0,0,256);m.addColorStop(0,"rgba(255,236,196,0.0)"),m.addColorStop(.25,"rgba(255,236,196,0.55)"),m.addColorStop(.75,"rgba(255,232,190,0.20)"),m.addColorStop(1,"rgba(255,232,190,0)"),g.fillStyle=m,g.beginPath(),g.moveTo(52,0),g.lineTo(76,0),g.lineTo(128,256),g.lineTo(0,256),g.closePath(),g.fill();let d=new _t(x);d.colorSpace=Ze;let M=new pt({map:d,transparent:!0,opacity:0,depthWrite:!1,blending:Oi}),v=new de(new $e(6.4,17),M);v.rotation.x=-Math.PI/2,v.position.set(0,.03,12.5),v.renderOrder=3,u.add(v);let b=document.createElement("canvas");b.width=128,b.height=64;let E=b.getContext("2d"),S=E.createRadialGradient(64,32,4,64,32,62);S.addColorStop(0,"rgba(0,0,0,0.72)"),S.addColorStop(.55,"rgba(0,0,0,0.42)"),S.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=S,E.fillRect(0,0,128,64);let A=new _t(b),R=new de(new $e(2.35,5),new pt({map:A,transparent:!0,depthWrite:!1,opacity:.9}));R.rotation.x=-Math.PI/2,R.position.y=.035,R.renderOrder=2,u.add(R);try{o.gauges=Cf(e,o,i)}catch(y){console.warn("gauges failed",y)}return u.userData.cabinLights=[h,f],u.userData.headlights=p,u.userData.headPool=M,{root:u,model:e,parts:o,inner:i,cabinLight:h}}attach(e){e.add(this.root)}setColliders(e){this._colliders=e}reset(e,t,n){this.pos.set(e,0,t),this.yaw=n,this.speed=0,this.steer=0}update(e,t){let n=t.throttle,i=t.brake,r=t.steer,a=34,o=8,l=9.2,c=0;if(n>0){let b=1-Gi(this.speed/a,0,1)**2*.85;c+=l*b}i>0&&(this.speed>.4?c-=14:c-=5.2),c-=this.speed*.055+Math.sign(this.speed)*this.speed*this.speed*.0022,t.handbrake&&(c-=Math.sign(this.speed)*9),this.speed+=c*e,Math.abs(this.speed)<.08&&n===0&&i===0&&(this.speed=0),this.speed=Gi(this.speed,-o,a);let u=.62,h=1-.62*Gi(Math.abs(this.speed)/a,0,1),f=r*u*h;this.steer=dr(this.steer,f,1-Math.pow(.0015,e));let p=this.speed*Math.tan(this.steer)/My;this.yaw+=p*e;let x=new U(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.pos.addScaledVector(x,this.speed*e),this._colliders){let b=this._colliders.query(this.pos.x,this.pos.z,3.2,this._tmp),E=1.05;for(let S of b){let A=Gi(this.pos.x,S.x0,S.x1),R=Gi(this.pos.z,S.z0,S.z1),y=this.pos.x-A,_=this.pos.z-R,w=y*y+_*_;if(w<E*E){let P=Math.sqrt(w)||.001,L=E-P;this.pos.x+=y/P*L,this.pos.z+=_/P*L,this.speed*=.35}}}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;let g=Gi(-this.steer*this.speed*.006,-.09,.09),m=Gi(-c*.004,-.045,.045);this.roll=dr(this.roll,g,1-Math.pow(.02,e)),this.pitch=dr(this.pitch,m,1-Math.pow(.02,e)),this.inner.rotation.z=this.roll,this.inner.rotation.x=this.pitch,this.inner.position.y=Math.sin(performance.now()*.004)*Math.min(.006,Math.abs(this.speed)*4e-4);let d=this.speed*e/.3;this.wheelSpin+=d;for(let b of this.parts.wheels)b.spin.rotation.x=this.wheelSpin,b.steer&&(b.steer.rotation.y=this.steer);this.parts.steeringWheel&&(this.parts.steeringWheel.rotation.z=this.steer*1.7),this.speedKmh=Math.abs(this.speed)*3.6;let M=this.speedKmh<1?0:Math.min(5,Math.floor(this.speedKmh/26)+1);this.gear=this.speed<-.3?"R":this.speedKmh<1?"N":String(M);let v=this.speedKmh<1?.08:this.speedKmh%26/26*.82+.12;this.rpm=dr(this.rpm,v,1-Math.pow(.02,e)),this.interior&&this.interior.update(this,e),this.parts.hands&&this.parts.hands.update(e);for(let b of this.parts.needles){let S=b.name==="arrowSpeed"?Gi(this.speedKmh/240,0,1):this.rpm,A=this.parts.gauges&&this.parts.gauges.needleDir||-1;b.rotation.z=A*(S*Math.PI*1.45)+Math.PI*.72}}buildWheelPivots(){let e=[];for(let t of this.parts.wheels){let n=t.center.clone();this.root.updateMatrixWorld(!0),this.root.worldToLocal(n);let i=new At;i.position.copy(n),this.root.add(i);let r=new At;i.add(r),this.root.updateMatrixWorld(!0),r.attach(t.node);let a=n.z>0;e.push({steer:a?i:null,spin:r,node:t.node,front:a,center:n})}this.parts.wheels=e}setCabinHidden(e){if(this._cabinHidden===e)return;this._cabinHidden=e;let t=/^(dashboard|dash_|vent_|screen|binnacle|radio|cabin_|seat_|bench|headrest|bolster|door_|armrest|glovebox|SteeringWheel|col$|gear|handbrake|wheel_|spoke_|dial_|arrow|tick_)/i;this.root.traverse(i=>{i.isMesh&&t.test(i.name||"")&&(i.visible=!e)});let n=this.parts.hands;if(n){let i=Array.isArray(n)?n:n.children?n.children.concat(n):[n];for(let r of i)r&&r.visible!==void 0&&(r.visible=!e)}}setBodyHidden(e){if(this._bodyHidden!==e){this._bodyHidden=e,this._bodyNodes===void 0&&(this._bodyNodes=[],this.root.traverse(t=>{t.isMesh&&/^(Body|cabin_liner|roof|door_|bonnet|boot_|mirror_)/i.test(t.name||"")&&this._bodyNodes.push(t)}));for(let t of this._bodyNodes)t.visible=!e}}updateCamera(e,t,n=!0){let i=new U(Math.sin(this.yaw),0,Math.cos(this.yaw)),r,a;if(this.camMode===2){let u=Math.abs(this.speed)<.6;r=new U(-.1,u?1.26:1.3,u?-.62:-.7).clone().applyAxisAngle(new U(0,1,0),this.yaw).add(this.pos),a=i.clone().multiplyScalar(20).add(r).add(new U(0,-20*.0875,0)),this.setBodyHidden(!0),this.setCabinHidden(!0),this.root.visible=!1,e.position.copy(r);let f=new ut,p=new Fe().lookAt(e.position,a,new U(0,1,0));f.setFromRotationMatrix(p),e.quaternion.slerp(f,1-Math.pow(1e-5,t)),e.fov=dr(e.fov,68,.1),e.updateProjectionMatrix();return}this.root.visible=!0,this.setBodyHidden(!1),this.setCabinHidden(!1);let o=this.camMode===1?15:7.4,l=this.camMode===1?5.4:2.55;if(r=this.pos.clone().addScaledVector(i,-o).add(new U(0,l,0)),a=this.pos.clone().addScaledVector(i,6).add(new U(0,1.1,0)),this._colliders){this._camTmp||(this._camTmp=[]);let u=this._camTmp,h=1;for(let f=1;f>=.3;f-=.07){let p=this.pos.x+(r.x-this.pos.x)*f,x=this.pos.z+(r.z-this.pos.z)*f,g=this._colliders.query(p,x,1.4,u),m=!1;for(let d of g)if(!d.curb&&p>d.x0-.5&&p<d.x1+.5&&x>d.z0-.5&&x<d.z1+.5){m=!0;break}if(!m){h=f;break}h=.45}h<1&&(r=this.pos.clone().lerp(r,h),r.y=Math.max(r.y,this.pos.y+1.9+(1-h)*1.2))}let c=1-Math.pow(8e-4,t);e.position.lerp(r,c),this._camLook.lerp(a,1-Math.pow(6e-4,t)),e.lookAt(this._camLook),e.fov=dr(e.fov,62,.1),e.updateProjectionMatrix()}};var Nt={dash:"#131b23",dashTop:"#1b2530",hair:"rgba(110,135,158,.22)",seam:"rgba(90,115,135,.35)",shade:"#0d141b",panel:"#0a1219",ring:"#3d4f5e",tick:"#7e97a9",num:"#c8d8e4",needle:"#e2453a",wheel:"#0b1015",wheelHi:"#39485a",hub:"#0e141a",amber:"#e8a13a",skin:"#c99a6e",sleeve:"#222b35"};function pn(s,e,t,n,i,r){let a=Math.min(r,Math.abs(n)/2,Math.abs(i)/2);s.beginPath(),s.moveTo(e+a,t),s.lineTo(e+n-a,t),s.quadraticCurveTo(e+n,t,e+n,t+a),s.lineTo(e+n,t+i-a),s.quadraticCurveTo(e+n,t+i,e+n-a,t+i),s.lineTo(e+a,t+i),s.quadraticCurveTo(e,t+i,e,t+i-a),s.lineTo(e,t+a),s.quadraticCurveTo(e,t,e+a,t),s.closePath()}function Lf(s){let e=document.createElement("canvas");e.id="cabin2d",e.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;z-index:16;pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr";let t=document.createElement("canvas");t.id="cabin2d-live",t.style.cssText="position:fixed;inset:auto;display:block;z-index:17;pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr",document.body.appendChild(e),document.body.appendChild(t);let n=e.getContext("2d"),i=t.getContext("2d"),r=0,a=0,o=1,l=!1,c=null;function u(){let d=window.innerWidth||960,M=window.innerHeight||540;o=Math.min(window.devicePixelRatio||1,2),d*o>1600&&(o=1600/d),r=d,a=M;let v=Math.max(64,Math.min(r*.15,a*.2)),b=a*.8,E=r*.315,S=Math.max(26,v*.31),A=b-v,R=A-S*1.02,y=R-S*1.3;c={cx:E,wheelR:v,wheelCy:b,rimTop:A,dialR:S,dialY:R,dialDx:S*1.26,binW:Math.min(v*2.3,r*.42),binTop:y,binBottom:A+S*.45,dashTop:R+S*1.38},e.width=Math.round(r*o),e.height=Math.round(a*o),e.style.width=r+"px",e.style.height=a+"px";let _=Math.max(0,Math.round(E-v*1.3)),w=Math.round(Math.min(r-_,v*2.6)),P=Math.max(0,Math.round(c.binTop-8)),L=Math.round(a-P);c.live={x:_,y:P,w,h:L},t.style.left=_+"px",t.style.right="auto",t.style.top=P+"px",t.style.bottom="auto",t.style.width=w+"px",t.style.height=L+"px",t.width=Math.round(w*o),t.height=Math.round(L*o),f()}function h(d,M,v,b,E,S,A){d.save();let R=d.createRadialGradient(M,v-b*.3,b*.1,M,v,b);R.addColorStop(0,"#152735"),R.addColorStop(1,"#070d13"),d.fillStyle=R,d.beginPath(),d.arc(M,v,b,0,Math.PI*2),d.fill(),d.lineWidth=Math.max(1.5,b*.06),d.strokeStyle=Nt.ring,d.beginPath(),d.arc(M,v,b*.985,0,Math.PI*2),d.stroke();for(let y=0;y<=12;y++){let _=(-210+y*20)*Math.PI/180,w=y%3===0;d.strokeStyle=w?Nt.num:Nt.tick,d.lineWidth=Math.max(1,b*(w?.05:.028)),d.beginPath(),d.moveTo(M+Math.cos(_)*b*(w?.7:.78),v+Math.sin(_)*b*(w?.7:.78)),d.lineTo(M+Math.cos(_)*b*.9,v+Math.sin(_)*b*.9),d.stroke(),w&&(d.fillStyle=Nt.num,d.font="700 "+Math.round(b*.26)+"px Cairo, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(String(Math.round(S*y/12)),M+Math.cos(_)*b*.53,v+Math.sin(_)*b*.53))}d.fillStyle=Nt.tick,d.font="400 "+Math.round(b*.19)+"px Cairo, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(A,M,v+b*.42),d.fillStyle="#93a9ba",d.font="700 "+Math.round(b*.17)+"px Cairo, system-ui, sans-serif",d.fillText(E,M,v-b*.36),d.restore()}function f(){let d=n;d.setTransform(o,0,0,o,0,0),d.clearRect(0,0,r,a);let{cx:M,binW:v,binTop:b,binBottom:E,dashTop:S,dialR:A,dialY:R,dialDx:y}=c;d.fillStyle=Nt.shade,d.beginPath(),d.moveTo(0,0),d.lineTo(r*.04,0),d.lineTo(r*.082,S*.96),d.lineTo(0,S*.9),d.closePath(),d.fill(),d.beginPath(),d.moveTo(r,0),d.lineTo(r*.96,0),d.lineTo(r*.918,S*.96),d.lineTo(r,S*.9),d.closePath(),d.fill(),d.fillStyle=Nt.shade,d.fillRect(0,0,r,a*.072),d.strokeStyle="rgba(90,110,128,.40)",d.lineWidth=1.5,d.beginPath(),d.moveTo(0,a*.072),d.lineTo(r,a*.072),d.stroke();let _=Math.min(r*.145,190),w=_*.33,P=r*.5,L=a*.092;d.fillStyle="#16202a",pn(d,P-_*.11,a*.062,_*.22,a*.016,3),d.fill(),d.fillStyle=Nt.shade,pn(d,P-Math.max(5,w*.14),a*.07,Math.max(10,w*.28),L-a*.07+w*.1,4),d.fill(),d.fillStyle=Nt.panel,pn(d,P-_/2,L,_,w,w*.3),d.fill(),d.fillStyle="#16222c",pn(d,P-_/2+_*.04,L+w*.1,_*.92,w*.8,w*.22),d.fill(),d.strokeStyle="rgba(120,150,172,.35)",d.lineWidth=1.2,pn(d,P-_/2+_*.04,L+w*.1,_*.92,w*.8,w*.22),d.stroke(),d.fillStyle="#101820",pn(d,r*.105,a*.078,r*.19,a*.04,4),d.fill(),d.strokeStyle="rgba(120,150,172,.22)",d.lineWidth=1,pn(d,r*.105,a*.078,r*.19,a*.04,4),d.stroke();let N=d.createLinearGradient(0,S,0,a);N.addColorStop(0,Nt.dashTop),N.addColorStop(.3,Nt.dash),N.addColorStop(1,"#0a1118"),d.fillStyle=N,d.beginPath(),d.moveTo(0,S+a*.018),d.quadraticCurveTo(r*.5,S-a*.014,r,S+a*.018),d.lineTo(r,a),d.lineTo(0,a),d.closePath(),d.fill(),d.strokeStyle=Nt.hair,d.lineWidth=1.6,d.beginPath(),d.moveTo(0,S+a*.018),d.quadraticCurveTo(r*.5,S-a*.014,r,S+a*.018),d.stroke(),d.strokeStyle=Nt.seam,d.lineWidth=1.2,d.beginPath(),d.moveTo(0,S+a*.08),d.quadraticCurveTo(r*.5,S+a*.052,r,S+a*.08),d.stroke();let O=M-v/2;d.fillStyle=Nt.shade,d.beginPath(),d.moveTo(O,E),d.quadraticCurveTo(O+v*.02,b,M,b),d.quadraticCurveTo(O+v*.98,b,O+v,E),d.closePath(),d.fill(),d.strokeStyle="rgba(140,170,190,.28)",d.lineWidth=1.4,d.stroke(),h(d,M-y,R,A,"\u0643\u0645/\u0633",240,"km/h"),h(d,M+y,R,A,"\u0644\u0641\u0629",8,"x1000");let F=M+v*.34;for(let Q=0;Q<2;Q++){let te=F+Q*r*.066;d.fillStyle=Nt.panel,pn(d,te,S+a*.052,r*.058,a*.072,6),d.fill(),d.strokeStyle="rgba(120,150,172,.30)",d.lineWidth=1,pn(d,te,S+a*.052,r*.058,a*.072,6),d.stroke();for(let ye=0;ye<3;ye++)d.strokeStyle="rgba(150,180,200,.22)",d.beginPath(),d.moveTo(te+r*.008,S+a*.068+ye*a*.016),d.lineTo(te+r*.05,S+a*.068+ye*a*.016),d.stroke()}let k=F,G=S+a*.075,z=r*.142,H=a*.072;d.fillStyle=Nt.panel,pn(d,k,G,z,H,6),d.fill(),d.fillStyle="#0f2a34",pn(d,k+z*.06,G+H*.14,z*.88,H*.34,3),d.fill(),d.fillStyle="rgba(130,205,225,.60)",d.font="700 "+Math.round(a*.021)+"px Cairo, system-ui, sans-serif",d.textAlign="left",d.textBaseline="middle",d.fillText("87.5",k+z*.11,G+H*.32);let $=[Nt.needle,Nt.amber,"#4f9d5d","#8899a8"];for(let Q=0;Q<4;Q++)d.fillStyle=$[Q],pn(d,k+z*(.09+Q*.215),G+H*.62,z*.13,H*.22,2),d.fill();let le=r*.615,be=S+a*.112,Pe=r*.215,Be=a*.112;d.fillStyle="rgba(24,33,42,.85)",pn(d,le,be,Pe,Be,6),d.fill(),d.strokeStyle="rgba(110,140,163,.45)",d.lineWidth=1.2,pn(d,le,be,Pe,Be,6),d.stroke(),d.fillStyle="rgba(190,205,218,.55)",pn(d,le+Pe*.4,be+Be*.16,Pe*.2,Be*.13,3),d.fill(),d.strokeStyle="rgba(110,140,163,.30)",d.beginPath(),d.moveTo(le+Pe*.06,be+Be*.62),d.lineTo(le+Pe*.94,be+Be*.62),d.stroke()}function p(d,M){let{cx:v,wheelCy:b,wheelR:E}=c;d.save(),d.translate(v,b),d.rotate(-M*1.7);let S=E*.2;d.lineCap="round",d.strokeStyle=Nt.wheel,d.lineWidth=S,d.beginPath(),d.arc(0,0,E-S*.5,0,Math.PI*2),d.stroke(),d.strokeStyle="rgba(120,145,168,.45)",d.lineWidth=Math.max(1.2,S*.1),d.beginPath(),d.arc(0,0,E+S*.02,0,Math.PI*2),d.stroke(),d.strokeStyle=Nt.wheelHi,d.lineWidth=S*.34,d.beginPath(),d.arc(0,0,E-S*.7,Math.PI*1.08,Math.PI*1.62),d.stroke(),d.strokeStyle=Nt.wheel,d.lineWidth=E*.08;for(let A of[Math.PI*.5,Math.PI*(7/6),Math.PI*(11/6)])d.beginPath(),d.moveTo(Math.cos(A)*E*.18,Math.sin(A)*E*.18),d.lineTo(Math.cos(A)*(E-S*.55),Math.sin(A)*(E-S*.55)),d.stroke();d.fillStyle=Nt.hub,d.beginPath(),d.arc(0,0,E*.2,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(190,205,218,.55)",d.lineWidth=Math.max(1.2,E*.012),d.beginPath(),d.arc(0,0,E*.2,0,Math.PI*2),d.stroke();for(let A of[-1,1]){let R=A*(E-S*.15);d.fillStyle=Nt.sleeve,d.beginPath(),d.ellipse(R+A*E*.15,0,E*.075,E*.085,0,0,Math.PI*2),d.fill(),d.fillStyle=Nt.skin,d.beginPath(),d.ellipse(R,0,E*.08,E*.062,0,0,Math.PI*2),d.fill();for(let y=0;y<3;y++){let _=(-.03+y*.03)*E;d.beginPath(),d.ellipse(R-A*E*.02,_,E*.05,E*.017,0,0,Math.PI*2),d.fill()}}d.restore()}function x(d,M,v){let{cx:b,dialY:E,dialR:S,dialDx:A}=c,R=(_,w)=>(-210+_/w*240)*Math.PI/180,y=(_,w)=>{d.save(),d.translate(_,E),d.rotate(w),d.strokeStyle=Nt.needle,d.lineWidth=Math.max(2,S*.075),d.lineCap="round",d.beginPath(),d.moveTo(-S*.16,0),d.lineTo(S*.8,0),d.stroke(),d.fillStyle="#1b232b",d.beginPath(),d.arc(0,0,S*.11,0,Math.PI*2),d.fill(),d.restore()};y(b-A,R(Math.max(0,Math.min(240,M)),240)),y(b+A,R(Math.max(0,Math.min(8e3,v)),8e3))}function g(){let d=s()||{},M=c.live;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height),i.setTransform(o,0,0,o,-M.x*o,-M.y*o),x(i,d.speed||0,d.rpm||0),p(i,d.steer||0)}let m=0;return window.addEventListener("resize",()=>{clearTimeout(m),m=setTimeout(u,180)}),u(),{canvas:e,update(){l&&g()},setVisible(d){d!==l&&(l=d,e.style.opacity=d?"1":"0",t.style.opacity=d?"1":"0",d&&g())},relayout:u}}var Df=(s,e,t)=>s<e?e:s>t?t:s;function Nf(s){let e=new qe;e.name="player",e.visible=!1;let t=(M,v=.9)=>new he({color:M,roughness:v,metalness:0}),n=t(13208924,.82),i=t(3108751,.9),r=t(2437435,.94),a=t(1645086,.8),o=t(1906709,.95),l=t(1380366,.6),c=(M,v,b,E,S,A)=>{let R=new de(v,b);return R.position.set(E,S,A),R.castShadow=!0,M.add(R),R},u=new qe;u.position.y=.92,e.add(u),c(u,new oe(.33,.19,.23),r,0,0,0),c(u,new oe(.4,.5,.25),i,0,.34,0),c(u,new oe(.42,.06,.27),i,0,.58,0);let h=new qe;h.position.set(0,.63,0),u.add(h),c(h,new nt(.055,.06,.09,8),n,0,.02,0),c(h,new oe(.2,.23,.21),n,0,.16,0),c(h,new oe(.215,.08,.225),o,0,.27,-.005),c(h,new oe(.215,.1,.05),o,0,.19,-.1),c(h,new oe(.035,.028,.02),l,-.05,.19,.106),c(h,new oe(.035,.028,.02),l,.05,.19,.106);let f=(M,v,b)=>{let E=new qe;E.position.set(M,v,0),u.add(E);for(let S of b)c(E,S[0],S[1],S[2],S[3],S[4]);return E},p=f(.245,.55,[[new oe(.12,.34,.13),i,0,-.17,0],[new oe(.105,.3,.115),n,0,-.49,0],[new oe(.1,.09,.12),n,0,-.68,.005]]),x=f(-.245,.55,[[new oe(.12,.34,.13),i,0,-.17,0],[new oe(.105,.3,.115),n,0,-.49,0],[new oe(.1,.09,.12),n,0,-.68,.005]]),g=f(.105,-.05,[[new oe(.16,.42,.17),r,0,-.21,0],[new oe(.14,.38,.15),r,0,-.61,0],[new oe(.155,.1,.27),a,0,-.845,.045]]),m=f(-.105,-.05,[[new oe(.16,.42,.17),r,0,-.21,0],[new oe(.14,.38,.15),r,0,-.61,0],[new oe(.155,.1,.27),a,0,-.845,.045]]);return s.add(e),{root:e,pos:new U(0,0,0),yaw:0,speed:0,walkPhase:0,active:!1,_grid:null,_hits:[],_camWant:new U,_look:new U,place(M,v,b){this.pos.set(M,0,v),this.yaw=b,this.speed=0,this.walkPhase=0,e.position.copy(this.pos),e.rotation.y=b},setActive(M){this.active=!!M,e.visible=this.active,this.active||(this.speed=0)},setColliders(M){this._grid=M},update(M,v){let E=!!v.handbrake?6:3.3,S=v.throttle?E:v.brake?-E*.42:0;this.speed+=(S-this.speed)*Math.min(1,M*7.5),Math.abs(this.speed)<.02&&(this.speed=0);let A=2.35*(.45+.55*Math.min(1,Math.abs(this.speed)/E));this.yaw+=v.steer*A*M*(this.speed<-.15?-1:1);let R=Math.sin(this.yaw),y=Math.cos(this.yaw);if(this.pos.x+=R*this.speed*M,this.pos.z+=y*this.speed*M,this._grid){let N=this._grid.query(this.pos.x,this.pos.z,1,this._hits),O=.42;for(let F of N){let k=Df(this.pos.x,F.x0,F.x1),G=Df(this.pos.z,F.z0,F.z1),z=this.pos.x-k,H=this.pos.z-G,$=z*z+H*H;if($<O*O){let le=Math.sqrt($)||.001,be=O-le;this.pos.x+=z/le*be,this.pos.z+=H/le*be,this.speed*=.4}}}e.position.copy(this.pos),e.rotation.y=this.yaw;let _=Math.abs(this.speed),w=Math.min(1,_/3);this.walkPhase+=M*(2.2+_*1.15)*(_>.05?1:0);let P=Math.sin(this.walkPhase)*.62*w;g.rotation.x=P,m.rotation.x=-P,p.rotation.x=-P*.75,x.rotation.x=P*.75,p.rotation.z=-.06,x.rotation.z=.06;let L=Math.abs(Math.sin(this.walkPhase))*.035*w;u.position.y=.92+L,h.rotation.y=Math.sin(this.walkPhase*.5)*.05*w,_<.05&&(g.rotation.x=m.rotation.x=0,p.rotation.x=x.rotation.x=0,u.position.y=.92)},updateCamera(M,v){let b=Math.sin(this.yaw),E=Math.cos(this.yaw),S=this._camWant.set(this.pos.x-b*3.9,2,this.pos.z-E*3.9),A=1-Math.pow(.0015,Math.max(.001,v));M.position.lerp(S,A);let R=this._look.set(this.pos.x+b*1.4,1.25,this.pos.z+E*1.4);M.lookAt(R)}}}var On="1797444703";function Ey(){let s=[],e=new oe(1.78,.72,4.15);e.translate(0,.72,0),s.push(e);let t=new oe(1.58,.6,1.95);t.translate(0,1.34,-.15),s.push(t);let n=new nt(.33,.33,.22,6);n.rotateZ(Math.PI/2);for(let[r,a]of[[-.86,1.32],[.86,1.32],[-.86,-1.32],[.86,-1.32]]){let o=n.clone();o.translate(r,.33,a),s.push(o)}let i=ft(s,!1);return i.computeVertexNormals(),i}var In=[{url:"assets/models/traffic-sedan.glb",lod:"assets/models/traffic-sedan-lod.glb",len:4.55},{url:"assets/models/traffic-hatch.glb",lod:"assets/models/traffic-hatch-lod.glb",len:3.9},{url:"assets/models/traffic-pickup.glb",lod:"assets/models/traffic-pickup-lod.glb",len:5.1},{url:"assets/models/traffic-van.glb",lod:"assets/models/traffic-van-lod.glb",len:5.4}],Uf=[[1,1,1],[.62,.64,.68],[1.16,1.06,.92],[.8,.86,1],[1.06,.94,.94],[.92,1,.92]],gc=s=>new fe().setRGB(...Uf[s%Uf.length]);function Ff(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute("uv",new Pt(new Float32Array(e.attributes.position.count*2),2)),e}function Bf(s,e){s.updateMatrixWorld(!0);let t=new Lt().setFromObject(s),n=t.getSize(new U);n.x>n.z&&(s.rotation.y=Math.PI/2,s.updateMatrixWorld(!0),t=new Lt().setFromObject(s),t.getSize(n)),s.scale.multiplyScalar(e/n.z),s.rotation.y+=Math.PI,s.updateMatrixWorld(!0),t=new Lt().setFromObject(s);let i=t.getCenter(new U);return s.position.x-=i.x,s.position.z-=i.z,s.position.y-=t.min.y,s.updateMatrixWorld(!0),s}async function Of(s,e=12,t=null,n={x:0,z:-160}){e=Math.max(0,Math.min(e|0,24));let i=[];for(let A of Ne.aveX)for(let R=-250;R<250;R+=9+Math.random()*8){if(Math.random()<.82||Math.abs(A-n.x)>200&&Math.random()<.6||Ne.stZ.some(_=>Math.abs(R-_)<It(_)/2+9))continue;let y=Math.random()<.5?1:-1;i.push({x:A+y*(Ne.aveW/2-1.05),z:R,ry:y>0?Math.PI:0})}for(let A of Ne.stZ)for(let R=-250;R<250;R+=9+Math.random()*8){if(Math.random()<.82||Math.abs(A-n.z)>200&&Math.random()<.6||Ne.aveX.some(_=>Math.abs(R-_)<Ne.aveW/2+9))continue;let y=Math.random()<.5?1:-1;i.push({x:R,z:A+y*(It(A)/2-1.05),ry:y>0?-Math.PI/2:Math.PI/2})}let r=e+i.length,a=new qe;a.name="traffic";let o=In.map(()=>[]),l=[];for(let A=0;A<In.length;A++){let R=In[A],y=await new Ti().loadAsync(R.url+"?v="+On),_=Bf(y.scene,R.len),w=new Map;_.traverse(P=>{if(!P.isMesh||!P.geometry||!P.material)return;let L=P.material.uuid;w.has(L)||w.set(L,{mat:P.material,geos:[]});let N=Ff(P.geometry.clone());N.applyMatrix4(P.matrixWorld),w.get(L).geos.push(N)});for(let[,P]of w){if(!P.geos.length)continue;let L=ft(P.geos,!1);if(!L)continue;let N=P.mat.clone();N.side=Rn,N.metalness>.2&&(N.metalness=.12,N.roughness=.45);let O=new gt(L,N,r);O.castShadow=!0,O.frustumCulled=!1,O.userData.tint=/_(p|pd)$/.test(N.name||""),o[A].push(O),a.add(O)}try{let P=await new Ti().loadAsync(R.lod+"?v="+On),L=Bf(P.scene,R.len),N=[];L.traverse(k=>{if(!k.isMesh||!k.geometry)return;let G=Ff(k.geometry.clone());G.applyMatrix4(k.matrixWorld),N.push(G)});let O=N.length?ft(N,!1):Ey(),F=new gt(O,new he({color:16777215,roughness:.62,metalness:.04}),r);F.frustumCulled=!1,F.castShadow=!1,F.name="traffic-lod-"+A,l.push(F),a.add(F)}catch(P){console.warn("traffic lod",R.lod,P)}}let c=[];{let A=new Fe,R=new ut,y=new Ct,_=new U,w=new U(1,1,1);i.forEach(P=>{y.set(0,P.ry,0),R.setFromEuler(y),_.set(P.x,0,P.z),A.compose(_,R,w),c.push(A.clone())});for(let P=0;P<In.length;P++){let L=0;for(let O=0;O<r;O++)if(!(O<e||O%In.length!==P)){for(let F of o[P])F.setMatrixAt(L,c[O-e]),F.userData.tint&&F.setColorAt(L,gc(O));L++}for(let O of o[P])O.count=L,O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0);let N=l[P];if(N){let O=0;for(let F=0;F<r;F++)F<e||F%In.length!==P||(N.setMatrixAt(O,c[F-e]),N.setColorAt(O,gc(F)),O++);N.count=O,N.instanceMatrix.needsUpdate=!0,N.instanceColor.needsUpdate=!0}}}s.add(a);let u=Ne,h=[],f=[-330,120],p=[-330,330];for(let A=0;A<e;A++){let R=Math.random()<.62,y,_,w,P;if(R){let L=Math.random()<.45?u.aveX.reduce((O,F)=>Math.abs(F-n.x)<Math.abs(O-n.x)?F:O,u.aveX[0]):u.aveX[Math.random()*u.aveX.length|0];w=Math.random()<.5?1:-1;let N=Math.random()<.5?2.9:6.2;y=L+(w>0?-N:N),_=Math.random()<.7?n.z+(Math.random()-.5)*240:f[0]+Math.random()*(f[1]-f[0]),P="z"}else{let L=Math.random()<.45?u.stZ.reduce((O,F)=>Math.abs(F-n.z)<Math.abs(O-n.z)?F:O,u.stZ[0]):u.stZ[Math.random()*u.stZ.length|0];w=Math.random()<.5?1:-1;let N=Math.random()<.5?2.4:4.8;_=L+(w>0?N:-N),y=Math.random()<.7?n.x+(Math.random()-.5)*240:p[0]+Math.random()*(p[1]-p[0]),P="x"}Math.hypot(y-n.x,_-n.z)<28&&(y+=40*(Math.random()<.5?1:-1)),h.push({x:y,z:_,dir:w,axis:P,speed:7+Math.random()*6,baseSpeed:7+Math.random()*6,type:A%In.length})}{let A=u.aveX.reduce((y,_)=>Math.abs(_-n.x)<Math.abs(y-n.x)?_:y,u.aveX[0]),R=Math.min(7,h.length);for(let y=0;y<R;y++){let _=y%2===0?-1:1;h[y].axis="z",h[y].dir=_,h[y].x=A+(_>0?-2.9:2.9),h[y].z=n.z+_*(14+y*11)}}let x=new Ct,g=new ut,m=new U,d=new U(1,1,1),M=42,v=16900,b=M*M,E=h.map(()=>new Fe);function S(A,R,y){for(let F=0;F<h.length;F++){let k=h[F],G=!1;for(let $ of h){if($===k||$.axis!==k.axis||Math.sign($.dir)!==Math.sign(k.dir)||!(k.axis==="z"?Math.abs($.x-k.x)<1.6:Math.abs($.z-k.z)<1.6))continue;let be=k.axis==="z"?($.z-k.z)*k.dir:($.x-k.x)*k.dir;if(be>0&&be<13){G=!0;break}}!G&&y&&y.stopFor(k)&&(G=!0);let z=G?0:k.baseSpeed;k.speed+=(z-k.speed)*Math.min(1,A*1.6),k.axis==="z"?(k.z+=k.dir*k.speed*A,k.z>f[1]&&(k.z=f[0]),k.z<f[0]&&(k.z=f[1])):(k.x+=k.dir*k.speed*A,k.x>p[1]&&(k.x=p[0]),k.x<p[0]&&(k.x=p[1]));let H=k.axis==="z"?k.dir>0?0:Math.PI:k.dir>0?Math.PI/2:-Math.PI/2;x.set(0,H,0),g.setFromEuler(x),m.set(k.x,0,k.z),E[F].compose(m,g,d)}let _=R?R.x:0,w=R?R.z:0,P=In.map(()=>[]),L=In.map(()=>[]),N=6,O=[];for(let F=0;F<r;F++){let k=F<e,G=k?h[F].x:i[F-e].x,z=k?h[F].z:i[F-e].z,H=G-_,$=z-w,le=H*H+$*$;if(le>v)continue;let be=F%In.length;k?le>b?L[be].push(F):O.push([le,F]):le>b?L[be].push(F):P[be].push(F)}O.sort((F,k)=>F[0]-k[0]);for(let F=0;F<O.length;F++){let k=O[F][1],G=k%In.length;F<N?P[G].push(k):L[G].push(k)}for(let F=0;F<In.length;F++){let k=P[F];for(let z of o[F]){for(let H=0;H<k.length;H++){let $=k[H];z.setMatrixAt(H,$<e?E[$]:c[$-e]),z.userData.tint&&z.setColorAt(H,gc($))}z.count=k.length,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0)}let G=l[F];if(G){let z=L[F];for(let H=0;H<z.length;H++){let $=z[H];G.setMatrixAt(H,$<e?E[$]:c[$-e]),G.setColorAt(H,gc($))}G.count=z.length,G.instanceMatrix.needsUpdate=!0,G.instanceColor.needsUpdate=!0}}}return S(.016),{group:a,cars:h,update:S,typeMeshes:o,typeLod:l,types:In.length}}function Hf(s){let e=new Map,t=new Map,n=s.clone();return zf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function zf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)zf(s.children[n],e.children[n],t)}var Ty=[16052712,15328470,14673642,14144196,13226710,15722194],kf=[8363972,14209732,11058384,12898504,14270640,9413304,14735560],wy=[14242639,4161471,5217914,14723132,9067176,15000804,3108751,12867407],Ay=[3095112,3947584,4866104,2832947,3488063],Ry=[11553386,6965898,4161418,12610122,9079472,13676608,3099242],Cy=[2039590,2829107,3813183,2767428,4865850,5917266],Iy=[1842210,2832986,7027274,14208960,9071178,3824202,11575488,4868690,13220008],Py=[1709072,2365970,3811866,4864554,2038296],Ly=[10132118,12104876,13683908],Dy=[3099242,9056047,3815994,14209728,3107402];var Ny=[{url:"assets/models/char-m1.glb?v="+On,clip:/^walk$/,gender:"m"},{url:"assets/models/char-m2.glb?v="+On,clip:/^walk$/,gender:"m"},{url:"assets/models/char-m3.glb?v="+On,clip:/^walk$/,gender:"m"},{url:"assets/models/char-f1.glb?v="+On,clip:/^walk$/,gender:"f"},{url:"assets/models/char-f2.glb?v="+On,clip:/^walk$/,gender:"f"},{url:"assets/models/char-f3.glb?v="+On,clip:/^walk$/,gender:"f"}];var mn=s=>s[Math.random()*s.length|0],Gf=s=>Math.random()<s;function Uy(s){let e=null;return s.traverse(t=>{if(!t.isBone)return;let n=t.name.toLowerCase();n.includes("head")&&(n.includes("end")||(e=t))}),e}async function Vf(s,e=32,t={x:0,z:-160}){let n=new Ti,i=[];for(let x of Ny)try{let g=await n.loadAsync(x.url),m=x.clip&&g.animations.find(b=>x.clip.test(b.name))||g.animations[0];if(!m)continue;let d=new Lt().setFromObject(g.scene),M=d.max.y-d.min.y,v=M>.01?1.72/M:1;i.push({scene:g.scene,clip:m,scale:v,gender:x.gender})}catch(g){console.warn("ped model failed",x.url,g)}let r=i.length>0;r||console.warn("pedestrians: no rigged models yet, billboards only");let a=new qe;a.name="pedestrians",s.add(a);let o=[],l={x0:t.x-165,x1:t.x+165,z0:t.z-150,z1:t.z+185};for(let x=0;x<e;x++){let g=r?i[x%i.length]:{gender:x%2?"f":"m",scene:null,clip:null,scale:1},m=g.gender==="f",d=r?Hf(g.scene):new qe,M=Gf(.22)?"old":Gf(.2)?"young":"adult",v=mn(m?["abaya","abaya","dress","shirt","hijabplain"]:["thobe","thobe","shirt","tshirt","suit"]),b=mn(m?["hijab","hijab","hijab","hijab","longhair","hair"]:["hair","hair","hair","cap","taqiyah","bald"]),E;v==="thobe"?E=mn(Ty):v==="abaya"?E=mn(Cy):v==="dress"?E=mn(Ry):v==="shirt"?E=mn(kf):v==="tshirt"?E=mn(wy):v==="suit"?E=mn(Ay):E=mn(kf);let S=mn(b==="hijab"?Iy:M==="old"?Ly:b==="cap"?Dy:Py);d.traverse(H=>{if(!H.isMesh||(H.castShadow=!1,H.receiveShadow=!1,H.frustumCulled=!0,!H.material))return;let $=H.material.clone(),le=new fe(E);$.color=new fe(16777215).lerp(le,.06),$.roughness=.85,$.metalness=.02,H.material=$});let A=M==="old"?.92+Math.random()*.05:.95+Math.random()*.11,R=.94+Math.random()*.14,y=g.scale;d.scale.set(y*R,y*A,y*R);let _=new qe;_.scale.setScalar(1/(y*A)),d.add(_),d.updateMatrixWorld(!0);let w=Uy(d);if(w){let H=.94+Math.random()*.12;w.scale.multiplyScalar(H)}let P=new $r(d),L=null;g.clip&&(L=P.clipAction(g.clip),L.play(),L.time=Math.random()*g.clip.duration,L.timeScale=M==="old"?.72+Math.random()*.16:.9+Math.random()*.35);let N=Math.random()<.55,O=2.5+Math.random()*1.7,F,k,G;if(N){let H=Ne.aveX[Math.random()*Ne.aveX.length|0],$=Math.random()<.5?1:-1;k=H+$*(Ne.aveW/2+O),G=t.z+(Math.random()-.5)*155,F=!1}else{let H=Ne.stZ[Math.random()*Ne.stZ.length|0],$=Math.random()<.5?1:-1;k=H+$*(It(H)/2+O),G=t.x+(Math.random()-.5)*175,F=!0}let z={obj:d,mixer:P,action:L,alongX:F,fixed:k,t:G,dir:Math.random()<.5?1:-1,speed:M==="old"?.7+Math.random()*.3:1+Math.random()*.55,bounds:l};a.add(d),z.bill=null,o.push(z)}let c=new ut,u=new Ct;function h(x,g){let m=Ne.aveX[0],d=1e9;for(let E of Ne.aveX){let S=Math.abs(E-g.x);S<d&&(d=S,m=E)}let M=Ne.stZ[0],v=1e9;for(let E of Ne.stZ){let S=Math.abs(E-g.z);S<v&&(v=S,M=E)}let b=2.5+Math.random()*1.7;Math.random()<.55||v>140?(x.alongX=!1,x.fixed=m+(Math.random()<.5?1:-1)*(Ne.aveW/2+b),x.t=g.z+(Math.random()-.5)*130):(x.alongX=!0,x.fixed=M+(Math.random()<.5?1:-1)*(It(M)/2+b),x.t=g.x+(Math.random()-.5)*130);for(let E=0;E<12;E++){let S=x.alongX?x.t:x.fixed,A=x.alongX?x.fixed:x.t;if(!Fn(S,A,9))break;x.t+=(Math.random()<.5?-1:1)*(12+Math.random()*20)}}function f(x,g){for(let m of Ne.aveX){let d=Ne.aveW/2+.9;Math.abs(x-m)<d&&(x=m+(Math.sign(x-m)||1)*d)}for(let m of Ne.stZ){let d=It(m)/2+.9;Math.abs(g-m)<d&&(g=m+(Math.sign(g-m)||1)*d)}return{x,z:g}}function p(x,g){for(let m of o){let d=m.t;m.t+=m.dir*m.speed*x;let M=m.alongX?[m.bounds.x0,m.bounds.x1]:[m.bounds.z0,m.bounds.z1];m.t>M[1]&&(m.t=M[1],m.dir=-1),m.t<M[0]&&(m.t=M[0],m.dir=1);let v=m.alongX?m.t:m.fixed,b=m.alongX?m.fixed:m.t;if(Fn(v,b,7)){m.dir=-m.dir;for(let A=0;A<40;A++){m.t+=m.dir*2.5;let R=m.alongX?m.t:m.fixed,y=m.alongX?m.fixed:m.t;if(!Fn(R,y,7))break}v=m.alongX?m.t:m.fixed,b=m.alongX?m.fixed:m.t}if(m.alongX){let A=Ne.stZ[0],R=1e9;for(let _ of Ne.stZ){let w=Math.abs(b-_);w<R&&(R=w,A=_)}let y=It(A)/2+1;R<y&&(m.fixed=A+(Math.sign(b-A)||1)*y,b=m.fixed)}else{let A=Ne.aveX[0],R=1e9;for(let _ of Ne.aveX){let w=Math.abs(v-_);w<R&&(R=w,A=_)}let y=Ne.aveW/2+1;R<y&&(m.fixed=A+(Math.sign(v-A)||1)*y,v=m.fixed)}let E=f(v,b);if((E.x!==v||E.z!==b)&&(v=E.x,b=E.z,m.alongX?(m.t=v,m.fixed=b):(m.fixed=v,m.t=b)),m.obj.position.set(v,.16,b),g){let A=v-g.x,R=b-g.z;A*A+R*R>16900&&h(m,g)}let S=m.alongX?m.dir>0?Math.PI/2:-Math.PI/2:m.dir>0?0:Math.PI;u.set(0,S,0),c.setFromEuler(u),m.obj.quaternion.copy(c),m.action&&m.mixer.update(x)}if(g){for(let m of o){let d=m.obj.position.x-g.x,M=m.obj.position.z-g.z;m.d2=d*d+M*M,m.bill&&m.bill.position.set(m.obj.position.x,.16+.88,m.obj.position.z)}for(let m of o){let d=m.d2<3364;m.obj.visible!==d&&(m.obj.visible=d),m.action&&(m.action.paused=m.d2>1600)}}}return p(.016),{group:a,peds:o,update:p,layout:{aveX:Ne.aveX.slice(),aveW:Ne.aveW,stZ:Ne.stZ.slice(),roadW:It}}}var fr=[{z:2,x:0,t:11},{z:1,x:0,t:2.6},{z:0,x:2,t:11},{z:0,x:1,t:2.6}],Fy=16722458,By=16756768,Oy=3072106;function Wf(s){let e=[];for(let g of Ne.aveX)for(let m of Ne.stZ)e.push({x:g,z:m,w:Ne.aveW,d:It(m)});let t=new oe(.15,.19,.07),n={x:{0:[],1:[],2:[]},z:{0:[],1:[],2:[]}},i=new Fe,r=new ut,a=new Ct,o=new U,l=new U(1,1,1);for(let g of e){let m=g.w/2+2.6,d=g.d/2+2.6,M=[{x:g.x-m,z:g.z-d,ry:Math.PI*.5,axis:"x"},{x:g.x+m,z:g.z+d,ry:-Math.PI*.5,axis:"x"},{x:g.x+m,z:g.z-d,ry:Math.PI,axis:"z"},{x:g.x-m,z:g.z+d,ry:0,axis:"z"}];for(let v of M){let b=Math.cos(v.ry),E=Math.sin(v.ry),S=[[5.36,0],[5,1],[4.64,2]];for(let[A,R]of S){let w=v.x+0*b+.4*E,P=v.z-0*E+.4*b;a.set(0,v.ry,0),r.setFromEuler(a),o.set(w,A,P),i.compose(o,r,l),n[v.axis][R].push(i.clone())}}}let c={},u=new qe;u.name="signals";let h={0:Fy,1:By,2:Oy};for(let g of["x","z"])for(let m of[0,1,2]){let d=n[g][m];if(!d.length)continue;let M=new pt({color:h[m]}),v=new gt(t,M,d.length);d.forEach((b,E)=>v.setMatrixAt(E,b)),v.instanceMatrix.needsUpdate=!0,v.frustumCulled=!1,v.userData.lod="detail",c[g+m]=v,u.add(v)}s.add(u);let f=0,p=0,x=()=>{let g=fr[f];for(let m of["x","z"])for(let d of[0,1,2]){let M=c[m+d];M&&(M.visible=g[m]===d)}};return x(),{group:u,intersections:e,get phase(){return fr[f]},state(g){return fr[f][g]},stopFor(g){if(fr[f][g.axis]===2)return!1;for(let m of e)if(g.axis==="z"){if(Math.abs(m.x-g.x)>13)continue;let d=(m.z-g.z)*g.dir;if(d>0&&d<11)return!0}else{if(Math.abs(m.z-g.z)>13)continue;let d=(m.x-g.x)*g.dir;if(d>0&&d<11)return!0}return!1},update(g){p+=g,p>=fr[f].t&&(p=0,f=(f+1)%fr.length,x())}}}var Hy=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"],ha=s=>String(Math.round(s)).split("").map(e=>Hy[+e]??e).join("");function zy(){let s=new qe,e=n=>new he({color:n,roughness:.92}),t=(n,i,r,a,o,l,c)=>{let u=new de(new oe(n,i,r),e(c));return u.position.set(a,o,l),u.castShadow=!0,s.add(u),u};return t(.42,.6,.24,0,1.18,0,10242618),t(.36,.44,.22,0,.62,0,2831940),t(.15,.42,.17,-.1,.22,0,2239286),t(.15,.42,.17,.1,.22,0,2239286),t(.11,.4,.13,-.27,1.18,0,10242618),t(.11,.4,.13,.27,1.18,0,10242618),t(.19,.21,.19,0,1.58,0,13208924),t(.21,.08,.21,0,1.71,0,2365973),s}function Xf(s,e=2.4){let t=new de(new xi(e,.14,8,28),new pt({color:s,transparent:!0,opacity:.85}));return t.rotation.x=-Math.PI/2,t}function qf(s){let e=new qe,t=new de(new Fi(.45,1,4),new pt({color:s}));t.rotation.x=Math.PI,t.position.y=3.2,e.add(t);let n=new de(new kt(.34,10,8),new pt({color:s}));return n.position.y=3.9,e.add(n),e}function Yf(s,e={}){let t={money:0,phase:"pickup",target:new U,distance:0,trips:0,onMessage:null},n=Xf(16765286),i=Xf(3072106);n.visible=!1,i.visible=!1,s.add(n),s.add(i);let r=qf(16765286),a=qf(3072106);r.visible=!1,a.visible=!1,s.add(r),s.add(a);let o=zy();o.visible=!1,s.add(o);let l=x=>{t.onMessage&&t.onMessage(x)},c=(x,g,m,d)=>{for(let M=0;M<40;M++){let v=Math.random()*Math.PI*2,b=m+Math.random()*(d-m),E=x+Math.cos(v)*b,S=g+Math.sin(v)*b,A=Ne.aveX[0],R=1e9;for(let _ of Ne.aveX){let w=Math.abs(E-_);w<R&&(R=w,A=_)}if(R<40)return new U(A+(Math.random()<.5?-1:1)*7.5,0,S);let y=Ne.stZ[0];R=1e9;for(let _ of Ne.stZ){let w=Math.abs(S-_);w<R&&(R=w,y=_)}if(R<30)return new U(E,0,y+(Math.random()<.5?-1:1)*5.5)}return new U(x+7.5,0,g+40)},u=null,h=x=>{t.phase="pickup";let g=c(x.x,x.z,55,130);t.target.copy(g),n.position.set(g.x,.07,g.z),r.position.set(g.x,0,g.z),o.position.set(g.x+1.6,0,g.z+1.2),n.visible=r.visible=o.visible=!0,i.visible=a.visible=!1,l("\u062A\u0627\u0643\u0633\u064A \u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629 \u2014 \u0631\u0627\u0643\u0628 \u0645\u0633\u062A\u0646\u064A \u0639\u0644\u0649 \u0628\u0639\u062F "+ha(x.distanceTo(g))+" \u0645\u062A\u0631")},f=x=>{t.phase="drop";let g=c(x.x,x.z,140,260);t.target.copy(g),i.position.set(g.x,.07,g.z),a.position.set(g.x,0,g.z),i.visible=a.visible=!0,n.visible=r.visible=o.visible=!1,t.distance=x.distanceTo(g),l("\u0627\u0644\u0631\u0627\u0643\u0628 \u0631\u0643\u0628 \u2014 \u0648\u062F\u0651\u064A\u0647 \u0639\u0644\u0649 \u0628\u0639\u062F "+ha(t.distance)+" \u0645\u062A\u0631")},p=0;return{state:t,get money(){return t.money},get phase(){return t.phase},set onMessage(x){t.onMessage=x},start(x){h(x)},update(x,g,m=0){p+=x;let d=1+Math.sin(p*3)*.06;if(n.visible&&(n.scale.setScalar(d),r.position.y=.4+Math.sin(p*2.2)*.25),i.visible&&(i.scale.setScalar(d),a.position.y=.4+Math.sin(p*2.2)*.25),o.visible&&(o.position.y=Math.sin(p*2)*.03),t.phase==="pickup")g.distanceTo(t.target)<5.5&&m<8&&f(g);else if(t.phase==="drop"&&g.distanceTo(t.target)<6.5&&m<8){let M=20+Math.round(t.distance/18)*5;t.money+=M,t.trips++,i.visible=a.visible=!1,t.phase="idle",l("\u0648\u0635\u0644\u062A \u2014 "+ha(M)+" \u062C.\u0645 \u0641\u064A \u0627\u0644\u062C\u064A\u0628"),u=g.clone(),setTimeout(()=>{t.phase==="idle"&&h(u||g)},3500)}}}}var ky=String(On),Sn=s=>document.querySelector(s);function Gy(s){console.error(s),Sn("#fatal").classList.remove("hidden"),Sn("#fatalmsg").textContent=s&&(s.stack||s.message)||String(s)}function pr(s,e){let t=Sn("#bootbar");t&&(t.style.width=Math.round(s*100)+"%"),e&&(Sn("#bootstatus").textContent=e)}async function Vy(){let s=new URLSearchParams(location.search).has("test"),e=Sn("#c"),t=new cc(e),n=new lc;pr(.08,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u062E\u0637\u0648\u0637\u2026");try{await Promise.race([document.fonts.load("700 64px Cairo","\u0645\u064A\u062F\u0627\u0646"),new Promise(Z=>setTimeout(Z,2500))])}catch{}pr(.16,"\u0628\u0646\u062D\u0645\u0651\u0644 \u062E\u0627\u0645\u0627\u062A \u0627\u0644\u062D\u064A\u0637\u0629\u2026");let i=[];try{let Z=new cs;i=await Promise.all(["wall-painted","wall-concrete","wall-brick"].map(async K=>{let q=await Z.loadAsync(`assets/tex/${K}.jpg?v=1`);return q.wrapS=q.wrapT=$t,q.colorSpace=Ze,q.anisotropy=4,q}))}catch(Z){console.warn("wall textures failed",Z)}pr(.2,"\u0628\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u2026"),await new Promise(Z=>setTimeout(Z,30));let r=performance.now(),a;if(s){pc(t.scene,{single:!0},i);let Z=new de(new $e(140,140),new he({color:9409174,roughness:.96,metalness:0}));Z.rotation.x=-Math.PI/2,Z.receiveShadow=!0,t.scene.add(Z),a={spawn:{x:0,z:0,yaw:0},colliders:[],counts:{}}}else a=Mf(t.scene,t,i);let o=performance.now()-r;pr(.55,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u2026");let l;try{l=await la.load("assets/models/car-player.glb?v="+ky,Z=>pr(.55+Z*.35,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u2026"))}catch(Z){throw new Error("\u0641\u0634\u0644 \u062A\u062D\u0645\u064A\u0644 \u0645\u0648\u062F\u064A\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629: "+Z.message)}let c=new la(l.root,l.parts,l.inner),u=null;try{u=Lf(()=>({speed:c.speedKmh,rpm:c.rpm,steer:c.steer||0}))}catch(Z){console.warn("cabin2d failed",Z)}c.attach(t.scene),c.buildWheelPivots(),c.setColliders(_h(a.colliders)),c.reset(a.spawn.x,a.spawn.z,a.spawn.yaw),t.scene.add(c.root);let h=null;try{h=Nf(t.scene),h.setColliders(_h(a.colliders)),h.place(a.spawn.x,a.spawn.z,a.spawn.yaw)}catch(Z){console.warn("player failed",Z),h=null}let f=!1;c.updateCamera(t.camera,.016),t.camera.position.set(a.spawn.x,3,a.spawn.z-9),s&&(c.reset(22,0,14),c.updateCamera=Z=>{Z.position.set(0,1.75,17),Z.lookAt(0,5.6,0)},c.updateCamera(t.camera,.016));let p=null;if(!s)try{p=Wf(t.scene)}catch(Z){console.warn("signals failed",Z)}let x=null;if(!s)try{x=await Of(t.scene,24,void 0,a.spawn)}catch(Z){console.warn("traffic failed",Z)}let g=null;if(!s)try{g=await Vf(t.scene,44,a.spawn)}catch(Z){console.warn("pedestrians failed",Z)}pr(1,"\u062C\u0627\u0647\u0632"),setTimeout(()=>{Sn("#boot").classList.add("gone"),Sn("#hud").classList.remove("hidden")},220);let m=Sn("#spd"),d=Sn("#gear"),M=Sn("#camlabel"),v=Sn("#mission"),b=document.getElementById("btn-tilt"),E=document.getElementById("btn-exit"),S=Sn("#money"),A=null;if(!s)try{A=Yf(t.scene),A.onMessage=Z=>{v.textContent=Z,v.classList.remove("fade")},A.start(c.pos)}catch(Z){console.warn("taxi failed",Z),A=null}let R=Math.min(window.devicePixelRatio||1,2),y=Sn("#dial"),_=y.getContext("2d");y.width=104*R,y.height=104*R,_.scale(R,R);let w=Sn("#minimap"),P=w.getContext("2d");w.width=84*R,w.height=84*R,P.scale(R,R);let L=Math.PI*.75,N=Math.PI*2.25;function O(Z,K){let q=_,ae=104,ie=ae/2,ce=ae/2;q.clearRect(0,0,ae,ae),q.beginPath(),q.arc(ie,ce,48,0,Math.PI*2),q.fillStyle="#0b1722cc",q.fill(),q.lineWidth=1,q.strokeStyle="#ffffff24",q.stroke(),q.beginPath(),q.arc(ie,ce,41,L,L+(N-L)*Math.max(.02,Math.min(1,K))),q.lineWidth=5,q.lineCap="round",q.strokeStyle=K>.82?"#ef4444":K>.6?"#f59e0b":"#38bdf8",q.stroke(),q.beginPath(),q.arc(ie,ce,41,L,N),q.lineWidth=5,q.strokeStyle="#ffffff12",q.stroke();for(let B=0;B<=240;B+=20){let xe=L+(N-L)*(B/240),pe=B%40===0,ge=34,ue=pe?28:31;q.beginPath(),q.moveTo(ie+Math.cos(xe)*ge,ce+Math.sin(xe)*ge),q.lineTo(ie+Math.cos(xe)*ue,ce+Math.sin(xe)*ue),q.lineWidth=pe?1.6:1,q.strokeStyle=pe?"#ffffffcc":"#ffffff66",q.stroke(),pe&&(q.font="600 7px Cairo, sans-serif",q.fillStyle="#cfe0ec",q.textAlign="center",q.textBaseline="middle",q.fillText(String(B),ie+Math.cos(xe)*22,ce+Math.sin(xe)*22))}let Ce=L+(N-L)*Math.max(0,Math.min(1,Z/240));q.beginPath(),q.moveTo(ie+Math.cos(Ce)*12,ce+Math.sin(Ce)*12),q.lineTo(ie+Math.cos(Ce)*32,ce+Math.sin(Ce)*32),q.lineWidth=2.4,q.lineCap="round",q.strokeStyle="#ff6b4a",q.stroke(),q.beginPath(),q.arc(ie,ce,3,0,Math.PI*2),q.fillStyle="#ff6b4a",q.fill()}let F=84,k=95,G=-700,z=700,H=-560,$=580,le=document.createElement("canvas");le.width=z-G,le.height=$-H,(function(){let K=le.getContext("2d");K.fillStyle="#1a2a34",K.fillRect(0,0,le.width,le.height);let q=Ne.cornicheZ-Ne.cornicheW/2-H;K.fillStyle="#1e5a7a",K.fillRect(0,0,le.width,q),K.fillStyle="#6d8290";for(let ae of Ne.aveX)K.fillRect(ae-Ne.aveW/2-G,0,Ne.aveW,le.height);for(let ae of Ne.stZ){let ie=ae===Ne.cornicheZ?Ne.cornicheW:Ne.stW;K.fillRect(0,ae-ie/2-H,le.width,ie)}K.strokeStyle="#ffffff18",K.lineWidth=1,K.strokeRect(-G+.5,-H+.5,.1,.1)})();function be(Z,K,q,ae){let ie=P,ce=F/2,Ce=F/2,B=F/2-1;ie.clearRect(0,0,F,F),ie.save(),ie.beginPath(),ie.arc(ce,Ce,B,0,Math.PI*2),ie.clip(),ie.fillStyle="#122029",ie.fillRect(0,0,F,F);let xe=Z-k-G,pe=K-k-H;ie.drawImage(le,xe,pe,k*2,k*2,0,0,F,F),ie.restore();let ge=Math.atan2(q,-ae);ie.save(),ie.translate(ce,Ce),ie.rotate(ge),ie.beginPath(),ie.moveTo(0,-7),ie.lineTo(5,5.5),ie.lineTo(0,2.8),ie.lineTo(-5,5.5),ie.closePath(),ie.fillStyle="#ff6b4a",ie.fill(),ie.lineWidth=1,ie.strokeStyle="#ffffffcc",ie.stroke(),ie.restore(),ie.beginPath(),ie.arc(ce,Ce,B,0,Math.PI*2),ie.lineWidth=1.5,ie.strokeStyle="#ffffff2e",ie.stroke()}let Pe=new U,Be=0,Q=0,te=0,ye=0,ke=document.createElement("div");ke.style.cssText="position:fixed;bottom:calc(70px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);font:11px monospace;color:#9fb4c6;z-index:30;pointer-events:auto;direction:ltr;opacity:.85;padding:4px 6px;border-radius:6px;background:rgba(8,14,20,.35)",window.__hudFull=!1;let Ue=()=>(window.__hudFull=!window.__hudFull,ke.style.opacity=window.__hudFull?"1":".85",window.__hudFull);ke.addEventListener("pointerdown",Z=>{Z.preventDefault(),Ue()}),ke.addEventListener("click",Z=>{Z.preventDefault(),Ue()}),window.__hudToggle=Ue,ke.id="stats",document.body.appendChild(ke);let Y=t.scene.getObjectByName("shops"),me=(t.scene.getObjectByName("buildings")||{}).userData?.windowMats||[],Ee=[];c.root.traverse(Z=>{Z.isMesh&&Z.material&&!Array.isArray(Z.material)&&/^palette/i.test(Z.material.name||"")&&Ee.push(Z.material)});let Se=.28,D=300,Re=t.scene.getObjectByName("props"),Xe=Re&&Re.userData.lampMat,je=Re&&Re.userData.poolMat,Ae=Re&&Re.userData.glowMat,ct=Re&&Re.userData.boardMat,ve=Re&&Re.userData.lampPositions||[],Te=(t.scene.getObjectByName("buildings")||{}).userData?.signMats||[],I=[];for(let Z=0;Z<6;Z++){let K=new Nn(16757348,0,30,2);K.castShadow=!1,t.scene.add(K),I.push(K)}let T=[];t.scene.traverse(Z=>{Z.isMesh&&Z.userData.lod==="detail"&&(Z.geometry.computeBoundingSphere(),T.push({m:Z,c:Z.geometry.boundingSphere.center.clone()}))});let X=()=>{for(let Z of T){let K=Math.hypot(Z.c.x-c.pos.x,Z.c.z-c.pos.z)<25;Z.m.visible!==K&&(Z.m.visible=K)}},ne=(Z,K,q)=>{let ae=Math.min(1,Math.max(0,(q-Z)/(K-Z)));return ae*ae*(3-2*ae)},re=0,ee=0,Oe=0,Me=()=>{if(!ve.length)return;let Z=c.pos.x,K=c.pos.z,q=[];for(let ae=0;ae<ve.length;ae++){let ie=ve[ae],ce=ie.x-Z,Ce=ie.z-K,B=ce*ce+Ce*Ce;B<6400&&q.push([B,ae])}q.sort((ae,ie)=>ae[0]-ie[0]);for(let ae=0;ae<I.length;ae++){let ie=I[ae];if(!q[ae]){ie.intensity=0;continue}let ce=ve[q[ae][1]];ie.position.set(ce.x,6.5,ce.z),ie.intensity=14*ee}},Ge=Z=>{let K=t.setTimeOfDay(Z);re=K;let q=ne(.45,.8,K);ee=q;for(let Ce of me)Ce.mat.emissiveIntensity=Ce.base*K;for(let Ce of Te)Ce.emissiveIntensity=1.5*K;for(let Ce of Ee)Ce.emissive.setRGB(.022*K,.026*K,.034*K);Xe&&Xe.color.setRGB(.23+.77*q,.2+.72*q,.16+.5*q),je&&(je.opacity=.85*q),Ae&&(Ae.opacity=.75*q),ct&&(ct.emissiveIntensity=1.2*K);let ae=c.root.userData.cabinLights;ae&&(ae[0].intensity=.72-.6*K,ae[1].intensity=.42-.34*K);let ie=c.root.userData.headlights;if(ie)for(let Ce of ie)Ce.intensity=15*q;let ce=c.root.userData.headPool;return ce&&(ce.opacity=.75*q),K};Ge(Se),t.onUpdate(Z=>{if(Se=(Se+Z/D)%1,Ge(Se),Oe+=Z,Oe>.35&&(Oe=0,Me(),X()),t.renderer.shadowMap.needsUpdate=++t._shadowTick%4===0,p&&p.update(Z),A)try{A.update(Z,c.pos,c.speedKmh)}catch(ae){console.warn("taxi update",ae),A=null}Y&&Y.userData.update&&Y.userData.update(f&&h?h.pos:c.pos);for(let ae of n.drain()){if(ae==="camera"&&(c.camMode=(c.camMode+1)%c.camModes.length,M.textContent="\u0643\u0627\u0645\u064A\u0631\u0627: "+c.camModes[c.camMode]),ae==="reset"&&c.reset(a.spawn.x,a.spawn.z,a.spawn.yaw),ae==="exit"&&h)if(f){let ie=h.pos.x-c.pos.x,ce=h.pos.z-c.pos.z;ie*ie+ce*ce<20?(f=!1,h.setActive(!1),E&&(E.textContent="\u0627\u0646\u0632\u0644"),c.updateCamera(t.camera,.016),v.textContent="\u0631\u0643\u0628\u062A \u0627\u0644\u0639\u0631\u0628\u064A\u0629",v.classList.remove("fade")):(v.textContent="\u0642\u0631\u0651\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0648\u0644",v.classList.remove("fade"))}else if(c.speedKmh>6)v.textContent="\u0648\u0642\u0651\u0641 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0648\u0644",v.classList.remove("fade");else{f=!0;let ie=Math.cos(c.yaw),ce=-Math.sin(c.yaw);h.place(c.pos.x+ie*1.35,c.pos.z+ce*1.35,c.yaw+Math.PI/2),h.setActive(!0),c.speed=0,c.root.visible=!0,E&&(E.textContent="\u0627\u0631\u0643\u0628"),v.textContent="\u0646\u0627\u0632\u0644 \u0639\u0644\u0649 \u0631\u062C\u0644\u064A\u0643 \u2014 \u0642\u0631\u0651\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0636\u063A\u0637 \u0627\u0631\u0643\u0628",v.classList.remove("fade")}ae==="tilt"&&(n.tiltOn?(n.disableTilt(),b&&b.classList.remove("on")):n.enableTilt().then(ie=>{ie==="on"&&b?b.classList.add("on"):b&&(b.textContent=ie==="denied"?"\u0645\u0631\u0641\u0648\u0636":"\u0645\u0634 \u0645\u062F\u0639\u0648\u0645")}))}if(x){try{x.update(Z,c.pos,p)}catch(ae){console.warn("traffic update",ae),x=null}if(x&&x.cars)for(let ae of x.cars){let ie=c.pos.x-ae.x,ce=c.pos.z-ae.z,Ce=ie*ie+ce*ce,B=2.7;if(Ce<B*B&&Ce>1e-4){let xe=Math.sqrt(Ce),pe=B-xe;c.pos.x+=ie/xe*pe,c.pos.z+=ce/xe*pe,c.speed*=.22,ae.speed=Math.min(ae.speed,1.5),ae.baseSpeed=Math.min(ae.baseSpeed,3)}}}let K=f&&h,q=K?h.pos:c.pos;if(g)try{g.update(Z,q)}catch(ae){console.warn("peds update",ae),g=null}if(K?(h.update(Z,n),h.updateCamera(t.camera,Z),u&&u.setVisible(!1),c.root.visible=!0):(c.update(Z,n),c.updateCamera(t.camera,Z),u&&(u.setVisible(c.camMode===2),u.update())),t.followShadows(q),t.sky.position.copy(t.camera.position),m.textContent=Math.round(c.speedKmh),d.textContent=c.gear,Be+=Z,Be>.08){Be=0,O(c.speedKmh,c.rpm),S&&A&&(S.textContent=ha(A.money)+" \u062C.\u0645");let ae=K?h.yaw:c.yaw;Pe.set(-Math.sin(ae),0,-Math.cos(ae)),be(c.pos.x,c.pos.z,Pe.x,Pe.z)}if(Q+=Z,te++,Q>.5){ye=Math.round(te/Q),Q=0,te=0;let ae=t.stats();ke.textContent=window.__hudFull?`${ye} fps \xB7 ${ae.calls} calls \xB7 ${(ae.tris/1e3).toFixed(0)}k tris \xB7 dpr ${Math.min(window.devicePixelRatio||1,1.5).toFixed(2)}`:`${ye} fps`}}),t.start(),window.__midan={engine:t,car:c,city:a,cityMs:o,traffic:x,peds:g,get signals(){return p},get taxi(){return A},get player(){return h},get onFoot(){return f},toggleFoot:()=>n.events.push("exit"),testMode:s,applyTime:Ge,setTime:Z=>(Se=Z,Ge(Z)),wheels:c.parts.wheels.length,counts:a.counts},A?setTimeout(()=>v.classList.add("fade"),6e3):(v.textContent="\u0645\u062F\u064A\u0646\u0629 \u0645\u0641\u062A\u0648\u062D\u0629 \u2014 \u0627\u062A\u0641\u0633\u062D \u0628\u0631\u0627\u062D\u062A\u0643",setTimeout(()=>v.classList.add("fade"),3500))}Vy().catch(Gy);})();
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
