(()=>{var lu=0,nl=1,hu=2;var il=1,ra=2,si=3,Rn=0,sn=1,bt=2,ri=0,ji=1,Oi=2,sl=3,rl=4,uu=5,Di=100,du=101,fu=102,pu=103,mu=104,xu=200,gu=201,_u=202,yu=203,Ho=204,zo=205,vu=206,Mu=207,bu=208,Su=209,Eu=210,Tu=211,wu=212,Au=213,Ru=214,oa=0,aa=1,ca=2,Qi=3,la=4,ha=5,ua=6,da=7,fa=0,Cu=1,Iu=2,Mi=0,Pu=1,Lu=2,Du=3,pa=4,Nu=5,Uu=6,Fu=7,Zc="attached",Bu="detached",ol=300,fs=301,ps=302,ma=303,xa=304,Jr=306,$t=1e3,Nn=1001,zs=1002,en=1003,ga=1004;var ms=1005;var tn=1006,er=1007;var qn=1008;var Yn=1009,al=1010,cl=1011,tr=1012,_a=1013,Hi=1014,Un=1015,xs=1016,ya=1017,va=1018,nr=1020,ll=35902,hl=35899,ul=1021,dl=1022,In=1023,ks=1026,ir=1027,Ma=1028,ba=1029,Sa=1030,Ea=1031;var Ta=1033,jr=33776,Qr=33777,eo=33778,to=33779,wa=35840,Aa=35841,Ra=35842,Ca=35843,Ia=36196,Pa=37492,La=37496,Da=37808,Na=37809,Ua=37810,Fa=37811,Ba=37812,Oa=37813,Ha=37814,za=37815,ka=37816,Ga=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ka=36495,$a=36283,Ja=36284,ja=36285,Qa=36286,Ou=2200,Hu=2201,zu=2202,es=2300,ts=2301,Oo=2302,$i=2400,Ji=2401,wr=2402,ec=2500,ku=2501,fl=0,no=1,sr=2,Gu=3200,Vu=3201;var tc=0,Wu=1,bi="",Ze="srgb",nn="srgb-linear",Ar="linear",Et="srgb";var Ki=7680;var Kc=519,Xu=512,qu=513,Yu=514,pl=515,Zu=516,Ku=517,$u=518,Ju=519,ko=35044;var ml="300 es",Wn=2e3,Rr=2001;function xl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ju(){let s=Gs("canvas");return s.style.display="block",s}var Ah={},Vs=null;function Cr(...s){let e="THREE."+s.shift();Vs?Vs("log",e,...s):console.log(e,...s)}function Xe(...s){let e="THREE."+s.shift();Vs?Vs("warn",e,...s):console.warn(e,...s)}function ot(...s){let e="THREE."+s.shift();Vs?Vs("error",e,...s):console.error(e,...s)}function Ws(...s){let e=s.join(" ");e in Ah||(Ah[e]=!0,Xe(...s))}function Qu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=1234567,Er=Math.PI/180,ns=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function gl(s,e){return(s%e+e)%e}function np(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ip(s,e,t){return s!==e?(t-s)/(e-s):0}function Tr(s,e,t){return(1-t)*s+t*e}function sp(s,e,t,n){return Tr(s,e,1-Math.exp(-t*n))}function rp(s,e=1){return e-Math.abs(gl(s,e*2)-e)}function op(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ap(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function cp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function lp(s,e){return s+Math.random()*(e-s)}function hp(s){return s*(.5-Math.random())}function up(s){s!==void 0&&(Rh=s);let e=Rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dp(s){return s*Er}function fp(s){return s*ns}function pp(s){return(s&s-1)===0&&s!==0}function mp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function xp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*x,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*x,a*c);break;case"ZYZ":s.set(l*x,l*p,a*u,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function St(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var io={DEG2RAD:Er,RAD2DEG:ns,generateUUID:Xn,clamp:at,euclideanModulo:gl,mapLinear:np,inverseLerp:ip,lerp:Tr,damp:sp,pingpong:rp,smoothstep:op,smootherstep:ap,randInt:cp,randFloat:lp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:xp,setQuaternionFromProperEuler:gp,normalize:St,denormalize:Vn},st=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(h!==g||l!==f||c!==p||u!==x){let m=l*f+c*p+u*x+h*g;m<0&&(f=-f,p=-p,x=-x,g=-g,m=-m);let d=1-a;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);d=Math.sin(d*M)/v,a=Math.sin(a*M)/v,l=l*d+f*a,c=c*d+p*a,u=u*d+x*a,h=h*d+g*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+x*a,h=h*d+g*a;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*p-c*f,e[t+1]=l*x+u*f+c*h-a*p,e[t+2]=c*x+u*p+a*f-l*h,e[t+3]=u*x-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"YZX":this._x=f*u*h+c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h-f*p*x;break;case"XZY":this._x=f*u*h-c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h+f*p*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new N,Ch=new ut,it=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],x=n[8],g=i[0],m=i[3],d=i[6],M=i[1],v=i[4],b=i[7],E=i[2],S=i[5],A=i[8];return r[0]=o*g+a*M+l*E,r[3]=o*m+a*v+l*S,r[6]=o*d+a*b+l*A,r[1]=c*g+u*M+h*E,r[4]=c*m+u*v+h*S,r[7]=c*d+u*b+h*A,r[2]=f*g+p*M+x*E,r[5]=f*m+p*v+x*S,r[8]=f*d+p*b+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,x=t*h+n*f+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new it,Ih=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),s}var ht=_p();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ts,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Gs("canvas")),Ts.width=e.width,Ts.height=e.height;let i=Ts.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,Xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sc(i[o].image)):r.push(Sc(i[o]))}else r=Sc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Go.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var vp=0,Ec=new N,Xt=class s extends Jn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Nn,i=Nn,r=tn,o=qn,a=In,l=Yn,c=s.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Xn(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=ol;Xt.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,E=(d+1)/2,S=(u+f)/4,A=(h+g)/4,R=(x+m)/4;return v>b&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=A/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=S/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=R/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Xt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),mo.subVectors(this.max,xr),ws.subVectors(e.a,xr),As.subVectors(e.b,xr),Rs.subVectors(e.c,xr),wi.subVectors(As,ws),Ai.subVectors(Rs,As),Xi.subVectors(ws,Rs);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!Tc(t,ws,As,Rs,mo)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,ws,As,Rs,mo))?!1:(xo.crossVectors(wi,Ai),t=[xo.x,xo.y,xo.z],Tc(t,ws,As,Rs,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new N,new N,new N,new N,new N,new N,new N,new N],zn=new N,po=new Tt,ws=new N,As=new N,Rs=new N,wi=new N,Ai=new N,Xi=new N,xr=new N,mo=new N,xo=new N,qi=new N;function Tc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){qi.fromArray(s,r);let a=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Mp=new Tt,gr=new N,wc=new N,_n=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(wc)),this.expandByPoint(gr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new N,Ac=new N,go=new N,Ri=new N,Rc=new N,_o=new N,Cc=new N,is=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ac.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=Ri.dot(this.direction),l=-Ri.dot(go),c=Ri.lengthSq(),u=Math.abs(1-o*o),h,f,p,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ac).addScaledVector(go,f),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){Rc.subVectors(t,e),_o.subVectors(n,e),Cc.crossVectors(Rc,_o);let o=this.direction.dot(Cc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);let l=a*this.direction.dot(_o.crossVectors(Ri,_o));if(l<0)return null;let c=a*this.direction.dot(Rc.cross(Ri));if(c<0||l+c>o)return null;let u=-a*Ri.dot(Cc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,p,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,p,x,g,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,x=c*u,g=c*h;t[0]=f+g*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,x=c*u,g=c*h;t[0]=f-g*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Sp)}lookAt(e,t,n){let i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ci.crossVectors(n,wn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ci.crossVectors(n,wn)),Ci.normalize(),yo.crossVectors(wn,Ci),i[0]=Ci.x,i[4]=yo.x,i[8]=wn.x,i[1]=Ci.y,i[5]=yo.y,i[9]=wn.y,i[2]=Ci.z,i[6]=yo.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],M=n[3],v=n[7],b=n[11],E=n[15],S=i[0],A=i[4],R=i[8],y=i[12],_=i[1],w=i[5],I=i[9],L=i[13],D=i[2],B=i[6],F=i[10],z=i[14],G=i[3],k=i[7],H=i[11],$=i[15];return r[0]=o*S+a*_+l*D+c*G,r[4]=o*A+a*w+l*B+c*k,r[8]=o*R+a*I+l*F+c*H,r[12]=o*y+a*L+l*z+c*$,r[1]=u*S+h*_+f*D+p*G,r[5]=u*A+h*w+f*B+p*k,r[9]=u*R+h*I+f*F+p*H,r[13]=u*y+h*L+f*z+p*$,r[2]=x*S+g*_+m*D+d*G,r[6]=x*A+g*w+m*B+d*k,r[10]=x*R+g*I+m*F+d*H,r[14]=x*y+g*L+m*z+d*$,r[3]=M*S+v*_+b*D+E*G,r[7]=M*A+v*w+b*B+E*k,r[11]=M*R+v*I+b*F+E*H,r[15]=M*y+v*L+b*z+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+g*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+d*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],M=h*m*c-g*f*c+g*l*p-a*m*p-h*l*d+a*f*d,v=x*f*c-u*m*c-x*l*p+o*m*p+u*l*d-o*f*d,b=u*g*c-x*h*c+x*a*p-o*g*p-u*a*d+o*h*d,E=x*h*l-u*g*l-x*a*f+o*g*f+u*a*m-o*h*m,S=t*M+n*v+i*b+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=M*A,e[1]=(g*f*r-h*m*r-g*i*p+n*m*p+h*i*d-n*f*d)*A,e[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*d+n*l*d)*A,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*A,e[4]=v*A,e[5]=(u*m*r-x*f*r+x*i*p-t*m*p-u*i*d+t*f*d)*A,e[6]=(x*l*r-o*m*r-x*i*c+t*m*c+o*i*d-t*l*d)*A,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*p+t*l*p)*A,e[8]=b*A,e[9]=(x*h*r-u*g*r-x*n*p+t*g*p+u*n*d-t*h*d)*A,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*d+t*a*d)*A,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*A,e[12]=E*A,e[13]=(u*g*i-x*h*i+x*n*f-t*g*f-u*n*m+t*h*m)*A,e[14]=(x*a*i-o*g*i-x*n*l+t*g*l+o*n*m-t*a*m)*A,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,x=r*h,g=o*u,m=o*h,d=a*h,M=l*c,v=l*u,b=l*h,E=n.x,S=n.y,A=n.z;return i[0]=(1-(g+d))*E,i[1]=(p+b)*E,i[2]=(x-v)*E,i[3]=0,i[4]=(p-b)*S,i[5]=(1-(f+d))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(x+v)*A,i[9]=(m-M)*A,i[10]=(1-(f+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Cs.set(i[0],i[1],i[2]).length(),o=Cs.set(i[4],i[5],i[6]).length(),a=Cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let c=1/r,u=1/o,h=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Wn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===Wn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Rr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Wn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===Wn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Rr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cs=new N,kn=new Oe,bp=new N(0,0,0),Sp=new N(1,1,1),Ci=new N,yo=new N,wn=new N,Lh=new Oe,Dh=new ut,Pt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pt.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ep=0,Nh=new N,Is=new ut,ui=new Oe,vo=new N,_r=new N,Tp=new N,wp=new ut,Uh=new N(1,0,0),Fh=new N(0,1,0),Bh=new N(0,0,1),Oh={type:"added"},Ap={type:"removed"},Ps={type:"childadded",child:null},Ic={type:"childremoved",child:null},Ct=class s extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Pt,n=new ut,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new it}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(_r,vo,this.up):ui.lookAt(vo,_r,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(ui),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ct.DEFAULT_UP=new N(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new N,di=new N,Pc=new N,fi=new N,Ls=new N,Ds=new N,Hh=new N,Lc=new N,Dc=new N,Nc=new N,Uc=new gt,Fc=new gt,Bc=new gt,Li=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),di.subVectors(n,t),Pc.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(di),l=Gn.dot(Pc),c=di.dot(di),u=di.dot(Pc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Uc.setScalar(0),Fc.setScalar(0),Bc.setScalar(0),Uc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),di.subVectors(e,t),Gn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ls.subVectors(i,n),Ds.subVectors(r,n),Lc.subVectors(e,n);let l=Ls.dot(Lc),c=Ds.dot(Lc);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,i);let u=Ls.dot(Dc),h=Ds.dot(Dc);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ls,o);Nc.subVectors(e,r);let p=Ls.dot(Nc),x=Ds.dot(Nc);if(x>=0&&p<=x)return t.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Ds,a);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return Hh.subVectors(r,i),a=(h-u)/(h-u+(p-x)),t.copy(i).addScaledVector(Hh,a);let d=1/(m+g+f);return o=g*d,a=f*d,t.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Oc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=gl(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Oc(o,r,e+1/3),this.g=Oc(o,r,e),this.b=Oc(o,r,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){let n=ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return ht.workingToColorSpace(on.copy(this),e),Math.round(at(on.r*255,0,255))*65536+Math.round(at(on.g*255,0,255))*256+Math.round(at(on.b*255,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(on.copy(this),t);let n=on.r,i=on.g,r=on.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ze){ht.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,i=on.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Mo);let n=Tr(Ii.h,Mo.h,t),i=Tr(Ii.s,Mo.s,t),r=Tr(Ii.l,Mo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new pe;pe.NAMES=ed;var Rp=0,dn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=ji,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=zo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new N,bo=new st,Cp=0,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ko,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ko&&(e.usage=this.usage),e}};var Lr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ip=0,Dn=new Oe,Hc=new Ct,Ns=new N,An=new Tt,yr=new Tt,Kt=new N,Ut=class s extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xl(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(An.min,yr.min),An.expandByPoint(Kt),Kt.addVectors(An.max,yr.max),An.expandByPoint(Kt)):(An.expandByPoint(yr.min),An.expandByPoint(yr.max))}An.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(e,c),Kt.add(Ns)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let c=new N,u=new N,h=new N,f=new st,p=new st,x=new st,g=new N,m=new N;function d(R,y,_){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,_),u.sub(c),h.sub(c),p.sub(f),x.sub(f);let w=1/(p.x*x.y-x.x*p.y);isFinite(w)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(w),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(w),a[R].add(g),a[y].add(g),a[_].add(g),l[R].add(m),l[y].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,y=M.length;R<y;++R){let _=M[R],w=_.start,I=_.count;for(let L=w,D=w+I;L<D;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new N,b=new N,E=new N,S=new N;function A(R){E.fromBufferAttribute(i,R),S.copy(E);let y=a[R];v.copy(y),v.sub(E.multiplyScalar(E.dot(y))).normalize(),b.crossVectors(S,y);let w=b.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,w)}for(let R=0,y=M.length;R<y;++R){let _=M[R],w=_.start,I=_.count;for(let L=w,D=w+I;L<D;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let d=0;d<u;d++)f[x++]=c[p++]}return new vt(f,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new Oe,Yi=new is,So=new _n,kh=new N,Eo=new N,To=new N,wo=new N,zc=new N,Ao=new N,Gh=new N,Ro=new N,le=class extends Ct{constructor(e=new Ut,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(zc.fromBufferAttribute(h,e),o?Ao.addScaledVector(zc,u):Ao.addScaledVector(zc.sub(t),u))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(So.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(So,kh)===null||Yi.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,E=v;b<E;b+=3){let S=a.getX(b),A=a.getX(b+1),R=a.getX(b+2);i=Co(this,d,e,n,c,u,h,S,A,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let M=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);i=Co(this,o,e,n,c,u,h,M,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,E=v;b<E;b+=3){let S=b,A=b+1,R=b+2;i=Co(this,d,e,n,c,u,h,S,A,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let M=m,v=m+1,b=m+2;i=Co(this,o,e,n,c,u,h,M,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Pp(s,e,t,n,i,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Rn,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:s}}function Co(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Eo),s.getVertexPosition(l,To),s.getVertexPosition(c,wo);let u=Pp(s,e,t,n,Eo,To,wo,Gh);if(u){let h=new N;Li.getBarycoord(Gh,Eo,To,wo,h),i&&(u.uv=Li.getInterpolatedAttribute(i,a,l,c,h,new st)),r&&(u.uv1=Li.getInterpolatedAttribute(r,a,l,c,h,new st)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Li.getNormal(Eo,To,wo,f.normal),u.face=f,u.barycoord=h}return u}var oe=class s extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function x(g,m,d,M,v,b,E,S,A,R,y){let _=b/A,w=E/R,I=b/2,L=E/2,D=S/2,B=A+1,F=R+1,z=0,G=0,k=new N;for(let H=0;H<F;H++){let $=H*w-L;for(let ae=0;ae<B;ae++){let ve=ae*_-I;k[g]=ve*M,k[m]=$*v,k[d]=D,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[d]=S>0?1:-1,u.push(k.x,k.y,k.z),h.push(ae/A),h.push(1-H/R),z+=1}}for(let H=0;H<R;H++)for(let $=0;$<A;$++){let ae=f+$+B*H,ve=f+$+B*(H+1),Ae=f+($+1)+B*(H+1),Ie=f+($+1)+B*H;l.push(ae,ve,Ie),l.push(ve,Ae,Ie),G+=6}a.addGroup(p,G,y),p+=G,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){let e={};for(let t=0;t<s.length;t++){let n=gs(s[t]);for(let i in n)e[i]=n[i]}return e}function Lp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _l(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var td={clone:gs,merge:cn},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new N,Vh=new st,Wh=new st,Vt=class extends Nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Wh),t.subVectors(Wh,Vh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Fs=1,Xo=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Us,Fs,e,t);i.layers=this.layers,this.add(i);let r=new Vt(Us,Fs,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Us,Fs,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Us,Fs,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Us,Fs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ur=class extends Xt{constructor(e=[],t=fs,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qo=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oe(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ri});r.uniforms.tEquirect.value=t;let o=new le(i,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=tn),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},qe=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ko,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new N,Zs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Xh=new N,qh=new gt,Yh=new gt,Fp=new N,Zh=new Oe,Io=new N,kc=new _n,Kh=new Oe,Gc=new is,Or=class extends le{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(i),e.ray.intersectsSphere(kc)!==!1&&(Kh.copy(i).invert(),Gc.copy(e.ray).applyMatrix4(Kh),!(this.boundingBox!==null&&Gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qh.fromBufferAttribute(i.attributes.skinIndex,e),Yh.fromBufferAttribute(i.attributes.skinWeight,e),Xh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Yh.getComponent(r);if(o!==0){let a=qh.getComponent(r);Zh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fp.copy(Xh).applyMatrix4(Zh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ks=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},$s=class extends Xt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=en,u=en,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$h=new Oe,Bp=new Oe,Hr=class s{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Bp;$h.multiplyMatrices(a,t[r]),$h.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $s(t,e,e,In,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Xe("Skeleton: No bone found with UUID:",r),o=new Ks),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ni=class extends vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new Oe,Jh=new Oe,Po=[],jh=new Tt,Op=new Oe,vr=new le,Mr=new _n,_t=class extends le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Op)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),jh.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Mr.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bs),Jh.multiplyMatrices(n,Bs),vr.matrixWorld=Jh,vr.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){let l=Po[o];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(i*this.count),i,this.count,Ma,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vc=new N,Hp=new N,zp=new it,Kn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vc.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new _n,kp=new st(.5,.5),Lo=new N,Js=class{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],g=r[9],m=r[10],d=r[11],M=r[12],v=r[13],b=r[14],E=r[15];if(i[0].setComponents(c-o,p-u,d-x,E-M).normalize(),i[1].setComponents(c+o,p+u,d+x,E+M).normalize(),i[2].setComponents(c+a,p+h,d+g,E+v).normalize(),i[3].setComponents(c-a,p-h,d-g,E-v).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,p-f,d-m,E-b).normalize();else if(i[4].setComponents(c-l,p-f,d-m,E-b).normalize(),t===Wn)i[5].setComponents(c+l,p+f,d+m,E+b).normalize();else if(t===Rr)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=kp.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lo.x=i.normal.x>0?e.max.x:e.min.x,Lo.y=i.normal.y>0?e.max.y:e.min.y,Lo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ui=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new N,Zo=new N,Qh=new Oe,br=new is,Do=new _n,Wc=new N,eu=new N,ss=class extends Ct{constructor(e=new Ut,t=new Ui){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yo.fromBufferAttribute(t,i-1),Zo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yo.distanceTo(Zo);e.setAttribute("lineDistance",new Mt(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Qh.copy(i).invert(),br.copy(e.ray).applyMatrix4(Qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=c){let d=u.getX(g),M=u.getX(g+1),v=No(this,e,br,l,d,M,g);v&&t.push(v)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(p),d=No(this,e,br,l,g,m,x-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=c){let d=No(this,e,br,l,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=No(this,e,br,l,x-1,p,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function No(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Yo.fromBufferAttribute(a,i),Zo.fromBufferAttribute(a,r),t.distanceSqToSegment(Yo,Zo,Wc,eu)>n)return;Wc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:eu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var tu=new N,nu=new N,rs=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)tu.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tu.distanceTo(nu);e.setAttribute("lineDistance",new Mt(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},js=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new Oe,$c=new is,Uo=new _n,Fo=new N,kr=class extends Ct{constructor(e=new Ut,t=new js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;iu.copy(i).invert(),$c.copy(e.ray).applyMatrix4(iu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,g=p;x<g;x++){let m=c.getX(x);Fo.fromBufferAttribute(h,m),su(Fo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p;x<g;x++)Fo.fromBufferAttribute(h,x),su(Fo,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function su(s,e,t,n,i,r,o){let a=$c.distanceSqToPoint(s);if(a<t){let l=new N;$c.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mt=class extends Xt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gr=class extends Xt{constructor(e,t,n=Hi,i,r,o,a=en,l=en,c,u=ks,h=1){if(u!==ks&&u!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qn=class s extends Ut{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,x=n*2+r,g=i+1,m=new N,d=new N;for(let M=0;M<=x;M++){let v=0,b=0,E=0,S=0;if(M<=n){let y=M/n,_=y*Math.PI/2;b=-u-e*Math.cos(_),E=e*Math.sin(_),S=-e*Math.cos(_),v=y*h}else if(M<=n+r){let y=(M-n)/r;b=-u+y*t,E=e,S=0,v=h+y*f}else{let y=(M-n-r)/n,_=y*Math.PI/2;b=u+e*Math.sin(_),E=e*Math.cos(_),S=e*Math.sin(_),v=h+f+y*h}let A=Math.max(0,Math.min(1,v/p)),R=0;M===0?R=.5/i:M===x&&(R=-.5/i);for(let y=0;y<=i;y++){let _=y/i,w=_*Math.PI*2,I=Math.sin(w),L=Math.cos(w);d.x=-E*L,d.y=b,d.z=E*I,a.push(d.x,d.y,d.z),m.set(-E*L,S,E*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(_+R,A)}if(M>0){let y=(M-1)*g;for(let _=0;_<i;_++){let w=y+_,I=y+_+1,L=M*g+_,D=M*g+_+1;o.push(w,I,L),o.push(I,D,L)}}}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},os=class s extends Ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,u=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class s extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],x=0,g=[],m=n/2,d=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function M(){let b=new N,E=new N,S=0,A=(t-e)/n;for(let R=0;R<=r;R++){let y=[],_=R/r,w=_*(t-e)+e;for(let I=0;I<=i;I++){let L=I/i,D=L*l+a,B=Math.sin(D),F=Math.cos(D);E.x=w*B,E.y=-_*n+m,E.z=w*F,h.push(E.x,E.y,E.z),b.set(B,A,F).normalize(),f.push(b.x,b.y,b.z),p.push(L,1-_),y.push(x++)}g.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){let _=g[y][R],w=g[y+1][R],I=g[y+1][R+1],L=g[y][R+1];(e>0||y!==0)&&(u.push(_,w,L),S+=3),(t>0||y!==r-1)&&(u.push(w,I,L),S+=3)}c.addGroup(d,S,0),d+=S}function v(b){let E=x,S=new st,A=new N,R=0,y=b===!0?e:t,_=b===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),x++;let w=x;for(let I=0;I<=i;I++){let D=I/i*l+a,B=Math.cos(D),F=Math.sin(D);A.x=y*F,A.y=m*_,A.z=y*B,h.push(A.x,A.y,A.z),f.push(0,_,0),S.x=B*.5+.5,S.y=F*.5*_+.5,p.push(S.x,S.y),x++}for(let I=0;I<i;I++){let L=E+I,D=w+I;b===!0?u.push(D,D+1,L):u.push(D+1,D,L),R+=3}c.addGroup(d,R,b===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class s extends nt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $e=class s extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],x=[],g=[],m=[];for(let d=0;d<u;d++){let M=d*f-o;for(let v=0;v<c;v++){let b=v*h-r;x.push(b,-M,0),g.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let v=M+c*d,b=M+c*(d+1),E=M+1+c*(d+1),S=M+1+c*d;p.push(v,b,S),p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var kt=class s extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){let M=[],v=d/n,b=0;d===0&&o===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(i+S*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+S*r)*Math.sin(o+v*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(S+b,1-v),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let v=u[d][M+1],b=u[d][M],E=u[d+1][M],S=u[d+1][M+1];(d!==0||o>0)&&p.push(v,b,S),(d!==n-1||l<Math.PI)&&p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class s extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new N,h=new N,f=new N;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){let g=x/i*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){let g=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,d=(i+1)*(p-1)+x,M=(i+1)*p+x;o.push(g,m,M),o.push(m,d,M)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var he=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends he{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},as=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ko=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Gp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Vp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ru(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function nd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jo=class extends gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ji:r=e,a=2*t-n;break;case wr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ji:o=e,l=2*n-t;break;case wr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,d=-f*m+2*f*g-f*x,M=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,v=(-1-p)*m+(1.5+p)*g+.5*x,b=p*m-p*g;for(let E=0;E!==a;++E)r[E]=d*o[u+E]+M*o[c+E]+v*o[l+E]+b*o[h+E];return r}},Wr=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},jo=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Gp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let x=0;x!==n;++x){let g=t[h+x];if(g!==t[f+x]||g!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ts;var _i=class extends vn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=es;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="color";var ei=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="number";var Qo=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ut.slerpFlat(r,0,o,c-a,o,c,l);return r}},ti=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends vn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=es;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="vector";var cs=class{constructor(e="",t=-1,n=[],i=ec){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Vp(l);l=ru(l,1,u),c=ru(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ei(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Xe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return ot("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,x,g){if(p.length!==0){let m=[],d=[];nd(p,m,d,x),m.length!==0&&g.push(new h(f,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let g=0;g<f[x].morphTargets.length;g++)p[f[x].morphTargets[g]]=-1;for(let g in p){let m=[],d=[];for(let M=0;M!==f[x].morphTargets.length;++M){let v=f[x];m.push(v.time),d.push(v.morphTarget===g?1:0)}i.push(new ei(".morphTargetInfluence["+g+"]",m,d))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(ni,p+".position",f,"pos",i),n(ti,p+".quaternion",f,"rot",i),n(ni,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return Xr;case"quaternion":return ti;case"bool":case"boolean":return _i;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Xp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wp(s.type);if(s.times===void 0){let t=[],n=[];nd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $n={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ea=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new ea,ii=class{constructor(e){this.manager=e!==void 0?e:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Jc=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$n.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:i});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=pi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,g=0,m=new ReadableStream({start(d){M();function M(){h.read().then(({done:v,value:b})=>{if(v)d.close();else{g+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:p});for(let S=0,A=u.length;S<A;S++){let R=u[S];R.onProgress&&R.onProgress(E)}d.enqueue(b),M()}},v=>{d.error(v)})}}});return new Response(m)}else throw new Jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{$n.add(`file:${e}`,c);let u=pi[e];delete pi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=pi[e];if(u===void 0)throw this.manager.itemError(e),c;delete pi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Os=new WeakMap,ta=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$n.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Os.get(o);h===void 0&&(h=[],Os.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Gs("img");function l(){u(),t&&t(this);let h=Os.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),$n.remove(`image:${e}`);let f=Os.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(h)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ls=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new Xt,o=new ta(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},hs=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qr=class extends hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xc=new Oe,ou=new N,au=new N,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jc=class extends Yr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},us=class extends hs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cu=new Oe,Sr=new N,qc=new N,Qc=class extends Yr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),qc.copy(n.position),qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qc),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,n.coordinateSystem,n.reversedDepth)}},Cn=class extends hs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ds=class extends Nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},el=class extends Yr{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new el}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yc=new WeakMap,Zr=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$n.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Yc.has(o)===!0)i&&i(Yc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $n.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Yc.set(l,c),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Kr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var ia=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){ut.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;ut.multiplyQuaternionsFlat(e,o,e,t,e,n),ut.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},yl="\\[\\]\\.:\\/",qp=new RegExp("["+yl+"]","g"),vl="[^"+yl+"]",Yp="[^"+yl.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",vl),Kp=/(WCOD+)?/.source.replace("WCOD",Yp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),jp=new RegExp("^"+Zp+Kp+$p+Jp+"$"),Qp=["material","materials","bones","map"],tl=class{constructor(e,t,n){let i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){let t=jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=tl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:$i,endingEnd:$i};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Hu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ku:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ec:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===zu;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ou){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ji,i.endingEnd=Ji):(e?i.endingStart=this.zeroSlopeAtStart?Ji:$i:i.endingStart=wr,t?i.endingEnd=this.zeroSlopeAtEnd?Ji:$i:i.endingEnd=wr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},e0=new Float32Array(1),$r=class extends Jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],p=f.name,x=u[p];if(x!==void 0)++x.referenceCount,o[h]=x;else{if(x=o[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,p));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;x=new ia(Rt.create(n,p,g),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,p),o[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Wr(new Float32Array(2),new Float32Array(2),1,e0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?cs.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ec),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new sa(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?cs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function Ml(s,e,t,n){let i=t0(n);switch(t){case ul:return s*e;case Ma:return s*e/i.components*i.byteLength;case ba:return s*e/i.components*i.byteLength;case Sa:return s*e*2/i.components*i.byteLength;case Ea:return s*e*2/i.components*i.byteLength;case dl:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case Ta:return s*e*4/i.components*i.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(s,16)*Math.max(e,8)/4;case wa:case Ra:return Math.max(s,8)*Math.max(e,8)/2;case Ia:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ka:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $a:case Ja:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ja:case Qa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t0(s){switch(s){case Yn:case al:return{byteLength:1,components:1};case tr:case cl:case xs:return{byteLength:2,components:1};case ya:case va:return{byteLength:2,components:4};case Hi:case _a:case Un:return{byteLength:4,components:1};case ll:case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function wd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function i0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<h.length;p++){let x=h[f],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:c0,alphatest_pars_fragment:l0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:d0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:x0,iridescence_fragment:g0,bumpmap_pars_fragment:_0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:b0,color_fragment:S0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:w0,common:A0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:I0,displacementmap_vertex:P0,emissivemap_fragment:L0,emissivemap_pars_fragment:D0,colorspace_fragment:N0,colorspace_pars_fragment:U0,envmap_fragment:F0,envmap_common_pars_fragment:B0,envmap_pars_fragment:O0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:$0,envmap_vertex:z0,fog_vertex:k0,fog_pars_vertex:G0,fog_fragment:V0,fog_pars_fragment:W0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:K0,lights_toon_fragment:J0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:lm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:xm,morphcolor_vertex:gm,morphnormal_vertex:_m,morphtarget_pars_vertex:ym,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Im,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Um,dithering_pars_fragment:Fm,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Km,tonemapping_pars_fragment:$m,transmission_fragment:Jm,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:ex,uv_vertex:tx,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ox,cube_vert:ax,cube_frag:cx,depth_vert:lx,depth_frag:hx,distanceRGBA_vert:ux,distanceRGBA_frag:dx,equirect_vert:fx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:xx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:yx,meshlambert_frag:vx,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:Sx,meshnormal_frag:Ex,meshphong_vert:Tx,meshphong_frag:wx,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Ix,points_vert:Px,points_frag:Lx,shadow_vert:Dx,shadow_frag:Nx,sprite_vert:Ux,sprite_frag:Fx},Ce={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},oi={basic:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:cn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:cn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:cn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:cn([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:cn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:cn([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:cn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:cn([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:cn([Ce.common,Ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:cn([Ce.lights,Ce.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};oi.physical={uniforms:cn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var nc={r:0,b:0,g:0},_s=new Pt,Bx=new Oe;function Ox(s,e,t,n,i,r,o){let a=new pe(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function x(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function g(v){let b=!1,E=x(v);E===null?d(a,l):E&&E.isColor&&(d(E,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,b){let E=x(b);E&&(E.isCubeTexture||E.mapping===Jr)?(u===void 0&&(u=new le(new oe(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:gs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),_s.copy(b.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(_s)),u.material.toneMapped=ht.getTransfer(E.colorSpace)!==Et,(h!==E||f!==E.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new le(new $e(2,2),new an({name:"BackgroundMaterial",uniforms:gs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ht.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,b){v.getRGB(nc,_l(s)),n.buffers.color.setClear(nc.r,nc.g,nc.b,b,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:g,addToRenderList:m,dispose:M}}function Hx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(_,w,I,L,D){let B=!1,F=h(L,I,w);r!==F&&(r=F,c(r.object)),B=p(_,L,I,D),B&&x(_,L,I,D),D!==null&&e.update(D,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(_,w,I,L),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function u(_){return s.deleteVertexArray(_)}function h(_,w,I){let L=I.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let B=D[w.id];B===void 0&&(B={},D[w.id]=B);let F=B[L];return F===void 0&&(F=f(l()),B[L]=F),F}function f(_){let w=[],I=[],L=[];for(let D=0;D<t;D++)w[D]=0,I[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:L,object:_,attributes:{},index:null}}function p(_,w,I,L){let D=r.attributes,B=w.attributes,F=0,z=I.getAttributes();for(let G in z)if(z[G].location>=0){let H=D[G],$=B[G];if($===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function x(_,w,I,L){let D={},B=w.attributes,F=0,z=I.getAttributes();for(let G in z)if(z[G].location>=0){let H=B[G];H===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),D[G]=$,F++}r.attributes=D,r.attributesNum=F,r.index=L}function g(){let _=r.newAttributes;for(let w=0,I=_.length;w<I;w++)_[w]=0}function m(_){d(_,0)}function d(_,w){let I=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;I[_]=1,L[_]===0&&(s.enableVertexAttribArray(_),L[_]=1),D[_]!==w&&(s.vertexAttribDivisor(_,w),D[_]=w)}function M(){let _=r.newAttributes,w=r.enabledAttributes;for(let I=0,L=w.length;I<L;I++)w[I]!==_[I]&&(s.disableVertexAttribArray(I),w[I]=0)}function v(_,w,I,L,D,B,F){F===!0?s.vertexAttribIPointer(_,w,I,D,B):s.vertexAttribPointer(_,w,I,L,D,B)}function b(_,w,I,L){g();let D=L.attributes,B=I.getAttributes(),F=w.defaultAttributeValues;for(let z in B){let G=B[z];if(G.location>=0){let k=D[z];if(k===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let H=k.normalized,$=k.itemSize,ae=e.get(k);if(ae===void 0)continue;let ve=ae.buffer,Ae=ae.type,Ie=ae.bytesPerElement,Y=Ae===s.INT||Ae===s.UNSIGNED_INT||k.gpuType===_a;if(k.isInterleavedBufferAttribute){let te=k.data,ge=te.stride,Pe=k.offset;if(te.isInstancedInterleavedBuffer){for(let Ue=0;Ue<G.locationSize;Ue++)d(G.location+Ue,te.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)m(G.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let Ue=0;Ue<G.locationSize;Ue++)v(G.location+Ue,$/G.locationSize,Ae,H,ge*Ie,(Pe+$/G.locationSize*Ue)*Ie,Y)}else{if(k.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)d(G.location+te,k.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let te=0;te<G.locationSize;te++)v(G.location+te,$/G.locationSize,Ae,H,$*Ie,$/G.locationSize*te*Ie,Y)}}else if(F!==void 0){let H=F[z];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(G.location,H);break;case 3:s.vertexAttrib3fv(G.location,H);break;case 4:s.vertexAttrib4fv(G.location,H);break;default:s.vertexAttrib1fv(G.location,H)}}}}M()}function E(){R();for(let _ in n){let w=n[_];for(let I in w){let L=w[I];for(let D in L)u(L[D].object),delete L[D];delete w[I]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let I in w){let L=w[I];for(let D in L)u(L[D].object),delete L[D];delete w[I]}delete n[_.id]}function A(_){for(let w in n){let I=n[w];if(I[_.id]===void 0)continue;let L=I[_.id];for(let D in L)u(L[D].object),delete L[D];delete I[_.id]}}function R(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function zx(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*f[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==In&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!R)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:E,maxSamples:S}}function Gx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Kn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||x===null||x.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,v=M*4,b=d.clippingState||null;l.value=b,b=u(x,f,v,p);for(let E=0;E!==v;++E)b[E]=t[E];d.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=p+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,b=p;v!==g;++v,b+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Vx(s){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=fs:a===xa&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zi=4,sd=[.125,.215,.35,.446,.526,.582],vs=20,Wx=512,so=new ds,rd=new pe,bl=null,Sl=0,El=0,Tl=!1,Xx=new N,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Xx}=r;bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,Sl,El),this._renderer.xr.enabled=Tl,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:xs,format:In,colorSpace:nn,depthBuffer:!1},i=od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=qx(r)),this._blurMaterial=Zx(r,e,t)}return i}_compileMaterial(e){let t=new le(new Ut,e);this._renderer.compile(t,so)}_sceneToCubeUV(e,t,n,i,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(rd),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new le(new oe,new dt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,d=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(rd),d=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let E=this._cubeSize;rr(i,b*E,v>2?E:0,E,E),h.setRenderTarget(i),d&&h.render(g,l),h.render(e,l)}h.toneMapping=p,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;rr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,so)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let M=3*Math.max(this._cubeSize,16),v=4*this._cubeSize;this._ggxMaterial=Yx(this._lodMax,M,v)}let o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=.05+c*.95,p=h*f,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-zi?n-x+zi:0),d=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,rr(r,m,d,3*g,2*g),i.setRenderTarget(r),i.render(a,so),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,rr(e,m,d,3*g,2*g),i.setRenderTarget(e),i.render(a,so)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[i];h.material=c;let f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vs-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):vs;m>vs&&Xe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let d=[],M=0;for(let A=0;A<vs;++A){let R=A/g,y=Math.exp(-R*R/2);d.push(y),A===0?M+=y:A<m&&(M+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let b=this._sizeLods[i],E=3*b*(i>v-zi?i-v+zi:0),S=4*(this._cubeSize-b);rr(t,E,S,3*b,2*b),l.setRenderTarget(t),l.render(h,so)}};function qx(s){let e=[],t=[],n=[],i=s,r=s-zi+1+sd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-zi?l=sd[o-s+zi-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,g=3,m=2,d=1,M=new Float32Array(g*x*p),v=new Float32Array(m*x*p),b=new Float32Array(d*x*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,R=S>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(y,g*x*S),v.set(f,m*x*S);let _=[S,S,S,S,S,S];b.set(_,d*x*S)}let E=new Ut;E.setAttribute("position",new vt(M,g)),E.setAttribute("uv",new vt(v,m)),E.setAttribute("faceIndex",new vt(b,d)),n.push(new le(E,null)),i>zi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function od(s,e,t){let n=new jn(s,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Yx(s,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Zx(s,e,t){let n=new Float32Array(vs),i=new N(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ad(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function cd(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function Kx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ma||l===xa,u=l===fs||l===ps;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new sc(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new sc(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $x(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ws("WebGLRenderer: "+n+" extension not supported."),i}}}function Jx(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,x=h.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let v=0,b=M.length;v<b;v+=3){let E=M[v+0],S=M[v+1],A=M[v+2];f.push(E,S,S,A,A,E)}}else if(x!==void 0){let M=x.array;g=x.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let E=v+0,S=v+1,A=v+2;f.push(E,S,S,A,A,E)}}else return;let m=new(xl(f)?Dr:Lr)(f,1);m.version=g;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function jx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,x){x!==0&&(s.drawElementsInstanced(n,p,r,f*o,x),t.update(p,n,x))}function u(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function h(f,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,x);let d=0;for(let M=0;M<x;M++)d+=p[M]*g[M];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function eg(s,e,t){let n=new WeakMap,i=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let b=a.attributes.position.count*v,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*h),A=new Ir(S,b,E,h);A.type=Un,A.needsUpdate=!0;let R=v*4;for(let _=0;_<h;_++){let w=m[_],I=d[_],L=M[_],D=b*E*4*_;for(let B=0;B<w.count;B++){let F=B*R;p===!0&&(i.fromBufferAttribute(w,B),S[D+F+0]=i.x,S[D+F+1]=i.y,S[D+F+2]=i.z,S[D+F+3]=0),x===!0&&(i.fromBufferAttribute(I,B),S[D+F+4]=i.x,S[D+F+5]=i.y,S[D+F+6]=i.z,S[D+F+7]=0),g===!0&&(i.fromBufferAttribute(L,B),S[D+F+8]=i.x,S[D+F+9]=i.y,S[D+F+10]=i.z,S[D+F+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new st(b,E)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function tg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ad=new Xt,ld=new Gr(1,1),Rd=new Ir,Cd=new Wo,Id=new Ur,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function ar(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=hd[i];if(r===void 0&&(r=new Float32Array(i),hd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ac(s,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ng(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function og(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;pd.set(n),s.uniformMatrix2fv(this.addr,!1,pd),Yt(t,n)}}function ag(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;fd.set(n),s.uniformMatrix3fv(this.addr,!1,fd),Yt(t,n)}}function cg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;dd.set(n),s.uniformMatrix4fv(this.addr,!1,dd),Yt(t,n)}}function lg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function dg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function fg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function gg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ld.compareFunction=pl,r=ld):r=Ad,t.setTexture2D(e||r,i)}function _g(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cd,i)}function yg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Id,i)}function vg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rd,i)}function Mg(s){switch(s){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(s,e){s.uniform1fv(this.addr,e)}function Sg(s,e){let t=ar(e,this.size,2);s.uniform2fv(this.addr,t)}function Eg(s,e){let t=ar(e,this.size,3);s.uniform3fv(this.addr,t)}function Tg(s,e){let t=ar(e,this.size,4);s.uniform4fv(this.addr,t)}function wg(s,e){let t=ar(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ag(s,e){let t=ar(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rg(s,e){let t=ar(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cg(s,e){s.uniform1iv(this.addr,e)}function Ig(s,e){s.uniform2iv(this.addr,e)}function Pg(s,e){s.uniform3iv(this.addr,e)}function Lg(s,e){s.uniform4iv(this.addr,e)}function Dg(s,e){s.uniform1uiv(this.addr,e)}function Ng(s,e){s.uniform2uiv(this.addr,e)}function Ug(s,e){s.uniform3uiv(this.addr,e)}function Fg(s,e){s.uniform4uiv(this.addr,e)}function Bg(s,e,t){let n=this.cache,i=e.length,r=ac(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ad,r[o])}function Og(s,e,t){let n=this.cache,i=e.length,r=ac(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cd,r[o])}function Hg(s,e,t){let n=this.cache,i=e.length,r=ac(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Id,r[o])}function zg(s,e,t){let n=this.cache,i=e.length,r=ac(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function kg(s){switch(s){case 5126:return bg;case 35664:return Sg;case 35665:return Eg;case 35666:return Tg;case 35674:return wg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return zg}}var Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function md(s,e){s.seq.push(e),s.map[e.id]=e}function Gg(s,e,t){let n=s.name,i=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),o=wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){md(t,c===void 0?new Al(a,s,e):new Rl(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Cl(a),md(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Gg(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function xd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Vg=37297,Wg=0;function Xg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gd=new it;function qg(s){ht._getMatrix(gd,ht.workingColorSpace,s);let e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case Ar:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _d(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xg(s.getShaderSource(e),a)}else return r}function Yg(s,e){let t=qg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zg(s,e){let t;switch(e){case Pu:t="Linear";break;case Lu:t="Reinhard";break;case Du:t="Cineon";break;case pa:t="ACESFilmic";break;case Uu:t="AgX";break;case Fu:t="Neutral";break;case Nu:t="Custom";break;default:Xe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new N;function Kg(){ht.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Jg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ro(s){return s!==""}function yd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(s){return s.replace(Qg,t_)}var e_=new Map;function t_(s,e){let t=rt[e];if(t===void 0){let n=e_.get(e);if(n!==void 0)t=rt[n],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(n_,i_)}function i_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function s_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ra?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function r_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ps&&(e="ENVMAP_MODE_REFRACTION"),e}function a_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fa:e="ENVMAP_BLENDING_MULTIPLY";break;case Cu:e="ENVMAP_BLENDING_MIX";break;case Iu:e="ENVMAP_BLENDING_ADD";break}return e}function c_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=s_(t),c=r_(t),u=o_(t),h=a_(t),f=c_(t),p=$g(t),x=Jg(r),g=i.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ro).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ro).join(`
`),d.length>0&&(d+=`
`)):(m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),d=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Il(o),o=yd(o,t),o=vd(o,t),a=Il(a),a=yd(a,t),a=vd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+m+o,b=M+d+a,E=xd(i,i.VERTEX_SHADER,v),S=xd(i,i.FRAGMENT_SHADER,b);i.attachShader(g,E),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function A(w){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(E)||"",D=i.getShaderInfoLog(S)||"",B=I.trim(),F=L.trim(),z=D.trim(),G=!0,k=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,S);else{let H=_d(i,E,"vertex"),$=_d(i,S,"fragment");ot("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+H+`
`+$)}else B!==""?Xe("WebGLProgram: Program Info Log:",B):(F===""||z==="")&&(k=!1);k&&(w.diagnostics={runnable:G,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:d}})}i.deleteShader(E),i.deleteShader(S),R=new or(i,g),y=jg(i,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(g,Vg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var h_=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(s,e,t,n,i,r,o){let a=new Pr,l=new Pl,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,w,I,L){let D=I.fog,B=L.geometry,F=y.isMeshStandardMaterial?I.environment:null,z=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),G=z&&z.mapping===Jr?z.image.height:null,k=x[y.type];y.precision!==null&&(p=i.getMaxPrecision(y.precision),p!==y.precision&&Xe("WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let H=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=H!==void 0?H.length:0,ae=0;B.morphAttributes.position!==void 0&&(ae=1),B.morphAttributes.normal!==void 0&&(ae=2),B.morphAttributes.color!==void 0&&(ae=3);let ve,Ae,Ie,Y;if(k){let wt=oi[k];ve=wt.vertexShader,Ae=wt.fragmentShader}else ve=y.vertexShader,Ae=y.fragmentShader,l.update(y),Ie=l.getVertexShaderID(y),Y=l.getFragmentShaderID(y);let te=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,K=!!y.map,de=!!y.matcap,Ee=!!z,Me=!!y.aoMap,U=!!y.lightMap,Re=!!y.bumpMap,We=!!y.normalMap,Ve=!!y.displacementMap,we=!!y.emissiveMap,et=!!y.metalnessMap,me=!!y.roughnessMap,Te=y.anisotropy>0,P=y.clearcoat>0,T=y.dispersion>0,W=y.iridescence>0,ne=y.sheen>0,se=y.transmission>0,ee=Te&&!!y.anisotropyMap,Ne=P&&!!y.clearcoatMap,ye=P&&!!y.clearcoatNormalMap,ze=P&&!!y.clearcoatRoughnessMap,J=W&&!!y.iridescenceMap,Z=W&&!!y.iridescenceThicknessMap,q=ne&&!!y.sheenColorMap,ce=ne&&!!y.sheenRoughnessMap,ie=!!y.specularMap,ue=!!y.specularColorMap,Le=!!y.specularIntensityMap,O=se&&!!y.transmissionMap,_e=se&&!!y.thicknessMap,xe=!!y.gradientMap,be=!!y.alphaMap,fe=y.alphaTest>0,re=!!y.alphaHash,ke=!!y.extensions,tt=Mi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(tt=s.toneMapping);let Dt={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:ve,fragmentShader:Ae,defines:y.defines,customVertexShaderID:Ie,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:nn,alphaToCoverage:!!y.alphaToCoverage,map:K,matcap:de,envMap:Ee,envMapMode:Ee&&z.mapping,envMapCubeUVHeight:G,aoMap:Me,lightMap:U,bumpMap:Re,normalMap:We,displacementMap:f&&Ve,emissiveMap:we,normalMapObjectSpace:We&&y.normalMapType===Wu,normalMapTangentSpace:We&&y.normalMapType===tc,metalnessMap:et,roughnessMap:me,anisotropy:Te,anisotropyMap:ee,clearcoat:P,clearcoatMap:Ne,clearcoatNormalMap:ye,clearcoatRoughnessMap:ze,dispersion:T,iridescence:W,iridescenceMap:J,iridescenceThicknessMap:Z,sheen:ne,sheenColorMap:q,sheenRoughnessMap:ce,specularMap:ie,specularColorMap:ue,specularIntensityMap:Le,transmission:se,transmissionMap:O,thicknessMap:_e,gradientMap:xe,opaque:y.transparent===!1&&y.blending===ji&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:fe,alphaHash:re,combine:y.combine,mapUv:K&&g(y.map.channel),aoMapUv:Me&&g(y.aoMap.channel),lightMapUv:U&&g(y.lightMap.channel),bumpMapUv:Re&&g(y.bumpMap.channel),normalMapUv:We&&g(y.normalMap.channel),displacementMapUv:Ve&&g(y.displacementMap.channel),emissiveMapUv:we&&g(y.emissiveMap.channel),metalnessMapUv:et&&g(y.metalnessMap.channel),roughnessMapUv:me&&g(y.roughnessMap.channel),anisotropyMapUv:ee&&g(y.anisotropyMap.channel),clearcoatMapUv:Ne&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:q&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(y.sheenRoughnessMap.channel),specularMapUv:ie&&g(y.specularMap.channel),specularColorMapUv:ue&&g(y.specularColorMap.channel),specularIntensityMapUv:Le&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:_e&&g(y.thicknessMap.channel),alphaMapUv:be&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(We||Te),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(K||be),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ae,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,decodeVideoTexture:K&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bt,flipSided:y.side===sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ke&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&y.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function d(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)_.push(w),_.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(M(_,y),v(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function M(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function v(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let _=x[y.type],w;if(_){let I=oi[_];w=td.clone(I.uniforms)}else w=y.uniforms;return w}function E(y,_){let w;for(let I=0,L=u.length;I<L;I++){let D=u[I];if(D.cacheKey===_){w=D,++w.usedTimes;break}}return w===void 0&&(w=new l_(s,_,y,r),u.push(w)),w}function S(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:R}}function d_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function f_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ed(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,p,x,g,m){let d=s[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=g,d.group=m),e++,d}function a(h,f,p,x,g,m){let d=o(h,f,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(h,f,p,x,g,m){let d=o(h,f,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||f_),n.length>1&&n.sort(f||Sd),i.length>1&&i.sort(f||Sd)}function u(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function p_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ed,s.set(n,[o])):i>=r.length?(o=new Ed,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function m_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new pe};break;case"SpotLight":t={position:new N,direction:new N,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function x_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var g_=0;function __(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function y_(s){let e=new m_,t=x_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new Oe,o=new Oe;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,M=0,v=0,b=0,E=0,S=0,A=0;c.sort(__);for(let y=0,_=c.length;y<_;y++){let w=c[y],I=w.color,L=w.intensity,D=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=I.r*L,h+=I.g*L,f+=I.b*L;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],L);A++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,G=t.get(w);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=w.shadow.matrix,M++}n.directional[p]=F,p++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(I).multiplyScalar(L),F.distance=D,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[g]=F;let z=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,z.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[g]=z.matrix,w.castShadow){let G=t.get(w);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=B,b++}g++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(I).multiplyScalar(L),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=F,m++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let z=w.shadow,G=t.get(w);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=w.shadow.matrix,v++}n.point[x]=F,x++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(L),F.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[d]=F,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=E,R.numLightProbes=A,n.version=g_++)}function l(c,u){let h=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let v=c[d];if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Td(s){let e=new y_(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function v_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Td(s),e.set(i,[a])):r>=o.length?(a=new Td(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function S_(s,e,t){let n=new Js,i=new st,r=new st,o=new gt,a=new Ko({depthPacking:Vu}),l=new $o,c={},u=t.maxTextureSize,h={[Rn]:sn,[sn]:Rn,[bt]:bt},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:M_,fragmentShader:b_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let d=this.type;this.render=function(S,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ri),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==si&&this.type===si,D=d===si&&this.type!==si;for(let B=0,F=S.length;B<F;B++){let z=S[B],G=z.shadow;if(G===void 0){Xe("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let k=G.getFrameExtents();if(i.multiply(k),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/k.x),i.x=r.x*k.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/k.y),i.y=r.y*k.y,G.mapSize.y=r.y)),G.map===null||L===!0||D===!0){let $=this.type!==si?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new jn(i.x,i.y,$),G.map.texture.name=z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let H=G.getViewportCount();for(let $=0;$<H;$++){let ae=G.getViewport($);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),I.viewport(o),G.updateMatrices(z,$),n=G.getFrustum(),b(A,R,G.camera,z,this.type)}G.isPointLightShadow!==!0&&this.type===si&&M(G,R),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(y,_,w)};function M(S,A){let R=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,R,f,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,R,p,g,null)}function v(S,A,R,y){let _=null,w=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)_=w;else if(_=R.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=_.uuid,L=A.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let B=D[L];B===void 0&&(B=_.clone(),D[L]=B,A.addEventListener("dispose",E)),_=B}if(_.visible=A.visible,_.wireframe=A.wireframe,y===si?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=s.properties.get(_);I.light=R}return _}function b(S,A,R,y,_){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===si)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=e.update(S),D=S.material;if(Array.isArray(D)){let B=L.groups;for(let F=0,z=B.length;F<z;F++){let G=B[F],k=D[G.materialIndex];if(k&&k.visible){let H=v(S,k,y,_);S.onBeforeShadow(s,S,A,R,L,H,G),s.renderBufferDirect(R,null,L,H,S,G),S.onAfterShadow(s,S,A,R,L,H,G)}}}else if(D.visible){let B=v(S,D,y,_);S.onBeforeShadow(s,S,A,R,L,B,null),s.renderBufferDirect(R,null,L,B,S,null),S.onAfterShadow(s,S,A,R,L,B,null)}}let I=S.children;for(let L=0,D=I.length;L<D;L++)b(I[L],A,R,y,_)}function E(S){S.target.removeEventListener("dispose",E);for(let R in c){let y=c[R],_=S.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var E_={[oa]:aa,[ca]:ua,[la]:da,[Qi]:ha,[aa]:oa,[ua]:ca,[da]:la,[ha]:Qi};function T_(s,e){function t(){let O=!1,_e=new gt,xe=null,be=new gt(0,0,0,0);return{setMask:function(fe){xe!==fe&&!O&&(s.colorMask(fe,fe,fe,fe),xe=fe)},setLocked:function(fe){O=fe},setClear:function(fe,re,ke,tt,Dt){Dt===!0&&(fe*=tt,re*=tt,ke*=tt),_e.set(fe,re,ke,tt),be.equals(_e)===!1&&(s.clearColor(fe,re,ke,tt),be.copy(_e))},reset:function(){O=!1,xe=null,be.set(-1,0,0,0)}}}function n(){let O=!1,_e=!1,xe=null,be=null,fe=null;return{setReversed:function(re){if(_e!==re){let ke=e.get("EXT_clip_control");re?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=re;let tt=fe;fe=null,this.setClear(tt)}},getReversed:function(){return _e},setTest:function(re){re?te(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(re){xe!==re&&!O&&(s.depthMask(re),xe=re)},setFunc:function(re){if(_e&&(re=E_[re]),be!==re){switch(re){case oa:s.depthFunc(s.NEVER);break;case aa:s.depthFunc(s.ALWAYS);break;case ca:s.depthFunc(s.LESS);break;case Qi:s.depthFunc(s.LEQUAL);break;case la:s.depthFunc(s.EQUAL);break;case ha:s.depthFunc(s.GEQUAL);break;case ua:s.depthFunc(s.GREATER);break;case da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=re}},setLocked:function(re){O=re},setClear:function(re){fe!==re&&(_e&&(re=1-re),s.clearDepth(re),fe=re)},reset:function(){O=!1,xe=null,be=null,fe=null,_e=!1}}}function i(){let O=!1,_e=null,xe=null,be=null,fe=null,re=null,ke=null,tt=null,Dt=null;return{setTest:function(wt){O||(wt?te(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(wt){_e!==wt&&!O&&(s.stencilMask(wt),_e=wt)},setFunc:function(wt,Zn,Hn){(xe!==wt||be!==Zn||fe!==Hn)&&(s.stencilFunc(wt,Zn,Hn),xe=wt,be=Zn,fe=Hn)},setOp:function(wt,Zn,Hn){(re!==wt||ke!==Zn||tt!==Hn)&&(s.stencilOp(wt,Zn,Hn),re=wt,ke=Zn,tt=Hn)},setLocked:function(wt){O=wt},setClear:function(wt){Dt!==wt&&(s.clearStencil(wt),Dt=wt)},reset:function(){O=!1,_e=null,xe=null,be=null,fe=null,re=null,ke=null,tt=null,Dt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,v=null,b=null,E=null,S=null,A=new pe(0,0,0),R=0,y=!1,_=null,w=null,I=null,L=null,D=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=z>=2);let k=null,H={},$=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),ve=new gt().fromArray($),Ae=new gt().fromArray(ae);function Ie(O,_e,xe,be){let fe=new Uint8Array(4),re=s.createTexture();s.bindTexture(O,re),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<xe;ke++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(_e+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return re}let Y={};Y[s.TEXTURE_2D]=Ie(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(s.DEPTH_TEST),o.setFunc(Qi),Re(!1),We(nl),te(s.CULL_FACE),Me(ri);function te(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function ge(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Pe(O,_e){return h[O]!==_e?(s.bindFramebuffer(O,_e),h[O]=_e,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=_e),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ue(O,_e){let xe=p,be=!1;if(O){xe=f.get(_e),xe===void 0&&(xe=[],f.set(_e,xe));let fe=O.textures;if(xe.length!==fe.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let re=0,ke=fe.length;re<ke;re++)xe[re]=s.COLOR_ATTACHMENT0+re;xe.length=fe.length,be=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,be=!0);be&&s.drawBuffers(xe)}function K(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let de={[Di]:s.FUNC_ADD,[du]:s.FUNC_SUBTRACT,[fu]:s.FUNC_REVERSE_SUBTRACT};de[pu]=s.MIN,de[mu]=s.MAX;let Ee={[xu]:s.ZERO,[gu]:s.ONE,[_u]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[Eu]:s.SRC_ALPHA_SATURATE,[bu]:s.DST_COLOR,[vu]:s.DST_ALPHA,[yu]:s.ONE_MINUS_SRC_COLOR,[zo]:s.ONE_MINUS_SRC_ALPHA,[Su]:s.ONE_MINUS_DST_COLOR,[Mu]:s.ONE_MINUS_DST_ALPHA,[Tu]:s.CONSTANT_COLOR,[wu]:s.ONE_MINUS_CONSTANT_COLOR,[Au]:s.CONSTANT_ALPHA,[Ru]:s.ONE_MINUS_CONSTANT_ALPHA};function Me(O,_e,xe,be,fe,re,ke,tt,Dt,wt){if(O===ri){g===!0&&(ge(s.BLEND),g=!1);return}if(g===!1&&(te(s.BLEND),g=!0),O!==uu){if(O!==m||wt!==y){if((d!==Di||b!==Di)&&(s.blendEquation(s.FUNC_ADD),d=Di,b=Di),wt)switch(O){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFunc(s.ONE,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ot("WebGLState: Invalid blending: ",O);break}else switch(O){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",O);break}M=null,v=null,E=null,S=null,A.set(0,0,0),R=0,m=O,y=wt}return}fe=fe||_e,re=re||xe,ke=ke||be,(_e!==d||fe!==b)&&(s.blendEquationSeparate(de[_e],de[fe]),d=_e,b=fe),(xe!==M||be!==v||re!==E||ke!==S)&&(s.blendFuncSeparate(Ee[xe],Ee[be],Ee[re],Ee[ke]),M=xe,v=be,E=re,S=ke),(tt.equals(A)===!1||Dt!==R)&&(s.blendColor(tt.r,tt.g,tt.b,Dt),A.copy(tt),R=Dt),m=O,y=!1}function U(O,_e){O.side===bt?ge(s.CULL_FACE):te(s.CULL_FACE);let xe=O.side===sn;_e&&(xe=!xe),Re(xe),O.blending===ji&&O.transparent===!1?Me(ri):Me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let be=O.stencilWrite;a.setTest(be),be&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){_!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),_=O)}function We(O){O!==lu?(te(s.CULL_FACE),O!==w&&(O===nl?s.cullFace(s.BACK):O===hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),w=O}function Ve(O){O!==I&&(F&&s.lineWidth(O),I=O)}function we(O,_e,xe){O?(te(s.POLYGON_OFFSET_FILL),(L!==_e||D!==xe)&&(s.polygonOffset(_e,xe),L=_e,D=xe)):ge(s.POLYGON_OFFSET_FILL)}function et(O){O?te(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function me(O){O===void 0&&(O=s.TEXTURE0+B-1),k!==O&&(s.activeTexture(O),k=O)}function Te(O,_e,xe){xe===void 0&&(k===null?xe=s.TEXTURE0+B-1:xe=k);let be=H[xe];be===void 0&&(be={type:void 0,texture:void 0},H[xe]=be),(be.type!==O||be.texture!==_e)&&(k!==xe&&(s.activeTexture(xe),k=xe),s.bindTexture(O,_e||Y[O]),be.type=O,be.texture=_e)}function P(){let O=H[k];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ne(){try{s.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function se(){try{s.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ye(){try{s.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function ze(){try{s.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function J(){try{s.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Z(){try{s.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function q(O){ve.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),ve.copy(O))}function ce(O){Ae.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Ae.copy(O))}function ie(O,_e){let xe=c.get(_e);xe===void 0&&(xe=new WeakMap,c.set(_e,xe));let be=xe.get(O);be===void 0&&(be=s.getUniformBlockIndex(_e,O.name),xe.set(O,be))}function ue(O,_e){let be=c.get(_e).get(O);l.get(_e)!==be&&(s.uniformBlockBinding(_e,be,O.__bindingPointIndex),l.set(_e,be))}function Le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},k=null,H={},h={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,v=null,b=null,E=null,S=null,A=new pe(0,0,0),R=0,y=!1,_=null,w=null,I=null,L=null,D=null,ve.set(0,0,s.canvas.width,s.canvas.height),Ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ge,bindFramebuffer:Pe,drawBuffers:Ue,useProgram:K,setBlending:Me,setMaterial:U,setFlipSided:Re,setCullFace:We,setLineWidth:Ve,setPolygonOffset:we,setScissorTest:et,activeTexture:me,bindTexture:Te,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:W,texImage2D:J,texImage3D:Z,updateUBOMapping:ie,uniformBlockBinding:ue,texStorage2D:ye,texStorage3D:ze,texSubImage2D:ne,texSubImage3D:se,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ne,scissor:q,viewport:ce,reset:Le}}function w_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return p?new OffscreenCanvas(P,T):Gs("canvas")}function g(P,T,W){let ne=1,se=Te(P);if((se.width>W||se.height>W)&&(ne=W/Math.max(se.width,se.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ee=Math.floor(ne*se.width),Ne=Math.floor(ne*se.height);h===void 0&&(h=x(ee,Ne));let ye=T?x(ee,Ne):h;return ye.width=ee,ye.height=Ne,ye.getContext("2d").drawImage(P,0,0,ee,Ne),Xe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Ne+")."),ye}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,T,W,ne,se=!1){if(P!==null){if(s[P]!==void 0)return s[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=T;if(T===s.RED&&(W===s.FLOAT&&(ee=s.R32F),W===s.HALF_FLOAT&&(ee=s.R16F),W===s.UNSIGNED_BYTE&&(ee=s.R8)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.R8UI),W===s.UNSIGNED_SHORT&&(ee=s.R16UI),W===s.UNSIGNED_INT&&(ee=s.R32UI),W===s.BYTE&&(ee=s.R8I),W===s.SHORT&&(ee=s.R16I),W===s.INT&&(ee=s.R32I)),T===s.RG&&(W===s.FLOAT&&(ee=s.RG32F),W===s.HALF_FLOAT&&(ee=s.RG16F),W===s.UNSIGNED_BYTE&&(ee=s.RG8)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.RG8UI),W===s.UNSIGNED_SHORT&&(ee=s.RG16UI),W===s.UNSIGNED_INT&&(ee=s.RG32UI),W===s.BYTE&&(ee=s.RG8I),W===s.SHORT&&(ee=s.RG16I),W===s.INT&&(ee=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),W===s.UNSIGNED_INT&&(ee=s.RGB32UI),W===s.BYTE&&(ee=s.RGB8I),W===s.SHORT&&(ee=s.RGB16I),W===s.INT&&(ee=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),W===s.UNSIGNED_INT&&(ee=s.RGBA32UI),W===s.BYTE&&(ee=s.RGBA8I),W===s.SHORT&&(ee=s.RGBA16I),W===s.INT&&(ee=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),T===s.RGBA){let Ne=se?Ar:ht.getTransfer(ne);W===s.FLOAT&&(ee=s.RGBA32F),W===s.HALF_FLOAT&&(ee=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ee=Ne===Et?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(P,T){let W;return P?T===null||T===Hi||T===nr?W=s.DEPTH24_STENCIL8:T===Un?W=s.DEPTH32F_STENCIL8:T===tr&&(W=s.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===nr?W=s.DEPTH_COMPONENT24:T===Un?W=s.DEPTH_COMPONENT32F:T===tr&&(W=s.DEPTH_COMPONENT16),W}function E(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&u.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),_(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let W=P.source,ne=f.get(W);if(ne){let se=ne[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&y(P),Object.keys(ne).length===0&&f.delete(W)}n.remove(P)}function y(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let W=P.source,ne=f.get(W);delete ne[T.__cacheKey],o.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let se=0;se<T.__webglFramebuffer[ne].length;se++)s.deleteFramebuffer(T.__webglFramebuffer[ne][se]);else s.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)s.deleteFramebuffer(T.__webglFramebuffer[ne]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=P.textures;for(let ne=0,se=W.length;ne<se;ne++){let ee=n.get(W[ne]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(W[ne])}n.remove(P)}let w=0;function I(){w=0}function L(){let P=w;return P>=i.maxTextures&&Xe("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),w+=1,P}function D(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){let W=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ne=P.image;if(ne===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function F(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Y(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function z(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Y(W,P,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function G(P,T){let W=n.get(P);if(P.version>0&&W.__version!==P.version){te(W,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let k={[$t]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[zs]:s.MIRRORED_REPEAT},H={[en]:s.NEAREST,[ga]:s.NEAREST_MIPMAP_NEAREST,[ms]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[er]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},$={[Xu]:s.NEVER,[Ju]:s.ALWAYS,[qu]:s.LESS,[pl]:s.LEQUAL,[Yu]:s.EQUAL,[$u]:s.GEQUAL,[Zu]:s.GREATER,[Ku]:s.NOTEQUAL};function ae(P,T){if(T.type===Un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===er||T.magFilter===ms||T.magFilter===qn||T.minFilter===tn||T.minFilter===er||T.minFilter===ms||T.minFilter===qn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,k[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,k[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,k[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,H[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==ms&&T.minFilter!==qn||T.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let ne=T.source,se=f.get(ne);se===void 0&&(se={},f.set(ne,se));let ee=D(T);if(ee!==P.__cacheKey){se[ee]===void 0&&(se[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[ee].usedTimes++;let Ne=se[P.__cacheKey];Ne!==void 0&&(se[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(T)),P.__cacheKey=ee,P.__webglTexture=se[ee].texture}return W}function Ae(P,T,W){return Math.floor(Math.floor(P/W)/T)}function Ie(P,T,W,ne){let ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,ne,T.data);else{ee.sort((Z,q)=>Z.start-q.start);let Ne=0;for(let Z=1;Z<ee.length;Z++){let q=ee[Ne],ce=ee[Z],ie=q.start+q.count,ue=Ae(ce.start,T.width,4),Le=Ae(q.start,T.width,4);ce.start<=ie+1&&ue===Le&&Ae(ce.start+ce.count-1,T.width,4)===ue?q.count=Math.max(q.count,ce.start+ce.count-q.start):(++Ne,ee[Ne]=ce)}ee.length=Ne+1;let ye=s.getParameter(s.UNPACK_ROW_LENGTH),ze=s.getParameter(s.UNPACK_SKIP_PIXELS),J=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Z=0,q=ee.length;Z<q;Z++){let ce=ee[Z],ie=Math.floor(ce.start/4),ue=Math.ceil(ce.count/4),Le=ie%T.width,O=Math.floor(ie/T.width),_e=ue,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Le,O,_e,xe,W,ne,T.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ye),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,J)}}function Y(P,T,W){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);let se=ve(P,T),ee=T.source;t.bindTexture(ne,P.__webglTexture,s.TEXTURE0+W);let Ne=n.get(ee);if(ee.version!==Ne.__version||se===!0){t.activeTexture(s.TEXTURE0+W);let ye=ht.getPrimaries(ht.workingColorSpace),ze=T.colorSpace===bi?null:ht.getPrimaries(T.colorSpace),J=T.colorSpace===bi||ye===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Z=g(T.image,!1,i.maxTextureSize);Z=me(T,Z);let q=r.convert(T.format,T.colorSpace),ce=r.convert(T.type),ie=v(T.internalFormat,q,ce,T.colorSpace,T.isVideoTexture);ae(ne,T);let ue,Le=T.mipmaps,O=T.isVideoTexture!==!0,_e=Ne.__version===void 0||se===!0,xe=ee.dataReady,be=E(T,Z);if(T.isDepthTexture)ie=b(T.format===ir,T.type),_e&&(O?t.texStorage2D(s.TEXTURE_2D,1,ie,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,ie,Z.width,Z.height,0,q,ce,null));else if(T.isDataTexture)if(Le.length>0){O&&_e&&t.texStorage2D(s.TEXTURE_2D,be,ie,Le[0].width,Le[0].height);for(let fe=0,re=Le.length;fe<re;fe++)ue=Le[fe],O?xe&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ue.width,ue.height,q,ce,ue.data):t.texImage2D(s.TEXTURE_2D,fe,ie,ue.width,ue.height,0,q,ce,ue.data);T.generateMipmaps=!1}else O?(_e&&t.texStorage2D(s.TEXTURE_2D,be,ie,Z.width,Z.height),xe&&Ie(T,Z,q,ce)):t.texImage2D(s.TEXTURE_2D,0,ie,Z.width,Z.height,0,q,ce,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,ie,Le[0].width,Le[0].height,Z.depth);for(let fe=0,re=Le.length;fe<re;fe++)if(ue=Le[fe],T.format!==In)if(q!==null)if(O){if(xe)if(T.layerUpdates.size>0){let ke=Ml(ue.width,ue.height,T.format,T.type);for(let tt of T.layerUpdates){let Dt=ue.data.subarray(tt*ke/ue.data.BYTES_PER_ELEMENT,(tt+1)*ke/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,tt,ue.width,ue.height,1,q,Dt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ue.width,ue.height,Z.depth,q,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,ie,ue.width,ue.height,Z.depth,0,ue.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ue.width,ue.height,Z.depth,q,ce,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,ie,ue.width,ue.height,Z.depth,0,q,ce,ue.data)}else{O&&_e&&t.texStorage2D(s.TEXTURE_2D,be,ie,Le[0].width,Le[0].height);for(let fe=0,re=Le.length;fe<re;fe++)ue=Le[fe],T.format!==In?q!==null?O?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,ue.width,ue.height,q,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,ie,ue.width,ue.height,0,ue.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?xe&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ue.width,ue.height,q,ce,ue.data):t.texImage2D(s.TEXTURE_2D,fe,ie,ue.width,ue.height,0,q,ce,ue.data)}else if(T.isDataArrayTexture)if(O){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,ie,Z.width,Z.height,Z.depth),xe)if(T.layerUpdates.size>0){let fe=Ml(Z.width,Z.height,T.format,T.type);for(let re of T.layerUpdates){let ke=Z.data.subarray(re*fe/Z.data.BYTES_PER_ELEMENT,(re+1)*fe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,Z.width,Z.height,1,q,ce,ke)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,q,ce,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ie,Z.width,Z.height,Z.depth,0,q,ce,Z.data);else if(T.isData3DTexture)O?(_e&&t.texStorage3D(s.TEXTURE_3D,be,ie,Z.width,Z.height,Z.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,q,ce,Z.data)):t.texImage3D(s.TEXTURE_3D,0,ie,Z.width,Z.height,Z.depth,0,q,ce,Z.data);else if(T.isFramebufferTexture){if(_e)if(O)t.texStorage2D(s.TEXTURE_2D,be,ie,Z.width,Z.height);else{let fe=Z.width,re=Z.height;for(let ke=0;ke<be;ke++)t.texImage2D(s.TEXTURE_2D,ke,ie,fe,re,0,q,ce,null),fe>>=1,re>>=1}}else if(Le.length>0){if(O&&_e){let fe=Te(Le[0]);t.texStorage2D(s.TEXTURE_2D,be,ie,fe.width,fe.height)}for(let fe=0,re=Le.length;fe<re;fe++)ue=Le[fe],O?xe&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,q,ce,ue):t.texImage2D(s.TEXTURE_2D,fe,ie,q,ce,ue);T.generateMipmaps=!1}else if(O){if(_e){let fe=Te(Z);t.texStorage2D(s.TEXTURE_2D,be,ie,fe.width,fe.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,q,ce,Z)}else t.texImage2D(s.TEXTURE_2D,0,ie,q,ce,Z);m(T)&&d(ne),Ne.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function te(P,T,W){if(T.image.length!==6)return;let ne=ve(P,T),se=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let ee=n.get(se);if(se.version!==ee.__version||ne===!0){t.activeTexture(s.TEXTURE0+W);let Ne=ht.getPrimaries(ht.workingColorSpace),ye=T.colorSpace===bi?null:ht.getPrimaries(T.colorSpace),ze=T.colorSpace===bi||Ne===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let J=T.isCompressedTexture||T.image[0].isCompressedTexture,Z=T.image[0]&&T.image[0].isDataTexture,q=[];for(let re=0;re<6;re++)!J&&!Z?q[re]=g(T.image[re],!0,i.maxCubemapSize):q[re]=Z?T.image[re].image:T.image[re],q[re]=me(T,q[re]);let ce=q[0],ie=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Le=v(T.internalFormat,ie,ue,T.colorSpace),O=T.isVideoTexture!==!0,_e=ee.__version===void 0||ne===!0,xe=se.dataReady,be=E(T,ce);ae(s.TEXTURE_CUBE_MAP,T);let fe;if(J){O&&_e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,Le,ce.width,ce.height);for(let re=0;re<6;re++){fe=q[re].mipmaps;for(let ke=0;ke<fe.length;ke++){let tt=fe[ke];T.format!==In?ie!==null?O?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,0,0,tt.width,tt.height,ie,tt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,Le,tt.width,tt.height,0,tt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,0,0,tt.width,tt.height,ie,ue,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,Le,tt.width,tt.height,0,ie,ue,tt.data)}}}else{if(fe=T.mipmaps,O&&_e){fe.length>0&&be++;let re=Te(q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,Le,re.width,re.height)}for(let re=0;re<6;re++)if(Z){O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,q[re].width,q[re].height,ie,ue,q[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Le,q[re].width,q[re].height,0,ie,ue,q[re].data);for(let ke=0;ke<fe.length;ke++){let Dt=fe[ke].image[re].image;O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,0,0,Dt.width,Dt.height,ie,ue,Dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,Le,Dt.width,Dt.height,0,ie,ue,Dt.data)}}else{O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ie,ue,q[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Le,ie,ue,q[re]);for(let ke=0;ke<fe.length;ke++){let tt=fe[ke];O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,0,0,ie,ue,tt.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,Le,ie,ue,tt.image[re])}}}m(T)&&d(s.TEXTURE_CUBE_MAP),ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ge(P,T,W,ne,se,ee){let Ne=r.convert(W.format,W.colorSpace),ye=r.convert(W.type),ze=v(W.internalFormat,Ne,ye,W.colorSpace),J=n.get(T),Z=n.get(W);if(Z.__renderTarget=T,!J.__hasExternalTextures){let q=Math.max(1,T.width>>ee),ce=Math.max(1,T.height>>ee);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,ze,q,ce,T.depth,0,Ne,ye,null):t.texImage2D(se,ee,ze,q,ce,0,Ne,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),we(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,se,Z.__webglTexture,0,Ve(T)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,se,Z.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(P,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let ne=T.depthTexture,se=ne&&ne.isDepthTexture?ne.type:null,ee=b(T.stencilBuffer,se),Ne=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=Ve(T);we(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,ee,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,P)}else{let ne=T.textures;for(let se=0;se<ne.length;se++){let ee=ne[se],Ne=r.convert(ee.format,ee.colorSpace),ye=r.convert(ee.type),ze=v(ee.internalFormat,Ne,ye,ee.colorSpace),J=Ve(T);W&&we(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ze,T.width,T.height):we(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,ze,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ze,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(T.depthTexture);ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let se=ne.__webglTexture,ee=Ve(T);if(T.depthTexture.format===ks)we(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(T.depthTexture.format===ir)we(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function K(P){let T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",se)};ne.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ne}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ne=P.texture.mipmaps;ne&&ne.length>0?Ue(T.__webglFramebuffer[0],P):Ue(T.__webglFramebuffer,P)}else if(W){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),Pe(T.__webglDepthbuffer[ne],P,!1);else{let se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}else{let ne=P.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Pe(T.__webglDepthbuffer,P,!1);else{let se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,T,W){let ne=n.get(P);T!==void 0&&ge(ne.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&K(P)}function Ee(P){let T=P.texture,W=n.get(P),ne=n.get(T);P.addEventListener("dispose",A);let se=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Ne=se.length>1;if(Ne||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,o.memory.textures++),ee){W.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[ye]=[];for(let ze=0;ze<T.mipmaps.length;ze++)W.__webglFramebuffer[ye][ze]=s.createFramebuffer()}else W.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let ye=0;ye<T.mipmaps.length;ye++)W.__webglFramebuffer[ye]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let ye=0,ze=se.length;ye<ze;ye++){let J=n.get(se[ye]);J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ye=0;ye<se.length;ye++){let ze=se[ye];W.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ye]);let J=r.convert(ze.format,ze.colorSpace),Z=r.convert(ze.type),q=v(ze.internalFormat,J,Z,ze.colorSpace,P.isXRRenderTarget===!0),ce=Ve(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,q,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,W.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),ae(s.TEXTURE_CUBE_MAP,T);for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)ge(W.__webglFramebuffer[ye][ze],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze);else ge(W.__webglFramebuffer[ye],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(T)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ye=0,ze=se.length;ye<ze;ye++){let J=se[ye],Z=n.get(J),q=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,Z.__webglTexture),ae(q,J),ge(W.__webglFramebuffer,P,J,s.COLOR_ATTACHMENT0+ye,q,0),m(J)&&d(q)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,ne.__webglTexture),ae(ye,T),T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)ge(W.__webglFramebuffer[ze],P,T,s.COLOR_ATTACHMENT0,ye,ze);else ge(W.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ye,0);m(T)&&d(ye),t.unbindTexture()}P.depthBuffer&&K(P)}function Me(P){let T=P.textures;for(let W=0,ne=T.length;W<ne;W++){let se=T[W];if(m(se)){let ee=M(P),Ne=n.get(se).__webglTexture;t.bindTexture(ee,Ne),d(ee),t.unbindTexture()}}}let U=[],Re=[];function We(P){if(P.samples>0){if(we(P)===!1){let T=P.textures,W=P.width,ne=P.height,se=s.COLOR_BUFFER_BIT,ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(P),ye=T.length>1;if(ye)for(let J=0;J<T.length;J++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let ze=P.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let J=0;J<T.length;J++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[J]);let Z=n.get(T[J]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,W,ne,0,0,W,ne,se,s.NEAREST),l===!0&&(U.length=0,Re.length=0,U.push(s.COLOR_ATTACHMENT0+J),P.depthBuffer&&P.resolveDepthBuffer===!1&&(U.push(ee),Re.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let J=0;J<T.length;J++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[J]);let Z=n.get(T[J]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.TEXTURE_2D,Z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ve(P){return Math.min(i.maxSamples,P.samples)}function we(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function me(P,T){let W=P.colorSpace,ne=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==nn&&W!==bi&&(ht.getTransfer(W)===Et?(ne!==In||se!==Yn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",W)),T}function Te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=G,this.rebindTextures=de,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=we}function A_(s,e){function t(n,i=bi){let r,o=ht.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===ya)return s.UNSIGNED_SHORT_4_4_4_4;if(n===va)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return s.BYTE;if(n===cl)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===_a)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===xs)return s.HALF_FLOAT;if(n===ul)return s.ALPHA;if(n===dl)return s.RGB;if(n===In)return s.RGBA;if(n===ks)return s.DEPTH_COMPONENT;if(n===ir)return s.DEPTH_STENCIL;if(n===Ma)return s.RED;if(n===ba)return s.RED_INTEGER;if(n===Sa)return s.RG;if(n===Ea)return s.RG_INTEGER;if(n===Ta)return s.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Ba||n===Oa||n===Ha||n===za||n===ka||n===Ga||n===Va||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ja||n===ja||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends Jn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new Dl,d={},M=t.getContextAttributes(),v=null,b=null,E=[],S=[],A=new st,R=null,y=new Vt;y.viewport=new gt;let _=new Vt;_.viewport=new gt;let w=[y,_],I=new na,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=E[Y];return te===void 0&&(te=new qs,E[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=E[Y];return te===void 0&&(te=new qs,E[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=E[Y];return te===void 0&&(te=new qs,E[Y]=te),te.getHandSpace()};function B(Y){let te=S.indexOf(Y.inputSource);if(te===-1)return;let ge=E[te];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",z);for(let Y=0;Y<E.length;Y++){let te=S[Y];te!==null&&(S[Y]=null,E[Y].disconnect(te))}L=null,D=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(v),p=null,f=null,h=null,i=null,b=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",F),i.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,Ue=null;M.depth&&(Ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?ir:ks,Pe=M.stencil?nr:Hi);let K={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(K),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new jn(f.textureWidth,f.textureHeight,{format:In,type:Yn,depthTexture:new Gr(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new jn(p.framebufferWidth,p.framebufferHeight,{format:In,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let te=0;te<Y.removed.length;te++){let ge=Y.removed[te],Pe=S.indexOf(ge);Pe>=0&&(S[Pe]=null,E[Pe].disconnect(ge))}for(let te=0;te<Y.added.length;te++){let ge=Y.added[te],Pe=S.indexOf(ge);if(Pe===-1){for(let K=0;K<E.length;K++)if(K>=S.length){S.push(ge),Pe=K;break}else if(S[K]===null){S[K]=ge,Pe=K;break}if(Pe===-1)break}let Ue=E[Pe];Ue&&Ue.connect(ge)}}let G=new N,k=new N;function H(Y,te,ge){G.setFromMatrixPosition(te.matrixWorld),k.setFromMatrixPosition(ge.matrixWorld);let Pe=G.distanceTo(k),Ue=te.projectionMatrix.elements,K=ge.projectionMatrix.elements,de=Ue[14]/(Ue[10]-1),Ee=Ue[14]/(Ue[10]+1),Me=(Ue[9]+1)/Ue[5],U=(Ue[9]-1)/Ue[5],Re=(Ue[8]-1)/Ue[0],We=(K[8]+1)/K[0],Ve=de*Re,we=de*We,et=Pe/(-Re+We),me=et*-Re;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ue[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Te=de+et,P=Ee+et,T=Ve-me,W=we+(Pe-me),ne=Me*Ee/P*Te,se=U*Ee/P*Te;Y.projectionMatrix.makePerspective(T,W,ne,se,Te,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let te=Y.near,ge=Y.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),I.near=_.near=y.near=te,I.far=_.far=y.far=ge,(L!==I.near||D!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,D=I.far),I.layers.mask=Y.layers.mask|6,y.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;let Pe=Y.parent,Ue=I.cameras;$(I,Pe);for(let K=0;K<Ue.length;K++)$(Ue[K],Pe);Ue.length===2?H(I,y,_):I.projectionMatrix.copy(y.projectionMatrix),ae(Y,I,Pe)};function ae(Y,te,ge){ge===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ns*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return d[Y]};let ve=null;function Ae(Y,te){if(u=te.getViewerPose(c||o),x=te,u!==null){let ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Pe=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,Pe=!0);for(let Ee=0;Ee<ge.length;Ee++){let Me=ge[Ee],U=null;if(p!==null)U=p.getViewport(Me);else{let We=h.getViewSubImage(f,Me);U=We.viewport,Ee===0&&(e.setRenderTargetTextures(b,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(b))}let Re=w[Ee];Re===void 0&&(Re=new Vt,Re.layers.enable(Ee),Re.viewport=new gt,w[Ee]=Re),Re.matrix.fromArray(Me.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Me.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(U.x,U.y,U.width,U.height),Ee===0&&(I.matrix.copy(Re.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pe===!0&&I.cameras.push(Re)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Ee=h.getDepthInformation(ge[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,i.renderState)}if(Ue&&Ue.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Ee=0;Ee<ge.length;Ee++){let Me=ge[Ee].camera;if(Me){let U=d[Me];U||(U=new Vr,d[Me]=U);let Re=h.getCameraImage(Me);U.sourceTexture=Re}}}}for(let ge=0;ge<E.length;ge++){let Pe=S[ge],Ue=E[ge];Pe!==null&&Ue!==void 0&&Ue.update(Pe,te,c||o)}ve&&ve(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let Ie=new wd;Ie.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){ve=Y},this.dispose=function(){}}},ys=new Pt,I_=new Oe;function P_(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,_l(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,M,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),v=M.envMap,b=M.envMapRotation;v&&(m.envMap.value=v,ys.copy(b),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(ys)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function L_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let b=v.program;n.uniformBlockBinding(M,b)}function c(M,v){let b=i[M.id];b===void 0&&(x(M),b=u(M),i[M.id]=b,M.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(M,E);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function u(M){let v=h();M.__bindingPointIndex=v;let b=s.createBuffer(),E=M.__size,S=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=i[M.id],b=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,A=b.length;S<A;S++){let R=Array.isArray(b[S])?b[S]:[b[S]];for(let y=0,_=R.length;y<_;y++){let w=R[y];if(p(w,S,y,E)===!0){let I=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],D=0;for(let B=0;B<L.length;B++){let F=L[B],z=g(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,I+D,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,v,b,E){let S=M.value,A=v+"_"+b;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let R=E[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function x(M){let v=M.uniforms,b=0,E=16;for(let A=0,R=v.length;A<R;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,w=y.length;_<w;_++){let I=y[_],L=Array.isArray(I.value)?I.value:[I.value];for(let D=0,B=L.length;D<B;D++){let F=L[D],z=g(F),G=b%E,k=G%z.boundary,H=G+k;b+=k,H!==0&&E-H<z.storage&&(b+=E-H),I.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=z.storage}}}let S=b%E;return S>0&&(b+=E-S),M.__size=b,M.__cache={},this}function g(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Xe("WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var D_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Si=null;function N_(){return Si===null&&(Si=new $s(D_,32,32,Sa,xs),Si.minFilter=tn,Si.magFilter=tn,Si.wrapS=Nn,Si.wrapT=Nn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var rc=class{constructor(e={}){let{canvas:t=ju(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Set([Ta,Ea,ba]),g=new Set([Yn,Hi,tr,nr,ya,va]),m=new Uint32Array(4),d=new Int32Array(4),M=null,v=null,b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=Ze;let R=0,y=0,_=null,w=-1,I=null,L=new gt,D=new gt,B=null,F=new pe(0),z=0,G=t.width,k=t.height,H=1,$=null,ae=null,ve=new gt(0,0,G,k),Ae=new gt(0,0,G,k),Ie=!1,Y=new Js,te=!1,ge=!1,Pe=new Oe,Ue=new N,K=new gt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Me(){return _===null?H:1}let U=n;function Re(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",ke,!1),U===null){let V="webgl2";if(U=Re(V,C),U===null)throw Re(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let We,Ve,we,et,me,Te,P,T,W,ne,se,ee,Ne,ye,ze,J,Z,q,ce,ie,ue,Le,O,_e;function xe(){We=new $x(U),We.init(),Le=new A_(U,We),Ve=new kx(U,We,e,Le),we=new T_(U,We),Ve.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),et=new Qx(U),me=new d_,Te=new w_(U,We,we,me,Ve,Le,et),P=new Vx(S),T=new Kx(S),W=new i0(U),O=new Hx(U,W),ne=new Jx(U,W,et,O),se=new tg(U,ne,W,et),ce=new eg(U,Ve,Te),J=new Gx(me),ee=new u_(S,P,T,We,Ve,O,J),Ne=new P_(S,me),ye=new p_,ze=new v_(We),q=new Ox(S,P,T,we,se,p,l),Z=new S_(S,se,Ve),_e=new L_(U,et,Ve,we),ie=new zx(U,We,et),ue=new jx(U,We,et),et.programs=ee.programs,S.capabilities=Ve,S.extensions=We,S.properties=me,S.renderLists=ye,S.shadowMap=Z,S.state=we,S.info=et}xe();let be=new Nl(S,U);this.xr=be,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=We.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=We.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(G,k,!1))},this.getSize=function(C){return C.set(G,k)},this.setSize=function(C,V,j=!0){if(be.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,k=V,t.width=Math.floor(C*H),t.height=Math.floor(V*H),j===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(G*H,k*H).floor()},this.setDrawingBufferSize=function(C,V,j){G=C,k=V,H=j,t.width=Math.floor(C*j),t.height=Math.floor(V*j),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,V,j,Q){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,V,j,Q),we.viewport(L.copy(ve).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Ae)},this.setScissor=function(C,V,j,Q){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,V,j,Q),we.scissor(D.copy(Ae).multiplyScalar(H).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){we.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,j=!0){let Q=0;if(C){let X=!1;if(_!==null){let Se=_.texture.format;X=x.has(Se)}if(X){let Se=_.texture.type,De=g.has(Se),Ge=q.getClearColor(),Be=q.getClearAlpha(),Je=Ge.r,Qe=Ge.g,Ye=Ge.b;De?(m[0]=Je,m[1]=Qe,m[2]=Ye,m[3]=Be,U.clearBufferuiv(U.COLOR,0,m)):(d[0]=Je,d[1]=Qe,d[2]=Ye,d[3]=Be,U.clearBufferiv(U.COLOR,0,d))}else Q|=U.COLOR_BUFFER_BIT}V&&(Q|=U.DEPTH_BUFFER_BIT),j&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),q.dispose(),ye.dispose(),ze.dispose(),me.dispose(),P.dispose(),T.dispose(),se.dispose(),O.dispose(),_e.dispose(),ee.dispose(),be.dispose(),be.removeEventListener("sessionstart",vh),be.removeEventListener("sessionend",Mh),Vi.stop()};function fe(C){C.preventDefault(),Cr("WebGLRenderer: Context Lost."),A=!0}function re(){Cr("WebGLRenderer: Context Restored."),A=!1;let C=et.autoReset,V=Z.enabled,j=Z.autoUpdate,Q=Z.needsUpdate,X=Z.type;xe(),et.autoReset=C,Z.enabled=V,Z.autoUpdate=j,Z.needsUpdate=Q,Z.type=X}function ke(C){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let V=C.target;V.removeEventListener("dispose",tt),Dt(V)}function Dt(C){wt(C),me.remove(C)}function wt(C){let V=me.get(C).programs;V!==void 0&&(V.forEach(function(j){ee.releaseProgram(j)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,Q,X,Se){V===null&&(V=de);let De=X.isMesh&&X.matrixWorld.determinant()<0,Ge=$f(C,V,j,Q,X);we.setMaterial(Q,De);let Be=j.index,Je=1;if(Q.wireframe===!0){if(Be=ne.getWireframeAttribute(j),Be===void 0)return;Je=2}let Qe=j.drawRange,Ye=j.attributes.position,lt=Qe.start*Je,At=(Qe.start+Qe.count)*Je;Se!==null&&(lt=Math.max(lt,Se.start*Je),At=Math.min(At,(Se.start+Se.count)*Je)),Be!==null?(lt=Math.max(lt,0),At=Math.min(At,Be.count)):Ye!=null&&(lt=Math.max(lt,0),At=Math.min(At,Ye.count));let Ot=At-lt;if(Ot<0||Ot===1/0)return;O.setup(X,Q,Ge,j,Be);let Ht,It=ie;if(Be!==null&&(Ht=W.get(Be),It=ue,It.setIndex(Ht)),X.isMesh)Q.wireframe===!0?(we.setLineWidth(Q.wireframeLinewidth*Me()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(X.isLine){let Ke=Q.linewidth;Ke===void 0&&(Ke=1),we.setLineWidth(Ke*Me()),X.isLineSegments?It.setMode(U.LINES):X.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else X.isPoints?It.setMode(U.POINTS):X.isSprite&&It.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ws("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))It.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ke=X._multiDrawStarts,Ft=X._multiDrawCounts,xt=X._multiDrawCount,En=Be?W.get(Be).bytesPerElement:1,Es=me.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<xt;Tn++)Es.setValue(U,"_gl_DrawID",Tn),It.render(Ke[Tn]/En,Ft[Tn])}else if(X.isInstancedMesh)It.renderInstances(lt,Ot,X.count);else if(j.isInstancedBufferGeometry){let Ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,Ke);It.renderInstances(lt,Ot,Ft)}else It.render(lt,Ot)};function Zn(C,V,j){C.transparent===!0&&C.side===bt&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,fo(C,V,j),C.side=Rn,C.needsUpdate=!0,fo(C,V,j),C.side=bt):fo(C,V,j)}this.compile=function(C,V,j=null){j===null&&(j=C),v=ze.get(j),v.init(V),E.push(v),j.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),C!==j&&C.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights();let Q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let Ge=Se[De];Zn(Ge,j,X),Q.add(Ge)}else Zn(Se,j,X),Q.add(Se)}),v=E.pop(),Q},this.compileAsync=function(C,V,j=null){let Q=this.compile(C,V,j);return new Promise(X=>{function Se(){if(Q.forEach(function(De){me.get(De).currentProgram.isReady()&&Q.delete(De)}),Q.size===0){X(C);return}setTimeout(Se,10)}We.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Hn=null;function Kf(C){Hn&&Hn(C)}function vh(){Vi.stop()}function Mh(){Vi.start()}let Vi=new wd;Vi.setAnimationLoop(Kf),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(C){Hn=C,be.setAnimationLoop(C),C===null?Vi.stop():Vi.start()},be.addEventListener("sessionstart",vh),be.addEventListener("sessionend",Mh),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(V),V=be.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,V,_),v=ze.get(C,E.length),v.init(V),E.push(v),Pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix(Pe,Wn,V.reversedDepth),ge=this.localClippingEnabled,te=J.init(this.clippingPlanes,ge),M=ye.get(C,b.length),M.init(),b.push(M),be.enabled===!0&&be.isPresenting===!0){let Se=S.xr.getDepthSensingMesh();Se!==null&&yc(Se,V,-1/0,S.sortObjects)}yc(C,V,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort($,ae),Ee=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ee&&q.addToRenderList(M,C),this.info.render.frame++,te===!0&&J.beginShadows();let j=v.state.shadowsArray;Z.render(j,C,V),te===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=M.opaque,X=M.transmissive;if(v.setupLights(),V.isArrayCamera){let Se=V.cameras;if(X.length>0)for(let De=0,Ge=Se.length;De<Ge;De++){let Be=Se[De];Sh(Q,X,C,Be)}Ee&&q.render(C);for(let De=0,Ge=Se.length;De<Ge;De++){let Be=Se[De];bh(M,C,Be,Be.viewport)}}else X.length>0&&Sh(Q,X,C,V),Ee&&q.render(C),bh(M,C,V);_!==null&&y===0&&(Te.updateMultisampleRenderTarget(_),Te.updateRenderTargetMipmap(_)),C.isScene===!0&&C.onAfterRender(S,C,V),O.resetDefaultState(),w=-1,I=null,E.pop(),E.length>0?(v=E[E.length-1],te===!0&&J.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?M=b[b.length-1]:M=null};function yc(C,V,j,Q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){Q&&K.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);let De=se.update(C),Ge=C.material;Ge.visible&&M.push(C,De,Ge,j,K.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let De=se.update(C),Ge=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),K.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),K.copy(De.boundingSphere.center)),K.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ge)){let Be=De.groups;for(let Je=0,Qe=Be.length;Je<Qe;Je++){let Ye=Be[Je],lt=Ge[Ye.materialIndex];lt&&lt.visible&&M.push(C,De,lt,j,K.z,Ye)}}else Ge.visible&&M.push(C,De,Ge,j,K.z,null)}}let Se=C.children;for(let De=0,Ge=Se.length;De<Ge;De++)yc(Se[De],V,j,Q)}function bh(C,V,j,Q){let{opaque:X,transmissive:Se,transparent:De}=C;v.setupLightsView(j),te===!0&&J.setGlobalState(S.clippingPlanes,j),Q&&we.viewport(L.copy(Q)),X.length>0&&uo(X,V,j),Se.length>0&&uo(Se,V,j),De.length>0&&uo(De,V,j),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Sh(C,V,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new jn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?xs:Yn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Se=v.state.transmissionRenderTarget[Q.id],De=Q.viewport||L;Se.setSize(De.z*S.transmissionResolutionScale,De.w*S.transmissionResolutionScale);let Ge=S.getRenderTarget(),Be=S.getActiveCubeFace(),Je=S.getActiveMipmapLevel();S.setRenderTarget(Se),S.getClearColor(F),z=S.getClearAlpha(),z<1&&S.setClearColor(16777215,.5),S.clear(),Ee&&q.render(j);let Qe=S.toneMapping;S.toneMapping=Mi;let Ye=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),te===!0&&J.setGlobalState(S.clippingPlanes,Q),uo(C,j,Q),Te.updateMultisampleRenderTarget(Se),Te.updateRenderTargetMipmap(Se),We.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let At=0,Ot=V.length;At<Ot;At++){let Ht=V[At],{object:It,geometry:Ke,material:Ft,group:xt}=Ht;if(Ft.side===bt&&It.layers.test(Q.layers)){let En=Ft.side;Ft.side=sn,Ft.needsUpdate=!0,Eh(It,j,Q,Ke,Ft,xt),Ft.side=En,Ft.needsUpdate=!0,lt=!0}}lt===!0&&(Te.updateMultisampleRenderTarget(Se),Te.updateRenderTargetMipmap(Se))}S.setRenderTarget(Ge,Be,Je),S.setClearColor(F,z),Ye!==void 0&&(Q.viewport=Ye),S.toneMapping=Qe}function uo(C,V,j){let Q=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Se=C.length;X<Se;X++){let De=C[X],{object:Ge,geometry:Be,group:Je}=De,Qe=De.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),Ge.layers.test(j.layers)&&Eh(Ge,V,j,Be,Qe,Je)}}function Eh(C,V,j,Q,X,Se){C.onBeforeRender(S,V,j,Q,X,Se),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(S,V,j,Q,C,Se),X.transparent===!0&&X.side===bt&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,S.renderBufferDirect(j,V,Q,X,C,Se),X.side=Rn,X.needsUpdate=!0,S.renderBufferDirect(j,V,Q,X,C,Se),X.side=bt):S.renderBufferDirect(j,V,Q,X,C,Se),C.onAfterRender(S,V,j,Q,X,Se)}function fo(C,V,j){V.isScene!==!0&&(V=de);let Q=me.get(C),X=v.state.lights,Se=v.state.shadowsArray,De=X.state.version,Ge=ee.getParameters(C,X.state,Se,V,j),Be=ee.getProgramCacheKey(Ge),Je=Q.programs;Q.environment=C.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(C.isMeshStandardMaterial?T:P).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",tt),Je=new Map,Q.programs=Je);let Qe=Je.get(Be);if(Qe!==void 0){if(Q.currentProgram===Qe&&Q.lightsStateVersion===De)return wh(C,Ge),Qe}else Ge.uniforms=ee.getUniforms(C),C.onBeforeCompile(Ge,S),Qe=ee.acquireProgram(Ge,Be),Je.set(Be,Qe),Q.uniforms=Ge.uniforms;let Ye=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=J.uniform),wh(C,Ge),Q.needsLights=jf(C),Q.lightsStateVersion=De,Q.needsLights&&(Ye.ambientLightColor.value=X.state.ambient,Ye.lightProbe.value=X.state.probe,Ye.directionalLights.value=X.state.directional,Ye.directionalLightShadows.value=X.state.directionalShadow,Ye.spotLights.value=X.state.spot,Ye.spotLightShadows.value=X.state.spotShadow,Ye.rectAreaLights.value=X.state.rectArea,Ye.ltc_1.value=X.state.rectAreaLTC1,Ye.ltc_2.value=X.state.rectAreaLTC2,Ye.pointLights.value=X.state.point,Ye.pointLightShadows.value=X.state.pointShadow,Ye.hemisphereLights.value=X.state.hemi,Ye.directionalShadowMap.value=X.state.directionalShadowMap,Ye.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ye.spotShadowMap.value=X.state.spotShadowMap,Ye.spotLightMatrix.value=X.state.spotLightMatrix,Ye.spotLightMap.value=X.state.spotLightMap,Ye.pointShadowMap.value=X.state.pointShadowMap,Ye.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Qe,Q.uniformsList=null,Qe}function Th(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=or.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function wh(C,V){let j=me.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function $f(C,V,j,Q,X){V.isScene!==!0&&(V=de),Te.resetTextureUnits();let Se=V.fog,De=Q.isMeshStandardMaterial?V.environment:null,Ge=_===null?S.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:nn,Be=(Q.isMeshStandardMaterial?T:P).get(Q.envMap||De),Je=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qe=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ye=!!j.morphAttributes.position,lt=!!j.morphAttributes.normal,At=!!j.morphAttributes.color,Ot=Mi;Q.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ot=S.toneMapping);let Ht=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,It=Ht!==void 0?Ht.length:0,Ke=me.get(Q),Ft=v.state.lights;if(te===!0&&(ge===!0||C!==I)){let hn=C===I&&Q.id===w;J.setState(Q,C,hn)}let xt=!1;Q.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Ft.state.version||Ke.outputColorSpace!==Ge||X.isBatchedMesh&&Ke.batching===!1||!X.isBatchedMesh&&Ke.batching===!0||X.isBatchedMesh&&Ke.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ke.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ke.instancing===!1||!X.isInstancedMesh&&Ke.instancing===!0||X.isSkinnedMesh&&Ke.skinning===!1||!X.isSkinnedMesh&&Ke.skinning===!0||X.isInstancedMesh&&Ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ke.instancingMorph===!1&&X.morphTexture!==null||Ke.envMap!==Be||Q.fog===!0&&Ke.fog!==Se||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==J.numPlanes||Ke.numIntersection!==J.numIntersection)||Ke.vertexAlphas!==Je||Ke.vertexTangents!==Qe||Ke.morphTargets!==Ye||Ke.morphNormals!==lt||Ke.morphColors!==At||Ke.toneMapping!==Ot||Ke.morphTargetsCount!==It)&&(xt=!0):(xt=!0,Ke.__version=Q.version);let En=Ke.currentProgram;xt===!0&&(En=fo(Q,V,X));let Es=!1,Tn=!1,mr=!1,Bt=En.getUniforms(),xn=Ke.uniforms;if(we.useProgram(En.program)&&(Es=!0,Tn=!0,mr=!0),Q.id!==w&&(w=Q.id,Tn=!0),Es||I!==C){we.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Bt.setValue(U,"projectionMatrix",C.projectionMatrix),Bt.setValue(U,"viewMatrix",C.matrixWorldInverse);let gn=Bt.map.cameraPosition;gn!==void 0&&gn.setValue(U,Ue.setFromMatrixPosition(C.matrixWorld)),Ve.logarithmicDepthBuffer&&Bt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Bt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),I!==C&&(I=C,Tn=!0,mr=!0)}if(X.isSkinnedMesh){Bt.setOptional(U,X,"bindMatrix"),Bt.setOptional(U,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Bt.setValue(U,"boneTexture",hn.boneTexture,Te))}X.isBatchedMesh&&(Bt.setOptional(U,X,"batchingTexture"),Bt.setValue(U,"batchingTexture",X._matricesTexture,Te),Bt.setOptional(U,X,"batchingIdTexture"),Bt.setValue(U,"batchingIdTexture",X._indirectTexture,Te),Bt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Bt.setValue(U,"batchingColorTexture",X._colorsTexture,Te));let Ln=j.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ce.update(X,j,En),(Tn||Ke.receiveShadow!==X.receiveShadow)&&(Ke.receiveShadow=X.receiveShadow,Bt.setValue(U,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(xn.envMap.value=Be,xn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=N_()),Tn&&(Bt.setValue(U,"toneMappingExposure",S.toneMappingExposure),Ke.needsLights&&Jf(xn,mr),Se&&Q.fog===!0&&Ne.refreshFogUniforms(xn,Se),Ne.refreshMaterialUniforms(xn,Q,H,k,v.state.transmissionRenderTarget[C.id]),or.upload(U,Th(Ke),xn,Te)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(or.upload(U,Th(Ke),xn,Te),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Bt.setValue(U,"center",X.center),Bt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Bt.setValue(U,"normalMatrix",X.normalMatrix),Bt.setValue(U,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let hn=Q.uniformsGroups;for(let gn=0,vc=hn.length;gn<vc;gn++){let Wi=hn[gn];_e.update(Wi,En),_e.bind(Wi,En)}}return En}function Jf(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function jf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(C,V,j){let Q=me.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=V,me.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let j=me.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0};let Qf=U.createFramebuffer();this.setRenderTarget=function(C,V=0,j=0){_=C,R=V,y=j;let Q=!0,X=null,Se=!1,De=!1;if(C){let Be=me.get(C);if(Be.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(U.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)Te.setupRenderTarget(C);else if(Be.__hasExternalTextures)Te.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ye=C.depthTexture;if(Be.__boundDepthTexture!==Ye){if(Ye!==null&&me.has(Ye)&&(C.width!==Ye.image.width||C.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(C)}}let Je=C.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(De=!0);let Qe=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[V])?X=Qe[V][j]:X=Qe[V],Se=!0):C.samples>0&&Te.useMultisampledRTT(C)===!1?X=me.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?X=Qe[j]:X=Qe,L.copy(C.viewport),D.copy(C.scissor),B=C.scissorTest}else L.copy(ve).multiplyScalar(H).floor(),D.copy(Ae).multiplyScalar(H).floor(),B=Ie;if(j!==0&&(X=Qf),we.bindFramebuffer(U.FRAMEBUFFER,X)&&Q&&we.drawBuffers(C,X),we.viewport(L),we.scissor(D),we.setScissorTest(B),Se){let Be=me.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Be.__webglTexture,j)}else if(De){let Be=V;for(let Je=0;Je<C.textures.length;Je++){let Qe=me.get(C.textures[Je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,j,Be)}}else if(C!==null&&j!==0){let Be=me.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(C,V,j,Q,X,Se,De,Ge=0){if(!(C&&C.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){we.bindFramebuffer(U.FRAMEBUFFER,Be);try{let Je=C.textures[Ge],Qe=Je.format,Ye=Je.type;if(!Ve.textureFormatReadable(Qe)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ye)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Q&&j>=0&&j<=C.height-X&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),U.readPixels(V,j,Q,X,Le.convert(Qe),Le.convert(Ye),Se))}finally{let Je=_!==null?me.get(_).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,Q,X,Se,De,Ge=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be)if(V>=0&&V<=C.width-Q&&j>=0&&j<=C.height-X){we.bindFramebuffer(U.FRAMEBUFFER,Be);let Je=C.textures[Ge],Qe=Je.format,Ye=Je.type;if(!Ve.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.bufferData(U.PIXEL_PACK_BUFFER,Se.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),U.readPixels(V,j,Q,X,Le.convert(Qe),Le.convert(Ye),0);let At=_!==null?me.get(_).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,At);let Ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qu(U,Ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Se),U.deleteBuffer(lt),U.deleteSync(Ot),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,j=0){let Q=Math.pow(2,-j),X=Math.floor(C.image.width*Q),Se=Math.floor(C.image.height*Q),De=V!==null?V.x:0,Ge=V!==null?V.y:0;Te.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,De,Ge,X,Se),we.unbindTexture()};let ep=U.createFramebuffer(),tp=U.createFramebuffer();this.copyTextureToTexture=function(C,V,j=null,Q=null,X=0,Se=null){Se===null&&(X!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=X,X=0):Se=0);let De,Ge,Be,Je,Qe,Ye,lt,At,Ot,Ht=C.isCompressedTexture?C.mipmaps[Se]:C.image;if(j!==null)De=j.max.x-j.min.x,Ge=j.max.y-j.min.y,Be=j.isBox3?j.max.z-j.min.z:1,Je=j.min.x,Qe=j.min.y,Ye=j.isBox3?j.min.z:0;else{let Ln=Math.pow(2,-X);De=Math.floor(Ht.width*Ln),Ge=Math.floor(Ht.height*Ln),C.isDataArrayTexture?Be=Ht.depth:C.isData3DTexture?Be=Math.floor(Ht.depth*Ln):Be=1,Je=0,Qe=0,Ye=0}Q!==null?(lt=Q.x,At=Q.y,Ot=Q.z):(lt=0,At=0,Ot=0);let It=Le.convert(V.format),Ke=Le.convert(V.type),Ft;V.isData3DTexture?(Te.setTexture3D(V,0),Ft=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Te.setTexture2DArray(V,0),Ft=U.TEXTURE_2D_ARRAY):(Te.setTexture2D(V,0),Ft=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let xt=U.getParameter(U.UNPACK_ROW_LENGTH),En=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Es=U.getParameter(U.UNPACK_SKIP_PIXELS),Tn=U.getParameter(U.UNPACK_SKIP_ROWS),mr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ht.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ye);let Bt=C.isDataArrayTexture||C.isData3DTexture,xn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Ln=me.get(C),hn=me.get(V),gn=me.get(Ln.__renderTarget),vc=me.get(hn.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,vc.__webglFramebuffer);for(let Wi=0;Wi<Be;Wi++)Bt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(C).__webglTexture,X,Ye+Wi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(V).__webglTexture,Se,Ot+Wi)),U.blitFramebuffer(Je,Qe,De,Ge,lt,At,De,Ge,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||me.has(C)){let Ln=me.get(C),hn=me.get(V);we.bindFramebuffer(U.READ_FRAMEBUFFER,ep),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,tp);for(let gn=0;gn<Be;gn++)Bt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ln.__webglTexture,X,Ye+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ln.__webglTexture,X),xn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,Se,Ot+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,Se),X!==0?U.blitFramebuffer(Je,Qe,De,Ge,lt,At,De,Ge,U.COLOR_BUFFER_BIT,U.NEAREST):xn?U.copyTexSubImage3D(Ft,Se,lt,At,Ot+gn,Je,Qe,De,Ge):U.copyTexSubImage2D(Ft,Se,lt,At,Je,Qe,De,Ge);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xn?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ft,Se,lt,At,Ot,De,Ge,Be,It,Ke,Ht.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,Se,lt,At,Ot,De,Ge,Be,It,Ht.data):U.texSubImage3D(Ft,Se,lt,At,Ot,De,Ge,Be,It,Ke,Ht):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Se,lt,At,De,Ge,It,Ke,Ht.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Se,lt,At,Ht.width,Ht.height,It,Ht.data):U.texSubImage2D(U.TEXTURE_2D,Se,lt,At,De,Ge,It,Ke,Ht);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,En),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Es),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,mr),Se===0&&V.generateMipmaps&&U.generateMipmap(Ft),we.unbindTexture()},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&Te.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Te.setTextureCube(C,0):C.isData3DTexture?Te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Te.setTexture2DArray(C,0):Te.setTexture2D(C,0),we.unbindTexture()},this.resetState=function(){R=0,y=0,_=null,we.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var U_=`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`,F_=`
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
}`,cc=class{constructor(e){this.canvas=e,this.renderer=new rc({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Ze,this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ra,this.renderer.shadowMap.autoUpdate=!1,this._shadowTick=0,this.scene=new Br,this.scene.fog=new Fr(14148330,280,1250),this.camera=new Vt(62,1,.15,3e3),this.camera.position.set(0,6,-14),this.clock=new Kr,this.updaters=[],this._acc=0,this.sunDir=new N(-.62,.34,.71).normalize(),this._setupSky(),this._setupLights(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),200))}_setupSky(){let e=new kt(2200,32,20);this.skyMat=new an({vertexShader:U_,fragmentShader:F_,side:sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new pe(2973586)},horizon:{value:new pe(16765860)},bottom:{value:new pe(11045488)},sunDir:{value:this.sunDir.clone()},sunColor:{value:new pe(16764820)},night:{value:0},time:{value:0}}}),this.sky=new le(e,this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky)}_setupLights(){let e=new qr(16769728,8022614,1.6);this.hemi=e,this.scene.add(e);let t=new Bi(16764820,2.6);t.position.copy(this.sunDir).multiplyScalar(120),t.castShadow=!0;let n=22;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.camera.near=1,t.shadow.camera.far=260,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-4e-4,t.shadow.normalBias=.05,this.sun=t,this.scene.add(t),this.scene.add(t.target);let i=new Bi(16758904,.42);i.position.set(.5,-.4,-.6),this.scene.add(i)}setTimeOfDay(e){let t=[{t:0,elev:.24,sun:16761994,sunI:2.2,hs:16766644,hg:7035980,hi:.8,top:2778022,hor:16763290,fog:15124646,exp:1.05,night:.4},{t:.25,elev:.88,sun:16774888,sunI:3.4,hs:12442096,hg:9406328,hi:1.05,top:3113164,hor:14084598,fog:13624046,exp:1.06,night:0},{t:.5,elev:.42,sun:16766886,sunI:2.9,hs:16769220,hg:8220254,hi:.92,top:2845870,hor:16767150,fog:14468262,exp:1.05,night:.12},{t:.7,elev:.14,sun:12618408,sunI:1.2,hs:6974098,hg:4341840,hi:1.45,top:1317939,hor:6965850,fog:3814472,exp:1.16,night:.6},{t:.82,elev:.16,sun:16756848,sunI:.8,hs:8153686,hg:3813928,hi:1.55,top:1317932,hor:3025464,fog:2367270,exp:1.3,night:1},{t:.95,elev:.14,sun:12619888,sunI:.6,hs:6969930,hg:2761756,hi:1.05,top:1186344,hor:3419188,fog:2498602,exp:1.2,night:.88}],n=(e%1+1)%1,i=t[t.length-1],r=t[0],o=0;for(let u=0;u<t.length;u++){let h=t[u],f=t[(u+1)%t.length],p=h.t,x=f.t>h.t?f.t:f.t+1;if(n>=p&&n<x){i=h,r=f,o=(n-p)/(x-p);break}}let a=(u,h)=>u+(h-u)*o,l=(u,h)=>new pe(u).lerp(new pe(h),o),c=a(i.elev,r.elev);return this.sunDir.set(-.62,c,.71).normalize(),this.sun.color.copy(l(i.sun,r.sun)),this.sun.intensity=a(i.sunI,r.sunI),this.hemi&&(this.hemi.color.copy(l(i.hs,r.hs)),this.hemi.groundColor.copy(l(i.hg,r.hg)),this.hemi.intensity=a(i.hi,r.hi)),this.skyMat.uniforms.top.value.copy(l(i.top,r.top)),this.skyMat.uniforms.horizon.value.copy(l(i.hor,r.hor)),this.skyMat.uniforms.sunColor.value.copy(this.sun.color),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.scene.fog.color.copy(l(i.fog,r.fog)),this.renderer.toneMappingExposure=a(i.exp,r.exp),this.nightness=a(i.night,r.night),this.skyMat&&(this.skyMat.uniforms.night.value=this.nightness),this.nightness}followShadows(e){let t=this.sun;t.position.copy(e).addScaledVector(this.sunDir,110),t.target.position.copy(e),t.target.updateMatrixWorld()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))}onUpdate(e){this.updaters.push(e)}start(){let e=()=>{requestAnimationFrame(e);let t=Math.min(this.clock.getDelta(),.05);this.skyMat&&(this.skyMat.uniforms.time.value+=t);for(let n of this.updaters)n(t);this.renderer.render(this.scene,this.camera)};e()}stats(){let e=this.renderer.info;return{calls:e.render.calls,tris:e.render.triangles,geoms:e.memory.geometries,tex:e.memory.textures}}};var lc=class{constructor(){this.keys=new Set,this.touch={left:!1,right:!1,gas:!1,brake:!1,hand:!1},this.tilt=0,this.tiltOn=!1,this.tiltDead=.1,this.events=[],window.addEventListener("keydown",i=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(i.key)&&i.preventDefault(),this.keys.add(i.key.toLowerCase()),i.key.toLowerCase()==="c"&&this.events.push("camera"),i.key.toLowerCase()==="r"&&this.events.push("reset"),i.key.toLowerCase()==="h"&&this.events.push("horn"),i.key.toLowerCase()==="f"&&this.events.push("exit")}),window.addEventListener("keyup",i=>this.keys.delete(i.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),document.querySelectorAll("[data-k]").forEach(i=>{let r=i.dataset.k,o=l=>{l.preventDefault(),this.touch[r]=!0,i.classList.add("on")},a=l=>{l.preventDefault(),this.touch[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("pointerleave",a)});let e=document.getElementById("btn-cam");e&&e.addEventListener("click",()=>this.events.push("camera"));let t=document.getElementById("btn-exit");t&&t.addEventListener("click",()=>this.events.push("exit"));let n=document.getElementById("btn-tilt");n&&n.addEventListener("click",()=>this.events.push("tilt")),this._onOrient=i=>{if(!this.tiltOn)return;let r=typeof i.gamma=="number"?i.gamma:0;i.screenOrientation&&typeof i.screenOrientation.angle=="number"&&i.screenOrientation.angle===90&&(r=-r);let o=3.5,a=26,l=0;Math.abs(r)>o&&(l=(r-Math.sign(r)*o)/(a-o)),this.tilt=Math.max(-1,Math.min(1,l))},window.addEventListener("deviceorientation",this._onOrient)}get throttle(){let e=this.keys;return e.has("w")||e.has("arrowup")||this.touch.gas?1:0}get brake(){let e=this.keys;return e.has("s")||e.has("arrowdown")||this.touch.brake?1:0}get steer(){let e=this.keys,t=e.has("a")||e.has("arrowleft")||this.touch.left,n=e.has("d")||e.has("arrowright")||this.touch.right,i=(t?1:0)-(n?1:0);return this.tiltOn&&Math.abs(this.tilt)>.06?-this.tilt:i}get handbrake(){return this.keys.has(" ")||this.touch.hand}async enableTilt(){try{let e=window.DeviceOrientationEvent;return e?typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted"?"denied":(this.tiltOn=!0,"on"):"unsupported"}catch{return"error"}}disableTilt(){this.tiltOn=!1,this.tilt=0}drain(){let e=this.events;return this.events=[],e}};function pt(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ut,c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Pd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let g=0;g<o[u].length;++g)p.push(o[u][g][f]);let x=Pd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Pd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new vt(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let x=0;x<t;x++){let g=u.getComponent(f,x);a.setComponent(f+h,x,g)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Ul(s,e){if(e===fl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===sr||e===no){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===sr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Mn(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function B_(s,e,t,n,i){let r=s.getImageData(0,0,e,t),o=r.data;for(let a=0;a<o.length;a+=4){let l=(Math.random()-.5)*n;o[a]+=l,o[a+1]+=l,o[a+2]+=l,i!=null&&(o[a+3]=i)}s.putImageData(r,0,0)}function Ld(){let e=Mn(512,512),t=e.getContext("2d");t.fillStyle="#6b6963",t.fillRect(0,0,512,512);for(let i=0;i<26;i++){let r=Math.random()*512,o=Math.random()*512,a=50+Math.random()*140,c=Math.random()<.55?"78,76,71":"124,121,113",u=.1+Math.random()*.12;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){let p=t.createRadialGradient(r+h*512,o+f*512,0,r+h*512,o+f*512,a);p.addColorStop(0,`rgba(${c},${u})`),p.addColorStop(1,`rgba(${c},0)`),t.fillStyle=p,t.beginPath(),t.arc(r+h*512,o+f*512,a,0,7),t.fill()}}for(let i=0;i<7;i++){let r=50+Math.random()*130,o=40+Math.random()*110,a=Math.random()*(512-r),l=Math.random()*(512-o);t.save(),t.beginPath(),t.moveTo(a,l);for(let u=0;u<=8;u++)t.lineTo(a+r*u/8,l+(Math.random()-.5)*6);for(let u=0;u<=8;u++)t.lineTo(a+r+(Math.random()-.5)*6,l+o*u/8);for(let u=8;u>=0;u--)t.lineTo(a+r*u/8,l+o+(Math.random()-.5)*6);for(let u=8;u>=0;u--)t.lineTo(a+(Math.random()-.5)*6,l+o*u/8);t.closePath();let c=Math.random()<.5?"96,93,87":"84,82,77";t.fillStyle=`rgba(${c},${.16+Math.random()*.14})`,t.fill(),t.restore()}for(let i=0;i<2600;i++){let r=1.4+Math.random()*2.8,o=78+Math.random()*52;t.fillStyle=`rgba(${o},${o-2},${o-6},${.1+Math.random()*.16})`,t.beginPath(),t.arc(Math.random()*512,Math.random()*512,r,0,7),t.fill()}for(let i=0;i<5e3;i++){let r=70+Math.random()*70;t.fillStyle=`rgba(${r},${r-2},${r-5},0.35)`,t.fillRect(Math.random()*512,Math.random()*512,1,1)}for(let i=0;i<5;i++){t.strokeStyle=`rgba(42,40,38,${.1+Math.random()*.08})`,t.lineWidth=1+Math.random()*1;let r=512*.25+Math.random()*512*.5,o=512*.25+Math.random()*512*.5;t.beginPath(),t.moveTo(r,o);for(let a=0;a<5;a++)r+=(Math.random()-.5)*40,o+=(Math.random()-.5)*40,t.lineTo(r,o);t.stroke()}let n=new mt(e);return n.wrapS=n.wrapT=$t,n.colorSpace=Ze,n.anisotropy=4,n}function Dd(){let e=Mn(256,256),t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,256,256);for(let i=0;i<90;i++){let r=Math.random()*256,o=Math.random()*256,a=18+Math.random()*70,l=t.createRadialGradient(r,o,0,r,o,a),c=Math.random()<.6?233:252;l.addColorStop(0,`rgba(${c},${c-3},${c-10},0.55)`),l.addColorStop(1,`rgba(${c},${c-3},${c-10},0)`),t.fillStyle=l,t.beginPath(),t.arc(r,o,a,0,7),t.fill()}for(let i=0;i<40;i++){t.strokeStyle=`rgba(214,209,199,${.07+Math.random()*.09})`,t.lineWidth=1+Math.random()*2.6;let r=Math.random()*256;t.beginPath(),t.moveTo(0,r),t.lineTo(256,r+(Math.random()-.5)*12),t.stroke()}for(let i=0;i<600;i++){let r=198+Math.random()*44;t.fillStyle=`rgba(${r},${r},${r-8},0.3)`,t.fillRect(Math.random()*256,Math.random()*256,1.7,1.7)}let n=new mt(e);return n.wrapS=n.wrapT=$t,n.colorSpace=Ze,n.anisotropy=4,n}function Nd(){let e=Mn(512,512),t=e.getContext("2d");t.fillStyle="#6e6960",t.fillRect(0,0,512,512);let n=64,i=3,r=512/n,o=512/n,a=new Array(r*o).fill(!1),l=(h,f)=>(h%r+r)%r+(f%o+o)%o*r,c=(h,f,p,x,g)=>{let m=158+g*46;t.fillStyle=`rgb(${m},${m-7},${m-16})`,t.fillRect(h+i/2,f+i/2,p-i,x-i),t.fillStyle="rgba(255,255,255,0.16)",t.fillRect(h+i/2,f+i/2,p-i,2),t.fillStyle="rgba(0,0,0,0.20)",t.fillRect(h+i/2,f+x-i/2-2,p-i,2)};for(let h=0;h<o;h++)for(let f=0;f<r;f++){if(a[l(f,h)])continue;let p=(f+h)%2===0,x=(f*7+h*13)%5/5-.5;p?(c(f*n,h*n,n*2,n,x),a[l(f,h)]=!0,a[l(f+1,h)]=!0):(c(f*n,h*n,n,n*2,x),a[l(f,h)]=!0,a[l(f,h+1)]=!0)}B_(t,512,512,10);let u=new mt(e);return u.wrapS=u.wrapT=$t,u.colorSpace=Ze,u.anisotropy=8,u}function Ud(){let t=Mn(128,160),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,128,160),n.fillStyle="#cfc7b6",n.fillRect(6,6,116,148);let i=n.createLinearGradient(0,0,128,160);i.addColorStop(0,"#8fa9bd"),i.addColorStop(.42,"#4d6678"),i.addColorStop(.55,"#33454f"),i.addColorStop(1,"#20303a"),n.fillStyle=i,n.fillRect(12,12,104,136),n.globalAlpha=.28,n.fillStyle="#dfeefb",n.beginPath(),n.moveTo(16,12),n.lineTo(58,12),n.lineTo(30,148),n.lineTo(12,148),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd",n.fillRect(128/2-3,12,6,136),n.fillRect(12,160*.42,104,5),n.fillStyle="rgba(0,0,0,0.18)",n.fillRect(6,148,116,6);let r=new mt(t);return r.colorSpace=Ze,r.anisotropy=4,r}var Fd=[["\u0645\u0637\u0639\u0645 \u0627\u0644\u0623\u0635\u064A\u0644","#8f2f1f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0646\u0648\u0631","#1f6b45"],["\u0635\u064A\u062F\u0644\u064A\u0629 \u0627\u0644\u0634\u0641\u0627\u0621","#1b5f8f"],["\u062D\u0644\u0627\u0642 \u0627\u0644\u0623\u0633\u0637\u0649 \u0645\u062D\u0645\u0648\u062F","#4a2c6b"],["\u0643\u0634\u0631\u064A \u0623\u0628\u0648 \u0637\u0627\u0631\u0642","#a4561a"],["\u0645\u0648\u0628\u0627\u064A\u0644\u0627\u062A \u0627\u0644\u0633\u0644\u0627\u0645","#173f6b"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u062C\u0631","#8a6b1f"],["\u0643\u0627\u0641\u064A\u0647 \u0646\u062C\u0645\u0629","#6b1f4a"],["\u0648\u0631\u0634\u0629 \u0625\u0637\u0627\u0631\u0627\u062A","#2f2f33"],["\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0631\u062D\u0645\u0629","#1f4f6b"],["\u0641\u0643\u0647\u0627\u0646\u064A \u0627\u0644\u0628\u0631\u0643\u0629","#2f7a2f"],["\u0639\u0635\u064A\u0631 \u0627\u0644\u0645\u0627\u0646\u062C\u0648","#b06b12"],["\u0633\u0645\u0643 \u0628\u062D\u0631\u064A","#12506b"],["\u0643\u0648\u0627\u0641\u064A\u0631 \u0645\u0644\u0643\u0629","#7a1f5f"],["\u0623\u062F\u0648\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629","#5a4a2f"],["\u062C\u0632\u0627\u0631 \u0627\u0644\u0637\u064A\u0628","#8f1f2f"],["\u0633\u0648\u0628\u0631 \u0645\u0627\u0631\u0643\u062A \u0627\u0644\u0645\u062F\u064A\u0646\u0629","#166b6b"],["\u062A\u0648\u0643 \u062A\u0648\u0643","#b5860f"],["\u0645\u0644\u062D\u0645\u0629 \u0627\u0644\u062D\u0627\u062C \u0633\u064A\u062F","#7f2b1f"],["\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0644\u0645","#2b3f6b"],["\u0646\u0638\u0627\u0631\u0627\u062A \u0627\u0644\u0639\u064A\u0648\u0646","#1f5f5f"],["\u0639\u0637\u0627\u0631\u0629 \u0627\u0628\u0646 \u0633\u064A\u0646\u0627","#4f6b1f"],["\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u0634\u0627\u0631\u0639","#a33a12"],["\u0641\u0648\u0644 \u0648\u0637\u0639\u0645\u064A\u0629","#6b4a12"],["\u0645\u0634\u0648\u064A\u0627\u062A \u0627\u0644\u0634\u0631\u0642","#7a2418"],["\u0642\u0647\u0648\u0629 \u0627\u0644\u0628\u0627\u0634\u0627","#3f2a18"],["\u0645\u062D\u0644 \u0630\u0647\u0628","#8a7320"],["\u062C\u0632\u0645 \u0648\u0623\u062D\u0630\u064A\u0629","#33455f"],["\u0645\u0641\u0631\u0648\u0634\u0627\u062A \u0627\u0644\u0646\u064A\u0644","#5f2f5f"],["\u062F\u0647\u0627\u0646\u0627\u062A \u0648\u062F\u064A\u0643\u0648\u0631","#1f6b3a"],["\u0633\u0628\u0627\u0643\u0629 \u0648\u0643\u0647\u0631\u0628\u0627\u0621","#2f4f7f"],["\u062F\u0644\u064A\u0641\u0631\u064A \u0633\u0631\u064A\u0639","#b03020"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u062D\u0631\u0645\u064A\u0646","#7f5f1f"],["\u0623\u064A\u0633 \u0643\u0631\u064A\u0645","#b03f6b"],["\u0633\u0627\u0646\u062F\u0648\u064A\u062A\u0634 \u0634\u0627\u0648\u0631\u0645\u0627","#8f4f1f"],["\u0645\u0637\u0639\u0645 \u0628\u062D\u0631\u064A","#124a6b"],["\u062A\u0644\u064A\u0641\u0648\u0646\u0627\u062A \u0635\u064A\u0627\u0646\u0629","#2a2a2f"],["\u0642\u0637\u0639 \u063A\u064A\u0627\u0631","#3f3f1f"],["\u0645\u0643\u062A\u0628\u0629 \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A","#1f4a7a"],["\u062D\u0644\u0648\u0627\u0646\u064A","#a02f4f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u062A\u0648\u0641\u064A\u0642","#1f7a3f"],["\u0645\u0637\u0639\u0645 \u0647\u0646\u062F\u064A","#8f5f1f"],["\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0643\u0648\u0631\u0646\u064A\u0634","#1f5a6b"],["\u0645\u062D\u0644 \u0648\u0631\u062F","#7a1f3f"],["\u0633\u0645\u0643\u0629 \u0648\u0637\u0639\u0645\u064A\u0629","#a04a12"],["\u0645\u0631\u0643\u0632 \u062E\u062F\u0645\u0629 \u0633\u064A\u0627\u0631\u0627\u062A","#2f3f4f"],["\u0645\u0639\u0631\u0636 \u0633\u064A\u0627\u0631\u0627\u062A","#1f2f5f"],["\u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0648\u0623\u062F\u0648\u0627\u062A","#4f5f2f"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0622\u063A\u0627","#8a5a1f"],["\u0639\u0635\u0627\u0626\u0631 \u0637\u0628\u064A\u0639\u064A\u0629","#3f7a1f"],["\u0634\u0627\u0648\u0631\u0645\u0627 \u0627\u0644\u0634\u0627\u0645","#8f2a2a"],["\u0645\u0637\u0639\u0645 \u0628\u064A\u062A\u0632\u0627","#a03030"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u062D\u0627\u062C \u0639\u0644\u064A","#1f6b55"],["\u0645\u062D\u0644 \u0639\u0637\u0648\u0631","#6b1f6b"],["\u0633\u0627\u0639\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631","#2a3a5f"],["\u062F\u0648\u0627\u0621 \u0628\u064A\u0637\u0631\u064A","#1f5f3f"],["\u0623\u062F\u0648\u0627\u062A \u0645\u062F\u0631\u0633\u064A\u0629","#2f5f8f"],["\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u0644\u0627\u062D","#7f6a2f"],["\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0634\u0628\u0627\u0628","#3f1f5f"],["\u0645\u0637\u0639\u0645 \u0633\u0645\u0643","#12406b"],["\u0645\u062D\u0644 \u0623\u0644\u0639\u0627\u0628","#a03f1f"],["\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0623\u0645\u0627\u0646\u0629","#1f7a5f"],["\u063A\u064A\u0627\u0631 \u0632\u064A\u062A","#2f2f2f"],["\u0645\u062D\u0644 \u0646\u0638\u0627\u0631\u0627\u062A","#1f4f5f"],["\u062D\u0644\u0627\u0642 \u0633\u062A\u0627\u064A\u0644","#4a1f6b"]];function cr(){let t=Mn(2048,2048),n=t.getContext("2d");n.fillStyle="#111",n.fillRect(0,0,2048,2048);let i=512,r=128;Fd.forEach(([a,l],c)=>{let u=c%4,h=Math.floor(c/4),f=u*i,p=h*r;n.save(),n.beginPath(),n.rect(f,p,i,r),n.clip(),n.fillStyle=l,n.fillRect(f,p,i,r),n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=5,n.strokeRect(f+8,p+8,i-16,r-16),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.direction="rtl";let x=62;for(n.font=`700 ${x}px Cairo, sans-serif`;n.measureText(a).width>i-46&&x>24;)x-=3,n.font=`700 ${x}px Cairo, sans-serif`;n.shadowColor="rgba(0,0,0,0.35)",n.shadowBlur=6,n.translate(f+i/2,p+r/2+2),n.scale(-1,1),n.fillText(a,0,0),n.restore()});let o=new mt(t);return o.colorSpace=Ze,o.anisotropy=8,o}function hc(s){let n=s%4,i=Math.floor(s/4),r=n*.25,o=1-(i+1)*.0625;return[r,o,r+.25,o+.0625]}var uc=Fd.length;function Bd(s,e,t,n,i){let r=s.createLinearGradient(e,t,e+n*.6,t+i);return r.addColorStop(0,"#9db6c8"),r.addColorStop(.4,"#4e6878"),r.addColorStop(.6,"#2d3f49"),r.addColorStop(1,"#1e2d36"),r}function Od(){let t=Mn(96,96),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,96,96),n.fillStyle="#cfc7b6",n.fillRect(5,5,86,86),n.fillStyle=Bd(n,10,10,76,76),n.fillRect(10,10,76,76),n.globalAlpha=.3,n.fillStyle="#e6f2fb",n.beginPath(),n.moveTo(12,10),n.lineTo(44,10),n.lineTo(22,86),n.lineTo(10,86),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd",n.fillRect(10,96/2-2,76,4);let i=new mt(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Fl(){let t=Mn(192,128),n=t.getContext("2d");n.fillStyle="#efe9dc",n.fillRect(0,0,192,128),n.fillStyle="#cfc7b6",n.fillRect(5,5,182,118);for(let r=0;r<3;r++)n.fillStyle=Bd(n,8+r*56,10,56,108),n.fillRect(8+r*56+1,10,54,108);n.globalAlpha=.26,n.fillStyle="#e6f2fb",n.beginPath(),n.moveTo(12,10),n.lineTo(52,10),n.lineTo(30,118),n.lineTo(10,118),n.closePath(),n.fill(),n.globalAlpha=1,n.fillStyle="#e3dccd";for(let r=1;r<3;r++)n.fillRect(8+r*(168/3)-2,10,5,108);let i=new mt(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Hd(){let t=Mn(128,150),n=t.getContext("2d");n.fillStyle="#e6dfd0",n.fillRect(0,0,128,150),n.fillStyle="#8a6a4a",n.fillRect(6,6,116,138);for(let r=8;r<142;r+=7)n.fillStyle=r/7%2===0?"#a8835c":"#97744f",n.fillRect(8,r,112,5);n.fillStyle="#6f533a",n.fillRect(128/2-2,6,4,138),n.fillStyle="#4a3a2a",n.fillRect(6,22,10,8),n.fillRect(6,118,10,8);let i=new mt(t);return i.colorSpace=Ze,i.anisotropy=4,i}function zd(){let t=Mn(128,160),n=t.getContext("2d");n.fillStyle="#6b4a2a",n.fillRect(0,0,128,160),n.fillStyle="#2a1c10";for(let r=6;r<154;r+=10)for(let o=6;o<122;o+=10)n.beginPath(),n.moveTo(o+5,r),n.lineTo(o+10,r+5),n.lineTo(o+5,r+10),n.lineTo(o,r+5),n.closePath(),n.fill();n.strokeStyle="#8a6236",n.lineWidth=4,n.strokeRect(2,2,124,156);let i=new mt(t);return i.colorSpace=Ze,i.anisotropy=4,i}function kd(){let t=Mn(64,128),n=t.getContext("2d");n.clearRect(0,0,64,128);let i=n.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(60,48,38,0.55)"),i.addColorStop(.35,"rgba(60,48,38,0.3)"),i.addColorStop(1,"rgba(60,48,38,0)"),n.fillStyle=i,n.fillRect(0,0,64,128);for(let a=0;a<26;a++){let l=Math.random()*64;n.strokeStyle=`rgba(50,40,30,${.05+Math.random()*.14})`,n.lineWidth=1+Math.random()*2.5,n.beginPath(),n.moveTo(l,0),n.lineTo(l+(Math.random()-.5)*6,128*(.4+Math.random()*.6)),n.stroke()}let r=n.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.2,"rgba(0,0,0,1)"),r.addColorStop(.8,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,64,128),n.globalCompositeOperation="source-over";let o=new mt(t);return o.colorSpace=Ze,o}function Bl(){let e=Mn(128,128),t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,226,180,0.95)"),n.addColorStop(.45,"rgba(255,214,150,0.45)"),n.addColorStop(1,"rgba(255,200,130,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new mt(e);return i.colorSpace=Ze,i}function Gd(){let t=Mn(256,96),n=t.getContext("2d");n.clearRect(0,0,256,96),n.strokeStyle="#4e7a34",n.lineWidth=5,n.beginPath(),n.moveTo(4,96/2),n.lineTo(250,96/2),n.stroke();for(let r=0;r<44;r++){let o=r/44,a=8+o*234,l=(1-Math.abs(o-.45)*1.25)*40+8;for(let c of[-1,1]){let u=92+Math.random()*55;n.strokeStyle=`rgb(${38+Math.random()*30},${u},${34+Math.random()*26})`,n.lineWidth=2.4+Math.random()*1.8,n.beginPath(),n.moveTo(a,96/2),n.quadraticCurveTo(a+8,96/2+c*l*.55,a+20,96/2+c*l),n.stroke()}}let i=new mt(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Vd(){let t=Mn(64,256),n=t.getContext("2d");n.fillStyle="#7a6549",n.fillRect(0,0,64,256);for(let r=0;r<256;r+=12)n.fillStyle=`rgba(60,48,34,${.25+Math.random()*.3})`,n.fillRect(0,r,64,5+Math.random()*3),n.fillStyle=`rgba(150,130,100,${.15+Math.random()*.2})`,n.fillRect(0,r+6,64,2);let i=new mt(t);return i.wrapS=i.wrapT=$t,i.colorSpace=Ze,i}function Wd(){let t=Mn(256,128),n=t.getContext("2d");n.clearRect(0,0,256,128),n.strokeStyle="#2b2f33",n.lineWidth=9;for(let r=16;r<256;r+=44)n.beginPath(),n.moveTo(r,8),n.lineTo(r,120),n.stroke();n.lineWidth=14,n.beginPath(),n.moveTo(0,12),n.lineTo(256,12),n.stroke(),n.beginPath(),n.moveTo(0,116),n.lineTo(256,116),n.stroke();let i=new mt(t);return i.colorSpace=Ze,i.anisotropy=4,i}var He={aveX:[-450,-300,-150,0,150,300,450],stZ:[-300,-195,-90,15,120,225,330],aveW:22,stW:14,cornicheZ:-300,cornicheW:30,sidewalk:4.5,curbH:.16};function O_(s){return s===He.cornicheZ}function Lt(s){return O_(s)?He.cornicheW:He.stW}function Ms(s,e,t,n,i,r=8){let o=new $e(s,e,1,1);o.rotateX(-Math.PI/2),o.translate(t,i,n);let a=o.attributes.uv;for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*(s/r),a.getY(l)*(e/r));return o}function bs(s,e,t,n,i,r){let o=new oe(s,e,t);return o.translate(n,i,r),o}function Xd(s){let e=He,t=[],n=[],i=[],r=[],o=[],a=[],l=e.aveX[0]-70,c=e.aveX[e.aveX.length-1]+70,u=e.stZ[0]-34,h=e.stZ[e.stZ.length-1]+70,f=Ms(c-l+400,h-u+400,(l+c)/2,(u+h)/2,-.05,30),p=new he({color:7300439,roughness:1}),x=new le(f,p);x.receiveShadow=!0,s.add(x);for(let y of e.aveX)t.push(Ms(e.aveW,h-u,y,(u+h)/2,0,16));for(let y of e.stZ){let _=Lt(y);t.push(Ms(c-l,_,(l+c)/2,y,0,16))}let g=[];for(let y=0;y<e.aveX.length-1;y++)for(let _=0;_<e.stZ.length-1;_++){let w=e.aveX[y]+e.aveW/2,I=e.aveX[y+1]-e.aveW/2,L=e.stZ[_]+Lt(e.stZ[_])/2,D=e.stZ[_+1]-Lt(e.stZ[_+1])/2;g.push({x0:w,x1:I,z0:L,z1:D,i:y,j:_});let B=I-w,F=D-L,z=(w+I)/2,G=(L+D)/2;n.push(Ms(B,F,z,G,e.curbH,2.2)),i.push(bs(B,e.curbH,.28,z,e.curbH/2,L+.14)),i.push(bs(B,e.curbH,.28,z,e.curbH/2,D-.14)),i.push(bs(.28,e.curbH,F,w+.14,e.curbH/2,G)),i.push(bs(.28,e.curbH,F,I-.14,e.curbH/2,G))}let m=2.2;for(let y of e.aveX)for(let _=0;_<e.stZ.length-1;_++){let w=e.stZ[_]+Lt(e.stZ[_])/2+5,I=e.stZ[_+1]-Lt(e.stZ[_+1])/2-5;if(I-w<6)continue;let L=(w+I)/2,D=I-w;o.push(bs(m,.28,D,y,.14,L)),a.push({x0:y-m/2,x1:y+m/2,z0:L-D/2,z1:L+D/2}),o.push(bs(m+.1,.3,.6,y,.15,w+.3)),o.push(bs(m+.1,.3,.6,y,.15,I-.3))}let d=(y,_,w,I)=>{let L=Ms(I==="z"?.16:w,I==="z"?w:.16,y,_,.015,1e3);r.push(L)};for(let y of e.aveX)for(let _=u;_<h;_+=9){if(Fn(y,_,12))continue;let w=2.4+Math.random()*1.4;d(y-5.6,_,w,"z"),d(y+5.6,_,2.4+Math.random()*1.4,"z")}for(let y of e.stZ)for(let _=l;_<c;_+=9)Fn(_,y,12)||d(_,y,2.4+Math.random()*1.4,"x");for(let y of e.aveX)for(let _ of e.stZ){let w=e.aveW/2,I=Lt(_)/2,L=8;for(let D of[-1,1]){let B=_+D*(I+2.4);for(let F=0;F<L;F++){let z=y-w+1.2+F*((e.aveW-2.4)/(L-1));r.push(Ms(.55,3.2,z,B,.016,1e3))}}for(let D of[-1,1]){let B=y+D*(w+2.4);for(let F=0;F<L;F++){let z=_-I+1+F*((Lt(_)-2)/(L-1));r.push(Ms(3.2,.55,B,z,.016,1e3))}}}let M=new he({map:Ld(),color:15920354,roughness:.9,metalness:.02}),v=new he({map:Nd(),color:16777215,roughness:.92}),b=new he({color:12170150,roughness:.9}),E=new he({color:14275261,roughness:.86,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),S=new he({color:10262154,roughness:.95}),A=(y,_,w=!1)=>{let I=new le(pt(y,!1),_);return I.receiveShadow=!0,I.castShadow=w,s.add(I),I};A(t,M),A(n,v),A(i,b,!0),A(o,S,!0),A(r,E);let R=[];for(let y of e.aveX)for(let _ of e.stZ)R.push({x:y,z:_,w:e.aveW,d:Lt(_)});return{blocks:g,medians:a,intersections:R,bounds:{X0:l,X1:c,Z0:u,Z1:h}}}function Fn(s,e,t=12){let n=He;for(let i of n.aveX)if(!(Math.abs(s-i)>n.aveW/2+t)){for(let r of n.stZ)if(Math.abs(e-r)<Lt(r)/2+t)return!0}return!1}var bn=(s,e)=>s+Math.random()*(e-s),Ol=s=>s[Math.random()*s.length|0],H_=[13778751,14723132,4161359,14209732,4157375,11550832,9067176,14711356,4890792,13221962,15787730,6982218],qd={grocery:{wall:14209212,floor:10130568,shelf:10122312,goods:H_,glass:!0,rail:!1},pharmacy:{wall:15002340,floor:12106936,shelf:14342870,goods:[15921906,4169583,10475200,14215408,4885098],glass:!0,rail:!1},juice:{wall:15258796,floor:11049080,shelf:13215850,goods:[14711324,15777824,13778751,9093194,15786144],glass:!0,rail:!1},clothes:{wall:14208214,floor:10523800,shelf:9079442,goods:[11553386,4876954,14209732,6982250,14729328,3816004],glass:!0,rail:!0},cafe:{wall:14206120,floor:9071178,shelf:6965810,goods:[9067066,13215850,4864554,14209732],glass:!1,rail:!1},bakery:{wall:14865076,floor:10522744,shelf:13213802,goods:[14198880,12618314,15255696,11040832],glass:!0,rail:!1}};function yt(s,e,t,n,i,r,o,a,l=0){let c=new oe(e,t,n),u=new pe(a),h=c.attributes.position.count,f=new Float32Array(h*3);for(let p=0;p<h;p++)f[p*3]=u.r,f[p*3+1]=u.g,f[p*3+2]=u.b;c.setAttribute("color",new vt(f,3)),l&&c.rotateY(l),c.translate(i,r,o),s.push(c)}function dc(s,e,t,n,i,r,o,a=10){let l=new nt(e,e,t,a),c=new pe(o),u=l.attributes.position.count,h=new Float32Array(u*3);for(let f=0;f<u;f++)h[f*3]=c.r,h[f*3+1]=c.g,h[f*3+2]=c.b;l.setAttribute("color",new vt(h,3)),l.translate(n,i,r),s.push(l)}function z_(s,e,t,n,i,r,o){let a=qd[e]||qd.grocery,l=1.15,c=Math.min(s,7);if(yt(t,c,.06,l,0,.03,l/2,a.floor),yt(t,c,.06,l,0,2.86,l/2,12104356),yt(t,c,2.86,.06,0,1.43,.03,a.wall),yt(t,.06,2.86,l,-c/2+.03,1.43,l/2,a.wall),yt(t,.06,2.86,l,c/2-.03,1.43,l/2,a.wall),yt(t,c-.12,.9,.02,0,.45,l-.02,9076592),yt(t,c-.12,.04,.02,0,.9,l-.02,6248012),yt(o,.13,2.95,.13,-c/2,1.47,l+.02,3817284),yt(o,.13,2.95,.13,c/2,1.47,l+.02,3817284),yt(o,c+.13,.16,.16,0,2.95,l+.02,3817284),yt(o,c+.13,.12,.16,0,.06,l+.02,3817284),a.rail){yt(t,c-.5,.05,.05,0,2.05,.5,9079442);let h=Math.max(4,Math.floor(c/.45));for(let f=0;f<h;f++){let p=-c/2+.45+f*((c-.9)/Math.max(1,h-1));yt(t,bn(.22,.4),bn(.7,1),bn(.12,.2),p,1.5,.5,Ol(a.goods),bn(-.1,.1))}yt(t,Math.min(1.4,c*.5),.92,.42,c*.15,.46,l-.45,9071178)}else if(e==="cafe"){for(let h=0;h<2;h++){let f=-c/2+1+h*Math.max(.9,c-2);dc(t,.32,.05,f,.74,.6,14207920,12),dc(t,.05,.72,f,.36,.6,5921370,8),yt(t,.34,.05,.34,f-.5,.45,.6,6965810),yt(t,.34,.05,.34,f+.5,.45,.6,6965810)}yt(t,Math.min(1.6,c*.55),1,.45,c*.18,.5,.35,6965810)}else{yt(t,c-.3,2.2,.04,0,1.4,.1,6971992);let h=3;for(let f=0;f<h;f++){let p=.75+f*.62;yt(t,c-.5,.05,.34,0,p,.25,a.shelf);let x=Math.max(4,Math.floor((c-.6)/.36));for(let g=0;g<x;g++){if(Math.random()<.2)continue;let m=-c/2+.35+g*((c-.7)/Math.max(1,x-1))+bn(-.03,.03),d=.22+bn(-.03,.05),M=Ol(a.goods),v=Math.random();if(v<.5){let b=bn(.13,.24),E=bn(.16,.26),S=bn(.16,.34);yt(t,b,S,E,m,p+.03+S/2,d,M,bn(-.14,.14))}else if(v<.8){let b=bn(.18,.3);dc(t,bn(.045,.07),b,m,p+.03+b/2,d,M,8)}else{let b=bn(.26,.42);dc(t,bn(.03,.045),b,m,p+.03+b/2,d,M,6)}}}if(yt(t,Math.min(1.9,c*.55),.92,.45,c*.12,.46,l-.42,4151882),yt(t,Math.min(1.9,c*.55)+.1,.06,.52,c*.12,.95,l-.42,14605008),e==="juice"||e==="grocery")for(let f=0;f<3;f++){let p=-c/2+.6+f*.62;yt(t,.5,.3,.34,p,.16,l-.25,11042890),yt(t,.44,.16,.28,p,.38,l-.25,Ol(a.goods))}}e==="pharmacy"&&(yt(t,.12,.62,.03,0,2.1,.07,3120991),yt(t,.62,.12,.03,0,2.1,.07,3120991)),yt(n,c*.5,.05,.2,0,2.78,.6,16773324),yt(n,.45,.14,.45,0,2.56,.6,16769192);let u=new $e(c*.8,1.3);if(u.rotateX(-Math.PI/2),u.translate(0,.055,l+.5),i.push(u),a.glass){let h=new $e(c-.28,2.55);h.translate(0,1.4,l+.03),r.push(h),yt(o,.06,2.55,.06,0,1.4,l+.04,9080982),yt(o,c-.28,.06,.06,0,2.68,l+.04,9080982),yt(o,c-.28,.06,.06,0,.14,l+.04,9080982)}}function Yd(s,e){if(!e.length)return null;let t=190,n=new Map;for(let h of e){let f=Math.floor(h.x/t)+":"+Math.floor(h.z/t);n.has(f)||n.set(f,{x:0,z:0,n:0,parts:[],lights:[],pools:[],glass:[],frames:[]});let p=n.get(f),x=[],g=[],m=[],d=[],M=[];z_(h.w,h.type,x,g,m,d,M);let v=new Oe().compose(new N(h.x,0,h.z),new ut().setFromEuler(new Pt(0,h.ry,0)),new N(1,1,1)),b=(E,S)=>{if(!E.length)return;let A=pt(E,!1);A&&(A.applyMatrix4(v),S.push(A))};b(x,p.parts),b(g,p.lights),b(m,p.pools),b(d,p.glass),b(M,p.frames),p.x+=h.x,p.z+=h.z,p.n++}let i=new qe;i.name="shops";let r=new he({vertexColors:!0,roughness:.88,metalness:.02,side:bt}),o=new he({vertexColors:!0,roughness:.5,metalness:.15}),a=new dt({vertexColors:!0}),l=new he({color:10468556,roughness:.06,metalness:.2,transparent:!0,opacity:.13,side:bt}),c=new dt({color:16770744,transparent:!0,opacity:.18,depthWrite:!1}),u=[];for(let[,h]of n){let f=new qe,p=(x,g,m)=>{if(!x.length)return;let d=pt(x,!1);if(!d)return;let M=new le(d,g);M.castShadow=!!m,f.add(M)};p(h.parts,r,!1),p(h.frames,o,!1),p(h.lights,a,!1),p(h.glass,l,!1),p(h.pools,c,!1),i.add(f),u.push({grp:f,x:h.x/Math.max(1,h.n),z:h.z/Math.max(1,h.n)})}return s.add(i),i.userData.update=h=>{if(!h)return;let f=62;for(let p of u){let x=Math.hypot(p.x-h.x,p.z-h.z)<f;p.grp.visible!==x&&(p.grp.visible=x)}},i}function Zd(){let s=Math.random();return s<.72?0:s<.9?1:2}function je(s,e){return s+Math.random()*(e-s)}function ln(s){return s[Math.random()*s.length|0]}function fn(s){return Math.random()<s}var fc={warm:[14271136,13216126,14930096,12559234,13808780,13349777],cool:[12174023,10990522,13620952,10135469,12766157],terracotta:[11891023,11034434,12615004,10246719,12089946],cream:[15261124,15787730,14602934,14997693],pink:[14270389,13216156,14731453,13874088],white:[15329250,15921388,14605526],olive:[11578764,10328697,12368282],grey:[10132119,9145224,11053220],modern:[15527921,14278883,12831953,11450816,14870762,13621468]},XM=Object.keys(fc),Kd=["std","std","std","small","wide","shutter","mash"],$d=["grocery","grocery","grocery","pharmacy","juice","clothes","cafe","bakery"],Jd=["concrete","concrete","iron","iron","enclosed","french","none","none"],k_=["wide","wide","double","double","residential"],jd={grocery:[1,10,15,16,18,14,9,27,5],pharmacy:[2,20,6,21],juice:[11,33,22,7],clothes:[9,13,27,28,30],cafe:[0,4,24,25,7,34,35,23,17],bakery:[6,32,22,33]};function Qd(s){let e=jd[s]||jd.grocery;return e[Math.random()*e.length|0]}var kl=class{constructor(){this.bodies=[],this.windows={std:[],small:[],wide:[],shutter:[],mash:[],ribbon:[]},this.balconies={concrete:[],iron:[],enclosed:[],french:[]},this.acs=[],this.tanks=[],this.antennas=[],this.dishes=[],this.clothes=[],this.awnings=[],this.shopfronts=[],this.signGeos=[],this.grime=[],this.doors=[],this.bands=[],this.shops=[],this.surrounds=[],this.colliders=[]}addCollider(e,t,n,i,r){let o=Math.round(r/(Math.PI/2))%2!==0,a=o?i:n,l=o?n:i;this.colliders.push({x0:e-a/2,x1:e+a/2,z0:t-l/2,z1:t+l/2})}},ef=new Pt,tf=new ut,nf=new N,sf=new N;function zt(s,e,t,n,i,r,o){return ef.set(0,n,0),tf.setFromEuler(ef),nf.set(s,e,t),sf.set(i,r,o),new Oe().compose(nf,tf,sf)}function Zt(s,e,t,n,i){let r=Math.cos(t),o=Math.sin(t);return[s+n*r+i*o,e-n*o+i*r]}function Hl(s,e,t,n,i,r,o,a){let[l,c,u,h]=hc(a),f=new $e(i,r),p=f.attributes.uv;p.setXY(0,u,h),p.setXY(1,l,h),p.setXY(2,u,c),p.setXY(3,l,c),f.rotateY(o),f.translate(e,t,n),s.signGeos.push(f);let x=new $e(i,r),g=x.attributes.uv;g.setXY(0,l,h),g.setXY(1,u,h),g.setXY(2,l,c),g.setXY(3,u,c),x.rotateY(o+Math.PI),x.translate(e,t,n),s.signGeos.push(x)}function zl(s,e,t,n,i,r,o){let a=o.floors,c=o.ground!=="residential"?4.4:3.6,u=3.15,h=c+(a-1)*u+.6,f=new pe(o.color),p=o.texIdx??0;s.bodies.push({m:zt(e,h/2,t,r,n,h,i),c:f,t:p}),s.addCollider(e,t,n,i,r);let x=.32,g=.85;for(let[R,y,_,w]of[[0,i/2-x/2,n,x],[0,-i/2+x/2,n,x],[n/2-x/2,0,x,i],[-n/2+x/2,0,x,i]]){let[I,L]=Zt(e,t,r,R,y);s.bodies.push({m:zt(I,h+g/2,L,r,_,g,w),c:f.clone().multiplyScalar(.9),t:p})}if(fn(.88)){let R=je(2.2,3.8),y=je(2,3.2),_=je(2.1,2.9),[w,I]=Zt(e,t,r,je(-n/2+R,n/2-R)*.7,je(-i/2+y,i/2-y)*.6);s.bodies.push({m:zt(w,h+_/2,I,r,R,_,y),c:f.clone().multiplyScalar(.86),t:p})}let m=1+Math.floor(Math.random()*3);for(let R=0;R<m;R++){let[y,_]=Zt(e,t,r,je(-n/2+1,n/2-1),je(-i/2+1,i/2-1)),w=Math.random();w<.45?s.tanks.push(zt(y,h+.65,_,0,je(.85,1.15),1,je(.85,1.15))):w<.7?s.dishes.push(zt(y,h+je(.3,.9),_,je(0,6.28),je(.8,1.3),1,1)):s.antennas.push(zt(y,h+2.2,_,0,1,je(.7,1.4),1))}let d=o.window,M=o.balcony,v=Math.max(1,Math.floor((n-1.4)/2.9)),b=(n-1.6)/v,E={std:{w:1.55,h:1.95},small:{w:1,h:1.15},wide:{w:2.35,h:1.7},shutter:{w:1.5,h:1.85},mash:{w:1.7,h:2.1}}[d];if(o.style==="modern")for(let R=1;R<a;R++){let y=c+(R-1)*u+u/2,[_,w]=Zt(e,t,r,0,i/2+.03);s.windows.ribbon.push(zt(_,y,w,r,n-1,Math.min(1.7,u*.66),1)),s.bands.push({m:zt(e,c+(R-1)*u,t,r,n+.06,.1,i+.06),c:f.clone().multiplyScalar(.92)})}else for(let R=1;R<a;R++){let y=c+(R-1)*u+u/2;s.bands.push({m:zt(e,c+(R-1)*u,t,r,n+.1,.16,i+.1),c:f.clone().multiplyScalar(.8)});for(let _=0;_<v;_++){let w=-n/2+.8+b*(_+.5),[I,L]=Zt(e,t,r,w,i/2+.035),D=d==="small"?1:je(.94,1.06);s.windows[d].push(zt(I,y,L,r,E.w*D,E.h*D,1));let[B,F]=Zt(e,t,r,w,i/2+.012);if(s.surrounds.push({m:zt(B,y,F,r,E.w*D*1.16,E.h*D*1.13,1),c:f.clone().multiplyScalar(.72)}),M!=="none"){let[z,G]=Zt(e,t,r,w,i/2+(M==="french"?.22:.52)),k=Math.min(E.w+1,b*.96)*je(.82,1),H=M==="french"?y-.5:y-1.05,$=je(.82,1.18);M==="concrete"?s.balconies.concrete.push(zt(z,H,G,r,k/2.4,1,$)):M==="iron"?s.balconies.iron.push(zt(z,H,G,r,k/2.4,1,$)):M==="enclosed"?s.balconies.enclosed.push(zt(z,H,G,r,k/2.4,1,$)):s.balconies.french.push(zt(z,H,G,r,k/2,1,$))}if(fn(.34)){let[z,G]=Zt(e,t,r,w+(fn(.5)?.55:-.55),i/2+.26),k=y+je(-.75,.55);if(s.acs.push(zt(z,k,G,r,1,1,1)),fn(.55)){let[H,$]=Zt(e,t,r,w+(fn(.5)?.55:-.55),i/2+.02);s.grime.push(zt(H,k-je(.8,1.6),$,r,je(.7,1.3),je(1.2,2.6),1))}}if(fn(.1)){let[z,G]=Zt(e,t,r,w+je(-.4,.4),i/2+.6);s.clothes.push(zt(z,y-1.42,G,r,je(.28,.6),je(.3,.5),1))}}}if(o.grime)for(let R=0;R<3;R++){let[y,_]=Zt(e,t,r,je(-n/2+1,n/2-1),i/2+.015);s.grime.push(zt(y,je(c,h-1),_,r,je(1.5,3.5),je(1.5,4),1))}let A=o.ground;if(A==="wide"){let[R,y]=Zt(e,t,r,0,i/2+.02),_=ln($d);s.shops.push({x:R,z:y,ry:r,w:Math.min(n-.8,6.4),type:_});let w=Math.min(n-1,je(3.6,6.5)),[I,L]=Zt(e,t,r,je(-(n-w)/2,(n-w)/2),i/2+.13);if(Hl(s,I,c-.78,L,w,1.15,r,Qd(_)),fn(.6)){let[D,B]=Zt(e,t,r,0,i/2+.12);s.awnings.push(zt(D,c-1.75,B,r,Math.max(.45,(n-1.4)/4.2),1,1))}}else if(A==="double"&&n>9){let R=n/2;for(let y of[-1,1]){let[_,w]=Zt(e,t,r,y*R/2,i/2+.02),I=ln($d);s.shops.push({x:_,z:w,ry:r,w:Math.min(R-.9,6.4),type:I});let L=Math.min(R-.8,je(2.8,4.6)),[D,B]=Zt(e,t,r,y*R/2,i/2+.13);if(Hl(s,D,c-.78,B,L,1,r,Qd(I)),fn(.5)){let[F,z]=Zt(e,t,r,y*R/2,i/2+.12);s.awnings.push(zt(F,c-1.75,z,r,Math.max(.4,(R-1.6)/4.2),1,1))}}}else{let[R,y]=Zt(e,t,r,je(-n/4,n/4),i/2+.08);s.doors.push(zt(R,c/2-.55,y,r,1.35,c-1.6,1));let[_,w]=Zt(e,t,r,0,i/2+.12);Hl(s,_,c-.75,w,Math.min(n-1.2,3.2),.8,r,Math.random()*uc|0)}}function pc(s,e,t=[]){let n=new kl,i=4.5;if(e&&e.single)zl(n,0,0,12,10,0,{floors:5,color:14206632,window:"std",balcony:"concrete",texIdx:0,ground:"wide",grime:!0});else for(let k of e){if(k.service)continue;let H=k.x0+i,$=k.x1-i,ae=k.z0+i,ve=k.z1-i,Ae=$-H,Ie=ve-ae;if(Ae<8||Ie<8)continue;let Y=(H+$)/2,te=(ae+ve)/2,Pe=Math.hypot(Y,te-30)<260,Ue=te<-180,K=ln(Ue?["white","cool","cream","pink"]:Pe?["warm","terracotta","cream","grey"]:["warm","terracotta","pink","olive","cream"]),de=fc[K],Ee=[{ry:0,len:Ae,ax:"x",x:Y,z:ve,dir:1},{ry:Math.PI,len:Ae,ax:"x",x:Y,z:ae,dir:-1},{ry:Math.PI/2,len:Ie,ax:"z",x:$,z:te,dir:1},{ry:-Math.PI/2,len:Ie,ax:"z",x:H,z:te,dir:-1}];for(let Me of Ee){let U=0;for(;U<Me.len-4;){let Re=Math.min(je(8.5,17),Me.len-U);if(Re<6)break;let We=Math.min(je(11,18),(Me.ax==="x"?Ie:Ae)/2-1),Ve=Math.random(),we;Pe?we=Ve<.22?je(9,14)|0:Ve<.6?je(4,8)|0:je(2,4)|0:Ue?we=Ve<.25?je(7,12)|0:Ve<.65?je(4,7)|0:je(2,4)|0:we=Ve<.15?je(7,11)|0:Ve<.55?je(3,6)|0:je(2,4)|0;let et,me;Me.ax==="x"?(et=Me.x-Me.len/2+U+Re/2,me=Me.z-Me.dir*(We/2)):(me=Me.z-Me.len/2+U+Re/2,et=Me.x-Me.dir*(We/2));let Te=fn(.24);zl(n,et,me,Me.ax==="x"?Re:We,Me.ax==="x"?We:Re,Me.ry,{floors:Math.max(2,we),color:ln(Te?fc.modern:de),window:Te?"ribbon":ln(Kd),balcony:Te?"none":ln(Jd),texIdx:Zd(),ground:ln(k_),grime:fn(Te?.22:.55),style:Te?"modern":"classic"}),U+=Re+je(.1,1.1)}}if(Ae>34&&Ie>30&&fn(.85)){let Me=je(16,Math.min(30,Ae-22)),U=je(14,Math.min(26,Ie-22)),Re=Y+je(-(Ae-Me)/2+6,(Ae-Me)/2-6),We=te+je(-(Ie-U)/2+6,(Ie-U)/2-6),Ve=fn(.3);zl(n,Re,We,Me,U,0,{floors:Math.max(2,je(3,8)|0),color:ln(Ve?fc.modern:de),window:Ve?"ribbon":ln(Kd),balcony:Ve?"none":ln(Jd),texIdx:Zd(),ground:"residential",grime:fn(Ve?.25:.6),style:Ve?"modern":"classic"})}}let r=new qe;r.name="buildings";let o=new oe(1,1,1),l=(t.length?t:[Dd()]).map(k=>{let H=new he({map:k,roughness:.93,metalness:.02});return H.onBeforeCompile=$=>{$.vertexShader=$.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        #ifdef USE_INSTANCING
          vec3 wsc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vMapUv = uv * vec2(max(1.0, max(wsc.x, wsc.z) / 3.2), max(1.0, wsc.y / 3.2));
        #endif`)},H}),c=l.map(()=>[]);n.bodies.forEach((k,H)=>c[(k.t||0)%l.length].push(k)),c.forEach((k,H)=>{if(!k.length)return;let $=new _t(o,l[H],k.length);$.count=k.length,$.castShadow=!0,$.receiveShadow=!0,k.forEach((ae,ve)=>{$.setMatrixAt(ve,ae.m),$.setColorAt(ve,ae.c)}),$.instanceMatrix.needsUpdate=!0,r.add($)});for(let[k,H]of[[n.bands,{rough:.92,cast:!1}],[n.surrounds,{rough:.9,cast:!1}]]){if(!k.length)continue;let $=new he({roughness:H.rough,metalness:.02}),ae=new _t(new $e(1,1),$,k.length);ae.castShadow=H.cast,ae.receiveShadow=!0,k.forEach((ve,Ae)=>{ae.setMatrixAt(Ae,ve.m),ae.setColorAt(Ae,ve.c)}),ae.instanceMatrix.needsUpdate=!0,r.add(ae)}let u=new $e(1,1),h={std:Ud(),small:Od(),wide:Fl(),shutter:Hd(),mash:zd(),ribbon:Fl()},f=[{em:0,base:0,tint:16777215},{em:16756832,base:.55,tint:16180943},{em:16763e3,base:1.55,tint:16773852},{em:12571903,base:1.25,tint:15266047}],p=[],x=[];for(let k of Object.keys(h)){let H=n.windows[k];if(!H.length)continue;let $=[[],[],[],[]];for(let ae of H){let ve=Math.random(),Ae=ve<.36?0:ve<.63?1:ve<.9?2:3;$[Ae].push(ae)}$.forEach((ae,ve)=>{if(!ae.length)return;let Ae=f[ve],Ie=new he({map:h[k],roughness:.4,metalness:.12});Ie.emissive=new pe(Ae.em),Ie.emissiveMap=h[k],Ie.emissiveIntensity=0,Ie.color=new pe(Ae.tint),p.push({mat:Ie,base:Ae.base});let Y=new _t(u,Ie,ae.length);ae.forEach((te,ge)=>Y.setMatrixAt(ge,te)),Y.instanceMatrix.needsUpdate=!0,r.add(Y)})}let g=k=>{let H=[];if(k==="concrete"){let $=new oe(2.4,.16,1.05);$.translate(0,-.05,0),H.push($);let ae=new oe(2.4,.62,.1);ae.translate(0,.31,.48),H.push(ae);let ve=new oe(2.44,.06,.14);ve.translate(0,.65,.48),H.push(ve);let Ae=new oe(.1,.62,1.05);Ae.translate(-1.15,.31,0),H.push(Ae);let Ie=new oe(.1,.62,1.05);Ie.translate(1.15,.31,0),H.push(Ie)}else if(k==="iron"){let $=new oe(2.4,.14,1);$.translate(0,-.05,0),H.push($);let ae=new $e(2.4,.95);ae.translate(0,.52,.5),H.push(ae);let ve=new $e(1,.95);ve.rotateY(Math.PI/2),ve.translate(-1.2,.52,0),H.push(ve);let Ae=new $e(1,.95);Ae.rotateY(Math.PI/2),Ae.translate(1.2,.52,0),H.push(Ae)}else if(k==="enclosed"){let $=new oe(2.4,.14,1.15);H.push($);let ae=new oe(2.3,1.5,.06);ae.translate(0,.85,.55),H.push(ae);let ve=new oe(.06,1.5,1.1);ve.translate(-1.12,.85,0),H.push(ve);let Ae=new oe(.06,1.5,1.1);Ae.translate(1.12,.85,0),H.push(Ae);let Ie=new oe(2.5,.1,1.2);Ie.translate(0,1.6,0),H.push(Ie)}else{let $=new oe(2,.85,.05);$.translate(0,.42,0),H.push($);let ae=new oe(2.1,.06,.07);ae.translate(0,.86,0),H.push(ae)}return pt(H,!1)},m={concrete:new he({color:14605008,roughness:.88}),iron:new he({map:Wd(),alphaTest:.45,side:bt,color:12830926,roughness:.62,metalness:.08}),enclosed:new he({color:10466496,roughness:.18,metalness:.35,transparent:!0,opacity:.55}),french:new he({color:9146774,roughness:.62,metalness:.08})};for(let k of Object.keys(n.balconies)){let H=n.balconies[k];if(!H.length)continue;let $=new _t(g(k),m[k],H.length);$.castShadow=k!=="enclosed",$.userData.lod="detail",H.forEach((ae,ve)=>$.setMatrixAt(ve,ae)),$.instanceMatrix.needsUpdate=!0,r.add($)}let d=[new oe(.78,.56,.44)],M=new oe(.66,.44,.02);M.translate(0,0,.23),d.push(M);let v=new _t(pt(d,!1),new he({color:14605266,roughness:.7,metalness:.1}),Math.max(1,n.acs.length));v.count=n.acs.length,v.userData.lod="detail",n.acs.forEach((k,H)=>v.setMatrixAt(H,k)),v.instanceMatrix.needsUpdate=!0,r.add(v);let b=new _t(new nt(.55,.55,1.25,10),new he({color:2830131,roughness:.75}),Math.max(1,n.tanks.length));b.count=n.tanks.length,b.userData.lod="detail",b.castShadow=!0,n.tanks.forEach((k,H)=>b.setMatrixAt(H,k)),b.instanceMatrix.needsUpdate=!0,r.add(b);let E=[],S=new kt(.42,10,6,0,Math.PI*2,0,Math.PI/2.6);S.rotateX(Math.PI/2.6),E.push(S);let A=new nt(.03,.03,.7,4);A.translate(0,-.35,0),E.push(A);let R=new _t(pt(E,!1),new he({color:14210508,roughness:.7,metalness:.2}),Math.max(1,n.dishes.length));R.count=n.dishes.length,R.userData.lod="detail",n.dishes.forEach((k,H)=>R.setMatrixAt(H,k)),R.instanceMatrix.needsUpdate=!0,r.add(R);let y=new _t(new nt(.03,.03,4.4,4),new he({color:4868682,roughness:.6}),Math.max(1,n.antennas.length));y.count=n.antennas.length,y.userData.lod="detail",n.antennas.forEach((k,H)=>y.setMatrixAt(H,k)),y.instanceMatrix.needsUpdate=!0,r.add(y);let _=new _t(new $e(1,1),new he({roughness:.9,side:bt}),Math.max(1,n.clothes.length));_.count=n.clothes.length,_.userData.lod="detail";let w=[12080703,4612492,14209732,6127459,13217898,9072540,7314080];n.clothes.forEach((k,H)=>{_.setMatrixAt(H,k),_.setColorAt(H,new pe(ln(w)))}),_.instanceMatrix.needsUpdate=!0,r.add(_);let I=new _t(new oe(1,1,.18),new he({color:3820117,roughness:.6,metalness:.25}),Math.max(1,n.doors.length));I.count=n.doors.length,I.userData.lod="detail",n.doors.forEach((k,H)=>I.setMatrixAt(H,k)),I.instanceMatrix.needsUpdate=!0,r.add(I);let L=[],D=new oe(4.2,.07,1.5);D.rotateX(.34),D.translate(0,0,.72),L.push(D);let B=new oe(4.2,.3,.06);B.translate(0,-.32,1.42),L.push(B);let F=pt(L,!1),z=new _t(F,new he({roughness:.9}),Math.max(1,n.awnings.length));z.count=n.awnings.length,z.userData.lod="detail";let G=[10305587,3498058,3102064,10119722,6965872,10508851];if(n.awnings.forEach((k,H)=>{z.setMatrixAt(H,k),z.setColorAt(H,new pe(ln(G)))}),z.instanceMatrix.needsUpdate=!0,z.castShadow=!0,r.add(z),n.grime.length){let k=new _t(new $e(1,1),new dt({map:kd(),transparent:!0,opacity:.55,depthWrite:!1,color:6971218}),n.grime.length);k.userData.lod="detail",n.grime.forEach((H,$)=>k.setMatrixAt($,H)),k.instanceMatrix.needsUpdate=!0,r.add(k)}if(n.signGeos.length){let k=pt(n.signGeos,!1),H=new he({map:cr(),roughness:.55,metalness:.05,emissiveMap:cr(),emissive:16777215,emissiveIntensity:0});x.push(H);let $=new le(k,H);r.add($)}return r.userData.windowMats=p,r.userData.signMats=x,Yd(s,n.shops),s.add(r),{group:r,colliders:n.colliders,counts:{bodies:n.bodies.length,windows:Object.values(n.windows).reduce((k,H)=>k+H.length,0),balconies:Object.values(n.balconies).reduce((k,H)=>k+H.length,0),acs:n.acs.length,signs:n.signGeos.length,grime:n.grime.length}}}function ft(s,e){return s+Math.random()*(e-s)}function G_(s){return s[Math.random()*s.length|0]}var rf=new Pt,of=new ut,af=new N,cf=new N(1,1,1);function Jt(s,e,t,n=0,i=1){return rf.set(0,n,0),of.setFromEuler(rf),af.set(s,e,t),cf.set(i,i,i),new Oe().compose(af,of,cf)}function ai(s,e,t,n={}){let i=new _t(s,e,Math.max(1,t.length));return i.count=t.length,t.forEach((r,o)=>i.setMatrixAt(o,r)),i.instanceMatrix.needsUpdate=!0,i.castShadow=n.cast??!0,i.receiveShadow=!1,i}function V_(){let s=[],e=new nt(.09,.13,7.2,6);e.translate(0,3.6,0),s.push(e);let t=new nt(.07,.07,1.9,5);t.rotateZ(Math.PI/2),t.translate(.95,7.1,0),s.push(t);let n=new oe(.75,.16,.34);return n.translate(1.85,7,0),s.push(n),pt(s,!1)}function W_(){let s=[];for(let a=0;a<9;a++){let l=.19-a*.012,c=.19-(a+1)*.012,u=new nt(Math.max(.1,c),l,1,7);u.translate(Math.sin(a*.42)*.11,1*.5+a*1,Math.cos(a*.42)*.05),s.push(u)}let n=9,i=[],r=14;for(let a=0;a<r;a++){let l=a/r*Math.PI*2+ft(-.12,.12),c=2.2+Math.random()*.7,u=new $e(c,.58,8,1),h=u.attributes.position,f=1.1+Math.random()*1.5,p=ft(-.3,.3);for(let x=0;x<h.count;x++){let g=(h.getX(x)+c/2)/c;h.setY(x,h.getY(x)-g*g*f),h.setZ(x,Math.sin(g*Math.PI)*.1+g*p)}u.computeVertexNormals(),u.translate(c/2,0,0),u.rotateZ(.42-Math.random()*1.5),u.rotateY(l),u.translate(Math.sin(9*.42)*.11,n+.1,Math.cos(9*.42)*.05),i.push(u)}for(let a=0;a<7;a++){let l=a/7*Math.PI*2+.3+ft(-.15,.15),c=1.4+Math.random()*.6,u=new $e(c,.46,6,1),h=u.attributes.position;for(let f=0;f<h.count;f++){let p=(h.getX(f)+c/2)/c;h.setY(f,h.getY(f)-p*p*(1.8+Math.random()*.7)),h.setZ(f,Math.sin(p*Math.PI)*.1)}u.computeVertexNormals(),u.translate(c/2,0,0),u.rotateZ(-.5-Math.random()*.7),u.rotateY(l),u.translate(Math.sin(9*.42)*.11,n-.15,Math.cos(9*.42)*.05),i.push(u)}let o=[];for(let a=0;a<5;a++){let l=new kt(.14,6,5);l.translate(Math.sin(a*1.3)*.22,n-.05,Math.cos(a*1.3)*.22),o.push(l)}return{trunk:pt(s,!1),fronds:pt(i,!1),nuts:pt(o,!1),top:n}}function X_(){let s=[],e=new nt(.11,.14,5.6,6);e.translate(0,2.8,0),s.push(e);let t=new oe(.42,1.15,.34);t.translate(0,5,.2),s.push(t);let n=new nt(.06,.06,3.2,5);n.rotateX(Math.PI/2),n.translate(0,5.5,1.6),s.push(n);let i=new oe(.34,1,.42);return i.translate(0,5,3.1),s.push(i),pt(s,!1)}function q_(){let s=[],e=new oe(2.4,2.5,2);e.translate(0,1.25,0),s.push(e);let t=new oe(2.9,.16,2.5);t.translate(0,2.6,0),s.push(t);let n=new oe(2.4,.1,.5);return n.translate(0,1.15,1.05),s.push(n),pt(s,!1)}function Y_(s){let e=[],t=new oe(s,.07,.07);t.translate(0,1,0),e.push(t);let n=new oe(s,.06,.06);n.translate(0,.62,0),e.push(n);for(let i=-s/2;i<=s/2;i+=2.2){let r=new oe(.09,1.1,.09);r.translate(i,.55,0),e.push(r)}return pt(e,!1)}function Z_(s){let e=[];for(let[n,i,r]of s){let a=null;for(let l=0;l<=9;l++){let c=l/9,u=n[0]+(i[0]-n[0])*c,h=n[2]+(i[2]-n[2])*c,f=n[1]+(i[1]-n[1])*c-Math.sin(c*Math.PI)*r,p=[u,f,h];a&&e.push(a[0],a[1],a[2],p[0],p[1],p[2]),a=p}}let t=new Ut;return t.setAttribute("position",new Mt(e,3)),t}function lf(s,e,t){let n=new qe;n.name="props";let i=He,r=new he({color:7041914,roughness:.6,metalness:.1}),o=new he({map:Vd(),color:13154202,roughness:.95}),a=new he({map:Gd(),alphaTest:.45,side:bt,roughness:.85}),l=new he({color:3107691,roughness:.85}),c=[];for(let K of i.aveX)for(let de=i.stZ[0];de<i.stZ[i.stZ.length-1];de+=34)Fn(K,de,8)||(c.push(Jt(K-i.aveW/2+1,0,de,Math.PI/2)),c.push(Jt(K+i.aveW/2-1,0,de+17,-Math.PI/2)));for(let K of i.stZ)for(let de=i.aveX[0];de<i.aveX[i.aveX.length-1];de+=38)Fn(de,K,8)||c.push(Jt(de,0,K-Lt(K)/2+1,Math.PI));n.add(ai(V_(),r,c));let u=new oe(.78,.18,.36);u.translate(1.85,6.98,0);let h=new dt({color:3814442}),f=new _t(u,h,c.length);c.forEach((K,de)=>f.setMatrixAt(de,K)),f.instanceMatrix.needsUpdate=!0,n.add(f);let p=new os(9.5,18);p.rotateX(-Math.PI/2);let x=new dt({map:Bl(),color:16773334,transparent:!0,opacity:0,blending:Oi,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),g=new _t(p,x,c.length),m=new Oe().makeTranslation(1.85,.11,0);c.forEach((K,de)=>g.setMatrixAt(de,new Oe().multiplyMatrices(K,m))),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,g.renderOrder=3,n.add(g);let d=[],M=new $e(3.8,3.8);M.rotateX(-Math.PI/2),M.translate(1.85,6.94,0),d.push(M);let v=new $e(3.4,3.4);v.rotateY(Math.PI/2),v.translate(1.85,6.9,0),d.push(v);let b=new dt({map:Bl(),color:16766880,transparent:!0,opacity:0,blending:Oi,depthWrite:!1,fog:!1,toneMapped:!1}),E=new _t(pt(d,!1),b,c.length);c.forEach((K,de)=>E.setMatrixAt(de,K)),E.instanceMatrix.needsUpdate=!0,E.frustumCulled=!1,E.renderOrder=4,n.add(E),n.userData.lampMat=h,n.userData.poolMat=x,n.userData.glowMat=b,n.userData.lampPositions=c.map(K=>new N(1.85,.11,0).applyMatrix4(K));let S=[];for(let K of i.aveX)for(let de=0;de<i.stZ.length-1;de++){let Ee=i.stZ[de]+Lt(i.stZ[de])/2+8,Me=i.stZ[de+1]-Lt(i.stZ[de+1])/2-8;for(let U=Ee;U<Me;U+=16)S.push(Jt(K,.28,U,ft(0,6.28),ft(.85,1.15)))}for(let K=i.aveX[0]-40;K<i.aveX[i.aveX.length-1]+40;K+=13)S.push(Jt(K,.2,i.cornicheZ-i.cornicheW/2-5.5,ft(0,6.28),ft(.95,1.25)));let A=W_();n.add(ai(A.trunk,o,S)),n.add(ai(A.fronds,a,S)),n.add(ai(A.nuts,new he({color:7035434,roughness:.9}),S,{cast:!1}));let R=[];for(let K of t){let de=K.w/2+2.6,Ee=K.d/2+2.6;R.push(Jt(K.x-de,0,K.z-Ee,Math.PI*.5)),R.push(Jt(K.x+de,0,K.z+Ee,-Math.PI*.5)),R.push(Jt(K.x+de,0,K.z-Ee,Math.PI)),R.push(Jt(K.x-de,0,K.z+Ee,0))}n.add(ai(X_(),r,R));{let K=(me,Te,P)=>t.some(T=>Math.abs(T.x-me)<T.w/2+P&&Math.abs(T.z-Te)<T.d/2+P),de=new nt(.46,.46,.07,16),Ee=new he({color:4540748,roughness:.78,metalness:.14}),Me=[];for(let me of i.aveX)for(let Te=-300;Te<=300;Te+=21){let P=me+(Math.random()<.5?-1:1)*ft(3.2,5.6);K(P,Te,3)||Me.push(Jt(P,.035,Te,ft(0,6.28)))}for(let me of i.stZ)for(let Te=-300;Te<=300;Te+=25){let P=me+(Math.random()<.5?-1:1)*ft(2.4,3.6);K(Te,P,3)||Me.push(Jt(Te,.035,P,ft(0,6.28)))}n.add(ai(de,Ee,Me));let U=new oe(.9,.1,.44),Re=new he({color:3882818,roughness:.8,metalness:.12}),We=[];for(let me of i.aveX)for(let Te=-300;Te<=300;Te+=17){if(K(me,Te,4))continue;let P=Math.random()<.5?-1:1;We.push(Jt(me+P*(i.aveW/2-.45),.045,Te,0))}for(let me of i.stZ)for(let Te=-300;Te<=300;Te+=19){if(K(Te,me,4))continue;let P=Math.random()<.5?-1:1;We.push(Jt(Te,.045,me+P*(Lt(me)/2-.45),Math.PI/2))}n.add(ai(U,Re,We));let Ve=new nt(.46,.46,.02,16),we=new he({color:1316634,roughness:1}),et=new nt(.46,.46,.07,16);for(let me=0;me<8&&me<Me.length;me++){let Te=Me[Math.random()*Me.length|0],P=new N().setFromMatrixPosition(Te),T=new le(Ve,we);T.position.set(P.x,.02,P.z),n.add(T);let W=new le(et,Ee);W.position.set(P.x+1.05,.05,P.z+.25),W.rotation.z=.06,W.castShadow=!0,n.add(W)}}let y=[];for(let K of e){if(Math.random()>.5)continue;let de=Math.random()*4|0,Ee,Me,U;de===0?(Ee=ft(K.x0+6,K.x1-6),Me=K.z0+1.6,U=Math.PI):de===1?(Ee=ft(K.x0+6,K.x1-6),Me=K.z1-1.6,U=0):de===2?(Ee=K.x0+1.6,Me=ft(K.z0+6,K.z1-6),U=-Math.PI/2):(Ee=K.x1-1.6,Me=ft(K.z0+6,K.z1-6),U=Math.PI/2),y.push(Jt(Ee,i.curbH,Me,U))}let _=ai(q_(),l,y);n.add(_);let w=new he({color:13620955,roughness:.45,metalness:.12}),I=i.aveX[i.aveX.length-1]-i.aveX[0]+160,L=new le(Y_(I),w);L.position.set((i.aveX[0]+i.aveX[i.aveX.length-1])/2,i.curbH,i.cornicheZ-i.cornicheW/2-1.2),n.add(L);let D=[],B=new nt(.34,.3,.86,9);B.translate(0,.43,0),D.push(B);let F=new nt(.37,.37,.07,9);F.translate(0,.89,0),D.push(F);let z=[];for(let K of e){let de=1+(Math.random()*3|0);for(let Ee=0;Ee<de;Ee++){let Me=Math.random()*4|0,U,Re;Me===0?(U=ft(K.x0+4,K.x1-4),Re=K.z0+2.4):Me===1?(U=ft(K.x0+4,K.x1-4),Re=K.z1-2.4):Me===2?(U=K.x0+2.4,Re=ft(K.z0+4,K.z1-4)):(U=K.x1-2.4,Re=ft(K.z0+4,K.z1-4)),z.push(Jt(U,i.curbH,Re,ft(0,6.28)))}}n.add(ai(pt(D,!1),new he({color:3955782,roughness:.85}),z));let G=[],k=[];for(let K of e){if(Math.random()<.45)continue;let de=Math.random()*4|0,Ee=ft(.2,.8),Me,U;de===0?(Me=K.x0+(K.x1-K.x0)*Ee,U=K.z0+2.9):de===1?(Me=K.x0+(K.x1-K.x0)*Ee,U=K.z1-2.9):de===2?(Me=K.x0+2.9,U=K.z0+(K.z1-K.z0)*Ee):(Me=K.x1-2.9,U=K.z0+(K.z1-K.z0)*Ee);for(let Re=0;Re<3;Re++)G.push(Jt(Me+ft(-.7,.7),i.curbH+.22+(Re===2?.44:0),U+ft(-.7,.7),ft(0,6.28))),k.push(G_([11569738,10122304,13215850,9071162,7176026]))}let H=new _t(new oe(.62,.44,.5),new he({roughness:.9}),Math.max(1,G.length));H.count=G.length,H.castShadow=!0,G.forEach((K,de)=>{H.setMatrixAt(de,K),H.setColorAt(de,new pe(k[de]))}),H.instanceMatrix.needsUpdate=!0,n.add(H);let $=[];for(let K of i.aveX)for(let de=i.stZ[0]+20;de<i.stZ[i.stZ.length-1];de+=ft(22,46)){if(Fn(K,de,10))continue;let Ee=ft(7.5,11.5);$.push([[K-i.aveW/2-1.5,Ee,de],[K+i.aveW/2+1.5,Ee-ft(0,1.2),de],ft(1.2,2.6)]),$.push([[K-i.aveW/2-1.5,Ee-.5,de+1.2],[K+i.aveW/2+1.5,Ee-.7,de+1.2],ft(1.4,2.8)])}for(let K of i.stZ)for(let de=i.aveX[0]+20;de<i.aveX[i.aveX.length-1];de+=ft(26,50)){if(Fn(de,K,10))continue;let Ee=ft(7.5,11);$.push([[de,Ee,K-Lt(K)/2-1.5],[de,Ee-ft(0,1),K+Lt(K)/2+1.5],ft(1.2,2.6)])}let ae=new rs(Z_($),new Ui({color:2367775,transparent:!0,opacity:.85}));n.add(ae);let ve=[],Ae=new nt(.055,.055,3.1,6);Ae.translate(0,1.55,0),ve.push(Ae);let Ie=new oe(1.5,.34,.05);Ie.translate(0,2.95,0),ve.push(Ie);let Y=new oe(.05,.34,1.5);Y.translate(0,2.55,0),ve.push(Y);let te=[];for(let K of t)te.push(Jt(K.x+K.w/2+3.4,i.curbH,K.z+K.d/2+3.4,ft(-.2,.2)));n.add(ai(pt(ve,!1),new he({color:2051962,roughness:.6}),te));let ge=[],Pe=[],Ue=[];for(let K of i.aveX)for(let de=i.stZ[0]+26;de<i.stZ[i.stZ.length-1]-10;de+=ft(48,78)){if(Fn(K,de,20))continue;let Ee=Math.random()<.5?-1:1;Pe.push(Jt(K+Ee*(i.aveW/2+2.6),i.curbH,de,Ee>0?-Math.PI/2:Math.PI/2)),Ue.push(Math.random()*uc|0)}if(Pe.length){let Me=new nt(.07,.07,2.2,6);Me.translate(0,2.2/2,0),ge.push(Me.clone().translate(-3.4/2+.3,0,0)),ge.push(Me.clone().translate(3.4/2-.3,0,0));let U=new oe(3.4,2.1,.14);U.translate(0,2.2+2.1/2,0),ge.push(U);let Re=new oe(3.4+.12,2.1+.12,.06);Re.translate(0,2.2+2.1/2,-.09),ge.push(Re);let We=pt(ge,!1),Ve=new he({map:cr(),emissiveMap:cr(),emissive:16777215,emissiveIntensity:0,roughness:.6,metalness:.05,side:bt}),we=new he({color:3093560,roughness:.7,metalness:.25}),et=new _t(We,we,Pe.length);Pe.forEach((P,T)=>et.setMatrixAt(T,P)),et.instanceMatrix.needsUpdate=!0,n.add(et);let me=[];Pe.forEach((P,T)=>{let W=new $e(3.16,1.86),[ne,se,ee,Ne]=hc(Ue[T]),ye=W.attributes.uv;ye.setXY(0,ee,Ne),ye.setXY(1,ne,Ne),ye.setXY(2,ee,se),ye.setXY(3,ne,se),W.translate(0,2.2+2.1/2,.08),W.applyMatrix4(P),me.push(W)});let Te=new le(pt(me,!1),Ve);n.add(Te),n.userData.boardMat=Ve}return s.add(n),n}function uf(s,e,t){let r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.strokeStyle=t,o.lineWidth=7,o.strokeRect(9,9,494,110),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.direction="rtl";let a=72;for(o.font=`700 ${a}px Cairo, sans-serif`;o.measureText(s).width>468&&a>24;)a-=3,o.font=`700 ${a}px Cairo, sans-serif`;o.fillText(s,512/2,128/2+3);let l=new mt(r);return l.colorSpace=Ze,l.anisotropy=8,l}var oo=(s,e=.92)=>new he({color:s,roughness:e,metalness:.02});function Fe(s,e,t,n,i,r,o,a,l){let c=new le(new oe(e,t,n),a.isMaterial?a:oo(a,l));return c.position.set(i,r,o),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function Ei(s,e,t,n,i,r,o,a,l=12){let c=new le(new nt(e,t,n,l),oo(a,.85));return c.position.set(i,r,o),c.castShadow=!0,s.add(c),c}function hr(s,e,t,n,i,r,o,a,l){let c=uf(e,a,l),u=new le(new $e(r,o),new he({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.18,roughness:.7}));return u.position.set(t,n,i),s.add(u),u}function K_(s){Fe(s,18.6,.6,13.6,0,.3,0,14603453),Fe(s,8,.25,1.4,0,.72,7,15130057),Fe(s,6,.25,1,0,.95,7.3,15525074),Fe(s,16,7,11,0,3.5,0,15327695),Fe(s,16.4,.5,11.4,0,7.1,0,14603453);for(let n of[3.2,5.3])for(let i of[-5.2,-2.6,2.6,5.2])Fe(s,1.15,1.9,.22,i,n,5.55,2902591,.5);for(let n of[-4.4,0,4.4])Fe(s,1.1,1.8,.22,n,3.4,-5.55,2902591,.5);for(let n of[-2.6,.6,3.4])Fe(s,.22,1.8,1.1,8.05,3.4,n,2902591,.5),Fe(s,.22,1.8,1.1,-8.05,3.4,n,2902591,.5);Ei(s,4.55,4.55,.9,0,7.7,0,14866626);let e=new le(new kt(3.95,18,10,0,Math.PI*2,0,Math.PI/2),oo(3051373,.7));e.position.set(0,8.1,0),e.scale.y=.88,e.castShadow=!0,s.add(e),Ei(s,.16,.16,1.3,0,12,0,13214247),Ei(s,1.5,1.75,1.1,-11.2,.55,4.2,14603453),Ei(s,1.15,1.3,18,-11.2,9,4.2,15327695),Ei(s,1.8,1.8,.35,-11.2,14.1,4.2,14603453),Ei(s,1.35,1.35,.3,-11.2,18.1,4.2,14603453);let t=new le(new kt(1.35,12,8,0,Math.PI*2,0,Math.PI/2),oo(3051373,.7));t.position.set(-11.2,18.2,4.2),t.castShadow=!0,s.add(t),Ei(s,.12,.12,1.3,-11.2,20.2,4.2,13214247);for(let n of[8.6,11.2])Fe(s,.9,.25,.22,-10.4,n,4.2,2902591,.5);return Fe(s,5,5.2,.3,0,2.6,5.45,14866626),Fe(s,4.2,4.6,.4,0,2.3,5.6,3956562),Fe(s,1.5,3.2,.35,6.6,1.6,5.5,3103306,.6),Fe(s,5.2,.35,.6,0,4.85,5.6,14603453),hr(s,"\u0645\u0633\u062C\u062F \u0627\u0644\u0646\u0648\u0631",0,6.05,5.75,7.4,1.85,"#123f30","#eaf3e8"),{label:"\u0645\u0633\u062C\u062F",x:7.6,z:3.8}}function $_(s){return Fe(s,12,8,10,0,4,0,15987178),Fe(s,12.4,.5,10.4,0,8.2,0,14999764),Fe(s,3.4,15,3.4,-4.2,7.5,-2.2,15987178),Fe(s,3.8,.4,3.8,-4.2,15.1,-2.2,14999764),Fe(s,.28,2.4,.28,-4.2,16.4,-2.2,14271098),Fe(s,1.3,.28,.28,-4.2,17.2,-2.2,14271098),Fe(s,3,3.6,.4,1.6,1.8,5,5978666),hr(s,"\u0643\u0646\u064A\u0633\u0629 \u0645\u0627\u0631 \u062C\u0631\u062C\u0633",1.6,6.2,5.06,8.2,1.9,"#2a3550","#f4f2e6"),{label:"\u0643\u0646\u064A\u0633\u0629",x:-4.2,z:-2.2}}function J_(s){Fe(s,20,11,12,0,5.5,0,16119800),Fe(s,20.4,.6,12.4,0,11.2,0,15133162),Fe(s,3.4,1,.35,0,8.4,6.1,14169130,.6),Fe(s,1,3.4,.35,0,8.4,6.1,14169130,.6),Fe(s,8,.35,3.2,0,3.4,7.2,14673126),Fe(s,.4,3.4,.4,-3.6,1.7,8.4,13620953),Fe(s,.4,3.4,.4,3.6,1.7,8.4,13620953),hr(s,"\u0645\u0633\u062A\u0634\u0641\u0649 \u0627\u0644\u0623\u0645\u0644",0,5.6,6.06,9.5,2,"#8f1f1f","#ffffff"),Fe(s,4.6,2.2,2.1,-5.2,1.1,8.6,16250871),Fe(s,4.6,.35,2.14,-5.2,1.35,8.6,14169130,.6),Fe(s,1.6,.9,2.12,-3.6,2,8.6,2832965);for(let[e,t]of[[-6.6,9.5],[-3.8,9.5]]){let n=new le(new nt(.45,.45,.3,10),oo(1776415,.8));n.rotation.z=Math.PI/2,n.position.set(e,.45,t),s.add(n)}return{label:"\u0645\u0633\u062A\u0634\u0641\u0649",x:0,z:0}}function j_(s){Fe(s,22,9,12,0,4.5,0,15194557),Fe(s,22.4,.5,12.4,0,9.2,0,14207400);for(let e=-4;e<=4;e++)Fe(s,1.9,1.5,.25,e*2.2,6.4,6.05,2899274,.5),Fe(s,1.9,1.5,.25,e*2.2,3.4,6.05,2899274,.5);return Fe(s,1,3.6,1,-5.4,1.8,8.6,14207400),Fe(s,1,3.6,1,5.4,1.8,8.6,14207400),Fe(s,11.6,1.9,.5,0,4.3,8.6,2054790),hr(s,"\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0646\u064A\u0644",0,4.3,8.88,9.4,1.6,"#1f5a86","#ffffff"),Ei(s,.1,.1,9,8.4,4.5,8.2,12567752),Fe(s,2,.42,.06,9.4,8.4,8.2,13504806,.8),Fe(s,2,.42,.06,9.4,7.98,8.2,16777215,.8),Fe(s,2,.42,.06,9.4,7.56,8.2,1118481,.8),{label:"\u0645\u062F\u0631\u0633\u0629",x:8.4,z:8.2}}function Q_(s){return Fe(s,16,9,11,0,4.5,0,14673902),Fe(s,16.4,.5,11.4,0,9.2,0,13490401),Fe(s,16.2,1.6,.3,0,8.1,5.56,1915484,.7),hr(s,"\u0642\u0633\u0645 \u0634\u0631\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",0,5.4,5.62,9.8,2,"#16294a","#e8eef7"),Fe(s,3.4,.5,1,0,9.6,0,2240572),Fe(s,1.4,.42,.9,-1,9.9,0,2060240,.5),Fe(s,1.4,.42,.9,1,9.9,0,14169130,.5),Fe(s,6,.9,.3,0,.9,7.4,15790320,.7),Fe(s,6,.35,.32,0,1.2,7.4,2060240,.6),{label:"\u0634\u0631\u0637\u0629",x:0,z:0}}function ey(s){Fe(s,26,.16,20,0,.08,0,10462891,.95),Fe(s,18,.7,9,0,5.4,0,15922421),Fe(s,18.4,.35,9.4,0,5,0,14147041);for(let[n,i]of[[-7,-3.4],[7,-3.4],[-7,3.4],[7,3.4]])Fe(s,.55,5.2,.55,n,2.6,i,14147041);for(let n of[-3.2,3.2])Fe(s,1.1,2,.7,n,1,0,16251129,.7),Fe(s,.8,.55,.1,n,1.5,.36,2240572,.4),Fe(s,.22,.9,.22,n+.75,1.1,0,2240572,.6);Fe(s,6,3.2,5,10.5,1.6,-5.6,15790057),Fe(s,6.4,.3,5.4,10.5,3.35,-5.6,3107691),Fe(s,3.2,1.5,.15,10.5,1.9,-3.05,2899274,.45),Ei(s,.18,.18,7.5,-9.4,3.75,-6.6,12567752),Fe(s,5.2,2.4,.28,-9.4,8.2,-6.6,1195883),hr(s,"\u0645\u062D\u0637\u0629 \u0628\u0646\u0632\u064A\u0646",-9.4,8.6,-6.45,4.6,1.2,"#123f6b","#ffffff");let e=uf("\u0669\u066B\u0667\u0665","#123f6b","#ffd166"),t=new le(new $e(3.2,.8),new he({map:e,roughness:.7}));return t.position.set(-9.4,7.7,-6.45),s.add(t),{label:"\u0628\u0646\u0632\u064A\u0646",x:-9.4,z:-6.6}}var hf={mosque:K_,church:$_,hospital:J_,school:j_,police:Q_,fuel:ey},lr=14275266,ty=5139258;function df(s,e){let t=new qe;t.name="services";let n=[],i=new he({color:ty,roughness:1}),r=new he({color:lr,roughness:.92}),o=new he({color:7033398,roughness:.95}),a=new he({color:4156210,roughness:.9});for(let l of e){if(!l.service||!hf[l.service])continue;let c=l.x1-l.x0,u=l.z1-l.z0,h=(l.x0+l.x1)/2,f=Math.min(c-12,30),p=Math.min(u-12,24),x=l.z1-5-p/2,g=He.curbH,m=new le(new $e(c-3,u-3),i);m.rotation.x=-Math.PI/2,m.position.set(h,g+.008,(l.z0+l.z1)/2),m.receiveShadow=!0,t.add(m);let d=new le(new oe(f,.16,p),new he({color:13617080,roughness:.95}));d.position.set(h,g+.08,x),d.receiveShadow=!0,t.add(d);let M=new qe;M.position.set(h,g+.16,x),t.add(M);let v=1,b=.32,E=8,S=Math.max(1,(f-E)/2);Fe(M,f,v,b,0,v/2,-p/2,lr),Fe(M,b,v,p,-f/2,v/2,0,lr),Fe(M,b,v,p,f/2,v/2,0,lr),Fe(M,S,v,b,-(E/2+S/2),v/2,p/2,lr),Fe(M,S,v,b,E/2+S/2,v/2,p/2,lr),Fe(M,.75,2.3,.75,-E/2,1.15,p/2,14208958),Fe(M,.75,2.3,.75,E/2,1.15,p/2,14208958),Fe(M,E+1.6,.4,.8,0,2.45,p/2,14208958);let A=(I,L)=>{let D=new qe,B=new le(new nt(.22,.3,3.4,7),o);B.position.set(0,1.7,0),D.add(B);let F=new le(new kt(1.7,9,7),a);F.position.set(0,3.9,0),F.castShadow=!0,D.add(F),D.position.set(I,g+.02,L),t.add(D)},R=7919+Math.round(Math.abs(l.x0)*13+Math.abs(l.z0)*29),y=()=>(R=R*1103515245+12345&2147483647,R/2147483647),_=0;for(let I=0;I<26&&_<10;I++){let L=l.x0+7+y()*(c-14),D=l.z0+7+y()*(u-14);Math.abs(L-h)<f/2+5&&Math.abs(D-x)<p/2+5||Math.abs(L-h)<9&&D>x||(A(L,D),_++)}let w=hf[l.service](M);n.push({type:l.service,label:w.label,x:h,z:x})}return s.add(t),{group:t,services:n}}function ff(s,e,t,n=512,i=256){let r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,n,i),o.strokeStyle=t,o.lineWidth=10,o.strokeRect(12,12,n-24,i-24),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.direction="rtl";let a=150;for(o.font=`700 ${a}px Cairo, sans-serif`;o.measureText(s).width>n-60&&a>40;)a-=6,o.font=`700 ${a}px Cairo, sans-serif`;o.fillText(s,n/2,i/2+6);let l=new mt(r);return l.colorSpace=Ze,l.anisotropy=8,l}var mf=(s,e=.9)=>new he({color:s,roughness:e,metalness:.03});function jt(s,e,t,n,i,r,o,a,l){let c=new le(new oe(e,t,n),mf(a,l));return c.position.set(i,r,o),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function pf(s,e,t,n){let i=new qe;return i.position.set(e,0,t),i.rotation.y=n,jt(i,.46,.62,.26,0,1.16,0,1780292),jt(i,.4,.42,.24,0,.62,0,1581882),jt(i,.16,.4,.18,-.11,.24,0,1318191),jt(i,.16,.4,.18,.11,.24,0,1318191),jt(i,.12,.42,.14,-.29,1.16,0,1780292),jt(i,.12,.42,.14,.29,1.16,0,1780292),jt(i,.2,.22,.2,0,1.58,0,13208924),jt(i,.24,.09,.24,0,1.72,0,1055276),jt(i,.3,.05,.26,0,1.67,.03,1055276),jt(i,.5,.06,.28,0,.86,0,988450),s.add(i),i}function xf(s,e,t){let n=new qe;n.position.set(e,0,t),jt(n,3,2.5,2.2,6.6,1.25,0,15262936),jt(n,3.3,.18,2.5,6.6,2.58,0,10134440),jt(n,1.7,.9,.08,6.6,1.75,1.12,2899274,.4),jt(n,.7,1.7,.08,7.9,.85,1.12,3360348);let i=ff("\u0643\u0645\u064A\u0646 \u0634\u0631\u0637\u0629","#16294a","#ffffff"),r=new le(new $e(2.9,1),new he({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.15,roughness:.7}));r.position.set(6.6,3.1,1.14),n.add(r);let o=[[-1.6,-2.6,.05],[1.4,-2.2,-.06],[4,-1.6,.04],[-1.6,2.4,-.04],[1.2,2,.05],[3.6,1.5,-.03]],a=[];for(let[h,f,p]of o){let x=jt(n,2.4,.85,.62,h,.42,f,14210508);x.rotation.y=p;let g=jt(n,2.42,.22,.64,h,.72,f,14169130,.8);g.rotation.y=p,a.push({x0:e+h-1.3,x1:e+h+1.3,z0:t+f-.45,z1:t+f+.45})}for(let h=0;h<6;h++)jt(n,.9,.32,.5,4.9+h%2*.1,.16+h*0,-3.4+h%3*.55,12167303,1),jt(n,.9,.32,.5,4.9,.16,-3.4+h%3*.55,12167303,1);let l=new le(new nt(.08,.08,2.6,8),mf(12567752,.6));l.position.set(-3.4,1.3,.2),n.add(l);let c=ff("\u0642\u0641","#c1121f","#ffffff",256,256),u=new le(new $e(1.1,1.1),new he({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.2,roughness:.7}));return u.position.set(-3.4,2.5,.28),n.add(u),pf(n,-2.4,3.6,.4),pf(n,5.2,2.6,-.5),s.add(n),{group:n,x:e,z:t,colliders:a}}var Qt=(s,e)=>s+Math.random()*(e-s),Gl=s=>s[Math.random()*s.length|0],gf=new Pt,_f=new ut,yf=new N,vf=new N(1,1,1);function ao(s,e,t,n=0,i=1){return gf.set(0,n,0),_f.setFromEuler(gf),yf.set(s,e,t),vf.set(i,i,i),new Oe().compose(yf,_f,vf)}function mc(s,e,t,n=!0){let i=new _t(s,e,Math.max(1,t.length));return i.count=t.length,t.forEach((r,o)=>i.setMatrixAt(o,r)),i.instanceMatrix.needsUpdate=!0,i.castShadow=n,i.receiveShadow=!0,i}function ny(){let s=[],e=new nt(.05,.05,2.35,6);e.translate(0,1.17,0),s.push(e);let t=new Fi(1.45,.5,10,1,!0);t.translate(0,2.45,0),s.push(t);let n=new nt(1.45,1.45,.06,10,1,!0);return n.translate(0,2.2,0),s.push(n),pt(s,!1)}function iy(){let s=[],e=new oe(.66,.09,1.9);e.translate(0,.36,0),s.push(e);for(let[n,i]of[[-.26,-.78],[.26,-.78],[-.26,.78],[.26,.78]]){let r=new oe(.06,.32,.06);r.translate(n,.16,i),s.push(r)}let t=new oe(.66,.09,.62);return t.rotateX(-.7),t.translate(0,.56,-.86),s.push(t),pt(s,!1)}function sy(){let s=[],e=new oe(1.9,.72,5.2);e.translate(0,.36,0),s.push(e);let t=new Fi(.95,1.6,4);t.rotateX(Math.PI/2),t.rotateZ(Math.PI/4),t.translate(0,.4,3.3),s.push(t);let n=new oe(1.3,.85,1.7);n.translate(0,1.1,-.5),s.push(n);let i=new nt(.05,.05,3.2,5);return i.translate(0,2.4,1.4),s.push(i),pt(s,!1)}function ry(){let s=[],e=new oe(3.2,2.3,2.6);e.translate(0,1.15,0),s.push(e);let t=new oe(3.7,.14,3.1);t.translate(0,2.4,0),s.push(t);let n=new oe(3.4,.08,1.5);return n.rotateX(.22),n.translate(0,2.1,1.9),s.push(n),pt(s,!1)}function Mf(s){let e=He,t=new qe;t.name="beach";let n=e.cornicheZ-e.cornicheW/2-12,i=n-6,r=i-46,o=r-4,a=[],l=2400,c=new oe(l,.42,.55);c.translate(0,.62,0),a.push(c);let u=new oe(l,.9,.4);u.translate(0,.15,0),a.push(u);for(let D=-1200;D<1200;D+=6){let B=new oe(.5,1.15,.7);B.translate(D,.5,0),a.push(B)}let h=new he({color:14275266,roughness:.92}),f=new le(pt(a,!1),h);f.position.set(0,e.curbH,n),f.castShadow=!0,f.receiveShadow=!0,t.add(f);let p=new $e(2400,10);p.rotateX(-Math.PI/2);let x=new le(p,new he({color:12562060,roughness:.85}));x.position.set(0,.015,o+5),x.receiveShadow=!0,t.add(x);let g=[],m=[15260864,3112854,14242639,14723132,15921126,4161359],d=[];for(let D=-560;D<560;D+=Qt(9,15)){let B=1+(Math.random()*2|0);for(let F=0;F<B;F++)g.push(ao(D+Qt(-3,3),.05,i-Qt(4,34),Qt(0,6.28),Qt(.9,1.1))),d.push(new pe(Gl(m)))}let M=new he({roughness:.85,side:bt}),v=mc(ny(),M,g);g.forEach((D,B)=>v.setColorAt(B,d[B])),v.instanceColor&&(v.instanceColor.needsUpdate=!0),t.add(v);let b=[];for(let D=0;D<g.length;D++){let B=new N().setFromMatrixPosition(g[D]);b.push(ao(B.x+Qt(-1.6,1.6),.05,B.z-Qt(1.4,2.6),Qt(-.5,.5))),Math.random()<.7&&b.push(ao(B.x+Qt(-1.6,1.6),.05,B.z-Qt(1.4,2.6),Qt(-.5,.5)))}let E=new he({color:15788765,roughness:.9});t.add(mc(iy(),E,b));let S=[];for(let D=-420;D<420;D+=Qt(70,120))S.push(ao(D,.05,i-Qt(10,18),Qt(-.3,.3)));let A=new he({color:15130056,roughness:.9}),R=mc(ry(),A,S),y=[3112854,14242639,14723132,4161359];S.forEach((D,B)=>R.setColorAt(B,new pe(Gl(y)))),R.instanceColor&&(R.instanceColor.needsUpdate=!0),t.add(R);let _=[],w=[];for(let D=0;D<9;D++)_.push(ao(Qt(-460,460),0,o-Qt(14,70),Qt(0,6.28),Qt(.85,1.25))),w.push(new pe(Gl([15921126,3107727,14242639,15260864,4161391])));let I=new he({roughness:.7,metalness:.05}),L=mc(sy(),I,_);return _.forEach((D,B)=>L.setColorAt(B,w[B])),L.instanceColor&&(L.instanceColor.needsUpdate=!0),t.add(L),s.add(t),{group:t,waterline:o,sandStart:i,sandEnd:r}}var oy=`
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
}`;function cy(s,e){let t=new $e(6e3,4e3,90,60);t.rotateX(-Math.PI/2);let n=4e3,i=He.cornicheZ-He.cornicheW/2-78,r=new an({vertexShader:oy,fragmentShader:ay,uniforms:{time:{value:0},sunDir:{value:e.sunDir.clone()},deep:{value:new pe(1327708)},shallow:{value:new pe(3112854)},sunColor:{value:new pe(16774102)}}}),o=new le(t,r);return o.position.set(0,-.18,i-n/2),s.add(o),r}function bf(s,e,t=[]){{let d=new $e(820,620);d.rotateX(-Math.PI/2);let M=new he({color:3881526,roughness:1}),v=new le(d,M);v.position.set(0,-.07,-100),v.receiveShadow=!0,s.add(v)}let n=Xd(s);{let d=["mosque","hospital","school","police","church","fuel"],M={x:5.6,z:-160},v=n.blocks.filter(E=>E.x1-E.x0>42&&E.z1-E.z0>36).sort((E,S)=>Math.hypot((E.x0+E.x1)/2-M.x,(E.z0+E.z1)/2-M.z)-Math.hypot((S.x0+S.x1)/2-M.x,(S.z0+S.z1)/2-M.z)),b=[];for(let E of v){let S=(E.x0+E.x1)/2,A=(E.z0+E.z1)/2;if(!b.some(R=>Math.hypot(R.x-S,R.z-A)<105)&&(b.push({b:E,x:S,z:A}),b.length===d.length))break}b.forEach((E,S)=>{E.b.service=d[S]})}let i=pc(s,n.blocks,t);lf(s,n.blocks,n.intersections);let r=df(s,n.blocks),o=xf(s,He.aveX[3]+3,-128),a=He,l=50,c=new $e(2400,l,1,1);c.rotateX(-Math.PI/2);let u=new he({color:14140571,roughness:1}),h=new le(c,u);h.position.set(0,.02,a.cornicheZ-a.cornicheW/2-l/2-8),h.receiveShadow=!0,s.add(h);let f=new $e(2400,12);f.rotateX(-Math.PI/2);let p=new he({color:12169892,roughness:.95}),x=new le(f,p);x.position.set(0,a.curbH,a.cornicheZ-a.cornicheW/2-6),x.receiveShadow=!0,s.add(x),Mf(s);let g=cy(s,e);e.onUpdate(d=>{g.uniforms.time.value+=d});let m=i.colliders.slice();for(let d of n.blocks)m.push({x0:d.x0,x1:d.x1,z0:d.z0,z1:d.z1,curb:!0});for(let d of n.medians||[])m.push({x0:d.x0,x1:d.x1,z0:d.z0,z1:d.z1,curb:!0});for(let d of o.colliders||[])m.push(d);return{colliders:m,services:r.services,checkpoint:{x:o.x,z:o.z},counts:i.counts,spawn:{x:5.6,z:-160,yaw:Math.PI},seaMat:g}}var Ti=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=vi.extractUrlBase(e);o=vi.resolveURL(c,this.path)}else o=vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Af){try{o[ct.KHR_BINARY_GLTF]=new hh(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:o[h]=new Yl;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new uh(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[h]=new dh;break;case ct.KHR_MESH_QUANTIZATION:o[h]=new fh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ly(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ql=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],nn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cn(u),c.distance=h;break;case"spot":c=new us(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Yl=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return dt}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ze))}return Promise.all(i)}},Zl=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kl=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new st(a,a)}return Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Jl=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ze)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ze)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},oh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ah=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ch=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},lh=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let x of h){let g=new Oe,m=new N,d=new ut,M=new N(1,1,1),v=new _t(x.geometry,x.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,b),l.SCALE&&M.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,g.compose(m,d,M));for(let b in l)if(b==="_COLOR_0"){let E=l[b];v.instanceColor=new Ni(E.array,E.itemSize,E.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&x.geometry.setAttribute(b,l[b]);Ct.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Af="glTF",co=12,Sf={JSON:1313821514,BIN:5130562},hh=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Af)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-co,r=new DataView(e,co),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Sf.JSON){let c=new Uint8Array(e,co+o,a);this.content=n.decode(c)}else if(l===Sf.BIN){let c=co+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=mh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=mh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=ur[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let x in p.attributes){let g=p.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}h(p)},a,c,nn,f)})})}},dh=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fh=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},xc=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,x=e*c,g=x-c,m=-2*p+3*f,d=p-f,M=1-m,v=d-f+h;for(let b=0;b!==a;b++){let E=o[g+b+a],S=o[g+b+l]*u,A=o[x+b+a],R=o[x+b]*u;r[b]=M*E+v*S+m*A+d*R}return r}},hy=new ut,ph=class extends xc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return hy.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ef={9728:en,9729:tn,9984:ga,9985:er,9986:ms,9987:qn},Tf={33071:Nn,33648:zs,10497:$t},Vl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uy={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},Wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new he({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),s.DefaultMaterial}function Ss(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function py(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function my(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xl(t.attributes):e=s.indices+":"+Xl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xl(s.targets[n]);return e}function Xl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function xh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gy=new Oe,gh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ly,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ls(this.options.manager):this.textureLoader=new Zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ss(r,a,i),ci(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(vi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Vl[i.type],a=ur[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new vt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Vl[i.type],c=ur[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(p&&p!==h){let d=Math.floor(f/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,v=t.cache.get(M);v||(g=new c(a,d*p,i.count*p/u),v=new Ys(g,p/u),t.cache.add(M,v)),m=new Zs(v,l,f%p/u,x)}else a===null?g=new c(i.count*l):g=new c(a,f,i.count*l),m=new vt(g,l,x);if(i.sparse!==void 0){let d=Vl.SCALAR,M=ur[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,E=new M(o[1],v,i.sparse.count*d),S=new c(o[2],b,i.sparse.count*l);a!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=E.length;A<R;A++){let y=E[A];if(m.setX(y,S[A*l]),l>=2&&m.setY(y,S[A*l+1]),l>=3&&m.setZ(y,S[A*l+2]),l>=4&&m.setW(y,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ef[f.magFilter]||tn,u.minFilter=Ef[f.minFilter]||qn,u.wrapS=Tf[f.wrapS]||$t,u.wrapT=Tf[f.wrapT]||$t,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==tn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Xt(g);m.needsUpdate=!0,f(m)}),t.load(vi.resolveURL(h,r.path),x,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),ci(h,o),h.userData.mimeType=o.mimeType||xy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new js,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ui,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return he}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=i[ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ze)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let u=r.alphaMode||Wl.OPAQUE;if(u===Wl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new st(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==dt){let h=r.emissiveFactor;a.emissive=new pe().setRGB(h[0],h[1],h[2],nn)}return r.emissiveTexture!==void 0&&o!==dt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ze)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ss(i,h,r),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=my(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=wf(new Ut,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?dy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[p],d,M=c[p];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Or(g,M):new le(g,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Bn.TRIANGLE_STRIP?d.geometry=Ul(d.geometry,no):m.mode===Bn.TRIANGLE_FAN&&(d.geometry=Ul(d.geometry,sr));else if(m.mode===Bn.LINES)d=new rs(g,M);else if(m.mode===Bn.LINE_STRIP)d=new ss(g,M);else if(m.mode===Bn.LINE_LOOP)d=new zr(g,M);else if(m.mode===Bn.POINTS)d=new kr(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&py(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),ci(d,r),m.extensions&&Ss(i,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,x=h.length;p<x;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Ss(i,h[0],r),h[0];let f=new qe;r.extensions&&Ss(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=h.length;p<x;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(io.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Oe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hr(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],x=i.samplers[p.sampler],g=p.target,m=g.node,d=i.parameters!==void 0?i.parameters[x.input]:x.input,M=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",M)),c.push(x),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],x=h[2],g=h[3],m=h[4],d=[];for(let v=0,b=f.length;v<b;v++){let E=f[v],S=p[v],A=x[v],R=g[v],y=m[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let _=n._createAnimationTracks(E,S,A,R,y);if(_)for(let w=0;w<_.length;w++)d.push(_[w])}let M=new cs(r,void 0,d);return ci(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,gy)});for(let p=0,x=h.length;p<x;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ks:c.length>1?u=new qe:c.length===1?u=c[0]:u=new Ct,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ci(u,r),r.extensions&&Ss(n,u,r),r.matrix!==void 0){let h=new Oe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qe;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&Ss(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof dn||f instanceof Xt)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ki[r.path]===ki.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ki[r.path]){case ki.weights:c=ei;break;case ki.rotation:c=ti;break;case ki.translation:case ki.scale:c=ni;break;default:n.itemSize===1?c=ei:c=ni;break}let u=i.interpolation!==void 0?uy[i.interpolation]:ts,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new c(l[f]+"."+ki[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?ph:xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _y(s,e,t){let n=e.attributes,i=new Tt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=xh(ur[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let g=xh(ur[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new _n;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=mh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ht.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),ci(s,e),_y(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?fy(s,e.targets,t):s})}function yy(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#17181a",n.fillRect(0,0,1024,512);let i=(a,l,c,u,h,f,p,x)=>{let g=n.createRadialGradient(a,l-c*.3,c*.1,a,l,c);g.addColorStop(0,"#24262a"),g.addColorStop(1,"#101113"),n.fillStyle=g,n.beginPath(),n.arc(a,l,c,0,7),n.fill(),n.strokeStyle="#3a3d42",n.lineWidth=6,n.stroke();let m=Math.PI*.75,d=Math.PI*2.25;for(let M=0;M<=u;M+=h){let v=M/u,b=m+(d-m)*v,E=Math.round(M)%(h*2)===0;n.strokeStyle=x!=null&&M>=x?"#d8443a":"#e8e6df",n.lineWidth=E?5:2.5,n.beginPath(),n.moveTo(a+Math.cos(b)*c*(E?.78:.85),l+Math.sin(b)*c*(E?.78:.85)),n.lineTo(a+Math.cos(b)*c*.94,l+Math.sin(b)*c*.94),n.stroke(),E&&(n.fillStyle="#e8e6df",n.font="600 34px Cairo, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(M)),a+Math.cos(b)*c*.63,l+Math.sin(b)*c*.63))}n.fillStyle="#9aa0a6",n.font="600 26px Cairo, sans-serif",n.textAlign="center",n.fillText(f,a,l+c*.45),n.fillStyle="#6f757b",n.font="500 20px Cairo, sans-serif",n.fillText(p,a,l+c*.62)};i(300,256,200,140,10,"\u0627\u0644\u0633\u0631\u0639\u0629","\u0643\u0645/\u0633",110),i(724,256,200,8,1,"\u0627\u0644\u0623\u0631 \u0628\u064A \u0625\u0645","x1000",6),i(300,256,0,0,1,"","",null);let r=(a,l,c,u,h)=>{n.fillStyle="#101113",n.beginPath(),n.arc(a,l,c,0,7),n.fill(),n.strokeStyle="#3a3d42",n.lineWidth=4,n.stroke(),n.strokeStyle=h,n.lineWidth=6,n.beginPath(),n.arc(a,l,c*.8,Math.PI*.8,Math.PI*1.4),n.stroke(),n.fillStyle="#9aa0a6",n.font="600 22px Cairo, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(u,a,l+c*.5)};r(60,60,42,"\u0628\u0646\u0632\u064A\u0646","#4ea3d8"),r(964,60,42,"\u062D\u0631\u0627\u0631\u0629","#d8843a");let o=new mt(t);return o.colorSpace=Ze,o.anisotropy=8,o}function Rf(s,e){let t=new oe(s,.018,.008);t.translate(s/2,0,0);let n=new he({color:e,emissive:e,emissiveIntensity:.35,roughness:.4});return new le(t,n)}function Cf(s){let e=new qe;e.name="interior";let t=new he({color:1974307,roughness:.85}),n=new he({color:2829617,roughness:.7,metalness:.2}),i=new dt({map:yy()}),r=new le(new $e(.34,.17),i);r.position.set(.36,.9,.86),r.rotation.y=Math.PI,r.rotation.z=0,e.add(r);let o=Rf(.072,14173242);o.position.set(.36+.05,.9,.855),o.rotation.y=Math.PI,e.add(o);let a=Rf(.072,15263455);a.position.set(.36-.05,.9,.855),a.rotation.y=Math.PI,e.add(a);let l=new qe;l.position.set(.36,.8,.94),l.rotation.x=-.42;let c=new he({color:1316120,roughness:.55}),u=new le(new xi(.165,.019,10,32),c);l.add(u);let h=new le(new nt(.045,.05,.035,12),n);h.rotation.x=Math.PI/2,l.add(h);for(let R of[0,Math.PI,-Math.PI/2]){let y=new le(new oe(.16,.018,.014),n);y.position.set(Math.cos(R)*.09,Math.sin(R)*.09,0),y.rotation.z=R,l.add(y)}let f=new le(new xi(.062,.006,6,20),new he({color:9080724,metalness:.15,roughness:.35}));f.position.z=.012,l.add(f),e.add(l);let p=new he({color:11565906,roughness:.75}),x=new he({color:3095110,roughness:.9}),g=[];for(let R of[-1,1]){let y=new qe,_=new le(new kt(.038,10,8),p);_.scale.set(1,.85,1.15),y.add(_);let w=new le(new Qn(.032,.1,4,8),p);w.position.set(R*.055,-.06,-.03),w.rotation.z=R*.5,y.add(w);let I=new le(new Qn(.045,.28,4,8),x);I.position.set(R*.11,-.22,-.1),I.rotation.z=R*.35,I.rotation.x=-.25,y.add(I),y.position.set(R*.165,.02,0),y.rotation.z=R*.1,l.add(y),g.push(y)}let m=new le(new nt(.05,.06,.06,10),t);m.position.set(.18,.58,.55),e.add(m);let d=new le(new nt(.012,.014,.26,8),n);d.position.set(.18,.71,.55),d.rotation.x=.22,e.add(d);let M=new le(new kt(.032,10,8),new he({color:1118740,roughness:.5}));M.position.set(.18,.84,.58),e.add(M);let v=new le(new oe(.02,.02,.12),n);v.position.set(.36,1.36,.5),e.add(v);let b=new le(new oe(.19,.05,.016),new he({color:10465468,roughness:.18,metalness:.12}));b.position.set(.36,1.33,.5),e.add(b);let E=new Cn(16769976,1.5,3.2,2);E.position.set(.36,1.24,.75),e.add(E),s.inner.add(e);let S=0,A=0;return{group:e,update(R,y){l.rotation.z=-R.steer*5.4;let _=Math.min(1,R.speedKmh/140),w=Math.min(1,R.rpm);S+=(_-S)*Math.min(1,y*12),A+=(w-A)*Math.min(1,y*14),o.rotation.z=Math.PI*.75+S*Math.PI*1.5,a.rotation.z=Math.PI*.75+A*Math.PI*1.5}}}var _h=512;function vy(s,e,t){let n=document.createElement("canvas");n.width=_h,n.height=_h;let i=n.getContext("2d"),r=_h/2,o=i.createRadialGradient(r,r*.72,r*.08,r,r,r);o.addColorStop(0,"#2b3036"),o.addColorStop(.72,"#1b1f24"),o.addColorStop(1,"#0d1013"),i.fillStyle=o,i.beginPath(),i.arc(r,r,r,0,7),i.fill(),i.strokeStyle="#3b4149",i.lineWidth=7,i.beginPath(),i.arc(r,r,r-4,0,7),i.stroke(),i.strokeStyle="#0d0f11",i.lineWidth=3,i.beginPath(),i.arc(r,r,r-14,0,7),i.stroke();let a=s==="speed",l=a?240:8,c=a?20:.5,u=a?60:2,h=a?190:6.5,f=Math.PI*.72,p=Math.PI*1.45,x=d=>d*p-f;i.strokeStyle="#c4392f",i.lineWidth=12,i.beginPath(),i.arc(r,r,r-30,x(h),x(l)),i.stroke();for(let d=0;d<=l+1e-6;d+=c){let M=x(d),v=Math.abs(d/u-Math.round(d/u))<1e-6,b=v?r*.7:r*.76;if(i.strokeStyle=d>=h?"#e0554a":v?"#f2efe6":"#9aa1a8",i.lineWidth=v?9:4,i.beginPath(),i.moveTo(r+Math.cos(M)*b,r+Math.sin(M)*b),i.lineTo(r+Math.cos(M)*(r-34),r+Math.sin(M)*(r-34)),i.stroke(),v){let E=r*.52;i.save(),i.translate(r+Math.cos(M)*E,r+Math.sin(M)*E),i.fillStyle=d>=h?"#ef6156":"#f4f1e8",i.font="700 82px Cairo, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(String(Math.round(d)),0,0),i.restore()}}i.fillStyle="#8e959c",i.font="600 34px Cairo, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(a?"\u0643\u0645/\u0633":"x1000",r,r*1.34);let g=i.createRadialGradient(r,r,2,r,r,26);g.addColorStop(0,"#4a5057"),g.addColorStop(1,"#15181b"),i.fillStyle=g,i.beginPath(),i.arc(r,r,26,0,7),i.fill();let m=new mt(n);return m.colorSpace=Ze,m.anisotropy=8,m.wrapS=$t,m.wrapT=$t,e&&(m.repeat.x=-1,m.offset.x=1),t&&(m.repeat.y=-1,m.offset.y=1),m}function If(s,e,t){let n={};s.traverse(f=>{f.name&&(n[f.name]=f)});let i=[n.dial,n.dial2].filter(Boolean);if(!i.length)return null;let r=i[0].parent;if(r&&r.parent){r.updateWorldMatrix(!0,!1);let f=new N(0,1,0).transformDirection(new Oe().copy(r.parent.matrixWorld).invert()).normalize();r.position.addScaledVector(f,.055),r.updateMatrixWorld(!0)}let o=i[0].parent,a=e.steeringWheel;if(o&&a){o.updateWorldMatrix(!0,!1),a.updateWorldMatrix(!0,!1);let f=i[0].getWorldPosition(new N),x=a.getWorldPosition(new N).clone().sub(f);x.y=0,x.normalize();let g=io.degToRad(18),m=x.multiplyScalar(Math.cos(g)).add(new N(0,Math.sin(g),0)).normalize(),d=new N(0,1,0).projectOnPlane(m).normalize(),M=new N().crossVectors(d,m).normalize(),v=new Oe().makeBasis(M,d,m),b=new ut().setFromRotationMatrix(v),E=o.parent.getWorldQuaternion(new ut);o.quaternion.copy(E.invert().multiply(b)),o.updateMatrixWorld(!0)}i[0].updateWorldMatrix(!0,!1);let l=new ut;i[0].getWorldQuaternion(l);let c=new N(1,0,0).applyQuaternion(l).x>0,u=new N(0,1,0).applyQuaternion(l).y<0,h=[];return i.forEach((f,p)=>{let x=.045;f.geometry&&(f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),x=f.geometry.boundingSphere.radius||x);let g=vy(p===0?"speed":"rpm",c,u);f.geometry.dispose(),f.geometry=new os(x,48);let m=f.material;f.material=new dt({map:g,side:bt}),m&&m.dispose&&m.dispose(),f.name=p===0?"gaugeSpeed":"gaugeRpm",h.push(f)}),{faces:h,needleDir:c?1:-1}}var My=12159843;function Pf(s,e,t){let n=new qe,i=new le(new kt(.036,12,10),e);i.scale.set(1,.85,1.1),n.add(i);for(let a=0;a<4;a++){let l=new le(new Qn(.0095,.026,3,6),e);l.position.set(-.02+a*.013,.004,-.03),l.rotation.x=Math.PI/2,n.add(l)}let r=new le(new Qn(.03,.07,4,8),e);r.position.set(.004*s,-.012,.055),r.rotation.x=Math.PI/2,n.add(r);let o=new le(new Qn(.043,.24,4,8),t);return o.position.set(.014*s,-.028,.215),o.rotation.x=Math.PI/2,o.rotation.z=s*.1,n.add(o),n}function Lf(s,e,t){let n=t.wheelMesh||t.steeringWheel;if(!n)return null;let i=null;e.traverse(A=>{!i&&A.name==="gear"&&(i=A)}),n.updateWorldMatrix(!0,!1);let r=new N;n.getWorldScale(r);let o=.165,a=0;n.traverse(A=>{A.isMesh&&A.geometry&&(A.geometry.boundingSphere||A.geometry.computeBoundingSphere(),o=Math.max(a,A.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z)),a=o)});let l=o*.9,c=new he({color:My,roughness:.78}),u=new he({color:2831424,roughness:.9}),h=Pf(-1,c,u),f=Pf(1,c,u);e.add(h),e.add(f);let p=new Oe,x=new N,g=new N,m=new N,d=new N,M=new N,v=s.gear,b=0,E=0,S=0;return{update(A){e.updateWorldMatrix(!0,!1),p.copy(e.matrixWorld).invert(),n.updateWorldMatrix(!0,!1);let R=n.matrixWorld;d.set(-Math.sin(s.yaw),.1,-Math.cos(s.yaw)).normalize();let y=(_,w)=>{x.set(w*l,0,0).applyMatrix4(R),g.copy(x).addScaledVector(d,.045),_.position.copy(g).applyMatrix4(p),m.copy(g).add(d).applyMatrix4(p),_.lookAt(m)};y(h,-1),y(f,1),s.gear!==v&&(v=s.gear,i&&(E=1,S=.22)),S>0?S-=A:E=0,b+=(E-b)*Math.min(1,A*10),b>.01&&i&&(i.updateWorldMatrix(!0,!1),M.setFromMatrixPosition(i.matrixWorld).addScaledVector(d,.05).applyMatrix4(p),f.position.lerp(M,b))}}}var by=2.42,Sy=4.15;function Gi(s,e,t){return Math.max(e,Math.min(t,s))}function dr(s,e,t){return s+(e-s)*t}function Ey(s,e){let t=s;for(;t;){if(t===e)return!0;t=t.parent}return!1}function yh(s,e=24){let t=new Map,n=(i,r)=>i+","+r;for(let i of s){let r=Math.floor(i.x0/e),o=Math.floor(i.x1/e),a=Math.floor(i.z0/e),l=Math.floor(i.z1/e);for(let c=r;c<=o;c++)for(let u=a;u<=l;u++){let h=n(c,u);t.has(h)||t.set(h,[]),t.get(h).push(i)}}return{query(i,r,o,a){a.length=0;let l=Math.floor((i-o)/e),c=Math.floor((i+o)/e),u=Math.floor((r-o)/e),h=Math.floor((r+o)/e);for(let f=l;f<=c;f++)for(let p=u;p<=h;p++){let x=t.get(n(f,p));if(x)for(let g of x)a.includes(g)||a.push(g)}return a}}}var lo=class s{constructor(e,t,n){this.root=e,this.parts=t,this.inner=n||e,this.pos=new N,this.yaw=0,this.speed=0,this.steer=0,this.wheelSpin=0,this.accelSmooth=0,this.roll=0,this.pitch=0,this.camMode=0,this.camModes=["\u0645\u0637\u0627\u0631\u062F\u0629","\u0628\u0639\u064A\u062F\u0629","\u062C\u0648\u0651\u0627"],this._tmp=[],this._colliders=null,this._camPos=new N(0,3,-9),this._camLook=new N,this._hornTime=0,this.speedKmh=0,this.rpm=0,this.gear="N",this.interior=null;try{this.parts.hands=Lf(this,this.inner,this.parts)}catch(i){console.warn("hands failed",i)}if(!this.parts.steeringWheel)try{this.interior=Cf(this)}catch(i){console.warn("interior failed",i)}}static async load(e,t){let i=await new Ti().loadAsync(e,r=>{t&&r.total&&t(r.loaded/r.total)});return s.prepare(i.scene)}static prepare(e){e.updateMatrixWorld(!0);let t=new Tt().setFromObject(e),n=t.getSize(new N),i=new qe;i.add(e),n.x>n.z&&(e.rotation.y=Math.PI/2,e.updateMatrixWorld(!0),t=new Tt().setFromObject(e),t.getSize(n)),e.updateMatrixWorld(!0),t=new Tt().setFromObject(e),t.getSize(n);let r=Sy/n.z;e.scale.multiplyScalar(r),e.updateMatrixWorld(!0),t=new Tt().setFromObject(e);let o=t.getCenter(new N);e.position.x-=o.x,e.position.z-=o.z,e.position.y-=t.min.y,e.updateMatrixWorld(!0);let a={wheels:[],steeringWheel:null,needles:[],doors:[],lights:[]},l={};e.traverse(y=>{y.name&&(l[y.name]=y)}),a.steeringWheel=l.SteeringWheel||null,a.steeringWheel&&(a.steeringWheel.position.x*=-1,a.steeringWheel.scale.x*=-1),l.Dashboard&&(l.Dashboard.position.x*=-1),l.col&&(l.col.position.x*=-1),l.gear&&(l.gear.position.x*=-1);{let y=new as({color:1319724,transparent:!0,opacity:.22,shininess:110,specular:10470621,depthWrite:!1,side:bt}),_=new as({color:1184276,shininess:26,specular:2763310}),w=new le(new $e(1.2,.46),y);w.position.set(0,1.21,.5),w.lookAt(0,1.86,3.4),w.renderOrder=3,w.name="windscreen",e.add(w);let I=new le(new oe(1.235,.032,.04),_);I.position.set(0,1.435,.435),I.rotation.x=-.3,I.name="ws_header",e.add(I);for(let B of[.6,-.6]){let F=new le(new oe(.038,.48,.04),_);F.position.set(B,1.225,.505),F.rotation.x=-.3,F.name="ws_pillar",e.add(F)}let L=new le(new oe(.19,.048,.022),_);L.position.set(0,1.4,.445),L.name="rearview",e.add(L);let D=new le(new oe(.018,.03,.018),_);D.position.set(0,1.428,.44),e.add(D)}for(let y of["arrowSpeed","arrowTahom"])l[y]&&a.needles.push(l[y]);a.dashboard=l.Dashboard||null;let c=[];if(e.traverse(y=>{if(/^Wheel[\s_]+[PL][\s_]+[PZ]/i.test(y.name)&&y.children.length){let _=new Tt().setFromObject(y);c.push({node:y,center:_.getCenter(new N),size:_.getSize(new N)})}}),c.length>=4){a.wheels=c,a.wheelsByName=!0;for(let y of c){let _=y.center.x;y.node.position.x+=(_>0?1:-1)*.03}}else{let y=[];e.traverse(L=>{if(!L.children||L.children.length===0)return;let D=new Tt().setFromObject(L);if(D.isEmpty())return;let B=D.getSize(new N),F=D.getCenter(new N),z=Math.max(B.x,B.z),G=Math.min(B.x,B.z);B.y>.4&&B.y<.85&&z>.4&&z<.9&&G<.4&&F.y<.45&&y.push({node:L,center:F,size:B,volume:B.x*B.y*B.z,depth:(()=>{let k=0,H=L;for(;H.parent;)k++,H=H.parent;return k})()})}),y.sort((L,D)=>L.depth-D.depth);let _=[];for(let L of y)_.some(D=>D.node===L.node||Ey(L.node,D.node))||_.push(L);let w=[];for(let L of _)w.some(D=>D.center.distanceTo(L.center)<.35)||w.push(L);let I=w;if(w.length>4){let L=new Map;for(let D of w){let B=(D.center.x>0?"R":"L")+(D.center.z>0?"F":"B"),F=L.get(B);(!F||D.center.y<F.center.y)&&L.set(B,D)}I=[...L.values()]}a.wheels=I}{let y=l.Body001;if(y&&y.isMesh&&y.geometry&&y.geometry.attributes.position){e.updateMatrixWorld(!0);let _=new Oe().copy(e.matrixWorld).invert(),w=y.geometry.clone().applyMatrix4(new Oe().multiplyMatrices(_,y.matrixWorld)),I=w.index?w.toNonIndexed():w,L=I.attributes.position,D=I.attributes.uv,B=I.attributes.normal,F=new Tt().setFromBufferAttribute(L),z=F.getSize(new N),G=F.max.x-z.x*.22,k=F.min.z+z.z*.7,H=F.min.z+z.z*.46,$=F.min.y+z.y*.18,ae=F.min.y+z.y*.62,ve=[],Ae=[],Ie=.05;for(let Y=0;Y<L.count;Y+=3){let te=!0;for(let Pe=0;Pe<3&&te;Pe++){let Ue=L.getX(Y+Pe),K=L.getY(Y+Pe),de=L.getZ(Y+Pe);Ue>G-Ie&&de>H-Ie&&de<k+Ie&&K>$-Ie&&K<ae+Ie||(te=!1)}(te?Ae:ve).push(Y,Y+1,Y+2)}if(Ae.length>12&&ve.length>12){let Y=(se,ee)=>{let Ne=new Ut,ye=new Float32Array(se.length*3),ze=new Float32Array(se.length*3),J=D?new Float32Array(se.length*2):null;for(let Z=0;Z<se.length;Z++){let q=se[Z];ye[Z*3]=L.getX(q),ye[Z*3+1]=L.getY(q),ye[Z*3+2]=L.getZ(q),B&&(ze[Z*3]=B.getX(q),ze[Z*3+1]=B.getY(q),ze[Z*3+2]=B.getZ(q)),J&&(J[Z*2]=D.getX(q),J[Z*2+1]=D.getY(q))}return Ne.setAttribute("position",new vt(ye,3)),B&&Ne.setAttribute("normal",new vt(ze,3)),J&&Ne.setAttribute("uv",new vt(J,2)),Ne.computeBoundingSphere(),Ne.name=ee,Ne},te=Y(ve,"Body001"),ge=Y(Ae,"door_skin"),Pe=y.material.clone();Pe.side=bt;let Ue=new le(te,y.material);Ue.name="Body001",e.add(Ue),y.visible=!1;let K=(k+H)/2,de=k-H,Ee=($+ae)/2,Me=ae-$,U=y.material,Re=new le(new oe(z.x*.26,.1,de*1.02),U);Re.position.set(F.max.x-z.x*.13,$+.085,K),Re.name="door_sill",e.add(Re);let We=new le(new oe(z.x*.3,.05,de*1.02),new he({color:3815997,roughness:.9}));We.position.set(F.max.x-z.x*.16,$-.02,K),We.name="door_floor",e.add(We);let Ve=new N(F.max.x-z.x*.05,Ee,k);ge.translate(-Ve.x,-Ve.y,-Ve.z);let we=new qe;we.name="door_pivot",we.position.copy(Ve),e.add(we);let et=new le(ge,Pe);et.name="door_skin",we.add(et);let me=new le(new oe(.035,Me*.96,de*.96),new he({color:6974576,roughness:.82}));me.name="door_card",me.position.set(G-Ve.x+.04,Ee-Ve.y,K-Ve.z),et.add(me);let Te=new le(new oe(.07,.045,de*.78),new he({color:10132640,roughness:.7}));Te.name="door_armrest",Te.position.set(me.position.x-.045,Me*.1,me.position.z),et.add(Te);let P=new le(new oe(.03,.11,.14),new he({color:2763566,roughness:.95}));P.name="door_speaker",P.position.set(me.position.x-.02,-Me*.3,me.position.z+de*.26),et.add(P);let T=new qe;T.name="door_handle_pivot",T.position.set(F.max.x+z.x*.012-Ve.x,ae-Me*.18-Ve.y,H+de*.2-Ve.z),et.add(T);let W=new le(new oe(.032,.04,.2),new as({color:2500652,shininess:80,specular:10133672}));W.name="door_handle",W.position.set(.006,0,0),T.add(W);let ne=new Cn(16771526,.55,3.4,2);ne.position.set(z.x*.1,Ee+Me*.42,K-de*.1),ne.name="cabin_bulb",e.add(ne),a.door={pivot:we,skin:et,hPivot:T,open:0,target:0}}}}e.traverse(y=>{if(!y.isMesh)return;y.castShadow=!0,y.receiveShadow=!0;let _=y.material;if(!_||Array.isArray(_))return;let w=(_.name||"").toLowerCase();/^paint$/.test(w)?(_.color=new pe(15922159),_.roughness=.38,_.metalness=.05):/glass|steclo|window/.test(w)?(_.transparent=!0,_.opacity=.46,_.roughness=.05,_.color=new pe(10467012),_.metalness=.05,_.depthWrite=!1,_.side=bt):/hrom|chrome/.test(w)?(_.roughness=.3,_.metalness=.35,_.color=new pe(14673642)):/rezina|tire/.test(w)?(_.roughness=.95,_.color=new pe(1316122)):/^body1|^body2|^primary|cuzov|kuzov|basecolor/.test(w)?(_.color=new pe(15921126),_.roughness=.34,_.metalness=.12):/^palette/.test(w)?(_.metalness=.12,_.roughness=.42):/svet|fari|stopari|indicator|povorot/.test(w)&&(_.emissive=new pe(0),_.roughness=.25),/dashboard/i.test(w)?(_.color.multiplyScalar(.34),_.emissive=new pe(0),_.emissiveIntensity=0,_.roughness=Math.max(_.roughness||.6,.55)):/^screen|smal_screen/i.test(w)?(_.emissive=new pe(10470621),_.emissiveIntensity=.18):/steering_wheel/i.test(w)?(_.color.multiplyScalar(1.35),_.roughness=.45):/fabric_high|headliner|pillar/i.test(w)?_.color.multiplyScalar(.42):/car_plastic_grainy_gray|dark_plastic_grainy/i.test(w)&&_.color.multiplyScalar(.6),_.metalness!==void 0&&_.metalness>.18&&(_.metalness=.15),_.roughness!==void 0&&_.roughness<.12&&(_.roughness=.16),_.envMapIntensity=.35});let u=new qe;u.add(i);let h=new Cn(16771536,1.6,3.6,2);h.position.set(0,1.72,-.05),u.add(h);let f=new Cn(16773856,.9,2.6,2);f.position.set(0,1.28,.55),u.add(f);let p=[];for(let y of[-.56,.56]){let _=new us(16773330,0,46,.46,.55,1.3);_.position.set(y,.72,1.9);let w=new Ct;w.position.set(y*1.3,.05,26),i.add(w),_.target=w,i.add(_),p.push(_)}let x=document.createElement("canvas");x.width=128,x.height=256;let g=x.getContext("2d"),m=g.createLinearGradient(0,0,0,256);m.addColorStop(0,"rgba(255,236,196,0.0)"),m.addColorStop(.25,"rgba(255,236,196,0.55)"),m.addColorStop(.75,"rgba(255,232,190,0.20)"),m.addColorStop(1,"rgba(255,232,190,0)"),g.fillStyle=m,g.beginPath(),g.moveTo(52,0),g.lineTo(76,0),g.lineTo(128,256),g.lineTo(0,256),g.closePath(),g.fill();let d=new mt(x);d.colorSpace=Ze;let M=new dt({map:d,transparent:!0,opacity:0,depthWrite:!1,blending:Oi}),v=new le(new $e(6.4,17),M);v.rotation.x=-Math.PI/2,v.position.set(0,.03,12.5),v.renderOrder=3,u.add(v);let b=document.createElement("canvas");b.width=128,b.height=64;let E=b.getContext("2d"),S=E.createRadialGradient(64,32,4,64,32,62);S.addColorStop(0,"rgba(0,0,0,0.72)"),S.addColorStop(.55,"rgba(0,0,0,0.42)"),S.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=S,E.fillRect(0,0,128,64);let A=new mt(b),R=new le(new $e(2.35,5),new dt({map:A,transparent:!0,depthWrite:!1,opacity:.9}));R.rotation.x=-Math.PI/2,R.position.y=.035,R.renderOrder=2,u.add(R);try{a.gauges=If(e,a,i)}catch(y){console.warn("gauges failed",y)}return u.userData.cabinLights=[h,f],u.userData.headlights=p,u.userData.headPool=M,{root:u,model:e,parts:a,inner:i,cabinLight:h}}attach(e){e.add(this.root)}openDoor(e){let t=this.parts&&this.parts.door;t&&(t.target=e?1:0)}updateDoor(e){let t=this.parts&&this.parts.door;if(!t)return;let n=Math.min(1,e/.55*3.2);t.open+=(t.target-t.open)*n,Math.abs(t.target-t.open)<.004&&(t.open=t.target);let i=Math.min(1,t.open/.26),r=Math.max(0,Math.min(1,(t.open-.2)/.8)),o=r*r*(3-2*r);t.hPivot.rotation.z=.95*i,t.pivot.rotation.y=-.82*o}setColliders(e){this._colliders=e}reset(e,t,n){this.pos.set(e,0,t),this.yaw=n,this.speed=0,this.steer=0}update(e,t){let n=t.throttle,i=t.brake,r=t.steer,o=34,a=8,l=9.2,c=0;if(n>0){let b=1-Gi(this.speed/o,0,1)**2*.85;c+=l*b}i>0&&(this.speed>.4?c-=14:c-=5.2),c-=this.speed*.055+Math.sign(this.speed)*this.speed*this.speed*.0022,t.handbrake&&(c-=Math.sign(this.speed)*9),this.speed+=c*e,Math.abs(this.speed)<.08&&n===0&&i===0&&(this.speed=0),this.speed=Gi(this.speed,-a,o);let u=.62,h=1-.62*Gi(Math.abs(this.speed)/o,0,1),f=r*u*h;this.steer=dr(this.steer,f,1-Math.pow(.0015,e));let p=this.speed*Math.tan(this.steer)/by;this.yaw+=p*e;let x=new N(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.pos.addScaledVector(x,this.speed*e),this._colliders){let b=this._colliders.query(this.pos.x,this.pos.z,3.2,this._tmp),E=1.05;for(let S of b){let A=Gi(this.pos.x,S.x0,S.x1),R=Gi(this.pos.z,S.z0,S.z1),y=this.pos.x-A,_=this.pos.z-R,w=y*y+_*_;if(w<E*E){let I=Math.sqrt(w)||.001,L=E-I;this.pos.x+=y/I*L,this.pos.z+=_/I*L,this.speed*=.35}}}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;let g=Gi(-this.steer*this.speed*.006,-.09,.09),m=Gi(-c*.004,-.045,.045);this.roll=dr(this.roll,g,1-Math.pow(.02,e)),this.pitch=dr(this.pitch,m,1-Math.pow(.02,e)),this.inner.rotation.z=this.roll,this.inner.rotation.x=this.pitch,this.inner.position.y=Math.sin(performance.now()*.004)*Math.min(.006,Math.abs(this.speed)*4e-4);let d=this.speed*e/.3;this.wheelSpin+=d;for(let b of this.parts.wheels)b.spin.rotation.x=this.wheelSpin,b.steer&&(b.steer.rotation.y=this.steer);this.parts.steeringWheel&&(this.parts.steeringWheel.rotation.z=this.steer*1.7),this.speedKmh=Math.abs(this.speed)*3.6;let M=this.speedKmh<1?0:Math.min(5,Math.floor(this.speedKmh/26)+1);this.gear=this.speed<-.3?"R":this.speedKmh<1?"N":String(M);let v=this.speedKmh<1?.08:this.speedKmh%26/26*.82+.12;this.rpm=dr(this.rpm,v,1-Math.pow(.02,e)),this.interior&&this.interior.update(this,e),this.updateDoor(e),this.parts.hands&&this.parts.hands.update(e);for(let b of this.parts.needles){let S=b.name==="arrowSpeed"?Gi(this.speedKmh/240,0,1):this.rpm,A=this.parts.gauges&&this.parts.gauges.needleDir||-1;b.rotation.z=A*(S*Math.PI*1.45)+Math.PI*.72}}buildWheelPivots(){let e=[];for(let t of this.parts.wheels){let n=t.center.clone();this.root.updateMatrixWorld(!0),this.root.worldToLocal(n);let i=new Ct;i.position.copy(n),this.root.add(i);let r=new Ct;i.add(r),this.root.updateMatrixWorld(!0),r.attach(t.node);let o=n.z>0;e.push({steer:o?i:null,spin:r,node:t.node,front:o,center:n})}this.parts.wheels=e}setCabinHidden(e){if(this._cabinHidden===e)return;this._cabinHidden=e;let t=/^(dashboard|dash_|vent_|screen|binnacle|radio|cabin_|seat_|bench|headrest|bolster|door_|armrest|glovebox|SteeringWheel|col$|gear|handbrake|wheel_|spoke_|dial_|arrow|tick_)/i;this.root.traverse(i=>{i.isMesh&&t.test(i.name||"")&&(i.visible=!e)});let n=this.parts.hands;if(n){let i=Array.isArray(n)?n:n.children?n.children.concat(n):[n];for(let r of i)r&&r.visible!==void 0&&(r.visible=!e)}}setBodyHidden(e){if(this._bodyHidden!==e){this._bodyHidden=e,this._bodyNodes===void 0&&(this._bodyNodes=[],this.root.traverse(t=>{t.isMesh&&/^(Body|cabin_liner|roof|door_|bonnet|boot_|mirror_)/i.test(t.name||"")&&this._bodyNodes.push(t)}));for(let t of this._bodyNodes)t.visible=!e}}updateCamera(e,t,n=!0){let i=new N(Math.sin(this.yaw),0,Math.cos(this.yaw)),r,o;if(this.camMode===2){let u=Math.abs(this.speed)<.6;r=new N(-.1,u?1.26:1.3,u?-.62:-.7).clone().applyAxisAngle(new N(0,1,0),this.yaw).add(this.pos),o=i.clone().multiplyScalar(20).add(r).add(new N(0,-20*.0875,0)),this.setBodyHidden(!0),this.setCabinHidden(!0),this.root.visible=!1,e.position.copy(r);let f=new ut,p=new Oe().lookAt(e.position,o,new N(0,1,0));f.setFromRotationMatrix(p),e.quaternion.slerp(f,1-Math.pow(1e-5,t)),e.fov=dr(e.fov,68,.1),e.updateProjectionMatrix();return}this.root.visible=!0,this.setBodyHidden(!1),this.setCabinHidden(!1);let a=this.camMode===1?15:7.4,l=this.camMode===1?5.4:2.55;if(r=this.pos.clone().addScaledVector(i,-a).add(new N(0,l,0)),o=this.pos.clone().addScaledVector(i,6).add(new N(0,1.1,0)),this._colliders){this._camTmp||(this._camTmp=[]);let u=this._camTmp,h=1;for(let f=1;f>=.3;f-=.07){let p=this.pos.x+(r.x-this.pos.x)*f,x=this.pos.z+(r.z-this.pos.z)*f,g=this._colliders.query(p,x,1.4,u),m=!1;for(let d of g)if(!d.curb&&p>d.x0-.5&&p<d.x1+.5&&x>d.z0-.5&&x<d.z1+.5){m=!0;break}if(!m){h=f;break}h=.45}h<1&&(r=this.pos.clone().lerp(r,h),r.y=Math.max(r.y,this.pos.y+1.9+(1-h)*1.2))}let c=1-Math.pow(8e-4,t);e.position.lerp(r,c),this._camLook.lerp(o,1-Math.pow(6e-4,t)),e.lookAt(this._camLook),e.fov=dr(e.fov,62,.1),e.updateProjectionMatrix()}};var Nt={dash:"#131b23",dashTop:"#1b2530",hair:"rgba(110,135,158,.22)",seam:"rgba(90,115,135,.35)",shade:"#0d141b",panel:"#0a1219",ring:"#3d4f5e",tick:"#7e97a9",num:"#c8d8e4",needle:"#e2453a",wheel:"#0b1015",wheelHi:"#39485a",hub:"#0e141a",amber:"#e8a13a",skin:"#c99a6e",sleeve:"#222b35"};function pn(s,e,t,n,i,r){let o=Math.min(r,Math.abs(n)/2,Math.abs(i)/2);s.beginPath(),s.moveTo(e+o,t),s.lineTo(e+n-o,t),s.quadraticCurveTo(e+n,t,e+n,t+o),s.lineTo(e+n,t+i-o),s.quadraticCurveTo(e+n,t+i,e+n-o,t+i),s.lineTo(e+o,t+i),s.quadraticCurveTo(e,t+i,e,t+i-o),s.lineTo(e,t+o),s.quadraticCurveTo(e,t,e+o,t),s.closePath()}function Df(s){let e=document.createElement("canvas");e.id="cabin2d",e.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;z-index:16;pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr";let t=document.createElement("canvas");t.id="cabin2d-live",t.style.cssText="position:fixed;inset:auto;display:block;z-index:17;pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr",document.body.appendChild(e),document.body.appendChild(t);let n=e.getContext("2d"),i=t.getContext("2d"),r=0,o=0,a=1,l=!1,c=null;function u(){let d=window.innerWidth||960,M=window.innerHeight||540;a=Math.min(window.devicePixelRatio||1,2),d*a>1600&&(a=1600/d),r=d,o=M;let v=Math.max(64,Math.min(r*.15,o*.2)),b=o*.8,E=r*.315,S=Math.max(26,v*.31),A=b-v,R=A-S*1.02,y=R-S*1.3;c={cx:E,wheelR:v,wheelCy:b,rimTop:A,dialR:S,dialY:R,dialDx:S*1.26,binW:Math.min(v*2.3,r*.42),binTop:y,binBottom:A+S*.45,dashTop:R+S*1.38},e.width=Math.round(r*a),e.height=Math.round(o*a),e.style.width=r+"px",e.style.height=o+"px";let _=Math.max(0,Math.round(E-v*1.3)),w=Math.round(Math.min(r-_,v*2.6)),I=Math.max(0,Math.round(c.binTop-8)),L=Math.round(o-I);c.live={x:_,y:I,w,h:L},t.style.left=_+"px",t.style.right="auto",t.style.top=I+"px",t.style.bottom="auto",t.style.width=w+"px",t.style.height=L+"px",t.width=Math.round(w*a),t.height=Math.round(L*a),f()}function h(d,M,v,b,E,S,A){d.save();let R=d.createRadialGradient(M,v-b*.3,b*.1,M,v,b);R.addColorStop(0,"#152735"),R.addColorStop(1,"#070d13"),d.fillStyle=R,d.beginPath(),d.arc(M,v,b,0,Math.PI*2),d.fill(),d.lineWidth=Math.max(1.5,b*.06),d.strokeStyle=Nt.ring,d.beginPath(),d.arc(M,v,b*.985,0,Math.PI*2),d.stroke();for(let y=0;y<=12;y++){let _=(-210+y*20)*Math.PI/180,w=y%3===0;d.strokeStyle=w?Nt.num:Nt.tick,d.lineWidth=Math.max(1,b*(w?.05:.028)),d.beginPath(),d.moveTo(M+Math.cos(_)*b*(w?.7:.78),v+Math.sin(_)*b*(w?.7:.78)),d.lineTo(M+Math.cos(_)*b*.9,v+Math.sin(_)*b*.9),d.stroke(),w&&(d.fillStyle=Nt.num,d.font="700 "+Math.round(b*.26)+"px Cairo, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(String(Math.round(S*y/12)),M+Math.cos(_)*b*.53,v+Math.sin(_)*b*.53))}d.fillStyle=Nt.tick,d.font="400 "+Math.round(b*.19)+"px Cairo, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(A,M,v+b*.42),d.fillStyle="#93a9ba",d.font="700 "+Math.round(b*.17)+"px Cairo, system-ui, sans-serif",d.fillText(E,M,v-b*.36),d.restore()}function f(){let d=n;d.setTransform(a,0,0,a,0,0),d.clearRect(0,0,r,o);let{cx:M,binW:v,binTop:b,binBottom:E,dashTop:S,dialR:A,dialY:R,dialDx:y}=c;d.fillStyle=Nt.shade,d.beginPath(),d.moveTo(0,0),d.lineTo(r*.04,0),d.lineTo(r*.082,S*.96),d.lineTo(0,S*.9),d.closePath(),d.fill(),d.beginPath(),d.moveTo(r,0),d.lineTo(r*.96,0),d.lineTo(r*.918,S*.96),d.lineTo(r,S*.9),d.closePath(),d.fill(),d.fillStyle=Nt.shade,d.fillRect(0,0,r,o*.072),d.strokeStyle="rgba(90,110,128,.40)",d.lineWidth=1.5,d.beginPath(),d.moveTo(0,o*.072),d.lineTo(r,o*.072),d.stroke();let _=Math.min(r*.145,190),w=_*.33,I=r*.5,L=o*.092;d.fillStyle="#16202a",pn(d,I-_*.11,o*.062,_*.22,o*.016,3),d.fill(),d.fillStyle=Nt.shade,pn(d,I-Math.max(5,w*.14),o*.07,Math.max(10,w*.28),L-o*.07+w*.1,4),d.fill(),d.fillStyle=Nt.panel,pn(d,I-_/2,L,_,w,w*.3),d.fill(),d.fillStyle="#16222c",pn(d,I-_/2+_*.04,L+w*.1,_*.92,w*.8,w*.22),d.fill(),d.strokeStyle="rgba(120,150,172,.35)",d.lineWidth=1.2,pn(d,I-_/2+_*.04,L+w*.1,_*.92,w*.8,w*.22),d.stroke(),d.fillStyle="#101820",pn(d,r*.105,o*.078,r*.19,o*.04,4),d.fill(),d.strokeStyle="rgba(120,150,172,.22)",d.lineWidth=1,pn(d,r*.105,o*.078,r*.19,o*.04,4),d.stroke();let D=d.createLinearGradient(0,S,0,o);D.addColorStop(0,Nt.dashTop),D.addColorStop(.3,Nt.dash),D.addColorStop(1,"#0a1118"),d.fillStyle=D,d.beginPath(),d.moveTo(0,S+o*.018),d.quadraticCurveTo(r*.5,S-o*.014,r,S+o*.018),d.lineTo(r,o),d.lineTo(0,o),d.closePath(),d.fill(),d.strokeStyle=Nt.hair,d.lineWidth=1.6,d.beginPath(),d.moveTo(0,S+o*.018),d.quadraticCurveTo(r*.5,S-o*.014,r,S+o*.018),d.stroke(),d.strokeStyle=Nt.seam,d.lineWidth=1.2,d.beginPath(),d.moveTo(0,S+o*.08),d.quadraticCurveTo(r*.5,S+o*.052,r,S+o*.08),d.stroke();let B=M-v/2;d.fillStyle=Nt.shade,d.beginPath(),d.moveTo(B,E),d.quadraticCurveTo(B+v*.02,b,M,b),d.quadraticCurveTo(B+v*.98,b,B+v,E),d.closePath(),d.fill(),d.strokeStyle="rgba(140,170,190,.28)",d.lineWidth=1.4,d.stroke(),h(d,M-y,R,A,"\u0643\u0645/\u0633",240,"km/h"),h(d,M+y,R,A,"\u0644\u0641\u0629",8,"x1000");let F=M+v*.34;for(let Y=0;Y<2;Y++){let te=F+Y*r*.066;d.fillStyle=Nt.panel,pn(d,te,S+o*.052,r*.058,o*.072,6),d.fill(),d.strokeStyle="rgba(120,150,172,.30)",d.lineWidth=1,pn(d,te,S+o*.052,r*.058,o*.072,6),d.stroke();for(let ge=0;ge<3;ge++)d.strokeStyle="rgba(150,180,200,.22)",d.beginPath(),d.moveTo(te+r*.008,S+o*.068+ge*o*.016),d.lineTo(te+r*.05,S+o*.068+ge*o*.016),d.stroke()}let z=F,G=S+o*.075,k=r*.142,H=o*.072;d.fillStyle=Nt.panel,pn(d,z,G,k,H,6),d.fill(),d.fillStyle="#0f2a34",pn(d,z+k*.06,G+H*.14,k*.88,H*.34,3),d.fill(),d.fillStyle="rgba(130,205,225,.60)",d.font="700 "+Math.round(o*.021)+"px Cairo, system-ui, sans-serif",d.textAlign="left",d.textBaseline="middle",d.fillText("87.5",z+k*.11,G+H*.32);let $=[Nt.needle,Nt.amber,"#4f9d5d","#8899a8"];for(let Y=0;Y<4;Y++)d.fillStyle=$[Y],pn(d,z+k*(.09+Y*.215),G+H*.62,k*.13,H*.22,2),d.fill();let ae=r*.615,ve=S+o*.112,Ae=r*.215,Ie=o*.112;d.fillStyle="rgba(24,33,42,.85)",pn(d,ae,ve,Ae,Ie,6),d.fill(),d.strokeStyle="rgba(110,140,163,.45)",d.lineWidth=1.2,pn(d,ae,ve,Ae,Ie,6),d.stroke(),d.fillStyle="rgba(190,205,218,.55)",pn(d,ae+Ae*.4,ve+Ie*.16,Ae*.2,Ie*.13,3),d.fill(),d.strokeStyle="rgba(110,140,163,.30)",d.beginPath(),d.moveTo(ae+Ae*.06,ve+Ie*.62),d.lineTo(ae+Ae*.94,ve+Ie*.62),d.stroke()}function p(d,M){let{cx:v,wheelCy:b,wheelR:E}=c;d.save(),d.translate(v,b),d.rotate(-M*1.7);let S=E*.2;d.lineCap="round",d.strokeStyle=Nt.wheel,d.lineWidth=S,d.beginPath(),d.arc(0,0,E-S*.5,0,Math.PI*2),d.stroke(),d.strokeStyle="rgba(120,145,168,.45)",d.lineWidth=Math.max(1.2,S*.1),d.beginPath(),d.arc(0,0,E+S*.02,0,Math.PI*2),d.stroke(),d.strokeStyle=Nt.wheelHi,d.lineWidth=S*.34,d.beginPath(),d.arc(0,0,E-S*.7,Math.PI*1.08,Math.PI*1.62),d.stroke(),d.strokeStyle=Nt.wheel,d.lineWidth=E*.08;for(let A of[Math.PI*.5,Math.PI*(7/6),Math.PI*(11/6)])d.beginPath(),d.moveTo(Math.cos(A)*E*.18,Math.sin(A)*E*.18),d.lineTo(Math.cos(A)*(E-S*.55),Math.sin(A)*(E-S*.55)),d.stroke();d.fillStyle=Nt.hub,d.beginPath(),d.arc(0,0,E*.2,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(190,205,218,.55)",d.lineWidth=Math.max(1.2,E*.012),d.beginPath(),d.arc(0,0,E*.2,0,Math.PI*2),d.stroke();for(let A of[-1,1]){let R=A*(E-S*.15);d.fillStyle=Nt.sleeve,d.beginPath(),d.ellipse(R+A*E*.15,0,E*.075,E*.085,0,0,Math.PI*2),d.fill(),d.fillStyle=Nt.skin,d.beginPath(),d.ellipse(R,0,E*.08,E*.062,0,0,Math.PI*2),d.fill();for(let y=0;y<3;y++){let _=(-.03+y*.03)*E;d.beginPath(),d.ellipse(R-A*E*.02,_,E*.05,E*.017,0,0,Math.PI*2),d.fill()}}d.restore()}function x(d,M,v){let{cx:b,dialY:E,dialR:S,dialDx:A}=c,R=(_,w)=>(-210+_/w*240)*Math.PI/180,y=(_,w)=>{d.save(),d.translate(_,E),d.rotate(w),d.strokeStyle=Nt.needle,d.lineWidth=Math.max(2,S*.075),d.lineCap="round",d.beginPath(),d.moveTo(-S*.16,0),d.lineTo(S*.8,0),d.stroke(),d.fillStyle="#1b232b",d.beginPath(),d.arc(0,0,S*.11,0,Math.PI*2),d.fill(),d.restore()};y(b-A,R(Math.max(0,Math.min(240,M)),240)),y(b+A,R(Math.max(0,Math.min(8e3,v)),8e3))}function g(){let d=s()||{},M=c.live;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height),i.setTransform(a,0,0,a,-M.x*a,-M.y*a),x(i,d.speed||0,d.rpm||0),p(i,d.steer||0)}let m=0;return window.addEventListener("resize",()=>{clearTimeout(m),m=setTimeout(u,180)}),u(),{canvas:e,update(){l&&g()},setVisible(d){d!==l&&(l=d,e.style.opacity=d?"1":"0",t.style.opacity=d?"1":"0",d&&g())},relayout:u}}var Nf=(s,e,t)=>s<e?e:s>t?t:s;function Uf(s){let e=new qe;e.name="player",e.visible=!1;let t=(M,v=.9)=>new he({color:M,roughness:v,metalness:0}),n=t(13208924,.82),i=t(3108751,.9),r=t(2437435,.94),o=t(1645086,.8),a=t(1906709,.95),l=t(1380366,.6),c=(M,v,b,E,S,A)=>{let R=new le(v,b);return R.position.set(E,S,A),R.castShadow=!0,M.add(R),R},u=new qe;u.position.y=.92,e.add(u),c(u,new oe(.33,.19,.23),r,0,0,0),c(u,new oe(.4,.5,.25),i,0,.34,0),c(u,new oe(.42,.06,.27),i,0,.58,0);let h=new qe;h.position.set(0,.63,0),u.add(h),c(h,new nt(.055,.06,.09,8),n,0,.02,0),c(h,new oe(.2,.23,.21),n,0,.16,0),c(h,new oe(.215,.08,.225),a,0,.27,-.005),c(h,new oe(.215,.1,.05),a,0,.19,-.1),c(h,new oe(.035,.028,.02),l,-.05,.19,.106),c(h,new oe(.035,.028,.02),l,.05,.19,.106);let f=(M,v,b)=>{let E=new qe;E.position.set(M,v,0),u.add(E);for(let S of b)c(E,S[0],S[1],S[2],S[3],S[4]);return E},p=f(.245,.55,[[new oe(.12,.34,.13),i,0,-.17,0],[new oe(.105,.3,.115),n,0,-.49,0],[new oe(.1,.09,.12),n,0,-.68,.005]]),x=f(-.245,.55,[[new oe(.12,.34,.13),i,0,-.17,0],[new oe(.105,.3,.115),n,0,-.49,0],[new oe(.1,.09,.12),n,0,-.68,.005]]),g=f(.105,-.05,[[new oe(.16,.42,.17),r,0,-.21,0],[new oe(.14,.38,.15),r,0,-.61,0],[new oe(.155,.1,.27),o,0,-.845,.045]]),m=f(-.105,-.05,[[new oe(.16,.42,.17),r,0,-.21,0],[new oe(.14,.38,.15),r,0,-.61,0],[new oe(.155,.1,.27),o,0,-.845,.045]]);return s.add(e),{root:e,pos:new N(0,0,0),yaw:0,speed:0,walkPhase:0,active:!1,_grid:null,_hits:[],_camWant:new N,_look:new N,place(M,v,b){this.pos.set(M,0,v),this.yaw=b,this.speed=0,this.walkPhase=0,e.position.copy(this.pos),e.rotation.y=b},setActive(M){this.active=!!M,e.visible=this.active,this.active||(this.speed=0)},setColliders(M){this._grid=M},update(M,v){let E=!!v.handbrake?6:3.3,S=v.throttle?E:v.brake?-E*.42:0;this.speed+=(S-this.speed)*Math.min(1,M*7.5),Math.abs(this.speed)<.02&&(this.speed=0);let A=2.35*(.45+.55*Math.min(1,Math.abs(this.speed)/E));this.yaw+=v.steer*A*M*(this.speed<-.15?-1:1);let R=Math.sin(this.yaw),y=Math.cos(this.yaw);if(this.pos.x+=R*this.speed*M,this.pos.z+=y*this.speed*M,this._grid){let D=this._grid.query(this.pos.x,this.pos.z,1,this._hits),B=.42;for(let F of D){let z=Nf(this.pos.x,F.x0,F.x1),G=Nf(this.pos.z,F.z0,F.z1),k=this.pos.x-z,H=this.pos.z-G,$=k*k+H*H;if($<B*B){let ae=Math.sqrt($)||.001,ve=B-ae;this.pos.x+=k/ae*ve,this.pos.z+=H/ae*ve,this.speed*=.4}}}e.position.copy(this.pos),e.rotation.y=this.yaw;let _=Math.abs(this.speed),w=Math.min(1,_/3);this.walkPhase+=M*(2.2+_*1.15)*(_>.05?1:0);let I=Math.sin(this.walkPhase)*.62*w;g.rotation.x=I,m.rotation.x=-I,p.rotation.x=-I*.75,x.rotation.x=I*.75,p.rotation.z=-.06,x.rotation.z=.06;let L=Math.abs(Math.sin(this.walkPhase))*.035*w;u.position.y=.92+L,h.rotation.y=Math.sin(this.walkPhase*.5)*.05*w,_<.05&&(g.rotation.x=m.rotation.x=0,p.rotation.x=x.rotation.x=0,u.position.y=.92)},updateCamera(M,v){let b=Math.sin(this.yaw),E=Math.cos(this.yaw),S=this._camWant.set(this.pos.x-b*3.9,2,this.pos.z-E*3.9),A=1-Math.pow(.0015,Math.max(.001,v));M.position.lerp(S,A);let R=this._look.set(this.pos.x+b*1.4,1.25,this.pos.z+E*1.4);M.lookAt(R)}}}var On="1797449765";function Ty(){let s=[],e=new oe(1.78,.72,4.15);e.translate(0,.72,0),s.push(e);let t=new oe(1.58,.6,1.95);t.translate(0,1.34,-.15),s.push(t);let n=new nt(.33,.33,.22,6);n.rotateZ(Math.PI/2);for(let[r,o]of[[-.86,1.32],[.86,1.32],[-.86,-1.32],[.86,-1.32]]){let a=n.clone();a.translate(r,.33,o),s.push(a)}let i=pt(s,!1);return i.computeVertexNormals(),i}var Pn=[{url:"assets/models/traffic-sedan.glb",lod:"assets/models/traffic-sedan-lod.glb",len:4.55},{url:"assets/models/traffic-hatch.glb",lod:"assets/models/traffic-hatch-lod.glb",len:3.9},{url:"assets/models/traffic-pickup.glb",lod:"assets/models/traffic-pickup-lod.glb",len:5.1},{url:"assets/models/traffic-van.glb",lod:"assets/models/traffic-van-lod.glb",len:5.4}],Ff=[[1,1,1],[.62,.64,.68],[1.16,1.06,.92],[.8,.86,1],[1.06,.94,.94],[.92,1,.92]],gc=s=>new pe().setRGB(...Ff[s%Ff.length]);function Bf(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute("uv",new vt(new Float32Array(e.attributes.position.count*2),2)),e}function Of(s,e){s.updateMatrixWorld(!0);let t=new Tt().setFromObject(s),n=t.getSize(new N);n.x>n.z&&(s.rotation.y=Math.PI/2,s.updateMatrixWorld(!0),t=new Tt().setFromObject(s),t.getSize(n)),s.scale.multiplyScalar(e/n.z),s.rotation.y+=Math.PI,s.updateMatrixWorld(!0),t=new Tt().setFromObject(s);let i=t.getCenter(new N);return s.position.x-=i.x,s.position.z-=i.z,s.position.y-=t.min.y,s.updateMatrixWorld(!0),s}var _c=null;function wy(){if(_c)return _c;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.55,"rgba(0,0,0,0.30)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new mt(s);return n.colorSpace=Ze,_c=new dt({map:n,transparent:!0,depthWrite:!1,opacity:.85}),_c}async function Hf(s,e=12,t=null,n={x:0,z:-160}){e=Math.max(0,Math.min(e|0,24));let i=[];for(let A of He.aveX)for(let R=-250;R<250;R+=9+Math.random()*8){if(Math.random()<.82||Math.abs(A-n.x)>200&&Math.random()<.6||He.stZ.some(_=>Math.abs(R-_)<Lt(_)/2+9))continue;let y=Math.random()<.5?1:-1;i.push({x:A+y*(He.aveW/2-1.3),z:R,ry:y>0?Math.PI:0})}for(let A of He.stZ)for(let R=-250;R<250;R+=9+Math.random()*8){if(Math.random()<.82||Math.abs(A-n.z)>200&&Math.random()<.6||He.aveX.some(_=>Math.abs(R-_)<He.aveW/2+9))continue;let y=Math.random()<.5?1:-1;i.push({x:R,z:A+y*(Lt(A)/2-1.3),ry:y>0?-Math.PI/2:Math.PI/2})}let r=e+i.length,o=new qe;o.name="traffic";let a=Pn.map(()=>[]),l=[];for(let A=0;A<Pn.length;A++){let R=Pn[A],y=await new Ti().loadAsync(R.url+"?v="+On),_=Of(y.scene,R.len);{_.updateMatrixWorld(!0);let I=[],L=[];_.traverse(B=>{B.isMesh&&(/^(tyre|tire)/i.test(B.name||"")?I.push(B):/^rim/i.test(B.name||"")&&L.push(B))});let D=new he({color:2763566,roughness:.9,metalness:.1});for(let B of L){let F=new Tt().setFromObject(B),z=F.getCenter(new N),G=F.getSize(new N),k=null,H=1e9;for(let Ie of I){let Y=new Tt().setFromObject(Ie),te=Y.getCenter(new N),ge=Y.getSize(new N),Pe=Math.hypot(te.x-z.x,te.z-z.z);Pe<H&&(H=Pe,k={tc:te,ts:ge})}if(!k||H>.6)continue;let $=z.x>=0?1:-1,ae=k.tc.x+$*(k.ts.x/2+G.x/2+.006);B.position.x+=ae-z.x,B.updateMatrixWorld(!0);let ve=ae+$*(G.x/2+.004),Ae=G.y*.26;for(let Ie=0;Ie<5;Ie++){let Y=Ie/5*Math.PI*2,te=new le(new nt(G.y*.075,G.y*.075,.012,8),D);te.rotation.z=Math.PI/2,te.position.set(ve,z.y+Math.sin(Y)*Ae,z.z+Math.cos(Y)*Ae),_.add(te)}}}let w=new Map;_.traverse(I=>{if(!I.isMesh||!I.geometry||!I.material)return;let L=I.material.uuid;w.has(L)||w.set(L,{mat:I.material,geos:[]});let D=Bf(I.geometry.clone());D.applyMatrix4(I.matrixWorld),w.get(L).geos.push(D)});{let I=new $e(2.9,5.1);I.rotateX(-Math.PI/2),I.translate(0,.035,0),w.set("blob",{mat:wy(),geos:[I],blob:!0})}for(let[,I]of w){if(!I.geos.length)continue;let L=pt(I.geos,!1);if(!L)continue;let D=I.mat.clone();D.side=Rn,D.metalness>.2&&(D.metalness=.12,D.roughness=.45),/^rim/i.test(D.name||"")&&(D.color=new pe(15133164),D.roughness=.34,D.metalness=.28,D.emissive=new pe(1316378));let B=new _t(L,D,r);B.castShadow=!I.blob,B.frustumCulled=!1,I.blob&&(B.renderOrder=2,B.name="traffic-blob-"+A),B.userData.tint=/_(p|pd)$/.test(D.name||""),a[A].push(B),o.add(B)}try{let I=await new Ti().loadAsync(R.lod+"?v="+On),L=Of(I.scene,R.len),D=[];L.traverse(z=>{if(!z.isMesh||!z.geometry)return;let G=Bf(z.geometry.clone());G.applyMatrix4(z.matrixWorld),D.push(G)});let B=D.length?pt(D,!1):Ty(),F=new _t(B,new he({color:16777215,roughness:.62,metalness:.04}),r);F.frustumCulled=!1,F.castShadow=!1,F.name="traffic-lod-"+A,l.push(F),o.add(F)}catch(I){console.warn("traffic lod",R.lod,I)}}let c=[];{let A=new Oe,R=new ut,y=new Pt,_=new N,w=new N(1,1,1);i.forEach(I=>{y.set(0,I.ry,0),R.setFromEuler(y),_.set(I.x,0,I.z),A.compose(_,R,w),c.push(A.clone())});for(let I=0;I<Pn.length;I++){let L=0;for(let B=0;B<r;B++)if(!(B<e||B%Pn.length!==I)){for(let F of a[I])F.setMatrixAt(L,c[B-e]),F.userData.tint&&F.setColorAt(L,gc(B));L++}for(let B of a[I])B.count=L,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);let D=l[I];if(D){let B=0;for(let F=0;F<r;F++)F<e||F%Pn.length!==I||(D.setMatrixAt(B,c[F-e]),D.setColorAt(B,gc(F)),B++);D.count=B,D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0}}}s.add(o);let u=He,h=[],f=[-330,120],p=[-330,330];for(let A=0;A<e;A++){let R=Math.random()<.62,y,_,w,I;if(R){let L=Math.random()<.45?u.aveX.reduce((B,F)=>Math.abs(F-n.x)<Math.abs(B-n.x)?F:B,u.aveX[0]):u.aveX[Math.random()*u.aveX.length|0];w=Math.random()<.5?1:-1;let D=Math.random()<.5?2.9:6.2;y=L+(w>0?-D:D),_=Math.random()<.7?n.z+(Math.random()-.5)*240:f[0]+Math.random()*(f[1]-f[0]),I="z"}else{let L=Math.random()<.45?u.stZ.reduce((B,F)=>Math.abs(F-n.z)<Math.abs(B-n.z)?F:B,u.stZ[0]):u.stZ[Math.random()*u.stZ.length|0];w=Math.random()<.5?1:-1;let D=Math.random()<.5?2.4:4.8;_=L+(w>0?D:-D),y=Math.random()<.7?n.x+(Math.random()-.5)*240:p[0]+Math.random()*(p[1]-p[0]),I="x"}Math.hypot(y-n.x,_-n.z)<28&&(y+=40*(Math.random()<.5?1:-1)),h.push({x:y,z:_,dir:w,axis:I,speed:7+Math.random()*6,baseSpeed:7+Math.random()*6,type:A%Pn.length})}{let A=u.aveX.reduce((y,_)=>Math.abs(_-n.x)<Math.abs(y-n.x)?_:y,u.aveX[0]),R=Math.min(7,h.length);for(let y=0;y<R;y++){let _=y%2===0?-1:1;h[y].axis="z",h[y].dir=_,h[y].x=A+(_>0?-2.9:2.9),h[y].z=n.z+_*(14+y*11)}}let x=new Pt,g=new ut,m=new N,d=new N(1,1,1),M=42,v=16900,b=M*M,E=h.map(()=>new Oe);function S(A,R,y){for(let F=0;F<h.length;F++){let z=h[F],G=!1;for(let $ of h){if($===z||$.axis!==z.axis||Math.sign($.dir)!==Math.sign(z.dir)||!(z.axis==="z"?Math.abs($.x-z.x)<1.6:Math.abs($.z-z.z)<1.6))continue;let ve=z.axis==="z"?($.z-z.z)*z.dir:($.x-z.x)*z.dir;if(ve>0&&ve<13){G=!0;break}}!G&&y&&y.stopFor(z)&&(G=!0);let k=G?0:z.baseSpeed;z.speed+=(k-z.speed)*Math.min(1,A*1.6),z.axis==="z"?(z.z+=z.dir*z.speed*A,z.z>f[1]&&(z.z=f[0]),z.z<f[0]&&(z.z=f[1])):(z.x+=z.dir*z.speed*A,z.x>p[1]&&(z.x=p[0]),z.x<p[0]&&(z.x=p[1]));let H=z.axis==="z"?z.dir>0?0:Math.PI:z.dir>0?Math.PI/2:-Math.PI/2;x.set(0,H,0),g.setFromEuler(x),m.set(z.x,0,z.z),E[F].compose(m,g,d)}let _=R?R.x:0,w=R?R.z:0,I=Pn.map(()=>[]),L=Pn.map(()=>[]),D=6,B=[];for(let F=0;F<r;F++){let z=F<e,G=z?h[F].x:i[F-e].x,k=z?h[F].z:i[F-e].z,H=G-_,$=k-w,ae=H*H+$*$;if(ae>v)continue;let ve=F%Pn.length;z?ae>b?L[ve].push(F):B.push([ae,F]):ae>b?L[ve].push(F):I[ve].push(F)}B.sort((F,z)=>F[0]-z[0]);for(let F=0;F<B.length;F++){let z=B[F][1],G=z%Pn.length;F<D?I[G].push(z):L[G].push(z)}for(let F=0;F<Pn.length;F++){let z=I[F];for(let k of a[F]){for(let H=0;H<z.length;H++){let $=z[H];k.setMatrixAt(H,$<e?E[$]:c[$-e]),k.userData.tint&&k.setColorAt(H,gc($))}k.count=z.length,k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0)}let G=l[F];if(G){let k=L[F];for(let H=0;H<k.length;H++){let $=k[H];G.setMatrixAt(H,$<e?E[$]:c[$-e]),G.setColorAt(H,gc($))}G.count=k.length,G.instanceMatrix.needsUpdate=!0,G.instanceColor.needsUpdate=!0}}}return S(.016),{group:o,cars:h,update:S,typeMeshes:a,typeLod:l,types:Pn.length}}function zf(s){let e=new Map,t=new Map,n=s.clone();return kf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function kf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)kf(s.children[n],e.children[n],t)}var Ay=[16052712,15328470,14673642,14144196,13226710,15722194],Gf=[8363972,14209732,11058384,12898504,14270640,9413304,14735560],Ry=[14242639,4161471,5217914,14723132,9067176,15000804,3108751,12867407],Cy=[3095112,3947584,4866104,2832947,3488063],Iy=[11553386,6965898,4161418,12610122,9079472,13676608,3099242],Py=[2039590,2829107,3813183,2767428,4865850,5917266],Ly=[1842210,2832986,7027274,14208960,9071178,3824202,11575488,4868690,13220008],Dy=[1709072,2365970,3811866,4864554,2038296],Ny=[10132118,12104876,13683908],Uy=[3099242,9056047,3815994,14209728,3107402];var Fy=[{url:"assets/models/char-m1.glb?v="+On,clip:/^walk$/,gender:"m"},{url:"assets/models/char-m2.glb?v="+On,clip:/^walk$/,gender:"m"},{url:"assets/models/char-m3.glb?v="+On,clip:/^walk$/,gender:"m"},{url:"assets/models/char-f1.glb?v="+On,clip:/^walk$/,gender:"f"},{url:"assets/models/char-f2.glb?v="+On,clip:/^walk$/,gender:"f"},{url:"assets/models/char-f3.glb?v="+On,clip:/^walk$/,gender:"f"}];var mn=s=>s[Math.random()*s.length|0],Vf=s=>Math.random()<s;function By(s){let e=null;return s.traverse(t=>{if(!t.isBone)return;let n=t.name.toLowerCase();n.includes("head")&&(n.includes("end")||(e=t))}),e}async function Wf(s,e=32,t={x:0,z:-160}){let n=new Ti,i=[];for(let x of Fy)try{let g=await n.loadAsync(x.url),m=x.clip&&g.animations.find(b=>x.clip.test(b.name))||g.animations[0];if(!m)continue;let d=new Tt().setFromObject(g.scene),M=d.max.y-d.min.y,v=M>.01?1.72/M:1;i.push({scene:g.scene,clip:m,scale:v,gender:x.gender})}catch(g){console.warn("ped model failed",x.url,g)}let r=i.length>0;r||console.warn("pedestrians: no rigged models yet, billboards only");let o=new qe;o.name="pedestrians",s.add(o);let a=[],l={x0:t.x-165,x1:t.x+165,z0:t.z-150,z1:t.z+185};for(let x=0;x<e;x++){let g=r?i[x%i.length]:{gender:x%2?"f":"m",scene:null,clip:null,scale:1},m=g.gender==="f",d=r?zf(g.scene):new qe,M=Vf(.22)?"old":Vf(.2)?"young":"adult",v=mn(m?["abaya","abaya","dress","shirt","hijabplain"]:["thobe","thobe","shirt","tshirt","suit"]),b=mn(m?["hijab","hijab","hijab","hijab","longhair","hair"]:["hair","hair","hair","cap","taqiyah","bald"]),E;v==="thobe"?E=mn(Ay):v==="abaya"?E=mn(Py):v==="dress"?E=mn(Iy):v==="shirt"?E=mn(Gf):v==="tshirt"?E=mn(Ry):v==="suit"?E=mn(Cy):E=mn(Gf);let S=mn(b==="hijab"?Ly:M==="old"?Ny:b==="cap"?Uy:Dy);d.traverse(H=>{if(!H.isMesh||(H.castShadow=!1,H.receiveShadow=!1,H.frustumCulled=!0,!H.material))return;let $=H.material.clone(),ae=new pe(E);$.color=new pe(16777215).lerp(ae,.06),$.roughness=.85,$.metalness=.02,H.material=$});let A=M==="old"?.92+Math.random()*.05:.95+Math.random()*.11,R=.94+Math.random()*.14,y=g.scale;d.scale.set(y*R,y*A,y*R);let _=new qe;_.scale.setScalar(1/(y*A)),d.add(_),d.updateMatrixWorld(!0);let w=By(d);if(w){let H=.94+Math.random()*.12;w.scale.multiplyScalar(H)}let I=new $r(d),L=null;g.clip&&(L=I.clipAction(g.clip),L.play(),L.time=Math.random()*g.clip.duration,L.timeScale=M==="old"?.72+Math.random()*.16:.9+Math.random()*.35);let D=Math.random()<.55,B=2.5+Math.random()*1.7,F,z,G;if(D){let H=He.aveX[Math.random()*He.aveX.length|0],$=Math.random()<.5?1:-1;z=H+$*(He.aveW/2+B),G=t.z+(Math.random()-.5)*155,F=!1}else{let H=He.stZ[Math.random()*He.stZ.length|0],$=Math.random()<.5?1:-1;z=H+$*(Lt(H)/2+B),G=t.x+(Math.random()-.5)*175,F=!0}let k={obj:d,mixer:I,action:L,alongX:F,fixed:z,t:G,dir:Math.random()<.5?1:-1,speed:M==="old"?.7+Math.random()*.3:1+Math.random()*.55,bounds:l};o.add(d),k.bill=null,a.push(k)}let c=new ut,u=new Pt;function h(x,g){let m=He.aveX[0],d=1e9;for(let E of He.aveX){let S=Math.abs(E-g.x);S<d&&(d=S,m=E)}let M=He.stZ[0],v=1e9;for(let E of He.stZ){let S=Math.abs(E-g.z);S<v&&(v=S,M=E)}let b=2.5+Math.random()*1.7;Math.random()<.55||v>140?(x.alongX=!1,x.fixed=m+(Math.random()<.5?1:-1)*(He.aveW/2+b),x.t=g.z+(Math.random()-.5)*130):(x.alongX=!0,x.fixed=M+(Math.random()<.5?1:-1)*(Lt(M)/2+b),x.t=g.x+(Math.random()-.5)*130);for(let E=0;E<12;E++){let S=x.alongX?x.t:x.fixed,A=x.alongX?x.fixed:x.t;if(!Fn(S,A,9))break;x.t+=(Math.random()<.5?-1:1)*(12+Math.random()*20)}}function f(x,g){for(let m of He.aveX){let d=He.aveW/2+.9;Math.abs(x-m)<d&&(x=m+(Math.sign(x-m)||1)*d)}for(let m of He.stZ){let d=Lt(m)/2+.9;Math.abs(g-m)<d&&(g=m+(Math.sign(g-m)||1)*d)}return{x,z:g}}function p(x,g){for(let m of a){let d=m.t;m.t+=m.dir*m.speed*x;let M=m.alongX?[m.bounds.x0,m.bounds.x1]:[m.bounds.z0,m.bounds.z1];m.t>M[1]&&(m.t=M[1],m.dir=-1),m.t<M[0]&&(m.t=M[0],m.dir=1);let v=m.alongX?m.t:m.fixed,b=m.alongX?m.fixed:m.t;if(Fn(v,b,7)){m.dir=-m.dir;for(let A=0;A<40;A++){m.t+=m.dir*2.5;let R=m.alongX?m.t:m.fixed,y=m.alongX?m.fixed:m.t;if(!Fn(R,y,7))break}v=m.alongX?m.t:m.fixed,b=m.alongX?m.fixed:m.t}if(m.alongX){let A=He.stZ[0],R=1e9;for(let _ of He.stZ){let w=Math.abs(b-_);w<R&&(R=w,A=_)}let y=Lt(A)/2+1;R<y&&(m.fixed=A+(Math.sign(b-A)||1)*y,b=m.fixed)}else{let A=He.aveX[0],R=1e9;for(let _ of He.aveX){let w=Math.abs(v-_);w<R&&(R=w,A=_)}let y=He.aveW/2+1;R<y&&(m.fixed=A+(Math.sign(v-A)||1)*y,v=m.fixed)}let E=f(v,b);if((E.x!==v||E.z!==b)&&(v=E.x,b=E.z,m.alongX?(m.t=v,m.fixed=b):(m.fixed=v,m.t=b)),m.obj.position.set(v,.16,b),g){let A=v-g.x,R=b-g.z;A*A+R*R>16900&&h(m,g)}let S=m.alongX?m.dir>0?Math.PI/2:-Math.PI/2:m.dir>0?0:Math.PI;u.set(0,S,0),c.setFromEuler(u),m.obj.quaternion.copy(c),m.action&&m.mixer.update(x)}if(g){for(let m of a){let d=m.obj.position.x-g.x,M=m.obj.position.z-g.z;m.d2=d*d+M*M,m.bill&&m.bill.position.set(m.obj.position.x,.16+.88,m.obj.position.z)}for(let m of a){let d=m.d2<3364;m.obj.visible!==d&&(m.obj.visible=d),m.action&&(m.action.paused=m.d2>1600)}}}return p(.016),{group:o,peds:a,update:p,layout:{aveX:He.aveX.slice(),aveW:He.aveW,stZ:He.stZ.slice(),roadW:Lt}}}var fr=[{z:2,x:0,t:11},{z:1,x:0,t:2.6},{z:0,x:2,t:11},{z:0,x:1,t:2.6}],Oy=16722458,Hy=16756768,zy=3072106;function Xf(s){let e=[];for(let g of He.aveX)for(let m of He.stZ)e.push({x:g,z:m,w:He.aveW,d:Lt(m)});let t=new oe(.15,.19,.07),n={x:{0:[],1:[],2:[]},z:{0:[],1:[],2:[]}},i=new Oe,r=new ut,o=new Pt,a=new N,l=new N(1,1,1);for(let g of e){let m=g.w/2+2.6,d=g.d/2+2.6,M=[{x:g.x-m,z:g.z-d,ry:Math.PI*.5,axis:"x"},{x:g.x+m,z:g.z+d,ry:-Math.PI*.5,axis:"x"},{x:g.x+m,z:g.z-d,ry:Math.PI,axis:"z"},{x:g.x-m,z:g.z+d,ry:0,axis:"z"}];for(let v of M){let b=Math.cos(v.ry),E=Math.sin(v.ry),S=[{lz:.4,rows:[[5.36,0],[5,1],[4.64,2]]},{lz:3.32,rows:[[5.33,0],[5,1],[4.67,2]]}];for(let A of S)for(let[R,y]of A.rows){let _=A.lz,w=0,I=v.x+w*b+_*E,L=v.z-w*E+_*b;o.set(0,v.ry,0),r.setFromEuler(o),a.set(I,R,L),i.compose(a,r,l),n[v.axis][y].push(i.clone())}}}let c={},u=new qe;u.name="signals";let h={0:Oy,1:Hy,2:zy};for(let g of["x","z"])for(let m of[0,1,2]){let d=n[g][m];if(!d.length)continue;let M=new dt({color:h[m]}),v=new _t(t,M,d.length);d.forEach((b,E)=>v.setMatrixAt(E,b)),v.instanceMatrix.needsUpdate=!0,v.frustumCulled=!1,c[g+m]=v,u.add(v)}s.add(u);let f=0,p=0,x=()=>{let g=fr[f];for(let m of["x","z"])for(let d of[0,1,2]){let M=c[m+d];M&&(M.visible=g[m]===d)}};return x(),{group:u,intersections:e,get phase(){return fr[f]},state(g){return fr[f][g]},stopFor(g){if(fr[f][g.axis]===2)return!1;for(let m of e)if(g.axis==="z"){if(Math.abs(m.x-g.x)>13)continue;let d=(m.z-g.z)*g.dir;if(d>0&&d<11)return!0}else{if(Math.abs(m.z-g.z)>13)continue;let d=(m.x-g.x)*g.dir;if(d>0&&d<11)return!0}return!1},update(g){p+=g,p>=fr[f].t&&(p=0,f=(f+1)%fr.length,x())}}}var ky=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"],ho=s=>String(Math.round(s)).split("").map(e=>ky[+e]??e).join("");function Gy(){let s=new qe,e=n=>new he({color:n,roughness:.92}),t=(n,i,r,o,a,l,c)=>{let u=new le(new oe(n,i,r),e(c));return u.position.set(o,a,l),u.castShadow=!0,s.add(u),u};return t(.42,.6,.24,0,1.18,0,10242618),t(.36,.44,.22,0,.62,0,2831940),t(.15,.42,.17,-.1,.22,0,2239286),t(.15,.42,.17,.1,.22,0,2239286),t(.11,.4,.13,-.27,1.18,0,10242618),t(.11,.4,.13,.27,1.18,0,10242618),t(.19,.21,.19,0,1.58,0,13208924),t(.21,.08,.21,0,1.71,0,2365973),s}function qf(s,e=2.4){let t=new le(new xi(e,.14,8,28),new dt({color:s,transparent:!0,opacity:.85}));return t.rotation.x=-Math.PI/2,t}function Yf(s){let e=new qe,t=new le(new Fi(.45,1,4),new dt({color:s}));t.rotation.x=Math.PI,t.position.y=3.2,e.add(t);let n=new le(new kt(.34,10,8),new dt({color:s}));return n.position.y=3.9,e.add(n),e}function Zf(s,e={}){let t={money:0,phase:"pickup",target:new N,distance:0,trips:0,onMessage:null},n=qf(16765286),i=qf(3072106);n.visible=!1,i.visible=!1,s.add(n),s.add(i);let r=Yf(16765286),o=Yf(3072106);r.visible=!1,o.visible=!1,s.add(r),s.add(o);let a=Gy();a.visible=!1,s.add(a);let l=x=>{t.onMessage&&t.onMessage(x)},c=(x,g,m,d)=>{for(let M=0;M<40;M++){let v=Math.random()*Math.PI*2,b=m+Math.random()*(d-m),E=x+Math.cos(v)*b,S=g+Math.sin(v)*b,A=He.aveX[0],R=1e9;for(let _ of He.aveX){let w=Math.abs(E-_);w<R&&(R=w,A=_)}if(R<40)return new N(A+(Math.random()<.5?-1:1)*7.5,0,S);let y=He.stZ[0];R=1e9;for(let _ of He.stZ){let w=Math.abs(S-_);w<R&&(R=w,y=_)}if(R<30)return new N(E,0,y+(Math.random()<.5?-1:1)*5.5)}return new N(x+7.5,0,g+40)},u=null,h=x=>{t.phase="pickup";let g=c(x.x,x.z,55,130);t.target.copy(g),n.position.set(g.x,.07,g.z),r.position.set(g.x,0,g.z),a.position.set(g.x+1.6,0,g.z+1.2),n.visible=r.visible=a.visible=!0,i.visible=o.visible=!1,l("\u062A\u0627\u0643\u0633\u064A \u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629 \u2014 \u0631\u0627\u0643\u0628 \u0645\u0633\u062A\u0646\u064A \u0639\u0644\u0649 \u0628\u0639\u062F "+ho(x.distanceTo(g))+" \u0645\u062A\u0631")},f=x=>{t.phase="drop";let g=c(x.x,x.z,140,260);t.target.copy(g),i.position.set(g.x,.07,g.z),o.position.set(g.x,0,g.z),i.visible=o.visible=!0,n.visible=r.visible=a.visible=!1,t.distance=x.distanceTo(g),l("\u0627\u0644\u0631\u0627\u0643\u0628 \u0631\u0643\u0628 \u2014 \u0648\u062F\u0651\u064A\u0647 \u0639\u0644\u0649 \u0628\u0639\u062F "+ho(t.distance)+" \u0645\u062A\u0631")},p=0;return{state:t,get money(){return t.money},get phase(){return t.phase},set onMessage(x){t.onMessage=x},start(x){h(x)},update(x,g,m=0){p+=x;let d=1+Math.sin(p*3)*.06;if(n.visible&&(n.scale.setScalar(d),r.position.y=.4+Math.sin(p*2.2)*.25),i.visible&&(i.scale.setScalar(d),o.position.y=.4+Math.sin(p*2.2)*.25),a.visible&&(a.position.y=Math.sin(p*2)*.03),t.phase==="pickup")g.distanceTo(t.target)<5.5&&m<8&&f(g);else if(t.phase==="drop"&&g.distanceTo(t.target)<6.5&&m<8){let M=20+Math.round(t.distance/18)*5;t.money+=M,t.trips++,i.visible=o.visible=!1,t.phase="idle",l("\u0648\u0635\u0644\u062A \u2014 "+ho(M)+" \u062C.\u0645 \u0641\u064A \u0627\u0644\u062C\u064A\u0628"),u=g.clone(),setTimeout(()=>{t.phase==="idle"&&h(u||g)},3500)}}}}var Vy=String(On),Sn=s=>document.querySelector(s);function Wy(s){console.error(s),Sn("#fatal").classList.remove("hidden"),Sn("#fatalmsg").textContent=s&&(s.stack||s.message)||String(s)}function pr(s,e){let t=Sn("#bootbar");t&&(t.style.width=Math.round(s*100)+"%"),e&&(Sn("#bootstatus").textContent=e)}async function Xy(){let s=new URLSearchParams(location.search).has("test"),e=Sn("#c"),t=new cc(e),n=new lc;pr(.08,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u062E\u0637\u0648\u0637\u2026");try{await Promise.race([document.fonts.load("700 64px Cairo","\u0645\u064A\u062F\u0627\u0646"),new Promise(J=>setTimeout(J,2500))])}catch{}pr(.16,"\u0628\u0646\u062D\u0645\u0651\u0644 \u062E\u0627\u0645\u0627\u062A \u0627\u0644\u062D\u064A\u0637\u0629\u2026");let i=[];try{let J=new ls;i=await Promise.all(["wall-painted","wall-concrete","wall-brick"].map(async Z=>{let q=await J.loadAsync(`assets/tex/${Z}.jpg?v=1`);return q.wrapS=q.wrapT=$t,q.colorSpace=Ze,q.anisotropy=4,q}))}catch(J){console.warn("wall textures failed",J)}pr(.2,"\u0628\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u2026"),await new Promise(J=>setTimeout(J,30));let r=performance.now(),o;if(s){pc(t.scene,{single:!0},i);let J=new le(new $e(140,140),new he({color:9409174,roughness:.96,metalness:0}));J.rotation.x=-Math.PI/2,J.receiveShadow=!0,t.scene.add(J),o={spawn:{x:0,z:0,yaw:0},colliders:[],counts:{}}}else o=bf(t.scene,t,i);let a=performance.now()-r;pr(.55,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u2026");let l;try{l=await lo.load("assets/models/car-player.glb?v="+Vy,J=>pr(.55+J*.35,"\u0628\u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u2026"))}catch(J){throw new Error("\u0641\u0634\u0644 \u062A\u062D\u0645\u064A\u0644 \u0645\u0648\u062F\u064A\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629: "+J.message)}let c=new lo(l.root,l.parts,l.inner),u=null;try{u=Df(()=>({speed:c.speedKmh,rpm:c.rpm,steer:c.steer||0}))}catch(J){console.warn("cabin2d failed",J)}c.attach(t.scene),c.buildWheelPivots(),c.setColliders(yh(o.colliders)),c.reset(o.spawn.x,o.spawn.z,o.spawn.yaw),t.scene.add(c.root);let h=null;try{h=Uf(t.scene),h.setColliders(yh(o.colliders)),h.place(o.spawn.x,o.spawn.z,o.spawn.yaw)}catch(J){console.warn("player failed",J),h=null}let f=!1;c.updateCamera(t.camera,.016),t.camera.position.set(o.spawn.x,3,o.spawn.z-9),s&&(c.reset(22,0,14),c.updateCamera=J=>{J.position.set(0,1.75,17),J.lookAt(0,5.6,0)},c.updateCamera(t.camera,.016));let p=null;if(!s)try{p=Xf(t.scene)}catch(J){console.warn("signals failed",J)}let x=null;if(!s)try{x=await Hf(t.scene,24,void 0,o.spawn)}catch(J){console.warn("traffic failed",J)}let g=null;if(!s)try{g=await Wf(t.scene,44,o.spawn)}catch(J){console.warn("pedestrians failed",J)}pr(1,"\u062C\u0627\u0647\u0632"),setTimeout(()=>{Sn("#boot").classList.add("gone"),Sn("#hud").classList.remove("hidden")},220);let m=Sn("#spd"),d=Sn("#gear"),M=Sn("#camlabel"),v=Sn("#mission"),b=document.getElementById("btn-tilt"),E=document.getElementById("btn-exit"),S=Sn("#money"),A=null;if(!s)try{A=Zf(t.scene),A.onMessage=J=>{v.textContent=J,v.classList.remove("fade")},A.start(c.pos)}catch(J){console.warn("taxi failed",J),A=null}let R=Math.min(window.devicePixelRatio||1,2),y=Sn("#dial"),_=y.getContext("2d");y.width=104*R,y.height=104*R,_.scale(R,R);let w=Sn("#minimap"),I=w.getContext("2d");w.width=84*R,w.height=84*R,I.scale(R,R);let L=Math.PI*.75,D=Math.PI*2.25;function B(J,Z){let q=_,ce=104,ie=ce/2,ue=ce/2;q.clearRect(0,0,ce,ce),q.beginPath(),q.arc(ie,ue,48,0,Math.PI*2),q.fillStyle="#0b1722cc",q.fill(),q.lineWidth=1,q.strokeStyle="#ffffff24",q.stroke(),q.beginPath(),q.arc(ie,ue,41,L,L+(D-L)*Math.max(.02,Math.min(1,Z))),q.lineWidth=5,q.lineCap="round",q.strokeStyle=Z>.82?"#ef4444":Z>.6?"#f59e0b":"#38bdf8",q.stroke(),q.beginPath(),q.arc(ie,ue,41,L,D),q.lineWidth=5,q.strokeStyle="#ffffff12",q.stroke();for(let O=0;O<=240;O+=20){let _e=L+(D-L)*(O/240),xe=O%40===0,be=34,fe=xe?28:31;q.beginPath(),q.moveTo(ie+Math.cos(_e)*be,ue+Math.sin(_e)*be),q.lineTo(ie+Math.cos(_e)*fe,ue+Math.sin(_e)*fe),q.lineWidth=xe?1.6:1,q.strokeStyle=xe?"#ffffffcc":"#ffffff66",q.stroke(),xe&&(q.font="600 7px Cairo, sans-serif",q.fillStyle="#cfe0ec",q.textAlign="center",q.textBaseline="middle",q.fillText(String(O),ie+Math.cos(_e)*22,ue+Math.sin(_e)*22))}let Le=L+(D-L)*Math.max(0,Math.min(1,J/240));q.beginPath(),q.moveTo(ie+Math.cos(Le)*12,ue+Math.sin(Le)*12),q.lineTo(ie+Math.cos(Le)*32,ue+Math.sin(Le)*32),q.lineWidth=2.4,q.lineCap="round",q.strokeStyle="#ff6b4a",q.stroke(),q.beginPath(),q.arc(ie,ue,3,0,Math.PI*2),q.fillStyle="#ff6b4a",q.fill()}let F=84,z=95,G=-700,k=700,H=-560,$=580,ae=document.createElement("canvas");ae.width=k-G,ae.height=$-H,(function(){let Z=ae.getContext("2d");Z.fillStyle="#1a2a34",Z.fillRect(0,0,ae.width,ae.height);let q=He.cornicheZ-He.cornicheW/2-H;Z.fillStyle="#1e5a7a",Z.fillRect(0,0,ae.width,q),Z.fillStyle="#6d8290";for(let ce of He.aveX)Z.fillRect(ce-He.aveW/2-G,0,He.aveW,ae.height);for(let ce of He.stZ){let ie=ce===He.cornicheZ?He.cornicheW:He.stW;Z.fillRect(0,ce-ie/2-H,ae.width,ie)}Z.strokeStyle="#ffffff18",Z.lineWidth=1,Z.strokeRect(-G+.5,-H+.5,.1,.1)})();function ve(J,Z,q,ce){let ie=I,ue=F/2,Le=F/2,O=F/2-1;ie.clearRect(0,0,F,F),ie.save(),ie.beginPath(),ie.arc(ue,Le,O,0,Math.PI*2),ie.clip(),ie.fillStyle="#122029",ie.fillRect(0,0,F,F);let _e=J-z-G,xe=Z-z-H;ie.drawImage(ae,_e,xe,z*2,z*2,0,0,F,F),ie.restore();let be=Math.atan2(q,-ce);ie.save(),ie.translate(ue,Le),ie.rotate(be),ie.beginPath(),ie.moveTo(0,-7),ie.lineTo(5,5.5),ie.lineTo(0,2.8),ie.lineTo(-5,5.5),ie.closePath(),ie.fillStyle="#ff6b4a",ie.fill(),ie.lineWidth=1,ie.strokeStyle="#ffffffcc",ie.stroke(),ie.restore(),ie.beginPath(),ie.arc(ue,Le,O,0,Math.PI*2),ie.lineWidth=1.5,ie.strokeStyle="#ffffff2e",ie.stroke()}let Ae=new N,Ie=0,Y=0,te=0,ge=0,Pe=document.createElement("div");Pe.style.cssText="position:fixed;bottom:calc(70px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);font:11px monospace;color:#9fb4c6;z-index:30;pointer-events:auto;direction:ltr;opacity:.85;padding:4px 6px;border-radius:6px;background:rgba(8,14,20,.35)",window.__hudFull=!1;let Ue=()=>(window.__hudFull=!window.__hudFull,Pe.style.opacity=window.__hudFull?"1":".85",window.__hudFull);Pe.addEventListener("pointerdown",J=>{J.preventDefault(),Ue()}),Pe.addEventListener("click",J=>{J.preventDefault(),Ue()}),window.__hudToggle=Ue,Pe.id="stats",document.body.appendChild(Pe);let K=t.scene.getObjectByName("shops"),de=(t.scene.getObjectByName("buildings")||{}).userData?.windowMats||[],Ee=[];c.root.traverse(J=>{J.isMesh&&J.material&&!Array.isArray(J.material)&&/^palette/i.test(J.material.name||"")&&Ee.push(J.material)});let Me=.28,U=300,Re=t.scene.getObjectByName("props"),We=Re&&Re.userData.lampMat,Ve=Re&&Re.userData.poolMat,we=Re&&Re.userData.glowMat,et=Re&&Re.userData.boardMat,me=Re&&Re.userData.lampPositions||[],Te=(t.scene.getObjectByName("buildings")||{}).userData?.signMats||[],P=[];for(let J=0;J<6;J++){let Z=new Cn(16757348,0,30,2);Z.castShadow=!1,t.scene.add(Z),P.push(Z)}let T=[];t.scene.traverse(J=>{J.isMesh&&J.userData.lod==="detail"&&(J.geometry.computeBoundingSphere(),T.push({m:J,c:J.geometry.boundingSphere.center.clone()}))});let W=()=>{for(let J of T){let Z=Math.hypot(J.c.x-c.pos.x,J.c.z-c.pos.z)<25;J.m.visible!==Z&&(J.m.visible=Z)}},ne=(J,Z,q)=>{let ce=Math.min(1,Math.max(0,(q-J)/(Z-J)));return ce*ce*(3-2*ce)},se=0,ee=0,Ne=0,ye=()=>{if(!me.length)return;let J=c.pos.x,Z=c.pos.z,q=[];for(let ce=0;ce<me.length;ce++){let ie=me[ce],ue=ie.x-J,Le=ie.z-Z,O=ue*ue+Le*Le;O<6400&&q.push([O,ce])}q.sort((ce,ie)=>ce[0]-ie[0]);for(let ce=0;ce<P.length;ce++){let ie=P[ce];if(!q[ce]){ie.intensity=0;continue}let ue=me[q[ce][1]];ie.position.set(ue.x,6.5,ue.z),ie.intensity=14*ee}},ze=J=>{let Z=t.setTimeOfDay(J);se=Z;let q=ne(.45,.8,Z);ee=q;for(let Le of de)Le.mat.emissiveIntensity=Le.base*Z;for(let Le of Te)Le.emissiveIntensity=1.5*Z;for(let Le of Ee)Le.emissive.setRGB(.022*Z,.026*Z,.034*Z);We&&We.color.setRGB(.23+.77*q,.2+.72*q,.16+.5*q),Ve&&(Ve.opacity=.85*q),we&&(we.opacity=.75*q),et&&(et.emissiveIntensity=1.2*Z);let ce=c.root.userData.cabinLights;ce&&(ce[0].intensity=.72-.6*Z,ce[1].intensity=.42-.34*Z);let ie=c.root.userData.headlights;if(ie)for(let Le of ie)Le.intensity=15*q;let ue=c.root.userData.headPool;return ue&&(ue.opacity=.75*q),Z};ze(Me),t.onUpdate(J=>{if(Me=(Me+J/U)%1,ze(Me),Ne+=J,Ne>.35&&(Ne=0,ye(),W()),t.renderer.shadowMap.needsUpdate=++t._shadowTick%4===0,p&&p.update(J),A)try{A.update(J,c.pos,c.speedKmh)}catch(ce){console.warn("taxi update",ce),A=null}K&&K.userData.update&&K.userData.update(f&&h?h.pos:c.pos);for(let ce of n.drain()){if(ce==="camera"&&(c.camMode=(c.camMode+1)%c.camModes.length,M.textContent="\u0643\u0627\u0645\u064A\u0631\u0627: "+c.camModes[c.camMode]),ce==="reset"&&c.reset(o.spawn.x,o.spawn.z,o.spawn.yaw),ce==="exit"&&h)if(f){let ie=h.pos.x-c.pos.x,ue=h.pos.z-c.pos.z;ie*ie+ue*ue<20?(f=!1,c.openDoor(!1),h.setActive(!1),E&&(E.textContent="\u0627\u0646\u0632\u0644"),c.updateCamera(t.camera,.016),v.textContent="\u0631\u0643\u0628\u062A \u0627\u0644\u0639\u0631\u0628\u064A\u0629",v.classList.remove("fade")):(v.textContent="\u0642\u0631\u0651\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0648\u0644",v.classList.remove("fade"))}else if(c.speedKmh>6)v.textContent="\u0648\u0642\u0651\u0641 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0648\u0644",v.classList.remove("fade");else{f=!0,c.openDoor(!0);let ie=Math.cos(c.yaw),ue=-Math.sin(c.yaw);h.place(c.pos.x+ie*1.35,c.pos.z+ue*1.35,c.yaw+Math.PI/2),h.setActive(!0),c.speed=0,c.root.visible=!0,E&&(E.textContent="\u0627\u0631\u0643\u0628"),v.textContent="\u0646\u0627\u0632\u0644 \u0639\u0644\u0649 \u0631\u062C\u0644\u064A\u0643 \u2014 \u0642\u0631\u0651\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0636\u063A\u0637 \u0627\u0631\u0643\u0628",v.classList.remove("fade")}ce==="tilt"&&(n.tiltOn?(n.disableTilt(),b&&b.classList.remove("on")):n.enableTilt().then(ie=>{ie==="on"&&b?b.classList.add("on"):b&&(b.textContent=ie==="denied"?"\u0645\u0631\u0641\u0648\u0636":"\u0645\u0634 \u0645\u062F\u0639\u0648\u0645")}))}if(x){try{x.update(J,c.pos,p)}catch(ce){console.warn("traffic update",ce),x=null}if(x&&x.cars)for(let ce of x.cars){let ie=c.pos.x-ce.x,ue=c.pos.z-ce.z,Le=ie*ie+ue*ue,O=2.7;if(Le<O*O&&Le>1e-4){let _e=Math.sqrt(Le),xe=O-_e;c.pos.x+=ie/_e*xe,c.pos.z+=ue/_e*xe,c.speed*=.22,ce.speed=Math.min(ce.speed,1.5),ce.baseSpeed=Math.min(ce.baseSpeed,3)}}}let Z=f&&h,q=Z?h.pos:c.pos;if(g)try{g.update(J,q)}catch(ce){console.warn("peds update",ce),g=null}if(Z?(c.updateDoor(J),h.update(J,n),h.updateCamera(t.camera,J),u&&u.setVisible(!1),c.root.visible=!0):(c.update(J,n),c.updateCamera(t.camera,J),u&&(u.setVisible(c.camMode===2),u.update())),t.followShadows(q),t.sky.position.copy(t.camera.position),m.textContent=Math.round(c.speedKmh),d.textContent=c.gear,Ie+=J,Ie>.08){Ie=0,B(c.speedKmh,c.rpm),S&&A&&(S.textContent=ho(A.money)+" \u062C.\u0645");let ce=Z?h.yaw:c.yaw;Ae.set(-Math.sin(ce),0,-Math.cos(ce)),ve(c.pos.x,c.pos.z,Ae.x,Ae.z)}if(Y+=J,te++,Y>.5){ge=Math.round(te/Y),Y=0,te=0;let ce=t.stats();Pe.textContent=window.__hudFull?`${ge} fps \xB7 ${ce.calls} calls \xB7 ${(ce.tris/1e3).toFixed(0)}k tris \xB7 dpr ${Math.min(window.devicePixelRatio||1,1.5).toFixed(2)}`:`${ge} fps`}}),t.start(),window.__midan={engine:t,car:c,city:o,cityMs:a,traffic:x,peds:g,get signals(){return p},get taxi(){return A},get player(){return h},get onFoot(){return f},toggleFoot:()=>n.events.push("exit"),testMode:s,applyTime:ze,setTime:J=>(Me=J,ze(J)),wheels:c.parts.wheels.length,counts:o.counts},A?setTimeout(()=>v.classList.add("fade"),6e3):(v.textContent="\u0645\u062F\u064A\u0646\u0629 \u0645\u0641\u062A\u0648\u062D\u0629 \u2014 \u0627\u062A\u0641\u0633\u062D \u0628\u0631\u0627\u062D\u062A\u0643",setTimeout(()=>v.classList.add("fade"),3500))}Xy().catch(Wy);})();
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
