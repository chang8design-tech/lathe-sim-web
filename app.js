var ko="170",wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Dd=0,Ud=1,Nd=2;var _i=100,Od=101,kd=102;var Fd=200,Bd=201,zd=202,Hd=203,Fo=204,Bo=205,Vd=206,Gd=207,Wd=208,Xd=209,jd=210,$d=211,qd=212,Yd=213,Zd=214,Jd=0,Kd=1,Qd=2,ep=3,tp=4,np=5,ip=6,sp=7;var cu=300,es=301,ts=302,zo=303,Ho=304,wa=306,Vo=1e3,Hs=1001,Go=1002,cn=1003,rp=1004;var ur=1005;var In=1006,to=1007;var Yi=1008;var Qn=1009,hu=1010,uu=1011,Vs=1012,fc=1013,Mi=1014,_n=1015,nr=1016,gc=1017,vc=1018,ns=1020,du=35902,pu=1021,mu=1022,xn=1023,fu=1024,gu=1025,Gs=1026,is=1027,_c=1028,xc=1029,vu=1030,yc=1031;var Mc=1033,Vr=33776,Gr=33777,Wr=33778,Xr=33779,Wo=35840,Xo=35841,jo=35842,$o=35843,qo=36196,Yo=37492,Zo=37496,Jo=37808,Ko=37809,Qo=37810,el=37811,tl=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,jr=36492,ul=36494,dl=36495,_u=36283,pl=36284,ml=36285,fl=36286;var $r=2300,gl=2301,no=2302,Zc=2400,Jc=2401,Kc=2402;var $i="",Jt="srgb",hs="srgb-linear",Aa="linear",Ze="srgb";var Di=7680;var ap=512,op=513,lp=514,cp=515,hp=516,up=517,dp=518,pp=519,Qc=35044,xu=35048;var eh="300 es",ss=2e3,qr=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,Ji=Math.PI/180,Ws=180/Math.PI;function Ci(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(At[255&i]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[255&e]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[63&t|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[255&n]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function vl(i,e){return(i%e+e)%e}function ks(i,e,t){return(1-t)*i+t*e}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var yu={DEG2RAD:Ji,RAD2DEG:Ws,generateUUID:Ci,clamp:vt,euclideanModulo:vl,mapLinear:function(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:ks,damp:function(i,e,t,n){return ks(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(vl(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(th=i);let e=th+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Ji},radToDeg:function(i){return i*Ws},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}},normalize:Dt,denormalize:qi},oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],v=s[0],m=s[3],g=s[6],_=s[1],x=s[4],b=s[7],w=s[2],S=s[5],M=s[8];return r[0]=a*v+o*_+l*w,r[3]=a*m+o*x+l*S,r[6]=a*g+o*b+l*M,r[1]=c*v+h*_+d*w,r[4]=c*m+h*x+d*S,r[7]=c*g+h*b+d*M,r[2]=u*v+p*_+f*w,r[5]=u*m+p*x+f*S,r[8]=u*g+p*b+f*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=t*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(io.makeScale(e,t)),this}rotate(e){return this.premultiply(io.makeRotation(-e)),this}translate(e,t){return this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},io=new Ue;function Mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=Yr("canvas");return i.style.display="block",i}var nh={};function Os(i){i in nh||(nh[i]=!0,console.warn(i))}var je={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ze&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ze&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Dn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ki(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var ih=[.64,.33,.3,.6,.15,.06],sh=[.2126,.7152,.0722],rh=[.3127,.329],ah=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ui;je.define({[hs]:{primaries:ih,whitePoint:rh,transfer:Aa,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:sh,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:ih,whitePoint:rh,transfer:Ze,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:sh,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var _l=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=Yr("canvas")),Ui.width=e.width,Ui.height=e.height;let n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*Dn(r[a]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Dn(t[n]/255)):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gp=0,Ft=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ci(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vo:e.x=e.x-Math.floor(e.x);break;case Hs:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Vo:e.y=e.y-Math.floor(e.y);break;case Hs:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null,Ft.DEFAULT_MAPPING=cu,Ft.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,b=(p+1)/2,w=(g+1)/2,S=(h+u)/4,M=(d+v)/4,U=(f+m)/4;return x>b&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=M/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=U/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=U/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Un{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ft(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],f=r[a+2],v=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==f){let m=1-o,g=l*u+c*p+h*f+d*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let w=Math.sqrt(x),S=Math.atan2(w,g*_);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}let b=o*_;if(l=l*m+u*b,c=c*m+p*b,h=h*m+f*b,d=d*m+v*b,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new D,lh=new Wt,Bt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),pr.subVectors(this.max,As),Ni.subVectors(e.a,As),Oi.subVectors(e.b,As),ki.subVectors(e.c,As),Xn.subVectors(Oi,Ni),jn.subVectors(ki,Oi),ui.subVectors(Ni,ki);let t=[0,-Xn.z,Xn.y,0,-jn.z,jn.y,0,-ui.z,ui.y,Xn.z,0,-Xn.x,jn.z,0,-jn.x,ui.z,0,-ui.x,-Xn.y,Xn.x,0,-jn.y,jn.x,0,-ui.y,ui.x,0];return!!ao(t,Ni,Oi,ki,pr)&&(t=[1,0,0,0,1,0,0,0,1],!!ao(t,Ni,Oi,ki,pr)&&(mr.crossVectors(Xn,jn),t=[mr.x,mr.y,mr.z],ao(t,Ni,Oi,ki,pr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(rn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},An=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,dr=new Bt,Ni=new D,Oi=new D,ki=new D,Xn=new D,jn=new D,ui=new D,As=new D,pr=new D,mr=new D,di=new D;function ao(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vp=new Bt,Cs=new D,oo=new D,un=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(oo)),this.expandByPoint(Cs.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new D,lo=new D,fr=new D,$n=new D,co=new D,gr=new D,ho=new D,On=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lo.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(lo);let r=.5*e.distanceTo(t),a=-this.direction.dot(fr),o=$n.dot(this.direction),l=-$n.dot(fr),c=$n.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lo).addScaledVector(fr,u),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s?null:((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s?null:((o>n||n!=n)&&(n=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){co.subVectors(t,e),gr.subVectors(n,e),ho.crossVectors(co,gr);let a,o=this.direction.dot(ho);if(o>0){if(s)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}$n.subVectors(this.origin,e);let l=a*this.direction.dot(gr.crossVectors($n,gr));if(l<0)return null;let c=a*this.direction.dot(co.cross($n));if(c<0||l+c>o)return null;let h=-a*$n.dot(ho);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,f,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,f,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,xp)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),qn.crossVectors(n,Vt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),qn.crossVectors(n,Vt)),qn.normalize(),vr.crossVectors(Vt,qn),s[0]=qn.x,s[4]=vr.x,s[8]=Vt.x,s[1]=qn.y,s[5]=vr.y,s[9]=Vt.y,s[2]=qn.z,s[6]=vr.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],_=n[3],x=n[7],b=n[11],w=n[15],S=s[0],M=s[4],U=s[8],I=s[12],R=s[1],F=s[5],k=s[9],j=s[13],X=s[2],K=s[6],C=s[10],Q=s[14],te=s[3],de=s[7],B=s[11],W=s[15];return r[0]=a*S+o*R+l*X+c*te,r[4]=a*M+o*F+l*K+c*de,r[8]=a*U+o*k+l*C+c*B,r[12]=a*I+o*j+l*Q+c*W,r[1]=h*S+d*R+u*X+p*te,r[5]=h*M+d*F+u*K+p*de,r[9]=h*U+d*k+u*C+p*B,r[13]=h*I+d*j+u*Q+p*W,r[2]=f*S+v*R+m*X+g*te,r[6]=f*M+v*F+m*K+g*de,r[10]=f*U+v*k+m*C+g*B,r[14]=f*I+v*j+m*Q+g*W,r[3]=_*S+x*R+b*X+w*te,r[7]=_*M+x*F+b*K+w*de,r[11]=_*U+x*k+b*C+w*B,r[15]=_*I+x*j+b*Q+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+e[11]*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+e[15]*(-s*o*h-t*l*d+t*o*u+s*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],_=d*m*c-v*u*c+v*l*p-o*m*p-d*l*g+o*u*g,x=f*u*c-h*m*c-f*l*p+a*m*p+h*l*g-a*u*g,b=h*v*c-f*d*c+f*o*p-a*v*p-h*o*g+a*d*g,w=f*d*l-h*v*l-f*o*u+a*v*u+h*o*m-a*d*m,S=t*_+n*x+s*b+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/S;return e[0]=_*M,e[1]=(v*u*r-d*m*r-v*s*p+n*m*p+d*s*g-n*u*g)*M,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*g+n*l*g)*M,e[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*p-n*l*p)*M,e[4]=x*M,e[5]=(h*m*r-f*u*r+f*s*p-t*m*p-h*s*g+t*u*g)*M,e[6]=(f*l*r-a*m*r-f*s*c+t*m*c+a*s*g-t*l*g)*M,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*p+t*l*p)*M,e[8]=b*M,e[9]=(f*d*r-h*v*r-f*n*p+t*v*p+h*n*g-t*d*g)*M,e[10]=(a*v*r-f*o*r+f*n*c-t*v*c-a*n*g+t*o*g)*M,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*M,e[12]=w*M,e[13]=(h*v*s-f*d*s+f*n*u-t*v*u-h*n*m+t*d*m)*M,e[14]=(f*o*s-a*v*s-f*n*l+t*v*l+a*n*m-t*o*m)*M,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*u+t*o*u)*M,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,v=a*h,m=a*d,g=o*d,_=l*c,x=l*h,b=l*d,w=n.x,S=n.y,M=n.z;return s[0]=(1-(v+g))*w,s[1]=(p+b)*w,s[2]=(f-x)*w,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(u+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(f+x)*M,s[9]=(m-_)*M,s[10]=(1-(u+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),a=Fi.set(s[4],s[5],s[6]).length(),o=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],an.copy(this);let l=1/r,c=1/a,h=1/o;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=c,an.elements[5]*=c,an.elements[6]*=c,an.elements[8]*=h,an.elements[9]*=h,an.elements[10]*=h,t.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,f;if(o===ss)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==qr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),f=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),u=(t+e)*c,p=(n+s)*h,f,v;if(o===ss)f=(a+r)*d,v=-2*d;else{if(o!==qr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=r*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fi=new D,an=new ke,_p=new D(0,0,0),xp=new D(1,1,1),qn=new D,vr=new D,Vt=new D,ch=new ke,hh=new Wt,Kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},yp=0,uh=new D,Bi=new Wt,Rn=new ke,_r=new D,Rs=new D,Mp=new D,bp=new Wt,dh=new D(1,0,0),ph=new D(0,1,0),mh=new D(0,0,1),fh={type:"added"},Sp={type:"removed"},zi={type:"childadded",child:null},uo={type:"childremoved",child:null},_t=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Kt,n=new Wt,s=new D(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ue}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Rs,_r,this.up):Rn.lookAt(_r,Rs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),uo.child=e,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new D(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new D,Ln=new D,po=new D,Pn=new D,Hi=new D,Vi=new D,gh=new D,mo=new D,fo=new D,go=new D,vo=new at,_o=new at,xo=new at,Jn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){on.subVectors(s,t),Ln.subVectors(n,t),po.subVectors(e,t);let a=on.dot(on),o=on.dot(Ln),l=on.dot(po),c=Ln.dot(Ln),h=Ln.dot(po),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return vo.setScalar(0),_o.setScalar(0),xo.setScalar(0),vo.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),xo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(_o,r.y),a.addScaledVector(xo,r.z),a}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),Ln.subVectors(e,t),on.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),.5*on.cross(Ln).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Vi.subVectors(r,n),mo.subVectors(e,n);let l=Hi.dot(mo),c=Vi.dot(mo);if(l<=0&&c<=0)return t.copy(n);fo.subVectors(e,s);let h=Hi.dot(fo),d=Vi.dot(fo);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Hi,a);go.subVectors(e,r);let p=Hi.dot(go),f=Vi.dot(go);if(f>=0&&p<=f)return t.copy(r);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Vi,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return gh.subVectors(r,s),o=(d-h)/(d-h+(p-f)),t.copy(s).addScaledVector(gh,o);let g=1/(m+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},xr={h:0,s:0,l:0};function yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=vl(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yo(a,r,e+1/3),this.g=yo(a,r,e),this.b=yo(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return je.fromWorkingColorSpace(Ct.copy(this),e),65536*Math.round(vt(255*Ct.r,0,255))+256*Math.round(vt(255*Ct.g,0,255))+Math.round(vt(255*Ct.b,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Ct.copy(this),t);let n=Ct.r,s=Ct.g,r=Ct.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Jt){je.fromWorkingColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,s=Ct.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(xr);let n=ks(Yn.h,xr.h,t),s=ks(Yn.s,xr.s,t),r=ks(Yn.l,xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Ce;Ce.NAMES=bu;var Ep=0,ei=class extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ci(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Bo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dn=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hg=Tp();function Tp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var mt=new D,yr=new oe,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}};var Kr=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qr=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var we=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wp=0,Zt=new ke,Mo=new _t,Gi=new D,Gt=new Bt,Ls=new Bt,St=new D,nt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Qr:Kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Gt.min,Ls.min),Gt.expandByPoint(St),St.addVectors(Gt.max,Ls.max),Gt.expandByPoint(St)):(Gt.expandByPoint(Ls.min),Gt.expandByPoint(Ls.max))}Gt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(e,c),St.add(Gi)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new D,l[U]=new D;let c=new D,h=new D,d=new D,u=new oe,p=new oe,f=new oe,v=new D,m=new D;function g(U,I,R){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,R),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let F=1/(p.x*f.y-f.x*p.y);isFinite(F)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(F),o[U].add(v),o[I].add(v),o[R].add(v),l[U].add(m),l[I].add(m),l[R].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,I=_.length;U<I;++U){let R=_[U],F=R.start;for(let k=F,j=F+R.count;k<j;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new D,b=new D,w=new D,S=new D;function M(U){w.fromBufferAttribute(s,U),S.copy(w);let I=o[U];x.copy(I),x.sub(w.multiplyScalar(w.dot(I))).normalize(),b.crossVectors(S,I);let R=b.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,R)}for(let U=0,I=_.length;U<I;++U){let R=_[U],F=R.start;for(let k=F,j=F+R.count;k<j;k+=3)M(e.getX(k+0)),M(e.getX(k+1)),M(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new wt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new ke,pi=new On,Mr=new un,_h=new D,br=new D,Sr=new D,Er=new D,bo=new D,Tr=new D,xh=new D,wr=new D,Ie=class extends _t{constructor(e=new nt,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(bo.fromBufferAttribute(d,e),a?Tr.addScaledVector(bo,h):Tr.addScaledVector(bo.sub(t),h))}t.add(Tr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),Mr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Mr,_h)===null||pi.origin.distanceToSquared(_h)>(e.far-e.near)**2))return;vh.copy(r).invert(),pi.copy(e.ray).applyMatrix4(vh),n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,pi)}}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)s=Ar(this,g,e,n,c,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)s=Ar(this,a,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),s&&(s.faceIndex=Math.floor(f/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)s=Ar(this,g,e,n,c,h,d,_,_+1,_+2),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)s=Ar(this,a,e,n,c,h,d,f,f+1,f+2),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}};function Ar(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,br),i.getVertexPosition(l,Sr),i.getVertexPosition(c,Er);let h=function(d,u,p,f,v,m,g,_){let x;if(x=u.side===1?f.intersectTriangle(g,m,v,!0,_):f.intersectTriangle(v,m,g,u.side===0,_),x===null)return null;wr.copy(_),wr.applyMatrix4(d.matrixWorld);let b=p.ray.origin.distanceTo(wr);return b<p.near||b>p.far?null:{distance:b,point:wr.clone(),object:d}}(i,e,t,n,br,Sr,Er,xh);if(h){let d=new D;Jn.getBarycoord(xh,br,Sr,Er,d),s&&(h.uv=Jn.getInterpolatedAttribute(s,o,l,c,d,new oe)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,l,c,d,new oe)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Jn.getNormal(br,Sr,Er,u.normal),h.face=u,h.barycoord=d}return h}var ti=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(v,m,g,_,x,b,w,S,M,U,I){let R=b/M,F=w/U,k=b/2,j=w/2,X=S/2,K=M+1,C=U+1,Q=0,te=0,de=new D;for(let B=0;B<C;B++){let W=B*F-j;for(let ie=0;ie<K;ie++){let ae=ie*R-k;de[v]=ae*_,de[m]=W*x,de[g]=X,c.push(de.x,de.y,de.z),de[v]=0,de[m]=0,de[g]=S>0?1:-1,h.push(de.x,de.y,de.z),d.push(ie/M),d.push(1-B/U),Q+=1}}for(let B=0;B<U;B++)for(let W=0;W<M;W++){let ie=u+W+K*B,ae=u+W+K*(B+1),pe=u+(W+1)+K*(B+1),le=u+(W+1)+K*B;l.push(ie,ae,le),l.push(ae,pe,le),te+=6}o.addGroup(p,te,I),p+=te,u+=Q}f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Ap={clone:rs,merge:Ut},yn=class extends ei{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},js=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new D,yh=new oe,Mh=new oe,Nt=class extends js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ws*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ji*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ws*Math.atan(Math.tan(.5*Ji*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,yh,Mh),t.subVectors(Mh,yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ji*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Ml=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(Wi,1,e,t);s.layers=this.layers,this.add(s);let r=new Nt(Wi,1,e,t);r.layers=this.layers,this.add(r);let a=new Nt(Wi,1,e,t);a.layers=this.layers,this.add(a);let o=new Nt(Wi,1,e,t);o.layers=this.layers,this.add(o);let l=new Nt(Wi,1,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Wi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==qr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ea=class extends Ft{constructor(e,t,n,s,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:es,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new Ie(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=In),new Ml(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},So=new D,Cp=new D,Rp=new Ue,ln=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=So.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new un,Cr=new D,as=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],f=s[9],v=s[10],m=s[11],g=s[12],_=s[13],x=s[14],b=s[15];if(n[0].setComponents(l-r,u-c,m-p,b-g).normalize(),n[1].setComponents(l+r,u+c,m+p,b+g).normalize(),n[2].setComponents(l+a,u+h,m+f,b+_).normalize(),n[3].setComponents(l-a,u-h,m-f,b-_).normalize(),n[4].setComponents(l-o,u-d,m-v,b-x).normalize(),t===ss)n[5].setComponents(l+o,u+d,m+v,b+x).normalize();else{if(t!==qr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lp(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=i.createBuffer(),d;if(i.bindBuffer(a,h),i.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)d=i.FLOAT;else if(o instanceof Uint16Array)d=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=i.SHORT;else if(o instanceof Uint32Array)d=i.UNSIGNED_INT;else if(o instanceof Int32Array)d=i.INT;else if(o instanceof Int8Array)d=i.BYTE;else if(o instanceof Uint8Array)d=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=i.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}}(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,r),c.length===0)i.bufferSubData(o,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var ni=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let x=0;x<c;x++){let b=x*d-r;f.push(b,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let x=_+c*g,b=_+c*(g+1),w=_+1+c*(g+1),S=_+1+c*g;p.push(x,b,S),p.push(b,w,S)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},vn={basic:{uniforms:Ut([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ut([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ut([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ut([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ut([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ut([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ut([fe.points,fe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ut([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ut([fe.common,fe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ut([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ut([fe.sprite,fe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ut([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ut([fe.lights,fe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};vn.physical={uniforms:Ut([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Rr={r:0,b:0,g:0},fi=new Kt,Pp=new ke;function Ip(i,e,t,n,s,r,a){let o=new Ce(0),l,c,h=r===!0?0:1,d=null,u=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(Rr,Su(i)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,_=f(m);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,g){let _=f(g);_&&(_.isCubeTexture||_.mapping===wa)?(c===void 0&&(c=new Ie(new ti(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:rs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),fi.copy(g.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(fi)),c.material.toneMapped=je.getTransfer(_.colorSpace)!==Ze,d===_&&u===_.version&&p===i.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ie(new ni(2,2),new yn({name:"BackgroundMaterial",uniforms:rs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=je.getTransfer(_.colorSpace)!==Ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&p===i.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Dp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],x=[],b=[];for(let w=0;w<t;w++)_[w]=0,x[w]=0,b[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let _=0,x=g.length;_<x;_++)g[_]=0}function d(g){u(g,0)}function u(g,_){let x=r.newAttributes,b=r.enabledAttributes,w=r.attributeDivisors;x[g]=1,b[g]===0&&(i.enableVertexAttribArray(g),b[g]=1),w[g]!==_&&(i.vertexAttribDivisor(g,_),w[g]=_)}function p(){let g=r.newAttributes,_=r.enabledAttributes;for(let x=0,b=_.length;x<b;x++)_[x]!==g[x]&&(i.disableVertexAttribArray(x),_[x]=0)}function f(g,_,x,b,w,S,M){M===!0?i.vertexAttribIPointer(g,_,x,w,S):i.vertexAttribPointer(g,_,x,b,w,S)}function v(){m(),a=!0,r!==s&&(r=s,o(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,_,x,b,w){let S=!1,M=function(U,I,R){let F=R.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let j=k[I.id];j===void 0&&(j={},k[I.id]=j);let X=j[F];return X===void 0&&(X=c(i.createVertexArray()),j[F]=X),X}(b,x,_);r!==M&&(r=M,o(r.object)),S=function(U,I,R,F){let k=r.attributes,j=I.attributes,X=0,K=R.getAttributes();for(let C in K)if(K[C].location>=0){let Q=k[C],te=j[C];if(te===void 0&&(C==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),C==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),Q===void 0||Q.attribute!==te||te&&Q.data!==te.data)return!0;X++}return r.attributesNum!==X||r.index!==F}(g,b,x,w),S&&function(U,I,R,F){let k={},j=I.attributes,X=0,K=R.getAttributes();for(let C in K)if(K[C].location>=0){let Q=j[C];Q===void 0&&(C==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),C==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor));let te={};te.attribute=Q,Q&&Q.data&&(te.data=Q.data),k[C]=te,X++}r.attributes=k,r.attributesNum=X,r.index=F}(g,b,x,w),w!==null&&e.update(w,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,function(U,I,R,F){h();let k=F.attributes,j=R.getAttributes(),X=I.defaultAttributeValues;for(let K in j){let C=j[K];if(C.location>=0){let Q=k[K];if(Q===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let te=Q.normalized,de=Q.itemSize,B=e.get(Q);if(B===void 0)continue;let W=B.buffer,ie=B.type,ae=B.bytesPerElement,pe=ie===i.INT||ie===i.UNSIGNED_INT||Q.gpuType===fc;if(Q.isInterleavedBufferAttribute){let le=Q.data,P=le.stride,L=Q.offset;if(le.isInstancedInterleavedBuffer){for(let H=0;H<C.locationSize;H++)u(C.location+H,le.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let H=0;H<C.locationSize;H++)d(C.location+H);i.bindBuffer(i.ARRAY_BUFFER,W);for(let H=0;H<C.locationSize;H++)f(C.location+H,de/C.locationSize,ie,te,P*ae,(L+de/C.locationSize*H)*ae,pe)}else{if(Q.isInstancedBufferAttribute){for(let le=0;le<C.locationSize;le++)u(C.location+le,Q.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let le=0;le<C.locationSize;le++)d(C.location+le);i.bindBuffer(i.ARRAY_BUFFER,W);for(let le=0;le<C.locationSize;le++)f(C.location+le,de/C.locationSize,ie,te,de*ae,de/C.locationSize*le*ae,pe)}}else if(X!==void 0){let te=X[K];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(C.location,te);break;case 3:i.vertexAttrib3fv(C.location,te);break;case 4:i.vertexAttrib4fv(C.location,te);break;default:i.vertexAttrib1fv(C.location,te)}}}}p()}(g,_,x,b),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let x in _){let b=_[x];for(let w in b)l(b[w].object),delete b[w];delete _[x]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let x in _){let b=_[x];for(let w in b)l(b[w].object),delete b[w];delete _[x]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let _ in n){let x=n[_];if(x[g.id]===void 0)continue;let b=x[g.id];for(let w in b)l(b[w].object),delete b[w];delete x[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Up(i,e,t){let n;function s(r,a,o){o!==0&&(i.drawArraysInstanced(n,r,a,o),t.update(a,n,o))}this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=s,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)s(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,r,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,n,1)}}}function Np(i,e,t,n){let s;function r(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(u){return u===xn||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Qn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==_n&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Op(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ln,o=new Ue,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=u+4*f,g=d.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,x=u;_!==f;++_,x+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let g=r?0:n,_=4*g,x=m.clippingState||null;l.value=x,x=c(p,d,_,u);for(let b=0;b!==_;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function kp(i){let e=new WeakMap;function t(s,r){return r===zo?s.mapping=es:r===Ho&&(s.mapping=ts),s}function n(s){let r=s.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping;if(r===zo||r===Ho){if(e.has(s))return t(e.get(s).texture,s.mapping);{let a=s.image;if(a&&a.height>0){let o=new bl(a.height);return o.fromEquirectangularTexture(i,s),e.set(s,o),s.addEventListener("dispose",n),t(o.texture,s.mapping)}return null}}}return s},dispose:function(){e=new WeakMap}}}var ta=class extends js{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=[.125,.215,.35,.446,.526,.582],Ps=20,Eo=new ta,Sh=new Ce,To=null,wo=0,Ao=0,Co=!1,vi=(1+Math.sqrt(5))/2,Xi=1/vi,Eh=[new D(-vi,Xi,0),new D(vi,Xi,0),new D(-Xi,0,vi),new D(Xi,0,vi),new D(0,vi,-Xi),new D(0,vi,Xi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(To,wo,Ao),this._renderer.xr.enabled=Co,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:nr,format:xn,colorSpace:hs,depthBuffer:!1},s=Th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,d=a-4+1+bh.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=bh[u-a+4-1]:u===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,_=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,b=6,w=3,S=2,M=1,U=new Float32Array(w*b*x),I=new Float32Array(S*b*x),R=new Float32Array(M*b*x);for(let k=0;k<x;k++){let j=k%3*2/3-1,X=k>2?0:-1,K=[j,X,0,j+2/3,X,0,j+2/3,X+1,0,j,X,0,j+2/3,X+1,0,j,X+1,0];U.set(K,w*b*k),I.set(_,S*b*k);let C=[k,k,k,k,k,k];R.set(C,M*b*k)}let F=new nt;F.setAttribute("position",new wt(U,w)),F.setAttribute("uv",new wt(I,S)),F.setAttribute("faceIndex",new wt(R,M)),o.push(F),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(r)),this._blurMaterial=function(a,o,l){let c=new Float32Array(Ps),h=new D(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:bc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return s}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,s){let r=new Nt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Sh),l.toneMapping=0,l.autoClear=!1;let d=new dn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Ie(new ti,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Sh),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(r.up.set(0,a[v],0),r.lookAt(o[v],0,0)):m===1?(r.up.set(0,0,a[v]),r.lookAt(0,o[v],0)):(r.up.set(0,a[v],0),r.lookAt(0,0,o[v]));let g=this._cubeSize;Lr(s,m*g,v>2?g:0,g,g),l.setRenderTarget(s),p&&l.render(u,r),l.render(e,r)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===es||e.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Lr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Eh[(s-r-1)%Eh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ie(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,f=r/p,v=isFinite(r)?1+Math.floor(3*f):Ps;v>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let b=0;b<Ps;++b){let w=b/f,S=Math.exp(-w*w/2);m.push(S),b===0?g+=S:b<v&&(g+=2*S)}for(let b=0;b<m.length;b++)m[b]=m[b]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let x=this._sizeLods[s];Lr(t,3*x*(s>_-4?s-_+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Eo)}};function Th(i,e,t){let n=new Nn(i,e,t);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function wh(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ah(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function Fp(i){let e=new WeakMap,t=null;function n(s){let r=s.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping,a=r===zo||r===Ho,o=r===es||r===ts;if(a||o){let l=e.get(s),c=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new na(i)),l=a?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),l.texture;if(l!==void 0)return l.texture;{let h=s.image;return a&&h&&h.height>0||o&&h&&function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p}(h)?(t===null&&(t=new na(i)),l=a?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),s.addEventListener("dispose",n),l.texture):null}}}return s},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Bp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zp(i,e,t,n){let s={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete s[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,g=v.length;m<g;m+=3){let _=v[m+0],x=v[m+1],b=v[m+2];c.push(_,x,x,b,b,_)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let _=m+0,x=m+1,b=m+2;c.push(_,x,x,b,b,_)}}}let p=new(Mu(c)?Qr:Kr)(c,1);p.version=u;let f=r.get(l);f&&e.remove(f),r.set(l,p)}return{get:function(l,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function Hp(i,e,t){let n,s,r;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,s,o*r,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,s,o*r),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,s,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/r,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,s,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,n,1)}}}function Vp(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Gp(i,e,t){let n=new WeakMap,s=new at;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){let U=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*b*4*h),S=new Jr(w,x,b,h);S.type=_n,S.needsUpdate=!0;let M=4*_;for(let I=0;I<h;I++){let R=v[I],F=m[I],k=g[I],j=x*b*4*I;for(let X=0;X<R.count;X++){let K=X*M;u===!0&&(s.fromBufferAttribute(R,X),w[j+K+0]=s.x,w[j+K+1]=s.y,w[j+K+2]=s.z,w[j+K+3]=0),p===!0&&(s.fromBufferAttribute(F,X),w[j+K+4]=s.x,w[j+K+5]=s.y,w[j+K+6]=s.z,w[j+K+7]=0),f===!0&&(s.fromBufferAttribute(k,X),w[j+K+8]=s.x,w[j+K+9]=s.y,w[j+K+10]=s.z,w[j+K+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:S,size:new oe(x,b)},n.set(a,d),a.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}}}function Wp(i,e,t,n){let s=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(s.get(c)!==o&&(e.update(c),s.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),s.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;s.get(h)!==o&&(h.update(),s.set(h,o))}return c},dispose:function(){s=new WeakMap}}}var ia=class extends Ft{constructor(e,t,n,s,r,a,o,l,c,h=1026){if(h!==Gs&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=Mi),n===void 0&&h===is&&(n=ns),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tu=new Ft,Ch=new ia(1,1),wu=new Jr,Au=new yl,Cu=new ea,Rh=[],Lh=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Dh=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ca(i,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function $p(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function qp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Yp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),yt(t,n)}}function Zp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),yt(t,n)}}function Jp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),yt(t,n)}}function Kp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function em(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function im(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function am(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=515,r=Ch):r=Tu,t.setTexture2D(e||r,s)}function om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Au,s)}function lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cu,s)}function cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wu,s)}function hm(i,e){i.uniform1fv(this.addr,e)}function um(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function dm(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function pm(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function mm(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fm(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gm(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vm(i,e){i.uniform1iv(this.addr,e)}function _m(i,e){i.uniform2iv(this.addr,e)}function xm(i,e){i.uniform3iv(this.addr,e)}function ym(i,e){i.uniform4iv(this.addr,e)}function Mm(i,e){i.uniform1uiv(this.addr,e)}function bm(i,e){i.uniform2uiv(this.addr,e)}function Sm(i,e){i.uniform3uiv(this.addr,e)}function Em(i,e){i.uniform4uiv(this.addr,e)}function Tm(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Tu,r[a])}function wm(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Au,r[a])}function Am(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cu,r[a])}function Cm(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wu,r[a])}var Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(s){switch(s){case 5126:return Xp;case 35664:return jp;case 35665:return $p;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}(t.type)}},El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(s){switch(s){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return fm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return _m;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return bm;case 36295:return Sm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Cm}}(t.type)}},Tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ro=/(\w+)(\])?(\[|\.)?/g;function Uh(i,e){i.seq.push(e),i.map[e.id]=e}function Rm(i,e,t){let n=i.name,s=n.length;for(Ro.lastIndex=0;;){let r=Ro.exec(n),a=Ro.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){Uh(t,c===void 0?new Sl(o,i,e):new El(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Tl(o),Uh(t,h)),t=h}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s);Rm(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lm=0,Oh=new Ue;function kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(i.getShaderSource(e),a)}return s}function Pm(i,e){let t=function(n){je._getMatrix(Oh,je.workingColorSpace,n);let s=`mat3( ${Oh.elements.map(r=>r.toFixed(4))} )`;switch(je.getTransfer(n)){case Aa:return[s,"LinearTransferOETF"];case Ze:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[s,"LinearTransferOETF"]}}(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Im(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pr=new D;function Dm(){return je.getLuminanceCoefficients(Pr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Pr.x.toFixed(4)}, ${Pr.y.toFixed(4)}, ${Pr.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Is(i){return i!==""}function Fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Um=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(Um,Om)}var Nm=new Map;function Om(i,e){let t=Oe[e];if(t===void 0){let n=Nm.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return wl(t)}var km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(km,Fm)}function Fm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Bm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=function(F){let k="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===1?k="SHADOWMAP_TYPE_PCF":F.shadowMapType===2?k="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===3&&(k="SHADOWMAP_TYPE_VSM"),k}(t),c=function(F){let k="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case es:case ts:k="ENVMAP_TYPE_CUBE";break;case wa:k="ENVMAP_TYPE_CUBE_UV"}return k}(t),h=function(F){let k="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===ts&&(k="ENVMAP_MODE_REFRACTION"),k}(t),d=function(F){let k="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case 0:k="ENVMAP_BLENDING_MULTIPLY";break;case 1:k="ENVMAP_BLENDING_MIX";break;case 2:k="ENVMAP_BLENDING_ADD"}return k}(t),u=function(F){let k=F.envMapCubeUVHeight;if(k===null)return null;let j=Math.log2(k)-2,X=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:X,maxMip:j}}(t),p=function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}(t),f=function(F){let k=[];for(let j in F){let X=F[j];X!==!1&&k.push("#define "+j+" "+X)}return k.join(`
`)}(r),v=s.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),g.length>0&&(g+=`
`)):(m=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Oe.tonemapping_pars_fragment:"",t.toneMapping!==0?Im("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Pm("linearToOutputTexel",t.outputColorSpace),Dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=wl(a),a=Fh(a,t),a=Bh(a,t),o=wl(o),o=Fh(o,t),o=Bh(o,t),a=zh(a),o=zh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+m+a,b=_+g+o,w=Nh(s,s.VERTEX_SHADER,x),S=Nh(s,s.FRAGMENT_SHADER,b);function M(F){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),j=s.getShaderInfoLog(w).trim(),X=s.getShaderInfoLog(S).trim(),K=!0,C=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{let Q=kh(s,w,"vertex"),te=kh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+k+`
`+Q+`
`+te)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):j!==""&&X!==""||(C=!1);C&&(F.diagnostics={runnable:K,programLog:k,vertexShader:{log:j,prefix:m},fragmentShader:{log:X,prefix:g}})}s.deleteShader(w),s.deleteShader(S),U=new Qi(s,v),I=function(k,j){let X={},K=k.getProgramParameter(j,k.ACTIVE_ATTRIBUTES);for(let C=0;C<K;C++){let Q=k.getActiveAttrib(j,C),te=Q.name,de=1;Q.type===k.FLOAT_MAT2&&(de=2),Q.type===k.FLOAT_MAT3&&(de=3),Q.type===k.FLOAT_MAT4&&(de=4),X[te]={type:Q.type,location:k.getAttribLocation(j,te),locationSize:de}}return X}(s,v)}let U,I;s.attachShader(v,w),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v),this.getUniforms=function(){return U===void 0&&M(this),U},this.getAttributes=function(){return I===void 0&&M(this),I};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,37297)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var zm=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cl(e),t.set(e,n)),n}},Cl=class{constructor(e){this.id=zm++,this.code=e,this.usedTimes=0}};function Hm(i,e,t,n,s,r,a){let o=new Xs,l=new Al,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,_,x,b){let w=x.fog,S=b.geometry,M=m.isMeshStandardMaterial?x.environment:null,U=(m.isMeshStandardMaterial?t:e).get(m.envMap||M),I=U&&U.mapping===wa?U.image.height:null,R=f[m.type];m.precision!==null&&(p=s.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let F=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,k=F!==void 0?F.length:0,j,X,K,C,Q=0;if(S.morphAttributes.position!==void 0&&(Q=1),S.morphAttributes.normal!==void 0&&(Q=2),S.morphAttributes.color!==void 0&&(Q=3),R){let Hn=vn[R];j=Hn.vertexShader,X=Hn.fragmentShader}else j=m.vertexShader,X=m.fragmentShader,l.update(m),K=l.getVertexShaderID(m),C=l.getFragmentShaderID(m);let te=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),B=b.isInstancedMesh===!0,W=b.isBatchedMesh===!0,ie=!!m.map,ae=!!m.matcap,pe=!!U,le=!!m.aoMap,P=!!m.lightMap,L=!!m.bumpMap,H=!!m.normalMap,E=!!m.displacementMap,A=!!m.emissiveMap,N=!!m.metalnessMap,T=!!m.roughnessMap,O=m.anisotropy>0,V=m.clearcoat>0,se=m.dispersion>0,G=m.iridescence>0,$=m.sheen>0,ee=m.transmission>0,re=O&&!!m.anisotropyMap,me=V&&!!m.clearcoatMap,ce=V&&!!m.clearcoatNormalMap,xe=V&&!!m.clearcoatRoughnessMap,Me=G&&!!m.iridescenceMap,Be=G&&!!m.iridescenceThicknessMap,Le=$&&!!m.sheenColorMap,be=$&&!!m.sheenRoughnessMap,Xe=!!m.specularMap,Ye=!!m.specularColorMap,et=!!m.specularIntensityMap,ye=ee&&!!m.transmissionMap,De=ee&&!!m.thicknessMap,qe=!!m.gradientMap,jt=!!m.alphaMap,En=m.alphaTest>0,Pt=!!m.alphaHash,kt=!!m.extensions,$t=0;m.toneMapped&&(te!==null&&te.isXRRenderTarget!==!0||($t=i.toneMapping));let J={shaderID:R,shaderType:m.type,shaderName:m.name,vertexShader:j,fragmentShader:X,defines:m.defines,customVertexShaderID:K,customFragmentShaderID:C,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:W,batchingColor:W&&b._colorsTexture!==null,instancing:B,instancingColor:B&&b.instanceColor!==null,instancingMorph:B&&b.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:hs,alphaToCoverage:!!m.alphaToCoverage,map:ie,matcap:ae,envMap:pe,envMapMode:pe&&U.mapping,envMapCubeUVHeight:I,aoMap:le,lightMap:P,bumpMap:L,normalMap:H,displacementMap:u&&E,emissiveMap:A,normalMapObjectSpace:H&&m.normalMapType===1,normalMapTangentSpace:H&&m.normalMapType===0,metalnessMap:N,roughnessMap:T,anisotropy:O,anisotropyMap:re,clearcoat:V,clearcoatMap:me,clearcoatNormalMap:ce,clearcoatRoughnessMap:xe,dispersion:se,iridescence:G,iridescenceMap:Me,iridescenceThicknessMap:Be,sheen:$,sheenColorMap:Le,sheenRoughnessMap:be,specularMap:Xe,specularColorMap:Ye,specularIntensityMap:et,transmission:ee,transmissionMap:ye,thicknessMap:De,gradientMap:qe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:jt,alphaTest:En,alphaHash:Pt,combine:m.combine,mapUv:ie&&v(m.map.channel),aoMapUv:le&&v(m.aoMap.channel),lightMapUv:P&&v(m.lightMap.channel),bumpMapUv:L&&v(m.bumpMap.channel),normalMapUv:H&&v(m.normalMap.channel),displacementMapUv:E&&v(m.displacementMap.channel),emissiveMapUv:A&&v(m.emissiveMap.channel),metalnessMapUv:N&&v(m.metalnessMap.channel),roughnessMapUv:T&&v(m.roughnessMap.channel),anisotropyMapUv:re&&v(m.anisotropyMap.channel),clearcoatMapUv:me&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(m.sheenRoughnessMap.channel),specularMapUv:Xe&&v(m.specularMap.channel),specularColorMapUv:Ye&&v(m.specularColorMap.channel),specularIntensityMapUv:et&&v(m.specularIntensityMap.channel),transmissionMapUv:ye&&v(m.transmissionMap.channel),thicknessMapUv:De&&v(m.thicknessMap.channel),alphaMapUv:jt&&v(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(H||O),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!S.attributes.uv&&(ie||jt),fog:!!w,useFog:m.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:de,skinning:b.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:ie&&m.map.isVideoTexture===!0&&je.getTransfer(m.map.colorSpace)===Ze,decodeVideoTextureEmissive:A&&m.emissiveMap.isVideoTexture===!0&&je.getTransfer(m.emissiveMap.colorSpace)===Ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:kt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&m.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return J.vertexUv1s=c.has(1),J.vertexUv2s=c.has(2),J.vertexUv3s=c.has(3),c.clear(),J},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)g.push(_),g.push(m.defines[_]);return m.isRawShaderMaterial===!1&&(function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}(g,m),function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}(g,m),g.push(i.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],_;if(g){let x=vn[g];_=Ap.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,g){let _;for(let x=0,b=h.length;x<b;x++){let w=h[x];if(w.cacheKey===g){_=w,++_.usedTimes;break}}return _===void 0&&(_=new Bm(i,g,m,r),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Vm(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],s=[];function r(a,o,l,c,h,d){let u=i[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},i[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,o,l,c,h,d){let u=r(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?s.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=r(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?s.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Gm),n.length>1&&n.sort(o||Vh),s.length>1&&s.sort(o||Vh)}}}function Wm(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Gh,i.set(e,[s])):t>=n.length?(s=new Gh,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function Xm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D}}return i[e.id]=t,t}}}var jm=0;function $m(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qm(i){let e=new Xm,t=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new D);let s=new D,r=new ke,a=new ke;return{setup:function(o){let l=0,c=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,u=0,p=0,f=0,v=0,m=0,g=0,_=0,x=0,b=0,w=0;o.sort($m);for(let M=0,U=o.length;M<U;M++){let I=o[M],R=I.color,F=I.intensity,k=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=R.r*F,c+=R.g*F,h+=R.b*F;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],F);w++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,C=t.get(I);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,n.directionalShadow[d]=C,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=I.shadow.matrix,m++}n.directional[d]=X,d++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(R).multiplyScalar(F),X.distance=k,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[p]=X;let K=I.shadow;if(I.map&&(n.spotLightMap[x]=I.map,x++,K.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[p]=K.matrix,I.castShadow){let C=t.get(I);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,n.spotShadow[p]=C,n.spotShadowMap[p]=j,_++}p++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(R).multiplyScalar(F),X.halfWidth.set(.5*I.width,0,0),X.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=X,f++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let K=I.shadow,C=t.get(I);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,C.shadowCameraNear=K.camera.near,C.shadowCameraFar=K.camera.far,n.pointShadow[u]=C,n.pointShadowMap[u]=j,n.pointShadowMatrix[u]=I.shadow.matrix,g++}n.point[u]=X,u++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(F),X.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[v]=X,v++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===d&&S.pointLength===u&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===v&&S.numDirectionalShadows===m&&S.numPointShadows===g&&S.numSpotShadows===_&&S.numSpotMaps===x&&S.numLightProbes===w||(n.directional.length=d,n.spot.length=p,n.rectArea.length=f,n.point.length=u,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=_+x-b,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,S.directionalLength=d,S.pointLength=u,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=v,S.numDirectionalShadows=m,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=x,S.numLightProbes=w,n.version=jm++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),c++}else if(g.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),d++}else if(g.isRectAreaLight){let _=n.rectArea[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(g.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),u++}else if(g.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(f),p++}}},state:n}}function Wh(i){let e=new qm(i),t=[],n=[],s={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){s.camera=r,t.length=0,n.length=0},state:s,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){n.push(r)}}}function Ym(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Wh(i),e.set(t,[r])):n>=s.length?(r=new Wh(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var Rl=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zm(i,e,t){let n=new as,s=new oe,r=new oe,a=new at,o=new Rl({depthPacking:3201}),l=new Ll,c={},h=t.maxTextureSize,d={[Dd]:1,[Ud]:0,[Nd]:2},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new nt;f.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(S,M){let U=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,U,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,U,p,v,null)}function x(S,M,U,I){let R=null,F=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=U.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let k=R.uuid,j=M.uuid,X=c[k];X===void 0&&(X={},c[k]=X);let K=X[j];K===void 0&&(K=R.clone(),X[j]=K,M.addEventListener("dispose",w)),R=K}return R.visible=M.visible,R.wireframe=M.wireframe,R.side=I===3?M.shadowSide!==null?M.shadowSide:M.side:M.shadowSide!==null?M.shadowSide:d[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,U.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=U),R}function b(S,M,U,I,R){if(S.visible===!1)return;if(S.layers.test(M.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let k=e.update(S),j=S.material;if(Array.isArray(j)){let X=k.groups;for(let K=0,C=X.length;K<C;K++){let Q=X[K],te=j[Q.materialIndex];if(te&&te.visible){let de=x(S,te,I,R);S.onBeforeShadow(i,S,M,U,k,de,Q),i.renderBufferDirect(U,null,k,de,S,Q),S.onAfterShadow(i,S,M,U,k,de,Q)}}}else if(j.visible){let X=x(S,j,I,R);S.onBeforeShadow(i,S,M,U,k,X,null),i.renderBufferDirect(U,null,k,X,S,null),S.onAfterShadow(i,S,M,U,k,X,null)}}let F=S.children;for(let k=0,j=F.length;k<j;k++)b(F[k],M,U,I,R)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let U=c[M],I=S.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}this.render=function(S,M,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let j=g!==3&&this.type===3,X=g===3&&this.type!==3;for(let K=0,C=S.length;K<C;K++){let Q=S[K],te=Q.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let de=te.getFrameExtents();if(s.multiply(de),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,te.mapSize.y=r.y)),te.map===null||j===!0||X===!0){let W=this.type!==3?{minFilter:cn,magFilter:cn}:{};te.map!==null&&te.map.dispose(),te.map=new Nn(s.x,s.y,W),te.map.texture.name=Q.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let B=te.getViewportCount();for(let W=0;W<B;W++){let ie=te.getViewport(W);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),k.viewport(a),te.updateMatrices(Q,W),n=te.getFrustum(),b(M,U,te.camera,Q,this.type)}te.isPointLightShadow!==!0&&this.type===3&&_(te,U),te.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,F)}}var Jm={[Jd]:1,[Qd]:6,[tp]:7,[ep]:5,[Kd]:0,[ip]:2,[sp]:4,[np]:3};function Km(i,e){let t=new function(){let T=!1,O=new at,V=null,se=new at(0,0,0,0);return{setMask:function(G){V===G||T||(i.colorMask(G,G,G,G),V=G)},setLocked:function(G){T=G},setClear:function(G,$,ee,re,me){me===!0&&(G*=re,$*=re,ee*=re),O.set(G,$,ee,re),se.equals(O)===!1&&(i.clearColor(G,$,ee,re),se.copy(O))},reset:function(){T=!1,V=null,se.set(-1,0,0,0)}}},n=new function(){let T=!1,O=!1,V=null,se=null,G=null;return{setReversed:function($){if(O!==$){let ee=e.get("EXT_clip_control");O?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let re=G;G=null,this.setClear(re)}O=$},getReversed:function(){return O},setTest:function($){$?pe(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function($){V===$||T||(i.depthMask($),V=$)},setFunc:function($){if(O&&($=Jm[$]),se!==$){switch($){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}se=$}},setLocked:function($){T=$},setClear:function($){G!==$&&(O&&($=1-$),i.clearDepth($),G=$)},reset:function(){T=!1,V=null,se=null,G=null,O=!1}}},s=new function(){let T=!1,O=null,V=null,se=null,G=null,$=null,ee=null,re=null,me=null;return{setTest:function(ce){T||(ce?pe(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ce){O===ce||T||(i.stencilMask(ce),O=ce)},setFunc:function(ce,xe,Me){V===ce&&se===xe&&G===Me||(i.stencilFunc(ce,xe,Me),V=ce,se=xe,G=Me)},setOp:function(ce,xe,Me){$===ce&&ee===xe&&re===Me||(i.stencilOp(ce,xe,Me),$=ce,ee=xe,re=Me)},setLocked:function(ce){T=ce},setClear:function(ce){me!==ce&&(i.clearStencil(ce),me=ce)},reset:function(){T=!1,O=null,V=null,se=null,G=null,$=null,ee=null,re=null,me=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,_=null,x=null,b=new Ce(0,0,0),w=0,S=!1,M=null,U=null,I=null,R=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,X=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=X>=1):K.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=X>=2);let C=null,Q={},te=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),B=new at().fromArray(te),W=new at().fromArray(de);function ie(T,O,V,se){let G=new Uint8Array(4),$=i.createTexture();i.bindTexture(T,$),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<V;ee++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(O+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return $}let ae={};function pe(T){o[T]!==!0&&(i.enable(T),o[T]=!0)}function le(T){o[T]!==!1&&(i.disable(T),o[T]=!1)}ae[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),pe(i.DEPTH_TEST),n.setFunc(3),E(!1),A(1),pe(i.CULL_FACE),H(0);let P={[_i]:i.FUNC_ADD,[Od]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};P[103]=i.MIN,P[104]=i.MAX;let L={[Fd]:i.ZERO,[Bd]:i.ONE,[zd]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function H(T,O,V,se,G,$,ee,re,me,ce){if(T!==0){if(u===!1&&(pe(i.BLEND),u=!0),T===5)G=G||O,$=$||V,ee=ee||se,O===f&&G===g||(i.blendEquationSeparate(P[O],P[G]),f=O,g=G),V===v&&se===m&&$===_&&ee===x||(i.blendFuncSeparate(L[V],L[se],L[$],L[ee]),v=V,m=se,_=$,x=ee),re.equals(b)!==!1&&me===w||(i.blendColor(re.r,re.g,re.b,me),b.copy(re),w=me),p=T,S=!1;else if(T!==p||ce!==S){if(f===_i&&g===_i||(i.blendEquation(i.FUNC_ADD),f=_i,g=_i),ce)switch(T){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}v=null,m=null,_=null,x=null,b.set(0,0,0),w=0,p=T,S=ce}}else u===!0&&(le(i.BLEND),u=!1)}function E(T){M!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),M=T)}function A(T){T!==0?(pe(i.CULL_FACE),T!==U&&(T===1?i.cullFace(i.BACK):T===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),U=T}function N(T,O,V){T?(pe(i.POLYGON_OFFSET_FILL),R===O&&F===V||(i.polygonOffset(O,V),R=O,F=V)):le(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:pe,disable:le,bindFramebuffer:function(T,O){return l[T]!==O&&(i.bindFramebuffer(T,O),l[T]=O,T===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=O),T===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(T,O){let V=h,se=!1;if(T){V=c.get(O),V===void 0&&(V=[],c.set(O,V));let G=T.textures;if(V.length!==G.length||V[0]!==i.COLOR_ATTACHMENT0){for(let $=0,ee=G.length;$<ee;$++)V[$]=i.COLOR_ATTACHMENT0+$;V.length=G.length,se=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,se=!0);se&&i.drawBuffers(V)},useProgram:function(T){return d!==T&&(i.useProgram(T),d=T,!0)},setBlending:H,setMaterial:function(T,O){T.side===2?le(i.CULL_FACE):pe(i.CULL_FACE);let V=T.side===1;O&&(V=!V),E(V),T.blending===1&&T.transparent===!1?H(0):H(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),n.setFunc(T.depthFunc),n.setTest(T.depthTest),n.setMask(T.depthWrite),t.setMask(T.colorWrite);let se=T.stencilWrite;s.setTest(se),se&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),N(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:E,setCullFace:A,setLineWidth:function(T){T!==I&&(j&&i.lineWidth(T),I=T)},setPolygonOffset:N,setScissorTest:function(T){T?pe(i.SCISSOR_TEST):le(i.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=i.TEXTURE0+k-1),C!==T&&(i.activeTexture(T),C=T)},bindTexture:function(T,O,V){V===void 0&&(V=C===null?i.TEXTURE0+k-1:C);let se=Q[V];se===void 0&&(se={type:void 0,texture:void 0},Q[V]=se),se.type===T&&se.texture===O||(C!==V&&(i.activeTexture(V),C=V),i.bindTexture(T,O||ae[T]),se.type=T,se.texture=O)},unbindTexture:function(){let T=Q[C];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,O){let V=a.get(O);V===void 0&&(V=new WeakMap,a.set(O,V));let se=V.get(T);se===void 0&&(se=i.getUniformBlockIndex(O,T.name),V.set(T,se))},uniformBlockBinding:function(T,O){let V=a.get(O).get(T);r.get(O)!==V&&(i.uniformBlockBinding(O,V,T.__bindingPointIndex),r.set(O,V))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){B.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),B.copy(T))},viewport:function(T){W.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),W.copy(T))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},C=null,Q={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,_=null,x=null,b=new Ce(0,0,0),w=0,S=!1,M=null,U=null,I=null,R=null,F=null,B.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function Xh(i,e,t,n){let s=function(r){switch(r){case Qn:case hu:return{byteLength:1,components:1};case Vs:case uu:case nr:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case Mi:case fc:case _n:return{byteLength:4,components:1};case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}(n);switch(t){case pu:case fu:return i*e;case gu:return i*e*2;case _c:case xc:return i*e/s.components*s.byteLength;case vu:case yc:return i*e*2/s.components*s.byteLength;case mu:return i*e*3/s.components*s.byteLength;case xn:case Mc:return i*e*4/s.components*s.byteLength;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case jo:return Math.max(i,8)*Math.max(e,8)/2;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jr:case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,L){return p?new OffscreenCanvas(P,L):Yr("canvas")}function v(P,L,H){let E=1,A=le(P);if((A.width>H||A.height>H)&&(E=H/Math.max(A.width,A.height)),E<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let N=Math.floor(E*A.width),T=Math.floor(E*A.height);d===void 0&&(d=f(N,T));let O=L?f(N,T):d;return O.width=N,O.height=T,O.getContext("2d").drawImage(P,0,0,N,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+N+"x"+T+")."),O}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),P}return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,L,H,E,A=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let N=L;if(L===i.RED&&(H===i.FLOAT&&(N=i.R32F),H===i.HALF_FLOAT&&(N=i.R16F),H===i.UNSIGNED_BYTE&&(N=i.R8)),L===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(N=i.R8UI),H===i.UNSIGNED_SHORT&&(N=i.R16UI),H===i.UNSIGNED_INT&&(N=i.R32UI),H===i.BYTE&&(N=i.R8I),H===i.SHORT&&(N=i.R16I),H===i.INT&&(N=i.R32I)),L===i.RG&&(H===i.FLOAT&&(N=i.RG32F),H===i.HALF_FLOAT&&(N=i.RG16F),H===i.UNSIGNED_BYTE&&(N=i.RG8)),L===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(N=i.RG8UI),H===i.UNSIGNED_SHORT&&(N=i.RG16UI),H===i.UNSIGNED_INT&&(N=i.RG32UI),H===i.BYTE&&(N=i.RG8I),H===i.SHORT&&(N=i.RG16I),H===i.INT&&(N=i.RG32I)),L===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(N=i.RGB8UI),H===i.UNSIGNED_SHORT&&(N=i.RGB16UI),H===i.UNSIGNED_INT&&(N=i.RGB32UI),H===i.BYTE&&(N=i.RGB8I),H===i.SHORT&&(N=i.RGB16I),H===i.INT&&(N=i.RGB32I)),L===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),H===i.UNSIGNED_INT&&(N=i.RGBA32UI),H===i.BYTE&&(N=i.RGBA8I),H===i.SHORT&&(N=i.RGBA16I),H===i.INT&&(N=i.RGBA32I)),L===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),L===i.RGBA){let T=A?Aa:je.getTransfer(E);H===i.FLOAT&&(N=i.RGBA32F),H===i.HALF_FLOAT&&(N=i.RGBA16F),H===i.UNSIGNED_BYTE&&(N=T===Ze?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return N!==i.R16F&&N!==i.R32F&&N!==i.RG16F&&N!==i.RG32F&&N!==i.RGBA16F&&N!==i.RGBA32F||e.get("EXT_color_buffer_float"),N}function b(P,L){let H;return P?L===null||L===Mi||L===ns?H=i.DEPTH24_STENCIL8:L===_n?H=i.DEPTH32F_STENCIL8:L===Vs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Mi||L===ns?H=i.DEPTH_COMPONENT24:L===_n?H=i.DEPTH_COMPONENT32F:L===Vs&&(H=i.DEPTH_COMPONENT16),H}function w(P,L){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==In?Math.log2(Math.max(L.width,L.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?L.mipmaps.length:1}function S(P){let L=P.target;L.removeEventListener("dispose",S),function(H){let E=n.get(H);if(E.__webglInit===void 0)return;let A=H.source,N=u.get(A);if(N){let T=N[E.__cacheKey];T.usedTimes--,T.usedTimes===0&&U(H),Object.keys(N).length===0&&u.delete(A)}n.remove(H)}(L),L.isVideoTexture&&h.delete(L)}function M(P){let L=P.target;L.removeEventListener("dispose",M),function(H){let E=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(E.__webglFramebuffer[N]))for(let T=0;T<E.__webglFramebuffer[N].length;T++)i.deleteFramebuffer(E.__webglFramebuffer[N][T]);else i.deleteFramebuffer(E.__webglFramebuffer[N]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[N])}else{if(Array.isArray(E.__webglFramebuffer))for(let N=0;N<E.__webglFramebuffer.length;N++)i.deleteFramebuffer(E.__webglFramebuffer[N]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let N=0;N<E.__webglColorRenderbuffer.length;N++)E.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[N]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let A=H.textures;for(let N=0,T=A.length;N<T;N++){let O=n.get(A[N]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(A[N])}n.remove(H)}(L)}function U(P){let L=n.get(P);i.deleteTexture(L.__webglTexture);let H=P.source;delete u.get(H)[L.__cacheKey],a.memory.textures--}let I=0;function R(P,L){let H=n.get(P);if(P.isVideoTexture&&function(E){let A=a.render.frame;h.get(E)!==A&&(h.set(E,A),E.update())}(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let E=P.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(E.complete!==!1)return void C(H,P,L);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+L)}let F={[Vo]:i.REPEAT,[Hs]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},k={[cn]:i.NEAREST,[rp]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},j={[ap]:i.NEVER,[pp]:i.ALWAYS,[op]:i.LESS,[cp]:i.LEQUAL,[lp]:i.EQUAL,[dp]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function X(P,L){if(L.type!==_n||e.has("OES_texture_float_linear")!==!1||L.magFilter!==In&&L.magFilter!==to&&L.magFilter!==ur&&L.magFilter!==Yi&&L.minFilter!==In&&L.minFilter!==to&&L.minFilter!==ur&&L.minFilter!==Yi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,F[L.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,F[L.wrapT]),P!==i.TEXTURE_3D&&P!==i.TEXTURE_2D_ARRAY||i.texParameteri(P,i.TEXTURE_WRAP_R,F[L.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,k[L.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,k[L.minFilter]),L.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,j[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===cn||L.minFilter!==ur&&L.minFilter!==Yi||L.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function K(P,L){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,L.addEventListener("dispose",S));let E=L.source,A=u.get(E);A===void 0&&(A={},u.set(E,A));let N=function(T){let O=[];return O.push(T.wrapS),O.push(T.wrapT),O.push(T.wrapR||0),O.push(T.magFilter),O.push(T.minFilter),O.push(T.anisotropy),O.push(T.internalFormat),O.push(T.format),O.push(T.type),O.push(T.generateMipmaps),O.push(T.premultiplyAlpha),O.push(T.flipY),O.push(T.unpackAlignment),O.push(T.colorSpace),O.join()}(L);if(N!==P.__cacheKey){A[N]===void 0&&(A[N]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),A[N].usedTimes++;let T=A[P.__cacheKey];T!==void 0&&(A[P.__cacheKey].usedTimes--,T.usedTimes===0&&U(L)),P.__cacheKey=N,P.__webglTexture=A[N].texture}return H}function C(P,L,H){let E=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(E=i.TEXTURE_3D);let A=K(P,L),N=L.source;t.bindTexture(E,P.__webglTexture,i.TEXTURE0+H);let T=n.get(N);if(N.version!==T.__version||A===!0){t.activeTexture(i.TEXTURE0+H);let O=je.getPrimaries(je.workingColorSpace),V=L.colorSpace===$i?null:je.getPrimaries(L.colorSpace),se=L.colorSpace===$i||O===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let G=v(L.image,!1,s.maxTextureSize);G=pe(L,G);let $=r.convert(L.format,L.colorSpace),ee=r.convert(L.type),re,me=x(L.internalFormat,$,ee,L.colorSpace,L.isVideoTexture);X(E,L);let ce=L.mipmaps,xe=L.isVideoTexture!==!0,Me=T.__version===void 0||A===!0,Be=N.dataReady,Le=w(L,G);if(L.isDepthTexture)me=b(L.format===is,L.type),Me&&(xe?t.texStorage2D(i.TEXTURE_2D,1,me,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,me,G.width,G.height,0,$,ee,null));else if(L.isDataTexture)if(ce.length>0){xe&&Me&&t.texStorage2D(i.TEXTURE_2D,Le,me,ce[0].width,ce[0].height);for(let be=0,Xe=ce.length;be<Xe;be++)re=ce[be],xe?Be&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,$,ee,re.data):t.texImage2D(i.TEXTURE_2D,be,me,re.width,re.height,0,$,ee,re.data);L.generateMipmaps=!1}else xe?(Me&&t.texStorage2D(i.TEXTURE_2D,Le,me,G.width,G.height),Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,$,ee,G.data)):t.texImage2D(i.TEXTURE_2D,0,me,G.width,G.height,0,$,ee,G.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){xe&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,me,ce[0].width,ce[0].height,G.depth);for(let be=0,Xe=ce.length;be<Xe;be++)if(re=ce[be],L.format!==xn)if($!==null)if(xe){if(Be)if(L.layerUpdates.size>0){let Ye=Xh(re.width,re.height,L.format,L.type);for(let et of L.layerUpdates){let ye=re.data.subarray(et*Ye/re.data.BYTES_PER_ELEMENT,(et+1)*Ye/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,et,re.width,re.height,1,$,ye)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,G.depth,$,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,me,re.width,re.height,G.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,G.depth,$,ee,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,me,re.width,re.height,G.depth,0,$,ee,re.data)}else{xe&&Me&&t.texStorage2D(i.TEXTURE_2D,Le,me,ce[0].width,ce[0].height);for(let be=0,Xe=ce.length;be<Xe;be++)re=ce[be],L.format!==xn?$!==null?xe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,$,re.data):t.compressedTexImage2D(i.TEXTURE_2D,be,me,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Be&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,$,ee,re.data):t.texImage2D(i.TEXTURE_2D,be,me,re.width,re.height,0,$,ee,re.data)}else if(L.isDataArrayTexture)if(xe){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,me,G.width,G.height,G.depth),Be)if(L.layerUpdates.size>0){let be=Xh(G.width,G.height,L.format,L.type);for(let Xe of L.layerUpdates){let Ye=G.data.subarray(Xe*be/G.data.BYTES_PER_ELEMENT,(Xe+1)*be/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,G.width,G.height,1,$,ee,Ye)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,$,ee,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,G.width,G.height,G.depth,0,$,ee,G.data);else if(L.isData3DTexture)xe?(Me&&t.texStorage3D(i.TEXTURE_3D,Le,me,G.width,G.height,G.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,$,ee,G.data)):t.texImage3D(i.TEXTURE_3D,0,me,G.width,G.height,G.depth,0,$,ee,G.data);else if(L.isFramebufferTexture){if(Me)if(xe)t.texStorage2D(i.TEXTURE_2D,Le,me,G.width,G.height);else{let be=G.width,Xe=G.height;for(let Ye=0;Ye<Le;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,me,be,Xe,0,$,ee,null),be>>=1,Xe>>=1}}else if(ce.length>0){if(xe&&Me){let be=le(ce[0]);t.texStorage2D(i.TEXTURE_2D,Le,me,be.width,be.height)}for(let be=0,Xe=ce.length;be<Xe;be++)re=ce[be],xe?Be&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,$,ee,re):t.texImage2D(i.TEXTURE_2D,be,me,$,ee,re);L.generateMipmaps=!1}else if(xe){if(Me){let be=le(G);t.texStorage2D(i.TEXTURE_2D,Le,me,be.width,be.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$,ee,G)}else t.texImage2D(i.TEXTURE_2D,0,me,$,ee,G);m(L)&&g(E),T.__version=N.version,L.onUpdate&&L.onUpdate(L)}P.__version=L.version}function Q(P,L,H,E,A,N){let T=r.convert(H.format,H.colorSpace),O=r.convert(H.type),V=x(H.internalFormat,T,O,H.colorSpace),se=n.get(L),G=n.get(H);if(G.__renderTarget=L,!se.__hasExternalTextures){let $=Math.max(1,L.width>>N),ee=Math.max(1,L.height>>N);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?t.texImage3D(A,N,V,$,ee,L.depth,0,T,O,null):t.texImage2D(A,N,V,$,ee,0,T,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ae(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,A,G.__webglTexture,0,ie(L)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,A,G.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,L,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),L.depthBuffer){let E=L.depthTexture,A=E&&E.isDepthTexture?E.type:null,N=b(L.stencilBuffer,A),T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=ie(L);ae(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,N,L.width,L.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,N,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,N,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,T,i.RENDERBUFFER,P)}else{let E=L.textures;for(let A=0;A<E.length;A++){let N=E[A],T=r.convert(N.format,N.colorSpace),O=r.convert(N.type),V=x(N.internalFormat,T,O,N.colorSpace),se=ie(L);H&&ae(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,V,L.width,L.height):ae(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,V,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,V,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(P){let L=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==P.depthTexture){let E=P.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),E){let A=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,E.removeEventListener("dispose",A)};E.addEventListener("dispose",A),L.__depthDisposeCallback=A}L.__boundDepthTexture=E}if(P.depthTexture&&!L.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function(E,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(A.depthTexture);N.__renderTarget=A,N.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),R(A.depthTexture,0);let T=N.__webglTexture,O=ie(A);if(A.depthTexture.format===Gs)ae(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,T,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,T,0);else{if(A.depthTexture.format!==is)throw new Error("Unknown depthTexture format");ae(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,T,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,T,0)}})(L.__webglFramebuffer,P)}else if(H){L.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[E]),L.__webglDepthbuffer[E]===void 0)L.__webglDepthbuffer[E]=i.createRenderbuffer(),te(L.__webglDepthbuffer[E],P,!1);else{let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=L.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,N)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),te(L.__webglDepthbuffer,P,!1);else{let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,A)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let B=[],W=[];function ie(P){return Math.min(s.maxSamples,P.samples)}function ae(P){let L=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function pe(P,L){let H=P.colorSpace,E=P.format,A=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==hs&&H!==$i&&(je.getTransfer(H)===Ze?E===xn&&A===Qn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),L}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=function(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P},this.resetTextureUnits=function(){I=0},this.setTexture2D=R,this.setTexture2DArray=function(P,L){let H=n.get(P);P.version>0&&H.__version!==P.version?C(H,P,L):t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+L)},this.setTexture3D=function(P,L){let H=n.get(P);P.version>0&&H.__version!==P.version?C(H,P,L):t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+L)},this.setTextureCube=function(P,L){let H=n.get(P);P.version>0&&H.__version!==P.version?function(E,A,N){if(A.image.length!==6)return;let T=K(E,A),O=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let V=n.get(O);if(O.version!==V.__version||T===!0){t.activeTexture(i.TEXTURE0+N);let se=je.getPrimaries(je.workingColorSpace),G=A.colorSpace===$i?null:je.getPrimaries(A.colorSpace),$=A.colorSpace===$i||se===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ee=A.isCompressedTexture||A.image[0].isCompressedTexture,re=A.image[0]&&A.image[0].isDataTexture,me=[];for(let ye=0;ye<6;ye++)me[ye]=ee||re?re?A.image[ye].image:A.image[ye]:v(A.image[ye],!0,s.maxCubemapSize),me[ye]=pe(A,me[ye]);let ce=me[0],xe=r.convert(A.format,A.colorSpace),Me=r.convert(A.type),Be=x(A.internalFormat,xe,Me,A.colorSpace),Le=A.isVideoTexture!==!0,be=V.__version===void 0||T===!0,Xe=O.dataReady,Ye,et=w(A,ce);if(X(i.TEXTURE_CUBE_MAP,A),ee){Le&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Be,ce.width,ce.height);for(let ye=0;ye<6;ye++){Ye=me[ye].mipmaps;for(let De=0;De<Ye.length;De++){let qe=Ye[De];A.format!==xn?xe!==null?Le?Xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,0,0,qe.width,qe.height,xe,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,Be,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,0,0,qe.width,qe.height,xe,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,Be,qe.width,qe.height,0,xe,Me,qe.data)}}}else{if(Ye=A.mipmaps,Le&&be){Ye.length>0&&et++;let ye=le(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Be,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(re){Le?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,me[ye].width,me[ye].height,xe,Me,me[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Be,me[ye].width,me[ye].height,0,xe,Me,me[ye].data);for(let De=0;De<Ye.length;De++){let qe=Ye[De].image[ye].image;Le?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,0,0,qe.width,qe.height,xe,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,Be,qe.width,qe.height,0,xe,Me,qe.data)}}else{Le?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,xe,Me,me[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Be,xe,Me,me[ye]);for(let De=0;De<Ye.length;De++){let qe=Ye[De];Le?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,0,0,xe,Me,qe.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,Be,xe,Me,qe.image[ye])}}}m(A)&&g(i.TEXTURE_CUBE_MAP),V.__version=O.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}(H,P,L):t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+L)},this.rebindTextures=function(P,L,H){let E=n.get(P);L!==void 0&&Q(E.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&de(P)},this.setupRenderTarget=function(P){let L=P.texture,H=n.get(P),E=n.get(L);P.addEventListener("dispose",M);let A=P.textures,N=P.isWebGLCubeRenderTarget===!0,T=A.length>1;if(T||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=L.version,a.memory.textures++),N){H.__webglFramebuffer=[];for(let O=0;O<6;O++)if(L.mipmaps&&L.mipmaps.length>0){H.__webglFramebuffer[O]=[];for(let V=0;V<L.mipmaps.length;V++)H.__webglFramebuffer[O][V]=i.createFramebuffer()}else H.__webglFramebuffer[O]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){H.__webglFramebuffer=[];for(let O=0;O<L.mipmaps.length;O++)H.__webglFramebuffer[O]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(T)for(let O=0,V=A.length;O<V;O++){let se=n.get(A[O]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ae(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let O=0;O<A.length;O++){let V=A[O];H.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[O]);let se=r.convert(V.format,V.colorSpace),G=r.convert(V.type),$=x(V.internalFormat,se,G,V.colorSpace,P.isXRRenderTarget===!0),ee=ie(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,$,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,H.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),te(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),X(i.TEXTURE_CUBE_MAP,L);for(let O=0;O<6;O++)if(L.mipmaps&&L.mipmaps.length>0)for(let V=0;V<L.mipmaps.length;V++)Q(H.__webglFramebuffer[O][V],P,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,V);else Q(H.__webglFramebuffer[O],P,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(L)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let O=0,V=A.length;O<V;O++){let se=A[O],G=n.get(se);t.bindTexture(i.TEXTURE_2D,G.__webglTexture),X(i.TEXTURE_2D,se),Q(H.__webglFramebuffer,P,se,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,0),m(se)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,E.__webglTexture),X(O,L),L.mipmaps&&L.mipmaps.length>0)for(let V=0;V<L.mipmaps.length;V++)Q(H.__webglFramebuffer[V],P,L,i.COLOR_ATTACHMENT0,O,V);else Q(H.__webglFramebuffer,P,L,i.COLOR_ATTACHMENT0,O,0);m(L)&&g(O),t.unbindTexture()}P.depthBuffer&&de(P)},this.updateRenderTargetMipmap=function(P){let L=P.textures;for(let H=0,E=L.length;H<E;H++){let A=L[H];if(m(A)){let N=_(P),T=n.get(A).__webglTexture;t.bindTexture(N,T),g(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(ae(P)===!1){let L=P.textures,H=P.width,E=P.height,A=i.COLOR_BUFFER_BIT,N=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,T=n.get(P),O=L.length>1;if(O)for(let V=0;V<L.length;V++)t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let V=0;V<L.length;V++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,T.__webglColorRenderbuffer[V]);let se=n.get(L[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,H,E,0,0,H,E,A,i.NEAREST),l===!0&&(B.length=0,W.length=0,B.push(i.COLOR_ATTACHMENT0+V),P.depthBuffer&&P.resolveDepthBuffer===!1&&(B.push(N),W.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let V=0;V<L.length;V++){t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,T.__webglColorRenderbuffer[V]);let se=n.get(L[V]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let L=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ae}function ef(i,e){return{convert:function(t,n=""){let s,r=je.getTransfer(n);if(t===Qn)return i.UNSIGNED_BYTE;if(t===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(t===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(t===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===hu)return i.BYTE;if(t===uu)return i.SHORT;if(t===Vs)return i.UNSIGNED_SHORT;if(t===fc)return i.INT;if(t===Mi)return i.UNSIGNED_INT;if(t===_n)return i.FLOAT;if(t===nr)return i.HALF_FLOAT;if(t===pu)return i.ALPHA;if(t===mu)return i.RGB;if(t===xn)return i.RGBA;if(t===fu)return i.LUMINANCE;if(t===gu)return i.LUMINANCE_ALPHA;if(t===Gs)return i.DEPTH_COMPONENT;if(t===is)return i.DEPTH_STENCIL;if(t===_c)return i.RED;if(t===xc)return i.RED_INTEGER;if(t===vu)return i.RG;if(t===yc)return i.RG_INTEGER;if(t===Mc)return i.RGBA_INTEGER;if(t===Vr||t===Gr||t===Wr||t===Xr)if(r===Ze){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Vr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Vr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Wo||t===Xo||t===jo||t===$o){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===$o)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===qo||t===Yo||t===Zo){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===qo||t===Yo)return r===Ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Zo)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(t===Jo||t===Ko||t===Qo||t===el||t===tl||t===nl||t===il||t===sl||t===rl||t===al||t===ol||t===ll||t===cl||t===hl){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===Jo)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ko)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Qo)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===el)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===tl)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===nl)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===il)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===sl)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===rl)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===al)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ol)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ll)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===cl)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===hl)return r===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===jr||t===ul||t===dl){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===jr)return r===Ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===_u||t===pl||t===ml||t===fl){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===jr)return s.COMPRESSED_RED_RGTC1_EXT;if(t===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ns?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Pl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},$e=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ft;e.properties.get(s).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,v=new Il,m=t.getContextAttributes(),g=null,_=null,x=[],b=[],w=new oe,S=null,M=new Nt;M.viewport=new at;let U=new Nt;U.viewport=new at;let I=[M,U],R=new Pl,F=null,k=null;function j(W){let ie=b.indexOf(W.inputSource);if(ie===-1)return;let ae=x[ie];ae!==void 0&&(ae.update(W.inputSource,W.frame,c||a),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let W=0;W<x.length;W++){let ie=b[W];ie!==null&&(b[W]=null,x[W].disconnect(ie))}F=null,k=null,v.reset(),e.setRenderTarget(g),p=null,u=null,d=null,s=null,_=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function K(W){for(let ie=0;ie<W.removed.length;ie++){let ae=W.removed[ie],pe=b.indexOf(ae);pe>=0&&(b[pe]=null,x[pe].disconnect(ae))}for(let ie=0;ie<W.added.length;ie++){let ae=W.added[ie],pe=b.indexOf(ae);if(pe===-1){for(let P=0;P<x.length;P++){if(P>=b.length){b.push(ae),pe=P;break}if(b[P]===null){b[P]=ae,pe=P;break}}if(pe===-1)break}let le=x[pe];le&&le.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=x[W];return ie===void 0&&(ie=new Fs,x[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=x[W];return ie===void 0&&(ie=new Fs,x[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=x[W];return ie===void 0&&(ie=new Fs,x[W]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Nn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ae=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?is:Gs,ae=m.stencil?ns:Mi);let le={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Nn(u.textureWidth,u.textureHeight,{format:xn,type:Qn,depthTexture:new ia(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let C=new D,Q=new D;function te(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ie=W.near,ae=W.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),R.near=U.near=M.near=ie,R.far=U.far=M.far=ae,F===R.near&&k===R.far||(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,k=R.far),M.layers.mask=2|W.layers.mask,U.layers.mask=4|W.layers.mask,R.layers.mask=M.layers.mask|U.layers.mask;let pe=W.parent,le=R.cameras;te(R,pe);for(let P=0;P<le.length;P++)te(le[P],pe);le.length===2?function(P,L,H){C.setFromMatrixPosition(L.matrixWorld),Q.setFromMatrixPosition(H.matrixWorld);let E=C.distanceTo(Q),A=L.projectionMatrix.elements,N=H.projectionMatrix.elements,T=A[14]/(A[10]-1),O=A[14]/(A[10]+1),V=(A[9]+1)/A[5],se=(A[9]-1)/A[5],G=(A[8]-1)/A[0],$=(N[8]+1)/N[0],ee=T*G,re=T*$,me=E/(-G+$),ce=me*-G;if(L.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ce),P.translateZ(me),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),A[10]===-1)P.projectionMatrix.copy(L.projectionMatrix),P.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let xe=T+me,Me=O+me,Be=ee-ce,Le=re+(E-ce),be=V*O/Me*xe,Xe=se*O/Me*xe;P.projectionMatrix.makePerspective(Be,Le,be,Xe,xe,Me),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}(R,M,U):R.projectionMatrix.copy(M.projectionMatrix),function(P,L,H){H===null?P.matrix.copy(L.matrixWorld):(P.matrix.copy(H.matrixWorld),P.matrix.invert(),P.matrix.multiply(L.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(L.projectionMatrix),P.projectionMatrixInverse.copy(L.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*Ws*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}(W,R,pe)},this.getCamera=function(){return R},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)};let de=null,B=new Eu;B.setAnimationLoop(function(W,ie){if(h=ie.getViewerPose(c||a),f=ie,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let pe=!1;ae.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let P=0;P<ae.length;P++){let L=ae[P],H=null;if(p!==null)H=p.getViewport(L);else{let A=d.getViewSubImage(u,L);H=A.viewport,P===0&&(e.setRenderTargetTextures(_,A.colorTexture,u.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(_))}let E=I[P];E===void 0&&(E=new Nt,E.layers.enable(P),E.viewport=new at,I[P]=E),E.matrix.fromArray(L.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.projectionMatrix.fromArray(L.projectionMatrix),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.viewport.set(H.x,H.y,H.width,H.height),P===0&&(R.matrix.copy(E.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(E)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")){let P=d.getDepthInformation(ae[0]);P&&P.isValid&&P.texture&&v.init(e,P,s.renderState)}}for(let ae=0;ae<x.length;ae++){let pe=b[ae],le=x[ae];pe!==null&&le!==void 0&&le.update(pe,ie,c||a)}de&&de(W,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),f=null}),this.setAnimationLoop=function(W){de=W},this.dispose=function(){}}},gi=new Kt,nf=new ke;function sf(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===1&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===1&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,gi.copy(l),gi.x*=-1,gi.y*=-1,gi.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),s.envMapRotation.value.setFromMatrix4(nf.makeRotationFromEuler(gi)),s.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Su(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(s,r):r.isMeshToonMaterial?(n(s,r),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(s,r)):r.isMeshPhongMaterial?(n(s,r),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(s,r)):r.isMeshStandardMaterial?(n(s,r),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(s,r),r.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(s,r),r.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(s,r)):r.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(s,r,a,o):r.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function rf(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let v=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(s[u.id]),delete s[u.id],delete r[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=s[d.id];p===void 0&&(function(m){let g=m.uniforms,_=0,x=16;for(let w=0,S=g.length;w<S;w++){let M=Array.isArray(g[w])?g[w]:[g[w]];for(let U=0,I=M.length;U<I;U++){let R=M[U],F=Array.isArray(R.value)?R.value:[R.value];for(let k=0,j=F.length;k<j;k++){let X=c(F[k]),K=_%x,C=K%X.boundary,Q=K+C;_+=C,Q!==0&&x-Q<X.storage&&(_+=x-Q),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=X.storage}}}let b=_%x;b>0&&(_+=x-b),m.__size=_,m.__cache={}}(d),p=function(m){let g=function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=g;let _=i.createBuffer(),x=m.__size,b=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,_),_}(d),s[d.id]=p,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let v=e.render.frame;r[d.id]!==v&&(function(m){let g=s[m.id],_=m.uniforms,x=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let b=0,w=_.length;b<w;b++){let S=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,U=S.length;M<U;M++){let I=S[M];if(l(I,b,M,x)===!0){let R=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],k=0;for(let j=0;j<F.length;j++){let X=F[j],K=c(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,R+k,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(d),r[d.id]=v)},dispose:function(){for(let d in s)i.deleteBuffer(s[d]);a=[],s={},r={}}}}var sa=class{constructor(e={}){let{canvas:t=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=0,this.toneMappingExposure=1;let b=this,w=!1,S=0,M=0,U=null,I=-1,R=null,F=new at,k=new at,j=null,X=new Ce(0),K=0,C=t.width,Q=t.height,te=1,de=null,B=null,W=new at(0,0,C,Q),ie=new at(0,0,C,Q),ae=!1,pe=new as,le=!1,P=!1,L=new ke,H=new ke,E=new D,A=new at,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function O(){return U===null?te:1}let V,se,G,$,ee,re,me,ce,xe,Me,Be,Le,be,Xe,Ye,et,ye,De,qe,jt,En,Pt,kt,$t,J=n;function Hn(y,z){return t.getContext(y,z)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ko}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",fn,!1),t.addEventListener("webglcontextcreationerror",or,!1),J===null){let z="webgl2";if(J=Hn(z,y),J===null)throw Hn(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}function Ms(){V=new Bp(J),V.init(),Pt=new ef(J,V),se=new Np(J,V,e,Pt),G=new Km(J,V),se.reverseDepthBuffer&&u&&G.buffers.depth.setReversed(!0),$=new Vp(J),ee=new Vm,re=new Qm(J,V,G,ee,se,Pt,$),me=new kp(b),ce=new Fp(b),xe=new Lp(J),kt=new Dp(J,xe),Me=new zp(J,xe,$,kt),Be=new Wp(J,Me,xe,$),qe=new Gp(J,se,re),et=new Op(ee),Le=new Hm(b,me,ce,V,se,kt,et),be=new sf(b,ee),Xe=new Wm,Ye=new Ym(V),De=new Ip(b,me,ce,G,Be,p,l),ye=new Zm(b,Be,se),$t=new rf(J,$,se,G),jt=new Up(J,V,$),En=new Hp(J,V,$),$.programs=Le.programs,b.capabilities=se,b.extensions=V,b.properties=ee,b.renderLists=Xe,b.shadowMap=ye,b.state=G,b.info=$}Ms();let dt=new Dl(b,J);function qt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function fn(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let y=$.autoReset,z=ye.enabled,Y=ye.autoUpdate,ne=ye.needsUpdate,q=ye.type;Ms(),$.autoReset=y,ye.enabled=z,ye.autoUpdate=Y,ye.needsUpdate=ne,ye.type=q}function or(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function lr(y){let z=y.target;z.removeEventListener("dispose",lr),function(Y){(function(ne){let q=ee.get(ne).programs;q!==void 0&&(q.forEach(function(he){Le.releaseProgram(he)}),ne.isShaderMaterial&&Le.releaseShaderCache(ne))})(Y),ee.remove(Y)}(z)}function oi(y,z,Y){y.transparent===!0&&y.side===2&&y.forceSinglePass===!1?(y.side=1,y.needsUpdate=!0,Pi(y,z,Y),y.side=0,y.needsUpdate=!0,Pi(y,z,Y),y.side=2):Pi(y,z,Y)}this.xr=dt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let y=V.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=V.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(y){y!==void 0&&(te=y,this.setSize(C,Q,!1))},this.getSize=function(y){return y.set(C,Q)},this.setSize=function(y,z,Y=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(C=y,Q=z,t.width=Math.floor(y*te),t.height=Math.floor(z*te),Y===!0&&(t.style.width=y+"px",t.style.height=z+"px"),this.setViewport(0,0,y,z))},this.getDrawingBufferSize=function(y){return y.set(C*te,Q*te).floor()},this.setDrawingBufferSize=function(y,z,Y){C=y,Q=z,te=Y,t.width=Math.floor(y*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,y,z)},this.getCurrentViewport=function(y){return y.copy(F)},this.getViewport=function(y){return y.copy(W)},this.setViewport=function(y,z,Y,ne){y.isVector4?W.set(y.x,y.y,y.z,y.w):W.set(y,z,Y,ne),G.viewport(F.copy(W).multiplyScalar(te).round())},this.getScissor=function(y){return y.copy(ie)},this.setScissor=function(y,z,Y,ne){y.isVector4?ie.set(y.x,y.y,y.z,y.w):ie.set(y,z,Y,ne),G.scissor(k.copy(ie).multiplyScalar(te).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(y){G.setScissorTest(ae=y)},this.setOpaqueSort=function(y){de=y},this.setTransparentSort=function(y){B=y},this.getClearColor=function(y){return y.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(y=!0,z=!0,Y=!0){let ne=0;if(y){let q=!1;if(U!==null){let he=U.texture.format;q=he===Mc||he===yc||he===xc}if(q){let he=U.texture.type,ve=he===Qn||he===Mi||he===Vs||he===ns||he===gc||he===vc,_e=De.getClearColor(),Se=De.getClearAlpha(),Ae=_e.r,Ne=_e.g,Te=_e.b;ve?(f[0]=Ae,f[1]=Ne,f[2]=Te,f[3]=Se,J.clearBufferuiv(J.COLOR,0,f)):(v[0]=Ae,v[1]=Ne,v[2]=Te,v[3]=Se,J.clearBufferiv(J.COLOR,0,v))}else ne|=J.COLOR_BUFFER_BIT}z&&(ne|=J.DEPTH_BUFFER_BIT),Y&&(ne|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",fn,!1),t.removeEventListener("webglcontextcreationerror",or,!1),Xe.dispose(),Ye.dispose(),ee.dispose(),me.dispose(),ce.dispose(),Be.dispose(),kt.dispose(),$t.dispose(),Le.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",cr),dt.removeEventListener("sessionend",Ss),Tn.stop()},this.renderBufferDirect=function(y,z,Y,ne,q,he){z===null&&(z=N);let ve=q.isMesh&&q.matrixWorld.determinant()<0,_e=function(Ge,It,Tt,Fe,Pe){It.isScene!==!0&&(It=N),re.resetTextureUnits();let tn=It.fog,Ya=Fe.isMeshStandardMaterial?It.environment:null,Ts=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:hs,Ii=(Fe.isMeshStandardMaterial?ce:me).get(Fe.envMap||Ya),Za=Fe.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,Ja=!!Tt.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),Ka=!!Tt.morphAttributes.position,Gn=!!Tt.morphAttributes.normal,Ld=!!Tt.morphAttributes.color,jc=0;Fe.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(jc=b.toneMapping));let $c=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,Pd=$c!==void 0?$c.length:0,He=ee.get(Fe),Id=g.state.lights;if(le===!0&&(P===!0||Ge!==R)){let Yt=Ge===R&&Fe.id===I;et.setState(Fe,Ge,Yt)}let nn=!1;Fe.version===He.__version?He.needsLights&&He.lightsStateVersion!==Id.state.version||He.outputColorSpace!==Ts||Pe.isBatchedMesh&&He.batching===!1?nn=!0:Pe.isBatchedMesh||He.batching!==!0?Pe.isBatchedMesh&&He.batchingColor===!0&&Pe.colorTexture===null||Pe.isBatchedMesh&&He.batchingColor===!1&&Pe.colorTexture!==null||Pe.isInstancedMesh&&He.instancing===!1?nn=!0:Pe.isInstancedMesh||He.instancing!==!0?Pe.isSkinnedMesh&&He.skinning===!1?nn=!0:Pe.isSkinnedMesh||He.skinning!==!0?Pe.isInstancedMesh&&He.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&He.instancingColor===!1&&Pe.instanceColor!==null||Pe.isInstancedMesh&&He.instancingMorph===!0&&Pe.morphTexture===null||Pe.isInstancedMesh&&He.instancingMorph===!1&&Pe.morphTexture!==null||He.envMap!==Ii||Fe.fog===!0&&He.fog!==tn?nn=!0:He.numClippingPlanes===void 0||He.numClippingPlanes===et.numPlanes&&He.numIntersection===et.numIntersection?(He.vertexAlphas!==Za||He.vertexTangents!==Ja||He.morphTargets!==Ka||He.morphNormals!==Gn||He.morphColors!==Ld||He.toneMapping!==jc||He.morphTargetsCount!==Pd)&&(nn=!0):nn=!0:nn=!0:nn=!0:nn=!0:(nn=!0,He.__version=Fe.version);let ci=He.currentProgram;nn===!0&&(ci=Pi(Fe,It,Pe));let qc=!1,ws=!1,Qa=!1,pt=ci.getUniforms(),Wn=He.uniforms;if(G.useProgram(ci.program)&&(qc=!0,ws=!0,Qa=!0),Fe.id!==I&&(I=Fe.id,ws=!0),qc||R!==Ge){G.buffers.depth.getReversed()?(L.copy(Ge.projectionMatrix),function(hi){let st=hi.elements;st[2]=.5*st[2]+.5*st[3],st[6]=.5*st[6]+.5*st[7],st[10]=.5*st[10]+.5*st[11],st[14]=.5*st[14]+.5*st[15]}(L),function(hi){let st=hi.elements;st[11]===-1?(st[10]=-st[10]-1,st[14]=-st[14]):(st[10]=-st[10],st[14]=1-st[14])}(L),pt.setValue(J,"projectionMatrix",L)):pt.setValue(J,"projectionMatrix",Ge.projectionMatrix),pt.setValue(J,"viewMatrix",Ge.matrixWorldInverse);let Yt=pt.map.cameraPosition;Yt!==void 0&&Yt.setValue(J,E.setFromMatrixPosition(Ge.matrixWorld)),se.logarithmicDepthBuffer&&pt.setValue(J,"logDepthBufFC",2/(Math.log(Ge.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&pt.setValue(J,"isOrthographic",Ge.isOrthographicCamera===!0),R!==Ge&&(R=Ge,ws=!0,Qa=!0)}if(Pe.isSkinnedMesh){pt.setOptional(J,Pe,"bindMatrix"),pt.setOptional(J,Pe,"bindMatrixInverse");let Yt=Pe.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),pt.setValue(J,"boneTexture",Yt.boneTexture,re))}Pe.isBatchedMesh&&(pt.setOptional(J,Pe,"batchingTexture"),pt.setValue(J,"batchingTexture",Pe._matricesTexture,re),pt.setOptional(J,Pe,"batchingIdTexture"),pt.setValue(J,"batchingIdTexture",Pe._indirectTexture,re),pt.setOptional(J,Pe,"batchingColorTexture"),Pe._colorsTexture!==null&&pt.setValue(J,"batchingColorTexture",Pe._colorsTexture,re));let eo=Tt.morphAttributes;eo.position===void 0&&eo.normal===void 0&&eo.color===void 0||qe.update(Pe,Tt,ci),(ws||He.receiveShadow!==Pe.receiveShadow)&&(He.receiveShadow=Pe.receiveShadow,pt.setValue(J,"receiveShadow",Pe.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(Wn.envMap.value=Ii,Wn.flipEnvMap.value=Ii.isCubeTexture&&Ii.isRenderTargetTexture===!1?-1:1),Fe.isMeshStandardMaterial&&Fe.envMap===null&&It.environment!==null&&(Wn.envMapIntensity.value=It.environmentIntensity),ws&&(pt.setValue(J,"toneMappingExposure",b.toneMappingExposure),He.needsLights&&(sn=Qa,(gn=Wn).ambientLightColor.needsUpdate=sn,gn.lightProbe.needsUpdate=sn,gn.directionalLights.needsUpdate=sn,gn.directionalLightShadows.needsUpdate=sn,gn.pointLights.needsUpdate=sn,gn.pointLightShadows.needsUpdate=sn,gn.spotLights.needsUpdate=sn,gn.spotLightShadows.needsUpdate=sn,gn.rectAreaLights.needsUpdate=sn,gn.hemisphereLights.needsUpdate=sn),tn&&Fe.fog===!0&&be.refreshFogUniforms(Wn,tn),be.refreshMaterialUniforms(Wn,Fe,te,Q,g.state.transmissionRenderTarget[Ge.id]),Qi.upload(J,Z(He),Wn,re));var gn,sn;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(Qi.upload(J,Z(He),Wn,re),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&pt.setValue(J,"center",Pe.center),pt.setValue(J,"modelViewMatrix",Pe.modelViewMatrix),pt.setValue(J,"normalMatrix",Pe.normalMatrix),pt.setValue(J,"modelMatrix",Pe.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let Yt=Fe.uniformsGroups;for(let hi=0,st=Yt.length;hi<st;hi++){let Yc=Yt[hi];$t.update(Yc,ci),$t.bind(Yc,ci)}}return ci}(y,z,Y,ne,q);G.setMaterial(ne,ve);let Se=Y.index,Ae=1;if(ne.wireframe===!0){if(Se=Me.getWireframeAttribute(Y),Se===void 0)return;Ae=2}let Ne=Y.drawRange,Te=Y.attributes.position,ze=Ne.start*Ae,ct=(Ne.start+Ne.count)*Ae;he!==null&&(ze=Math.max(ze,he.start*Ae),ct=Math.min(ct,(he.start+he.count)*Ae)),Se!==null?(ze=Math.max(ze,0),ct=Math.min(ct,Se.count)):Te!=null&&(ze=Math.max(ze,0),ct=Math.min(ct,Te.count));let Ke=ct-ze;if(Ke<0||Ke===1/0)return;let gt;kt.setup(q,ne,_e,Y,Se);let tt=jt;if(Se!==null&&(gt=xe.get(Se),tt=En,tt.setIndex(gt)),q.isMesh)ne.wireframe===!0?(G.setLineWidth(ne.wireframeLinewidth*O()),tt.setMode(J.LINES)):tt.setMode(J.TRIANGLES);else if(q.isLine){let Ge=ne.linewidth;Ge===void 0&&(Ge=1),G.setLineWidth(Ge*O()),q.isLineSegments?tt.setMode(J.LINES):q.isLineLoop?tt.setMode(J.LINE_LOOP):tt.setMode(J.LINE_STRIP)}else q.isPoints?tt.setMode(J.POINTS):q.isSprite&&tt.setMode(J.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)tt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ge=q._multiDrawStarts,It=q._multiDrawCounts,Tt=q._multiDrawCount,Fe=Se?xe.get(Se).bytesPerElement:1,Pe=ee.get(ne).currentProgram.getUniforms();for(let tn=0;tn<Tt;tn++)Pe.setValue(J,"_gl_DrawID",tn),tt.render(Ge[tn]/Fe,It[tn])}else if(q.isInstancedMesh)tt.renderInstances(ze,Ke,q.count);else if(Y.isInstancedBufferGeometry){let Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,Ge);tt.renderInstances(ze,Ke,It)}else tt.render(ze,Ke)},this.compile=function(y,z,Y=null){Y===null&&(Y=y),g=Ye.get(Y),g.init(z),x.push(g),Y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),y!==Y&&y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();let ne=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let _e=he[ve];oi(_e,Y,q),ne.add(_e)}else oi(he,Y,q),ne.add(he)}),x.pop(),g=null,ne},this.compileAsync=function(y,z,Y=null){let ne=this.compile(y,z,Y);return new Promise(q=>{function he(){ne.forEach(function(ve){ee.get(ve).currentProgram.isReady()&&ne.delete(ve)}),ne.size!==0?setTimeout(he,10):q(y)}V.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let bs=null;function cr(){Tn.stop()}function Ss(){Tn.start()}let Tn=new Eu;function li(y,z,Y,ne){if(y.visible===!1)return;if(y.layers.test(z.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(z);else if(y.isLight)g.pushLight(y),y.castShadow&&g.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||pe.intersectsSprite(y)){ne&&A.setFromMatrixPosition(y.matrixWorld).applyMatrix4(H);let he=Be.update(y),ve=y.material;ve.visible&&m.push(y,he,ve,Y,A.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||pe.intersectsObject(y))){let he=Be.update(y),ve=y.material;if(ne&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),A.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),A.copy(he.boundingSphere.center)),A.applyMatrix4(y.matrixWorld).applyMatrix4(H)),Array.isArray(ve)){let _e=he.groups;for(let Se=0,Ae=_e.length;Se<Ae;Se++){let Ne=_e[Se],Te=ve[Ne.materialIndex];Te&&Te.visible&&m.push(y,he,Te,Y,A.z,Ne)}}else ve.visible&&m.push(y,he,ve,Y,A.z,null)}}let q=y.children;for(let he=0,ve=q.length;he<ve;he++)li(q[he],z,Y,ne)}function wn(y,z,Y,ne){let q=y.opaque,he=y.transmissive,ve=y.transparent;g.setupLightsView(Y),le===!0&&et.setGlobalState(b.clippingPlanes,Y),ne&&G.viewport(F.copy(ne)),q.length>0&&Vn(q,z,Y),he.length>0&&Vn(he,z,Y),ve.length>0&&Vn(ve,z,Y),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function hr(y,z,Y,ne){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ne.id]===void 0&&(g.state.transmissionRenderTarget[ne.id]=new Nn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?nr:Qn,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let q=g.state.transmissionRenderTarget[ne.id],he=ne.viewport||F;q.setSize(he.z,he.w);let ve=b.getRenderTarget();b.setRenderTarget(q),b.getClearColor(X),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear(),T&&De.render(Y);let _e=b.toneMapping;b.toneMapping=0;let Se=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),g.setupLightsView(ne),le===!0&&et.setGlobalState(b.clippingPlanes,ne),Vn(y,Y,ne),re.updateMultisampleRenderTarget(q),re.updateRenderTargetMipmap(q),V.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ne=0,Te=z.length;Ne<Te;Ne++){let ze=z[Ne],ct=ze.object,Ke=ze.geometry,gt=ze.material,tt=ze.group;if(gt.side===2&&ct.layers.test(ne.layers)){let Ge=gt.side;gt.side=1,gt.needsUpdate=!0,Es(ct,Y,ne,Ke,gt,tt),gt.side=Ge,gt.needsUpdate=!0,Ae=!0}}Ae===!0&&(re.updateMultisampleRenderTarget(q),re.updateRenderTargetMipmap(q))}b.setRenderTarget(ve),b.setClearColor(X,K),Se!==void 0&&(ne.viewport=Se),b.toneMapping=_e}function Vn(y,z,Y){let ne=z.isScene===!0?z.overrideMaterial:null;for(let q=0,he=y.length;q<he;q++){let ve=y[q],_e=ve.object,Se=ve.geometry,Ae=ne===null?ve.material:ne,Ne=ve.group;_e.layers.test(Y.layers)&&Es(_e,z,Y,Se,Ae,Ne)}}function Es(y,z,Y,ne,q,he){y.onBeforeRender(b,z,Y,ne,q,he),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(b,z,Y,ne,y,he),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=1,q.needsUpdate=!0,b.renderBufferDirect(Y,z,ne,q,y,he),q.side=0,q.needsUpdate=!0,b.renderBufferDirect(Y,z,ne,q,y,he),q.side=2):b.renderBufferDirect(Y,z,ne,q,y,he),y.onAfterRender(b,z,Y,ne,q,he)}function Pi(y,z,Y){z.isScene!==!0&&(z=N);let ne=ee.get(y),q=g.state.lights,he=g.state.shadowsArray,ve=q.state.version,_e=Le.getParameters(y,q.state,he,z,Y),Se=Le.getProgramCacheKey(_e),Ae=ne.programs;ne.environment=y.isMeshStandardMaterial?z.environment:null,ne.fog=z.fog,ne.envMap=(y.isMeshStandardMaterial?ce:me).get(y.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&y.envMap===null?z.environmentRotation:y.envMapRotation,Ae===void 0&&(y.addEventListener("dispose",lr),Ae=new Map,ne.programs=Ae);let Ne=Ae.get(Se);if(Ne!==void 0){if(ne.currentProgram===Ne&&ne.lightsStateVersion===ve)return ue(y,_e),Ne}else _e.uniforms=Le.getUniforms(y),y.onBeforeCompile(_e,b),Ne=Le.acquireProgram(_e,Se),Ae.set(Se,Ne),ne.uniforms=_e.uniforms;let Te=ne.uniforms;return(y.isShaderMaterial||y.isRawShaderMaterial)&&y.clipping!==!0||(Te.clippingPlanes=et.uniform),ue(y,_e),ne.needsLights=function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0}(y),ne.lightsStateVersion=ve,ne.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.directionalShadowMap.value=q.state.directionalShadowMap,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotShadowMap.value=q.state.spotShadowMap,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMap.value=q.state.pointShadowMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=Ne,ne.uniformsList=null,Ne}function Z(y){if(y.uniformsList===null){let z=y.currentProgram.getUniforms();y.uniformsList=Qi.seqWithValue(z.seq,y.uniforms)}return y.uniformsList}function ue(y,z){let Y=ee.get(y);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}Tn.setAnimationLoop(function(y){bs&&bs(y)}),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(y){bs=y,dt.setAnimationLoop(y),y===null?Tn.stop():Tn.start()},dt.addEventListener("sessionstart",cr),dt.addEventListener("sessionend",Ss),this.render=function(y,z){if(z!==void 0&&z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,z,U),g=Ye.get(y,x.length),g.init(z),x.push(g),H.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),pe.setFromProjectionMatrix(H),P=this.localClippingEnabled,le=et.init(this.clippingPlanes,P),m=Xe.get(y,_.length),m.init(),_.push(m),dt.enabled===!0&&dt.isPresenting===!0){let he=b.xr.getDepthSensingMesh();he!==null&&li(he,z,-1/0,b.sortObjects)}li(y,z,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(de,B),T=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,T&&De.addToRenderList(m,y),this.info.render.frame++,le===!0&&et.beginShadows();let Y=g.state.shadowsArray;ye.render(Y,y,z),le===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,q=m.transmissive;if(g.setupLights(),z.isArrayCamera){let he=z.cameras;if(q.length>0)for(let ve=0,_e=he.length;ve<_e;ve++)hr(ne,q,y,he[ve]);T&&De.render(y);for(let ve=0,_e=he.length;ve<_e;ve++){let Se=he[ve];wn(m,y,Se,Se.viewport)}}else q.length>0&&hr(ne,q,y,z),T&&De.render(y),wn(m,y,z);U!==null&&(re.updateMultisampleRenderTarget(U),re.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(b,y,z),kt.resetDefaultState(),I=-1,R=null,x.pop(),x.length>0?(g=x[x.length-1],le===!0&&et.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,z,Y){ee.get(y.texture).__webglTexture=z,ee.get(y.depthTexture).__webglTexture=Y;let ne=ee.get(y);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=Y===void 0,ne.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,z){let Y=ee.get(y);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(y,z=0,Y=0){U=y,S=z,M=Y;let ne=!0,q=null,he=!1,ve=!1;if(y){let _e=ee.get(y);if(_e.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(J.FRAMEBUFFER,null),ne=!1;else if(_e.__webglFramebuffer===void 0)re.setupRenderTarget(y);else if(_e.__hasExternalTextures)re.rebindTextures(y,ee.get(y.texture).__webglTexture,ee.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ne=y.depthTexture;if(_e.__boundDepthTexture!==Ne){if(Ne!==null&&ee.has(Ne)&&(y.width!==Ne.image.width||y.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(y)}}let Se=y.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ve=!0);let Ae=ee.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(q=Array.isArray(Ae[z])?Ae[z][Y]:Ae[z],he=!0):q=y.samples>0&&re.useMultisampledRTT(y)===!1?ee.get(y).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[Y]:Ae,F.copy(y.viewport),k.copy(y.scissor),j=y.scissorTest}else F.copy(W).multiplyScalar(te).floor(),k.copy(ie).multiplyScalar(te).floor(),j=ae;if(G.bindFramebuffer(J.FRAMEBUFFER,q)&&ne&&G.drawBuffers(y,q),G.viewport(F),G.scissor(k),G.setScissorTest(j),he){let _e=ee.get(y.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,Y)}else if(ve){let _e=ee.get(y.texture),Se=z||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,_e.__webglTexture,Y||0,Se)}I=-1},this.readRenderTargetPixels=function(y,z,Y,ne,q,he,ve){if(!y||!y.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){G.bindFramebuffer(J.FRAMEBUFFER,_e);try{let Se=y.texture,Ae=Se.format,Ne=Se.type;if(!se.textureFormatReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");z>=0&&z<=y.width-ne&&Y>=0&&Y<=y.height-q&&J.readPixels(z,Y,ne,q,Pt.convert(Ae),Pt.convert(Ne),he)}finally{let Se=U!==null?ee.get(U).__webglFramebuffer:null;G.bindFramebuffer(J.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(y,z,Y,ne,q,he,ve){if(!y||!y.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){let Se=y.texture,Ae=Se.format,Ne=Se.type;if(!se.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=y.width-ne&&Y>=0&&Y<=y.height-q){G.bindFramebuffer(J.FRAMEBUFFER,_e);let Te=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Te),J.bufferData(J.PIXEL_PACK_BUFFER,he.byteLength,J.STREAM_READ),J.readPixels(z,Y,ne,q,Pt.convert(Ae),Pt.convert(Ne),0);let ze=U!==null?ee.get(U).__webglFramebuffer:null;G.bindFramebuffer(J.FRAMEBUFFER,ze);let ct=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await function(Ke,gt,tt){return new Promise(function(Ge,It){setTimeout(function Tt(){switch(Ke.clientWaitSync(gt,Ke.SYNC_FLUSH_COMMANDS_BIT,0)){case Ke.WAIT_FAILED:It();break;case Ke.TIMEOUT_EXPIRED:setTimeout(Tt,tt);break;default:Ge()}},tt)})}(J,ct,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Te),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,he),J.deleteBuffer(Te),J.deleteSync(ct),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,z=null,Y=0){y.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,y=arguments[1]);let ne=Math.pow(2,-Y),q=Math.floor(y.image.width*ne),he=Math.floor(y.image.height*ne),ve=z!==null?z.x:0,_e=z!==null?z.y:0;re.setTexture2D(y,0),J.copyTexSubImage2D(J.TEXTURE_2D,Y,0,0,ve,_e,q,he),G.unbindTexture()},this.copyTextureToTexture=function(y,z,Y=null,ne=null,q=0){let he,ve,_e,Se,Ae,Ne,Te,ze,ct;y.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,y=arguments[1],z=arguments[2],q=arguments[3]||0,Y=null);let Ke=y.isCompressedTexture?y.mipmaps[q]:y.image;Y!==null?(he=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,_e=Y.isBox3?Y.max.z-Y.min.z:1,Se=Y.min.x,Ae=Y.min.y,Ne=Y.isBox3?Y.min.z:0):(he=Ke.width,ve=Ke.height,_e=Ke.depth||1,Se=0,Ae=0,Ne=0),ne!==null?(Te=ne.x,ze=ne.y,ct=ne.z):(Te=0,ze=0,ct=0);let gt=Pt.convert(z.format),tt=Pt.convert(z.type),Ge;z.isData3DTexture?(re.setTexture3D(z,0),Ge=J.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(re.setTexture2DArray(z,0),Ge=J.TEXTURE_2D_ARRAY):(re.setTexture2D(z,0),Ge=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment);let It=J.getParameter(J.UNPACK_ROW_LENGTH),Tt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Fe=J.getParameter(J.UNPACK_SKIP_PIXELS),Pe=J.getParameter(J.UNPACK_SKIP_ROWS),tn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Ke.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ke.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Se),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ae),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Ne);let Ya=y.isDataArrayTexture||y.isData3DTexture,Ts=z.isDataArrayTexture||z.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Ii=ee.get(y),Za=ee.get(z),Ja=ee.get(Ii.__renderTarget),Ka=ee.get(Za.__renderTarget);G.bindFramebuffer(J.READ_FRAMEBUFFER,Ja.__webglFramebuffer),G.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Gn=0;Gn<_e;Gn++)Ya&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ee.get(y).__webglTexture,q,Ne+Gn),y.isDepthTexture?(Ts&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ee.get(z).__webglTexture,q,ct+Gn),J.blitFramebuffer(Se,Ae,he,ve,Te,ze,he,ve,J.DEPTH_BUFFER_BIT,J.NEAREST)):Ts?J.copyTexSubImage3D(Ge,q,Te,ze,ct+Gn,Se,Ae,he,ve):J.copyTexSubImage2D(Ge,q,Te,ze,ct+Gn,Se,Ae,he,ve);G.bindFramebuffer(J.READ_FRAMEBUFFER,null),G.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ts?y.isDataTexture||y.isData3DTexture?J.texSubImage3D(Ge,q,Te,ze,ct,he,ve,_e,gt,tt,Ke.data):z.isCompressedArrayTexture?J.compressedTexSubImage3D(Ge,q,Te,ze,ct,he,ve,_e,gt,Ke.data):J.texSubImage3D(Ge,q,Te,ze,ct,he,ve,_e,gt,tt,Ke):y.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,q,Te,ze,he,ve,gt,tt,Ke.data):y.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,q,Te,ze,Ke.width,Ke.height,gt,Ke.data):J.texSubImage2D(J.TEXTURE_2D,q,Te,ze,he,ve,gt,tt,Ke);J.pixelStorei(J.UNPACK_ROW_LENGTH,It),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Tt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Fe),J.pixelStorei(J.UNPACK_SKIP_ROWS,Pe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,tn),q===0&&z.generateMipmaps&&J.generateMipmap(Ge),G.unbindTexture()},this.copyTextureToTexture3D=function(y,z,Y=null,ne=null,q=0){return y.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,ne=arguments[1]||null,y=arguments[2],z=arguments[3],q=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,z,Y,ne,q)},this.initRenderTarget=function(y){ee.get(y).__webglFramebuffer===void 0&&re.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?re.setTextureCube(y,0):y.isData3DTexture?re.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?re.setTexture2DArray(y,0):re.setTexture2D(y,0),G.unbindTexture()},this.resetState=function(){S=0,M=0,U=null,G.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var ra=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},aa=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ug=new D;var dg=new D,pg=new D,mg=new D,fg=new oe,gg=new oe,vg=new ke,_g=new D,xg=new D,yg=new D,Mg=new oe,bg=new oe,Sg=new oe;var Eg=new D,Tg=new D;var wg=new D,Ag=new at,Cg=new at,Rg=new D,Lg=new ke,Pg=new D,Ig=new un,Dg=new ke,Ug=new On;var Ul=class extends Ft{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ng=new ke,Og=new ke;var oa=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new ke,jh=new ke,Ir=[],$h=new Bt,af=new ke,Ds=new Ie,Us=new un,la=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),$h.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Us.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),e.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),jh.multiplyMatrices(n,ji),Ds.matrixWorld=jh,Ds.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){let l=Ir[a];l.instanceId=r,l.object=this,t.push(l)}Ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ul(new Float32Array(s*this.count),s,this.count,_c,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},kg=new ke,Fg=new Ce(1,1,1),Bg=new as,zg=new Bt,Hg=new un,Vg=new D,Gg=new D,Wg=new D,Xg=new Nl,jg=new Ie;var ca=class extends ei{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ha=new D,ua=new D,qh=new ke,Ns=new On,Dr=new un,Lo=new D,Yh=new D,Ol=class extends _t{constructor(e=new nt,t=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ha.fromBufferAttribute(t,s-1),ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ha.distanceTo(ua);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,e.ray.intersectsSphere(Dr)===!1)return;qh.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=u,v=p-1;f<v;f+=c){let m=h.getX(f),g=h.getX(f+1),_=Ur(this,e,Ns,l,m,g);_&&t.push(_)}if(this.isLineLoop){let f=h.getX(p-1),v=h.getX(u),m=Ur(this,e,Ns,l,f,v);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,v=p-1;f<v;f+=c){let m=Ur(this,e,Ns,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Ur(this,e,Ns,l,p-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ur(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),t.distanceSqToSegment(ha,ua,Lo,Yh)>n)return;Lo.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Lo);return o<e.near||o>e.far?void 0:{distance:o,point:Yh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Zh=new D,Jh=new D,kl=class extends Ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zh.fromBufferAttribute(t,s),Jh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $g=new ke,qg=new On,Yg=new un,Zg=new D;var da=class extends Ft{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,n[s]===a)return s/(r-1);let h=n[s];return(s+(a-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],a=[],o=new D,l=new ke;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$s=class extends Qt{constructor(e=0,t=0,n=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends $s{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r;return i+e*r+t*a+n*(a*r)}}}var Nr=new D,Po=new Sc,Io=new Sc,Do=new Sc,Bl=class extends Qt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(Nr.subVectors(s[0],s[1]).add(s[0]),o=Nr);let d=s[c%r],u=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(Nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Po.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,v,m),Io.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,v,m),Do.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Io.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Do.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(Po.calc(h),Io.calc(h),Do.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kh(i,e,t,n,s){let r=.5*(n-e),a=.5*(s-t),o=i*i;return(2*t-2*n+r+a)*(i*o)+(-3*t+3*n-2*r-a)*o+r*i+t}function Bs(i,e,t,n){return function(s,r){let a=1-s;return a*a*r}(i,e)+function(s,r){return 2*(1-s)*s*r}(i,t)+function(s,r){return s*s*r}(i,n)}function zs(i,e,t,n,s){return function(r,a){let o=1-r;return o*o*o*a}(i,e)+function(r,a){let o=1-r;return 3*o*o*r*a}(i,t)+function(r,a){return 3*(1-r)*r*r*a}(i,n)+function(r,a){return r*r*r*a}(i,s)}var pa=class extends Qt{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(e,s.x,r.x,a.x,o.x),zs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends Qt{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(e,s.x,r.x,a.x,o.x),zs(e,s.y,r.y,a.y,o.y),zs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Qt{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Qt{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Qt{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Qt{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y),Bs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Kh(o,l.x,c.x,h.x,d.x),Kh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Bl,CubicBezierCurve:pa,CubicBezierCurve3:zl,EllipseCurve:$s,LineCurve:ma,LineCurve3:Hl,QuadraticBezierCurve:fa,QuadraticBezierCurve3:ga,SplineCurve:va}),Vl=class extends Qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _a[s.type]().fromJSON(s))}return this}},qs=class extends Vl{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new fa(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new pa(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new $s(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class i extends nt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new D,u=new oe,p=new D,f=new D,v=new D,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let _=0;_<=t;_++){let x=n+_*h*s,b=Math.sin(x),w=Math.cos(x);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*w,a.push(d.x,d.y,d.z),u.x=_/t,u.y=S/(e.length-1),o.push(u.x,u.y);let M=l[3*S+0]*b,U=l[3*S+1],I=l[3*S+0]*w;c.push(M,U,I)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let b=x+_*e.length,w=b,S=b+e.length,M=b+e.length+1,U=b+1;r.push(w,S,U),r.push(M,U,S)}this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Gl=class i extends os{constructor(e=1,t=1,n=4,s=8){let r=new qs;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Wl=class i extends nt{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ht=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,v=[],m=n/2,g=0;function _(x){let b=f,w=new oe,S=new D,M=0,U=x===!0?e:t,I=x===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*I,0),u.push(0,I,0),p.push(.5,.5),f++;let R=f;for(let F=0;F<=s;F++){let k=F/s*l+o,j=Math.cos(k),X=Math.sin(k);S.x=U*X,S.y=m*I,S.z=U*j,d.push(S.x,S.y,S.z),u.push(0,I,0),w.x=.5*j+.5,w.y=.5*X*I+.5,p.push(w.x,w.y),f++}for(let F=0;F<s;F++){let k=b+F,j=R+F;x===!0?h.push(j,j+1,k):h.push(j+1,j,k),M+=3}c.addGroup(g,M,x===!0?1:2),g+=M}(function(){let x=new D,b=new D,w=0,S=(t-e)/n;for(let M=0;M<=r;M++){let U=[],I=M/r,R=I*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,j=k*l+o,X=Math.sin(j),K=Math.cos(j);b.x=R*X,b.y=-I*n+m,b.z=R*K,d.push(b.x,b.y,b.z),x.set(X,S,K).normalize(),u.push(x.x,x.y,x.z),p.push(k,1-I),U.push(f++)}v.push(U)}for(let M=0;M<s;M++)for(let U=0;U<r;U++){let I=v[U][M],R=v[U+1][M],F=v[U+1][M+1],k=v[U][M+1];(e>0||U!==0)&&(h.push(I,R,k),w+=3),(t>0||U!==r-1)&&(h.push(R,F,k),w+=3)}c.addGroup(g,w,0),g+=w})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ys=class i extends ht{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bi=class i extends nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];function o(u,p,f,v){let m=v+1,g=[];for(let _=0;_<=m;_++){g[_]=[];let x=u.clone().lerp(f,_/m),b=p.clone().lerp(f,_/m),w=m-_;for(let S=0;S<=w;S++)g[_][S]=S===0&&_===m?x:x.clone().lerp(b,S/w)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let b=Math.floor(x/2);x%2==0?(l(g[_][b+1]),l(g[_+1][b]),l(g[_][b])):(l(g[_][b+1]),l(g[_+1][b+1]),l(g[_+1][b]))}}function l(u){r.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,v){v<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new D,f=new D,v=new D;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,u)})(s),function(u){let p=new D;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(u),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z}(n),function(){let u=new D;for(let f=0;f<r.length;f+=3){u.x=r[f+0],u.y=r[f+1],u.z=r[f+2];let v=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new D,v=new D,m=new D,g=new D,_=new oe,x=new oe,b=new oe;for(let w=0,S=0;w<r.length;w+=9,S+=6){f.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),m.set(r[w+6],r[w+7],r[w+8]),_.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),b.set(a[S+4],a[S+5]),g.copy(f).add(v).add(m).divideScalar(3);let M=d(g);h(_,S+0,f,M),h(x,S+2,v,M),h(b,S+4,m,M)}})(),function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],_=Math.max(v,m,g),x=Math.min(v,m,g);_>.9&&x<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}}()}(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xl=class i extends bi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Or=new D,kr=new D,Uo=new D,Fr=new Jn,jl=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ji*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=Fr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Fr.getNormal(Uo),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let x=(_+1)%3,b=d[_],w=d[x],S=Fr[h[_]],M=Fr[h[x]],U=`${b}_${w}`,I=`${w}_${b}`;I in u&&u[I]?(Uo.dot(u[I].normal)<=r&&(p.push(S.x,S.y,S.z),p.push(M.x,M.y,M.z)),u[I]=null):U in u||(u[U]={index0:c[_],index1:c[x],normal:Uo.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];Or.fromBufferAttribute(o,v),kr.fromBufferAttribute(o,m),p.push(Or.x,Or.y,Or.z),p.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ls=class extends qs{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qs().fromJSON(s))}return this}},of=function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,p;if(n&&(r=function(f,v,m,g){let _=[],x,b,w,S,M;for(x=0,b=v.length;x<b;x++)w=v[x]*g,S=x<b-1?v[x+1]*g:f.length,M=Qh(f,w,S,g,!1),M===M.next&&(M.steiner=!0),_.push(ff(M));for(_.sort(df),x=0;x<_.length;x++)m=pf(_[x],m);return m}(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<s;f+=t)d=i[f],u=i[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Zs(r,a,t,o,l,p,0),a};function Qh(i,e,t,n,s){let r,a;if(s===function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d}(i,e,t,n)>0)for(r=e;r<t;r+=n)a=eu(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=eu(r,i[r],i[r+1],a);return a&&Ra(a,a.next)&&(Ks(a),a=a.next),a}function Si(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ra(n,n.next)&&lt(n.prev,n,n.next)!==0)n=n.next;else{if(Ks(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Zs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&function(h,d,u,p){let f=h;do f.z===0&&(f.z=$l(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(v){let m,g,_,x,b,w,S,M,U=1;do{for(g=v,v=null,b=null,w=0;g;){for(w++,_=g,S=0,m=0;m<U&&(S++,_=_.nextZ,_);m++);for(M=U;S>0||M>0&&_;)S!==0&&(M===0||!_||g.z<=_.z)?(x=g,g=g.nextZ,S--):(x=_,_=_.nextZ,M--),b?b.nextZ=x:v=x,x.prevZ=b,b=x;g=_}b.nextZ=null,U*=2}while(w>1)}(f)}(i,n,s,r);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,r?cf(i,n,s,r):lf(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ks(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?Zs(i=hf(Si(i),e,t),e,t,n,s,r,2):a===2&&uf(i,e,t,n,s,r):Zs(Si(i),e,t,n,s,r,1);break}}function lf(i){let e=i.prev,t=i,n=i.next;if(lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Zi(s,o,r,l,a,c,f.x,f.y)&&lt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function cf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,g=$l(p,f,e,t,n),_=$l(v,m,e,t,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=g&&b&&b.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==s&&x!==a&&Zi(o,h,l,d,c,u,x.x,x.y)&&lt(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=f&&b.y<=m&&b!==s&&b!==a&&Zi(o,h,l,d,c,u,b.x,b.y)&&lt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==s&&x!==a&&Zi(o,h,l,d,c,u,x.x,x.y)&&lt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=f&&b.y<=m&&b!==s&&b!==a&&Zi(o,h,l,d,c,u,b.x,b.y)&&lt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hf(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ra(s,r)&&Ru(s,n,n.next,r)&&Js(s,r)&&Js(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ks(n),Ks(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function uf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gf(a,o)){let l=Lu(a,o);return a=Si(a,a.next),l=Si(l,l.next),Zs(a,e,t,n,s,r,0),void Zs(l,e,t,n,s,r,0)}o=o.next}a=a.next}while(a!==i)}function df(i,e){return i.x-e.x}function pf(i,e){let t=function(s,r){let a,o=r,l=-1/0,c=s.x,h=s.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let d=a,u=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Zi(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Js(o,s)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&mf(a,o)))&&(a=o,v=f)),o=o.next;while(o!==d);return a}(i,e);if(!t)return e;let n=Lu(t,i);return Si(n,n.next),Si(t,t.next)}function mf(i,e){return lt(i.prev,i,e.prev)<0&&lt(e.next,i,i.next)<0}function $l(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ff(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zi(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!function(t,n){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==n.i&&s.next.i!==n.i&&Ru(s,s.next,t,n))return!0;s=s.next}while(s!==t);return!1}(i,e)&&(Js(i,e)&&Js(e,i)&&function(t,n){let s=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do s.y>o!=s.next.y>o&&s.next.y!==s.y&&a<(s.next.x-s.x)*(o-s.y)/(s.next.y-s.y)+s.x&&(r=!r),s=s.next;while(s!==t);return r}(i,e)&&(lt(i.prev,i,e.prev)||lt(i,e.prev,e))||Ra(i,e)&&lt(i.prev,i,i.next)>0&&lt(e.prev,e,e.next)>0)}function lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ra(i,e){return i.x===e.x&&i.y===e.y}function Ru(i,e,t,n){let s=zr(lt(i,e,t)),r=zr(lt(i,e,n)),a=zr(lt(t,n,i)),o=zr(lt(t,n,e));return s!==r&&a!==o||!(s!==0||!Br(i,t,e))||!(r!==0||!Br(i,n,e))||!(a!==0||!Br(t,i,n))||!(o!==0||!Br(t,e,n))}function Br(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zr(i){return i>0?1:i<0?-1:0}function Js(i,e){return lt(i.prev,i,i.next)<0?lt(i,e,i.next)>=0&&lt(i,i.prev,e)>=0:lt(i,e,i.prev)<0||lt(i,i.next,e)<0}function Lu(i,e){let t=new ql(i.i,i.x,i.y),n=new ql(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function eu(i,e,t,n){let s=new ql(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Kn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];tu(e),nu(n,e);let a=e.length;t.forEach(tu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,nu(n,t[l]);let o=of(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qs=class i extends nt{constructor(e=new ls([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:vf,x,b,w,S,M,U=!1;g&&(x=g.getSpacedPoints(h),U=!0,u=!1,b=g.computeFrenetFrames(h,!1),w=new D,S=new D,M=new D),u||(m=0,p=0,f=0,v=0);let I=o.extractPoints(c),R=I.shape,F=I.holes;if(!Kn.isClockWise(R)){R=R.reverse();for(let E=0,A=F.length;E<A;E++){let N=F[E];Kn.isClockWise(N)&&(F[E]=N.reverse())}}let k=Kn.triangulateShape(R,F),j=R;for(let E=0,A=F.length;E<A;E++){let N=F[E];R=R.concat(N)}function X(E,A,N){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(A,N)}let K=R.length,C=k.length;function Q(E,A,N){let T,O,V,se=E.x-A.x,G=E.y-A.y,$=N.x-E.x,ee=N.y-E.y,re=se*se+G*G,me=se*ee-G*$;if(Math.abs(me)>Number.EPSILON){let ce=Math.sqrt(re),xe=Math.sqrt($*$+ee*ee),Me=A.x-G/ce,Be=A.y+se/ce,Le=((N.x-ee/xe-Me)*ee-(N.y+$/xe-Be)*$)/(se*ee-G*$);T=Me+se*Le-E.x,O=Be+G*Le-E.y;let be=T*T+O*O;if(be<=2)return new oe(T,O);V=Math.sqrt(be/2)}else{let ce=!1;se>Number.EPSILON?$>Number.EPSILON&&(ce=!0):se<-Number.EPSILON?$<-Number.EPSILON&&(ce=!0):Math.sign(G)===Math.sign(ee)&&(ce=!0),ce?(T=-G,O=se,V=Math.sqrt(re)):(T=se,O=G,V=Math.sqrt(re/2))}return new oe(T/V,O/V)}let te=[];for(let E=0,A=j.length,N=A-1,T=E+1;E<A;E++,N++,T++)N===A&&(N=0),T===A&&(T=0),te[E]=Q(j[E],j[N],j[T]);let de=[],B,W=te.concat();for(let E=0,A=F.length;E<A;E++){let N=F[E];B=[];for(let T=0,O=N.length,V=O-1,se=T+1;T<O;T++,V++,se++)V===O&&(V=0),se===O&&(se=0),B[T]=Q(N[T],N[V],N[se]);de.push(B),W=W.concat(B)}for(let E=0;E<m;E++){let A=E/m,N=p*Math.cos(A*Math.PI/2),T=f*Math.sin(A*Math.PI/2)+v;for(let O=0,V=j.length;O<V;O++){let se=X(j[O],te[O],T);pe(se.x,se.y,-N)}for(let O=0,V=F.length;O<V;O++){let se=F[O];B=de[O];for(let G=0,$=se.length;G<$;G++){let ee=X(se[G],B[G],T);pe(ee.x,ee.y,-N)}}}let ie=f+v;for(let E=0;E<K;E++){let A=u?X(R[E],W[E],ie):R[E];U?(S.copy(b.normals[0]).multiplyScalar(A.x),w.copy(b.binormals[0]).multiplyScalar(A.y),M.copy(x[0]).add(S).add(w),pe(M.x,M.y,M.z)):pe(A.x,A.y,0)}for(let E=1;E<=h;E++)for(let A=0;A<K;A++){let N=u?X(R[A],W[A],ie):R[A];U?(S.copy(b.normals[E]).multiplyScalar(N.x),w.copy(b.binormals[E]).multiplyScalar(N.y),M.copy(x[E]).add(S).add(w),pe(M.x,M.y,M.z)):pe(N.x,N.y,d/h*E)}for(let E=m-1;E>=0;E--){let A=E/m,N=p*Math.cos(A*Math.PI/2),T=f*Math.sin(A*Math.PI/2)+v;for(let O=0,V=j.length;O<V;O++){let se=X(j[O],te[O],T);pe(se.x,se.y,d+N)}for(let O=0,V=F.length;O<V;O++){let se=F[O];B=de[O];for(let G=0,$=se.length;G<$;G++){let ee=X(se[G],B[G],T);U?pe(ee.x,ee.y+x[h-1].y,x[h-1].x+N):pe(ee.x,ee.y,d+N)}}}function ae(E,A){let N=E.length;for(;--N>=0;){let T=N,O=N-1;O<0&&(O=E.length-1);for(let V=0,se=h+2*m;V<se;V++){let G=K*V,$=K*(V+1);P(A+T+G,A+O+G,A+O+$,A+T+$)}}}function pe(E,A,N){l.push(E),l.push(A),l.push(N)}function le(E,A,N){L(E),L(A),L(N);let T=s.length/3,O=_.generateTopUV(n,s,T-3,T-2,T-1);H(O[0]),H(O[1]),H(O[2])}function P(E,A,N,T){L(E),L(A),L(T),L(A),L(N),L(T);let O=s.length/3,V=_.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);H(V[0]),H(V[1]),H(V[3]),H(V[1]),H(V[2]),H(V[3])}function L(E){s.push(l[3*E+0]),s.push(l[3*E+1]),s.push(l[3*E+2])}function H(E){r.push(E.x),r.push(E.y)}(function(){let E=s.length/3;if(u){let A=0,N=K*A;for(let T=0;T<C;T++){let O=k[T];le(O[2]+N,O[1]+N,O[0]+N)}A=h+2*m,N=K*A;for(let T=0;T<C;T++){let O=k[T];le(O[0]+N,O[1]+N,O[2]+N)}}else{for(let A=0;A<C;A++){let N=k[A];le(N[2],N[1],N[0])}for(let A=0;A<C;A++){let N=k[A];le(N[0]+K*h,N[1]+K*h,N[2]+K*h)}}n.addGroup(E,s.length/3-E,0)})(),function(){let E=s.length/3,A=0;ae(j,A),A+=j.length;for(let N=0,T=F.length;N<T;N++){let O=F[N];ae(O,A),A+=O.length}n.addGroup(E,s.length/3-E,1)}()}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,s){if(s.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];s.shapes.push(o.uuid)}else s.shapes.push(t.uuid);return s.options=Object.assign({},n),n.extrudePath!==void 0&&(s.options.extrudePath=n.extrudePath.toJSON()),s}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _a[s.type]().fromJSON(s)),new i(n,e.options)}},vf={generateTopUV:function(i,e,t,n,s){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*s],p=e[3*s+1],f=e[3*s+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-d),new oe(u,1-f),new oe(v,1-g)]:[new oe(o,1-l),new oe(h,1-d),new oe(p,1-f),new oe(m,1-g)]}},Yl=class i extends bi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zl=class i extends bi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jl=class i extends nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(s=Math.max(1,s)),p=new D,f=new oe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,x=_,b=_+n+1,w=_+n+2,S=_+1;o.push(x,b,S),o.push(b,w,S)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Kl=class i extends nt{constructor(e=new ls([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Kn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let _=f[m];Kn.isClockWise(_)===!0&&(f[m]=_.reverse())}let v=Kn.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let _=f[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],x=_[0]+d,b=_[1]+d,w=_[2]+d;n.push(x,b,w),l+=3}}this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let s=0,r=t.length;s<r;s++){let a=t[s];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}},Ei=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],x=g/n,b=0;g===0&&a===0?b=.5/t:g===n&&l===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let S=w/t;d.x=-e*Math.cos(s+S*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+S*r)*Math.sin(a+x*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(S+b,1-x),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let x=h[g][_+1],b=h[g][_],w=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&p.push(x,b,S),(g!==n-1||l<Math.PI)&&p.push(b,w,S)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ql=class i extends bi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ii=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new D,d=new D,u=new D;for(let p=0;p<=n;p++)for(let f=0;f<=s;f++){let v=f/s*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=s;f++){let v=(s+1)*p+f-1,m=(s+1)*(p-1)+f-1,g=(s+1)*(p-1)+f,_=(s+1)*p+f;a.push(v,m,_),a.push(m,g,_)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ec=class i extends nt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new D,u=new D,p=new D,f=new D,v=new D,m=new D,g=new D;for(let x=0;x<=n;++x){let b=x/n*r*Math.PI*2;_(b,r,a,e,p),_(b+.01,r,a,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let w=0;w<=s;++w){let S=w/s*Math.PI*2,M=-t*Math.cos(S),U=t*Math.sin(S);d.x=p.x+(M*g.x+U*v.x),d.y=p.y+(M*g.y+U*v.y),d.z=p.z+(M*g.z+U*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(x/n),h.push(w/s)}}for(let x=1;x<=n;x++)for(let b=1;b<=s;b++){let w=(s+1)*(x-1)+(b-1),S=(s+1)*x+(b-1),M=(s+1)*x+b,U=(s+1)*(x-1)+b;o.push(w,S,U),o.push(S,M,U)}function _(x,b,w,S,M){let U=Math.cos(x),I=Math.sin(x),R=w/b*x,F=Math.cos(R);M.x=S*(2+F)*.5*U,M.y=S*(2+F)*I*.5,M.z=S*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},tc=class i extends nt{constructor(e=new ga(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new oe,h=new D,d=[],u=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let x=0;x<=s;x++){let b=x/s*Math.PI*2,w=Math.sin(b),S=-Math.cos(b);l.x=S*g.x+w*_.x,l.y=S*g.y+w*_.y,l.z=S*g.z+w*_.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),function(){for(let m=0;m<=t;m++)for(let g=0;g<=s;g++)c.x=m/t,c.y=g/s,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let g=1;g<=s;g++){let _=(s+1)*(m-1)+(g-1),x=(s+1)*m+(g-1),b=(s+1)*m+g,w=(s+1)*(m-1)+g;f.push(_,x,w),f.push(x,b,w)}}()})(),this.setIndex(f),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},nc=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new D,r=new D;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,g),iu(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),iu(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function iu(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var Jg=Object.freeze({__proto__:null,BoxGeometry:ti,CapsuleGeometry:Gl,CircleGeometry:Wl,ConeGeometry:Ys,CylinderGeometry:ht,DodecahedronGeometry:Xl,EdgesGeometry:jl,ExtrudeGeometry:Qs,IcosahedronGeometry:Yl,LatheGeometry:os,OctahedronGeometry:Zl,PlaneGeometry:ni,PolyhedronGeometry:bi,RingGeometry:Jl,ShapeGeometry:Kl,SphereGeometry:Ei,TetrahedronGeometry:Ql,TorusGeometry:ii,TorusKnotGeometry:ec,TubeGeometry:tc,WireframeGeometry:nc});var Ti=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Hr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,o=2*t-n;break;case Kc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=e,l=2*n-t;break;case Kc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),v=f*f,m=v*f,g=-u*m+2*u*v-u*f,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,x=(-1-p)*m+(1.5+p)*v+.5*f,b=p*m-p*v;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+_*a[c+w]+x*a[l+w]+b*a[d+w];return r}},sc=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},rc=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};hn.prototype.TimeBufferType=Float32Array,hn.prototype.ValueBufferType=Float32Array,hn.prototype.DefaultInterpolation=gl;var xi=class extends hn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool",xi.prototype.ValueBufferType=Array,xi.prototype.DefaultInterpolation=$r,xi.prototype.InterpolantFactoryMethodLinear=void 0,xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends hn{};ac.prototype.ValueTypeName="color";var oc=class extends hn{};oc.prototype.ValueTypeName="number";var lc=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends hn{InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion",xa.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends hn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string",yi.prototype.ValueBufferType=Array,yi.prototype.DefaultInterpolation=$r,yi.prototype.InterpolantFactoryMethodLinear=void 0,yi.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends hn{};cc.prototype.ValueTypeName="vector";var hc=class{constructor(e,t,n){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},xf=new hc,uc=class{constructor(e){this.manager=e!==void 0?e:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ma=class extends ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},No=new ke,su=new D,ru=new D,dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kg=new ke,Qg=new D,e0=new D;var pc=class extends dc{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var t0=new ke,n0=new ke,i0=new ke;var ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=au(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=au();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function au(){return performance.now()}var s0=new D,r0=new Wt,a0=new D,o0=new D;var l0=new D,c0=new Wt,h0=new D,u0=new D;var Ec="\\[\\]\\.:\\/",yf=new RegExp("["+Ec+"]","g"),Oo="[^"+Ec+"]",Mf="[^"+Ec.replace("\\.","")+"]",bf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Oo)+/(WCOD+)?/.source.replace("WCOD",Mf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo)+"$"),Sf=["material","materials","bones","map"],rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yf,"")}static parseTrackName(e){let t=bf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(i,e,t){let n=t||rt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d0=new Float32Array(1);var ou=new ke,Sa=class{constructor(e,t,n=0,s=1/0){this.ray=new On(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ou.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(e,t=!0,n=[]){return mc(e,this,n,t),n.sort(lu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)mc(e[s],this,n,t);return n.sort(lu),n}};function lu(i,e){return i.distance-e.distance}function mc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)mc(r[a],e,t,!0)}}var tr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var p0=new oe;var m0=new D,f0=new D;var g0=new D;var v0=new D,_0=new ke,x0=new ke;var y0=new D,M0=new Ce,b0=new Ce;var Ea=class extends kl{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ce(n),s=new Ce(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,u=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let f=d===r?n:s;f.toArray(c,u),u+=3,f.toArray(c,u),u+=3,f.toArray(c,u),u+=3,f.toArray(c,u),u+=3}let h=new nt;h.setAttribute("position",new we(l,3)),h.setAttribute("color",new we(c,3)),super(h,new ca({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var S0=new D,E0=new D,T0=new D;var w0=new D,A0=new js;var C0=new Bt;var R0=new D;var Ta=class extends Un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);var Pu={type:"change"},Ac={type:"start"},Du={type:"end"},La=new On,Iu=new ln,Ef=Math.cos(70*yu.DEG2RAD),Mt=new D,zt=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wc=1e-6,Pa=class extends Ta{constructor(e,t=null){super(e,t),this.state=Je.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:wi.ROTATE,MIDDLE:wi.DOLLY,RIGHT:wi.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Wt,this._lastTargetPosition=new D,this._quat=new Wt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tr,this._sphericalDelta=new tr,this._scale=1,this._panOffset=new D,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new D,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wf.bind(this),this._onPointerDown=Tf.bind(this),this._onPointerUp=Af.bind(this),this._onContextMenu=Uf.bind(this),this._onMouseWheel=Lf.bind(this),this._onKeyDown=Pf.bind(this),this._onTouchStart=If.bind(this),this._onTouchMove=Df.bind(this),this._onMouseDown=Cf.bind(this),this._onMouseMove=Rf.bind(this),this._interceptControlDown=Nf.bind(this),this._interceptControlUp=Of.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=Je.NONE}update(e=null){let t=this.object.position;Mt.copy(t).sub(this.target),Mt.applyQuaternion(this._quat),this._spherical.setFromVector3(Mt),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=zt:n>Math.PI&&(n-=zt),s<-Math.PI?s+=zt:s>Math.PI&&(s-=zt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Mt.setFromSpherical(this._spherical),Mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Mt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(La.origin.copy(this.object.position),La.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(La.direction))<Ef?this.object.lookAt(this.target):(Iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),La.intersectPlane(Iu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wc||this._lastTargetPosition.distanceToSquared(this.target)>wc?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?zt/60*this.autoRotateSpeed*e:zt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mt.setFromMatrixColumn(t,0),Mt.multiplyScalar(-e),this._panOffset.add(Mt)}_panUp(e,t){this.screenSpacePanning===!0?Mt.setFromMatrixColumn(t,1):(Mt.setFromMatrixColumn(t,0),Mt.crossVectors(this.object.up,Mt)),Mt.multiplyScalar(e),this._panOffset.add(Mt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Mt.copy(s).sub(this.target);let r=Mt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Tf(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Af(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Du),this.state=Je.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Cf(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Je.DOLLY;break;case wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}break;case wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ac)}function Rf(i){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Lf(i){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Du))}function Pf(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function If(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Je.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Je.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ac)}function Df(i){switch(this._trackPointer(i),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Je.NONE}}function Uf(i){this.enabled!==!1&&i.preventDefault()}function Nf(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Of(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qe={carriage:{key:"carriage",name:"\u5927\u624B\u8F2A",part:"\u5F80\u5FA9\u53F0\uFF08\u7E31\u5411 Z\uFF09",color:"#3b82f6",hex:3900150,div:200,perDiv:.1,perRev:20,plus:"\u5F80\u593E\u982D",minus:"\u5F80\u5C3E\u5EA7",sense:-1},cross:{key:"cross",name:"\u4E2D\u624B\u8F2A",part:"\u6A6B\u5411\u9032\u5200\u53F0\uFF08X\uFF09",color:"#22c55e",hex:2278750,div:250,perDiv:.04,perRev:10,diameter:!0,plus:"\u9032\u5200",minus:"\u9000\u5200",sense:1},compound:{key:"compound",name:"\u5C0F\u624B\u8F2A",part:"\u8907\u5F0F\u5200\u5EA7",color:"#f97316",hex:16347926,div:200,perDiv:.02,perRev:4,plus:"\u524D\u9032",minus:"\u5F8C\u9000",sense:1}},Ot={x:100,r:110},Xt=[20,30,45,70,105,160,245,375,570,870,1320,2e3],kf={carriage:3,cross:4,compound:3},Cc={carriageX:[-40,900],crossR:[-10,240],compoundS:[-62.5,62.5]},ot=(i,e)=>(Math.abs(i)<1e-9?0:i).toFixed(e);var Ia=class{constructor(e={}){this.start={x:e.x??130,r:e.r??35},this.ticks={carriage:0,cross:0,compound:0},this.zero={carriage:0,cross:0,compound:0},this.count0={carriage:0,cross:0,compound:0},this.slide={carriage:0,cross:0,compound:0},this.backlash={...kf,...e.backlash||{}},this.backlashOn=e.backlashOn??!0,this.ringLock=!1,this.angle=0,this.spindle={on:!1,dir:1,idx:6},this.alarm=null,this.guard=null,this.tool=null,this.toolOff={a:0,b:0},this.listeners=[]}on(e){this.listeners.push(e)}emit(e){for(let t of this.listeners)t(e)}carriageX(e=this.slide.carriage){return this.start.x-e*Qe.carriage.perDiv}crossR(e=this.slide.cross){return this.start.r-e*Qe.cross.perDiv/2}compoundS(e=this.slide.compound){return e*Qe.compound.perDiv}B(e){return this.backlashOn?this.backlash[e]:0}toolPoint(e=0,t=0){let n=-this.angle*Math.PI/180,s=-Ot.x-this.compoundS()+e,r=-Ot.r+t,a=this.carriageX()+Ot.x+(s*Math.cos(n)+r*Math.sin(n)),o=this.crossR()+Ot.r+(-s*Math.sin(n)+r*Math.cos(n));return{x:a,r:o}}tip(){let{x:e,r:t}=this.toolPoint(this.toolOff.a,this.toolOff.b);return{x:e,r:t,dia:2*t}}within(e,t){let[n,s]=e==="carriage"?Cc.carriageX:e==="cross"?Cc.crossR:Cc.compoundS,r=e==="carriage"?this.carriageX(t):e==="cross"?this.crossR(t):this.compoundS(t);return r>=n-1e-9&&r<=s+1e-9}turn(e,t){if(t=Math.trunc(t*2)/2,!t)return 0;let n=Math.sign(t),s=this.B(e),r=0,a=0,o=0,l=!1,c=null;for(let h=Math.abs(t);h>0;h--){let d=Math.min(1,h),u=this.ticks[e]+n*d,p=this.slide[e],f=n>0?Math.max(p,u):Math.min(p,u+s);if(f!==p){if(!this.within(e,f)){l=!0;break}if(this.slide[e]=f,c=this.guard?this.guard(this,{key:e}):null,c){this.slide[e]=p;break}o+=f-p}let v=d-Math.abs(f-p);a+=v,this.ringLock&&(this.zero[e]+=n*v,this.count0[e]+=n*v),this.ticks[e]=u,r+=n*d}return c&&this.raise(c),this.last={type:"turn",key:e,d:r,idle:a,moved:o,limited:l,crash:c,locked:this.ringLock},this.emit(this.last),r}slack(e,t){let n=this.ticks[e],s=this.slide[e],r=this.B(e);return t>0?Math.max(0,s-n):Math.max(0,n+r-s)}setBacklash(e,t){t&&Object.assign(this.backlash,t),this.backlashOn=e;for(let n of Object.keys(this.ticks)){let s=this.ticks[n],r=this.B(n);this.slide[n]=Math.min(Math.max(this.slide[n],s),s+r)}this.emit({type:"backlash"})}setRingLock(e){this.ringLock=!!e,this.emit({type:"ringlock"})}get rpm(){return this.spindle.on?Xt[this.spindle.idx]:0}spindleStart(e=1){if(this.alarm)return"\u649E\u5200\u8B66\u5831\u9084\u6C92\u5FA9\u6B78";let t=this.interlock?.();return t||(this.spindle.on=!0,this.spindle.dir=e,this.emit({type:"spindle"}),null)}spindleStop(){this.spindle.on=!1,this.emit({type:"spindle"})}setSpeed(e){return e=Math.max(0,Math.min(Xt.length-1,e)),this.spindle.on&&e!==this.spindle.idx?"\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u6A94\uFF0C\u8ACB\u5148\u505C\u8ECA":(this.spindle.idx=e,this.emit({type:"spindle"}),null)}setTool(e){let t=[this.tool,this.toolOff];return this.tool=e,this.toolOff=e?e.off:{a:0,b:0},(this.guard?this.guard(this,{key:"tool",noCut:!0}):null)?([this.tool,this.toolOff]=t,"\u65B0\u5200\u6703\u78B0\u5230\u5DE5\u4EF6\u6216\u593E\u982D\uFF1A\u5148\u7528\u4E2D\u624B\u8F2A\u9000\u5200\u3001\u5927\u624B\u8F2A\u5F80\u5C3E\u5EA7\u9000\u958B\uFF0C\u518D\u8F49\u5200\u5EA7"):(this.emit({type:"tool"}),null)}raise(e){this.alarm=e,this.spindle.on=!1,this.emit({type:"alarm",crash:e})}resetAlarm(){this.alarm=null,this.emit({type:"alarm",crash:null})}home(){for(let e of Object.keys(this.ticks))this.ticks[e]=0,this.zero[e]=0,this.count0[e]=0,this.slide[e]=0;this.angle=0,this.ringLock=!1,this.spindle.on=!1,this.alarm=null,this.emit({type:"home"})}resetZero(e){this.zero[e]=this.ticks[e],this.emit({type:"zero",key:e})}resetCount(e){this.count0[e]=this.ticks[e],this.emit({type:"count0",key:e})}setAngle(e){let t=this.angle,n=Math.max(-90,Math.min(90,Math.round(e*2)/2)),s=Math.round(Math.abs(n-t)*2),r=Math.sign(n-t);for(let a=1;a<=s;a++){this.angle=t+r*a/2;let o=this.guard?this.guard(this,{key:"angle",noCut:!0}):null;if(o)return this.angle=t,this.emit({type:"angle",refused:o.msg}),o.msg}return this.angle=n,this.emit({type:"angle"}),null}reading(e){let t=Qe[e],n=this.ticks[e]-this.count0[e],r=((this.ticks[e]-this.zero[e])%t.div+t.div)%t.div,a=n*t.perDiv;return{since:n,ring:r,value:a,move:t.diameter?a/2:a,revs:n/t.div}}};var Rc={x0:0,x1:12,h:()=>0},Da=class{constructor(e=40,t=100,n=40){this.reset(e,t,n)}reset(e,t,n){this.dia0=e,this.stick=t,this.grip=n,this.n=Math.round((t+n)/.01)+1,this.r=new Float64Array(this.n).fill(e/2),this.version=(this.version||0)+1,this.removed=0}x(e){return-this.grip+e*.01}idx(e){return Math.round((e+this.grip)/.01)}range(e,t=Rc){let n=Math.max(0,Math.floor((e+t.x0+this.grip)/.01+1e-6)+1),s=Math.min(this.n-1,Math.floor((e+t.x1+this.grip)/.01+1e-6));return[n,s]}depth(e,t,n=Rc){let[s,r]=this.range(e,n),a=0;for(let o=s;o<=r;o++){let l=t+n.h(this.x(o)-e);this.r[o]-l>a&&(a=this.r[o]-l)}return a}cut(e,t,n=Rc){let[s,r]=this.range(e,n),a=0;for(let o=s;o<=r;o++){let l=Math.max(0,t+n.h(this.x(o)-e));this.r[o]>l+1e-6&&(a+=Math.PI*(this.r[o]*this.r[o]-l*l)*.01,this.r[o]=l)}return a>0&&(this.removed+=a,this.version++),a}radiusAt(e){let t=this.idx(e);return t>=0&&t<this.n?this.r[t]:0}diameterAt(e){return 2*this.radiusAt(e)}endX(){for(let e=this.n-1;e>=0;e--)if(this.r[e]>1e-9)return this.x(e);return-this.grip}maxDia(e=0,t=this.stick){let n=0;for(let s=Math.max(0,this.idx(e));s<=Math.min(this.n-1,this.idx(t));s++)n=Math.max(n,this.r[s]);return 2*n}profile(e=.002){let t=[],n=this.n,s=this.r,r=0;for(;r<n;){let a=r;for(;a+1<n&&Math.abs(s[a+1]-s[r])<1e-9;)a++;t.push([this.x(r),s[r]]),a>r&&t.push([this.x(a),s[a]]),r=a+1}return Ff(t,e)}};function Ff(i,e){if(i.length<3)return i;let t=new Uint8Array(i.length);t[0]=t[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),[a,o]=i[s],[l,c]=i[r],h=l-a,d=c-o,u=Math.hypot(h,d)||1,p=-1,f=-1;for(let v=s+1;v<r;v++){let m=Math.abs((i[v][0]-a)*d-(i[v][1]-o)*h)/u;m>p&&(p=m,f=v)}p>e&&(t[f]=1,n.push([s,f],[f,r]))}return i.filter((s,r)=>t[r])}var Ht=Math.PI/180;function Mn(i,e=5){let t=[],{a0:n,a1:s,b0:r,b1:a}=i;for(let o=n;o<=s+1e-9;o+=e)t.push([o,r],[o,a]);for(let o=r;o<=a+1e-9;o+=e)t.push([n,o],[s,o]);return t}var Uu={key:"01",name:"\u5916\u5F91\u7C97\u8ECA\u5200",model:"PCLNR2020K12\uFF0FCNMG120408",use:"\u7C97\u8ECA\u5916\u5F91\u3001\u7AEF\u9762",shape:"80\xB0 \u83F1\u5F62\u5200\u7247",icon:"\u25C6",off:{a:0,b:0},cut:{x0:0,x1:12,h:()=>0},body:[...Mn({a0:2,a1:27,b0:30,b1:140}),...Mn({a0:1,a1:27,b0:2,b1:30},2),[0,0],[1.12,12.85],[13.97,13.97],[12.85,1.12]],side:"ok",insert:"C",shank:25,foot:{shank:[2,27,30,140],tip:[[0,0],[1.12,12.85],[13.97,13.97],[12.85,1.12]]}},Bf={key:"02",name:"\u5916\u5F91\u7CBE\u8ECA\u5200",model:"SDJCR2020K11\uFF0FDCMT11T304",use:"\u7CBE\u8ECA\u3001\u5012\u89D2\u3001\u4EFF\u5F62",shape:"55\xB0 \u83F1\u5F62\u5200\u7247",icon:"\u25C7",off:{a:.8,b:1.6},cut:{x0:0,x1:9.3,h:i=>i*Math.tan(32*Ht)},body:[...Mn({a0:2,a1:22,b0:25,b1:140}),...Mn({a0:1.5,a1:22,b0:3,b1:25},2),[0,0],[Math.sin(3*Ht)*11,Math.cos(3*Ht)*11],[Math.sin(58*Ht)*11,Math.cos(58*Ht)*11]],side:"ok",insert:"D",shank:20,foot:{shank:[2,22,25,140],tip:[[0,0],[Math.sin(3*Ht)*11,Math.cos(3*Ht)*11],[Math.sin(3*Ht)*11+Math.sin(58*Ht)*11,Math.cos(3*Ht)*11+Math.cos(58*Ht)*11],[Math.sin(58*Ht)*11,Math.cos(58*Ht)*11]]}},zf={key:"03",name:"\u5916\u5F91\u87BA\u7D0B\u5200",model:"SER2020K16\uFF0F16ER60",use:"\u87BA\u7D0B\uFF08\u9019\u6B21\u53EA\u5207 60\xB0 \u6E9D\uFF09",shape:"60\xB0 \u5200\u5C16",icon:"\u25BC",off:{a:3,b:4.2},cut:{x0:-4.6,x1:4.6,h:i=>Math.abs(i)*Math.tan(60*Ht)},body:[...Mn({a0:-2,a1:18,b0:16,b1:140}),...Mn({a0:-4.6,a1:9,b0:8,b1:16},2),[0,0],[-4.6,8],[4.6,8]],side:"ok",insert:"V",shank:20,foot:{shank:[-2,18,16,140],tip:[[0,0],[5.5,9.5],[12,9.5],[12,16],[-5.5,16],[-5.5,9.5]]}},Hf={key:"08",name:"\u9AD8\u901F\u92FC\u5207\u69FD\u5200",model:"HSS 3 mm",use:"\u5207\u69FD\u3001\u5207\u65B7",shape:"3 mm \u5E73\u982D",icon:"\u25AE",off:{a:1.2,b:6.5},cut:{x0:0,x1:3,h:()=>0},body:[...Mn({a0:0,a1:20,b0:24,b1:140}),...Mn({a0:0,a1:3,b0:0,b1:24},2)],side:"groove",insert:"HSS",shank:20,width:3,foot:{shank:[0,20,24,140],tip:[[0,0],[3,0],[3,24],[0,24]]}},Vf={key:"09",name:"\u6368\u68C4\u5F0F\u5207\u69FD\u5200",model:"\u5207\u69FD\u5200\u7247 3 mm",use:"\u5207\u69FD\u3001\u5207\u65B7",shape:"3 mm \u5E73\u982D\uFF08\u5200\u7247\uFF09",icon:"\u25AF",off:{a:.5,b:2.8},cut:{x0:0,x1:3,h:()=>0},body:[...Mn({a0:0,a1:20,b0:22,b1:140}),...Mn({a0:.2,a1:2.8,b0:4,b1:22},2),[0,0],[3,0],[0,4],[3,4]],side:"groove",insert:"G",shank:20,width:3,foot:{shank:[0,20,22,140],tip:[[0,0],[3,0],[3,4],[2.8,22],[.2,22],[0,4]]}},Ua={"01":Uu,"02":Bf,"03":zf,"08":Hf,"09":Vf},Nu=["01","02","03","08","09"],kn=i=>Ua[i]||Uu,Ou=["01","02","08","03"],ku=.3;var Bu={a0:5,a1:105,b0:50,b1:150},ps={a0:2,a1:27,b1:140,shank:25,edge:12.9,insertT:4.76},Gf={a0:ps.a0,a1:ps.a1,b0:30,b1:ps.b1},Wf={a0:1,a1:ps.a1,b0:2,b1:30};function Na(i,e=5){let t=[],{a0:n,a1:s,b0:r,b1:a}=i;for(let o=n;o<=s+1e-9;o+=e)t.push([o,r],[o,a]);for(let o=r;o<=a+1e-9;o+=e)t.push([n,o],[s,o]);return t}var Xf=[[0,0],[1.12,12.85],[13.97,13.97],[12.85,1.12]],jf=[...Na(Bu),...Na(Gf),...Na(Wf,2),...Xf],Lc=new Map;function $f(i){return!i||i.key==="01"?jf:(Lc.has(i.key)||Lc.set(i.key,[...Na(Bu),...i.body.map(([e,t])=>[e+i.off.a,t+i.off.b])]),Lc.get(i.key))}function qf(i,e){return i>0?-1/0:i>-10?e+34:i>-32?e+70:127}function Yf(i){return i<810?-1/0:i<850?(i-810)/40*17.5:i<900?17.5:150}var ds={chuck:"\u5200\u5177\u649E\u5230\u593E\u982D\uFF01",tail:"\u5200\u5177\u649E\u5230\u5C3E\u5EA7\uFF01",nospin:"\u4E3B\u8EF8\u6C92\u6709\u8F49\u5C31\u9032\u5200\uFF0C\u649E\u5200\uFF01",reverse:"\u4E3B\u8EF8\u53CD\u8F49\u6642\u4E0D\u80FD\u7528\u9019\u628A\u8ECA\u5200\u5207\u524A\uFF0C\u5200\u7247\u5D29\u88C2\uFF01",deep:"\u4E00\u6B21\u5403\u5200\u592A\u6DF1\uFF0C\u5200\u5177\u65B7\u88C2\uFF01",side:"\u5207\u69FD\u5200\u5F9E\u5074\u9762\u5403\u5200\uFF0C\u5200\u7247\u65B7\u4E86\uFF01"};function zu(i,e={}){return function(n,s={}){let r=i.dia0/2,a=n.tool||kn("01");for(let[c,h]of $f(n.tool)){let d=n.toolPoint(c,h);if(d.r<qf(d.x,r))return{kind:"chuck",msg:ds.chuck,where:d};if(d.r<Yf(d.x))return{kind:"tail",msg:ds.tail,where:d}}let o=n.tip(),l=i.depth(o.x,o.r,a.cut);if(l>1e-6){if(s.noCut)return{kind:"refuse",msg:"\u6703\u5207\u5230\u5DE5\u4EF6\uFF0C\u8ACB\u5148\u9000\u5200\u518D\u8F49\u89D2\u5EA6"};if(!n.spindle.on)return{kind:"nospin",msg:ds.nospin,where:o};if(n.spindle.dir<0)return{kind:"reverse",msg:ds.reverse,where:o};if(l>5+1e-6)return{kind:"deep",msg:`${ds.deep}\uFF08\u5403\u5200 ${l.toFixed(2)} mm\uFF0C\u4E0A\u9650 ${5} mm\uFF09`,where:o};if(a.side==="groove"&&l>ku&&(s.key==="carriage"||s.key==="compound"&&Math.abs(Math.cos(n.angle*Math.PI/180))>.1))return{kind:"side",msg:`${ds.side}\uFF08\u5074\u9762\u5403\u5200 ${l.toFixed(2)} mm\uFF09`,where:o};let c=i.cut(o.x,o.r,a.cut);c>0&&e.onCut?.(c,o,l)}return null}}var Zf=235,Ee=-Zf,Oa=-1080,en=(i,e={})=>new Ti({color:i,metalness:e.m??.15,roughness:e.r??.6,...e.extra||{}}),ge={body:en(15922160,{r:.55}),dark:en(4871520,{r:.7}),bed:en(599e4,{r:.55}),way:en(13226457,{m:.8,r:.25}),steel:en(12174027,{m:.75,r:.3}),chuck:en(10134445,{m:.6,r:.35}),jaw:en(6252658,{m:.5,r:.4}),work:en(14673386,{m:.85,r:.22}),black:en(2238254,{r:.5}),red:en(14039867,{r:.4}),tool:en(4147799,{m:.7,r:.35}),insert:en(14201148,{m:.8,r:.25})};function Pc(i,e,t,n,s=0,r=0,a=0){let o=new Ie(new ti(i,e,t),n);return o.position.set(s,r,a),o}function Re(i,e,t,n,s,r,a){return Pc(e-i,n-t,r-s,a,(i+e)/2,(t+n)/2,(s+r)/2)}function si(i,e,t,n,s=0,r=0,a=40){let o=new Ie(new ht(i,i,t-e,a),n);return o.rotation.z=Math.PI/2,o.position.set((e+t)/2,s,r),o}function ka(i,e,{spokes:t=3,handle:n=!0}={}){let s=new $e,r=new $e;s.add(r);let a=new Ti({color:e,metalness:.3,roughness:.35,emissive:e,emissiveIntensity:0}),o=new Ie(new ii(i,i*.09,14,60),a);r.add(o);let l=new Ie(new ht(i*.22,i*.22,i*.35,28),ge.steel);l.rotation.x=Math.PI/2,r.add(l);for(let d=0;d<t;d++){let u=d/t*Math.PI*2,p=new Ie(new ht(i*.045,i*.06,i,10),ge.steel);p.position.set(Math.cos(u)*i/2,Math.sin(u)*i/2,0),p.rotation.z=u-Math.PI/2,r.add(p)}if(n){let d=new Ie(new ht(i*.08,i*.1,i*.6,16),ge.black);d.rotation.x=Math.PI/2,d.position.set(0,i*.95,i*.35),r.add(d)}let c=new Ie(new ht(i*.42,i*.42,i*.22,48),ge.steel);c.rotation.x=Math.PI/2,c.position.z=-i*.3,r.add(c);let h=new $e;for(let d=0;d<40;d++){let u=d/40*Math.PI*2,p=d%5===0?i*.1:i*.05,f=Pc(1.2,p,1,ge.black,Math.cos(u)*(i*.42-p/2),Math.sin(u)*(i*.42-p/2),-i*.3+i*.115);f.rotation.z=u-Math.PI/2,h.add(f)}return r.add(h),{group:s,spin:r,rimMat:a}}function Hu(i){let e={},t=new $e;i.add(t);let n=new Ie(new ni(6e3,4e3),new Ti({color:3752783,roughness:.95}));n.rotation.x=-Math.PI/2,n.position.y=Oa,t.add(n);let s=new Ea(6e3,60,5069416,4410971);s.position.y=Oa+.5,t.add(s);let r=new $e;r.add(Re(-760,1260,Ee-260,Ee-22,-160,160,ge.bed)),r.add(Re(-760,1260,Ee-22,Ee,-150,-95,ge.way)),r.add(Re(-760,1260,Ee-22,Ee,95,150,ge.way)),t.add(r),e.bed=r;let a=new $e;a.add(Re(-760,-360,Oa,Ee-360,-230,230,ge.body)),a.add(Re(1e3,1260,Oa,Ee-360,-230,230,ge.body)),a.add(Re(-360,1e3,Ee-400,Ee-360,-300,330,ge.dark)),a.add(Re(-360,1e3,Ee-360,Ee-300,310,330,ge.dark)),a.add(Re(-760,1260,Ee-360,Ee-260,-160,160,ge.bed)),t.add(a),e.legs=a;let o=new $e;o.add(Re(-760,-150,Ee,210,-220,175,ge.body)),o.add(Re(-760,-150,190,215,-225,180,ge.dark));let l=new $e;o.add(l);for(let[Z,ue]of[[-620,60],[-480,60],[-340,60],[-560,-90]]){let y=new Ie(new ht(26,26,14,24),ge.dark);y.rotation.x=Math.PI/2,y.position.set(Z,ue,182);let z=new Ie(new ht(6,6,90,12),ge.steel);z.rotation.x=Math.PI/2,z.position.set(Z,ue,230);let Y=new Ie(new Ei(15,16,12),ge.black);Y.position.set(Z,ue,278),l.add(y,z,Y)}o.add(Re(-260,-170,-60,60,175,195,ge.dark));let c=new Ie(new ht(22,22,20,24),ge.red);c.rotation.x=Math.PI/2,c.position.set(-215,20,205),o.add(c),t.add(o),e.headstock=o,e.levers=l,e.estop=c;let h=Re(-760,-420,Ee-250,Ee-30,160,230,ge.body);t.add(h),e.feedbox=h;let d=si(14,-420,1180,ge.steel,Ee-95,200,20),u=si(11,-420,1180,ge.steel,Ee-160,200,20);t.add(d,u),e.leadscrew=d,e.feedrod=u,r.add(Re(1180,1240,Ee-200,Ee-60,165,235,ge.body));let p=new $e;t.add(p),e.spindle=p,p.add(si(95,-150,-125,ge.steel));let f=si(127,-125,-32,ge.chuck,0,0,64);p.add(f),e.chuck=f;let v=[];for(let Z=0;Z<3;Z++){let ue=new $e;ue.rotation.x=Z*Math.PI*2/3;let y=new $e;y.add(Re(-32,-10,0,70,-13,13,ge.jaw)),y.add(Re(-10,0,0,34,-13,13,ge.jaw)),ue.add(y),p.add(ue),v.push(y)}let m=[];for(let Z=0;Z<4;Z++){let ue=new $e;ue.rotation.x=Z*Math.PI/2;let y=new $e;y.add(Re(-32,-10,0,70,-12,12,ge.jaw)),y.add(Re(-10,0,0,30,-12,12,ge.jaw)),y.add(Re(-60,-32,62,74,-6,6,ge.black)),ue.add(y),ue.visible=!1,p.add(ue),m.push(y)}let g={type:"3",e:[0,0]};e.jaws=v;let _=new Ie(new nt,ge.work);_.rotation.z=-Math.PI/2,p.add(_),e.work=_;for(let Z=0;Z<3;Z++){let ue=(Z+.5)*Math.PI*2/3;p.add(si(9,-34,-31,ge.black,Math.cos(ue)*104,Math.sin(ue)*104,12))}let x=new $e;x.add(Re(900,1140,Ee,Ee+60,-150,150,ge.body)),x.add(Re(930,1130,Ee+60,70,-110,110,ge.body)),x.add(si(70,930,1130,ge.body,0,0)),x.add(si(17.5,850,930,ge.steel));let b=new Ie(new Ys(17.5,40,24),ge.steel);b.rotation.z=Math.PI/2,b.position.set(830,0,0),x.add(b);let w=ka(75,9213601);w.group.rotation.y=Math.PI/2,w.group.position.set(1175,0,0),w.group.add((()=>{let Z=si(14,-45,0,ge.steel);return Z.rotation.set(Math.PI/2,0,0),Z.position.set(0,0,-22),Z})()),x.add(w.group),t.add(x),e.tailstock=x,e.tailWheel=w.group;let S=new $e;t.add(S),e.carriage=S,S.add(Re(-90,210,Ee,Ee+45,-185,185,ge.body)),S.add(Re(-90,210,Ee+45,Ee+95,-185,185,ge.body));let M=Re(-130,250,Ee-300,Ee+10,185,250,ge.body);S.add(M),e.apron=M;let U=new $e,I=new Ie(new ht(6,6,70,12),ge.steel);I.rotation.x=Math.PI/2,I.position.set(170,Ee-200,285),U.add(I);let R=new Ie(new Ei(14,16,12),ge.red);R.position.set(170,Ee-200,320),U.add(R),S.add(U),e.feedLever=U;let F=ka(105,Qe.carriage.hex,{spokes:3});F.group.position.set(-20,Ee-140,290),F.group.add((()=>{let Z=new Ie(new ht(15,15,40,16),ge.steel);return Z.rotation.x=Math.PI/2,Z.position.set(0,0,-25),Z})()),S.add(F.group);let k=new $e;S.add(k),e.cross=k;let j=new $e;j.add(Re(-50,170,Ee+95,Ee+135,-60,270,ge.body)),j.add(Re(0,120,Ee+105,Ee+125,270,330,ge.dark)),k.add(j),e.crossBody=j;let X=ka(70,Qe.cross.hex,{spokes:3});X.group.position.set(60,Ee+115,380),X.group.add((()=>{let Z=new Ie(new ht(10,10,60,16),ge.steel);return Z.rotation.x=Math.PI/2,Z.position.set(0,0,-35),Z})()),k.add(X.group);let K=new $e;K.position.set(Ot.x,0,Ot.r),k.add(K),e.compoundBase=K;let C=new Ie(new ht(80,80,20,48),ge.body);C.position.y=Ee+145,K.add(C),K.add(Re(-100,200,Ee+155,Ee+175,-55,55,ge.body)),K.add(Re(200,235,Ee+150,Ee+185,-25,25,ge.dark));let Q=ka(48,Qe.compound.hex,{spokes:2});Q.group.rotation.y=Math.PI/2,Q.group.position.set(275,Ee+167,0),Q.group.add((()=>{let Z=new Ie(new ht(8,8,40,12),ge.steel);return Z.rotation.x=Math.PI/2,Z.position.set(0,0,-20),Z})()),K.add(Q.group);for(let Z=-6;Z<=6;Z++){let ue=Z*Math.PI/12,y=Pc(2,6,Z%3===0?12:6,ge.black,Math.sin(ue)*81,Ee+150,Math.cos(ue)*81);y.rotation.y=ue,k.add(y),y.userData.partHint="compound",y.position.add(new D(Ot.x,0,Ot.r))}let te=new $e;K.add(te),e.compoundSlide=te,te.add(Re(-105,150,Ee+175,Ee+205,-50,50,ge.body));let de={a:55,b:100},B=new $e;B.position.set(-Ot.x+de.a,0,-Ot.r+de.b),te.add(B),e.turret=B;let W=new $e;W.add(Re(-100,0,Ee+205,40,-60,40,ge.dark));for(let[Z,ue]of[[-75,-30],[-25,-30],[-75,10],[-25,10]]){let y=new Ie(new ht(7,7,16,6),ge.steel);y.position.set(Z,48,ue),W.add(y)}let ie=new Ie(new ht(6,6,120,12),ge.steel);ie.rotation.z=Math.PI/2,ie.position.set(-50,62,-10),W.add(ie),W.position.set(50,0,10),B.add(W),e.toolpost=W;let ae=Z=>{let ue=document.createElement("canvas");ue.width=ue.height=64;let y=ue.getContext("2d");return y.fillStyle="#ffd166",y.beginPath(),y.arc(32,32,30,0,7),y.fill(),y.fillStyle="#1a1a1a",y.font="bold 44px Arial",y.textAlign="center",y.textBaseline="middle",y.fillText(String(Z),32,35),new dn({map:new da(ue),transparent:!0})},pe=(Z,ue,y,z)=>{let Y=new ls(Z.map(([q,he])=>new oe(q,he))),ne=new Qs(Y,{depth:y-ue,bevelEnabled:!1});return ne.rotateX(Math.PI/2),ne.translate(0,y,0),new Ie(ne,z)},le=ps,P=Math.PI/180,L=Z=>[Math.sin(Z*P),Math.cos(Z*P)],H=(Z,ue,y=1)=>[Z[0]+ue[0]*y,Z[1]+ue[1]*y],E=new dn({color:16731469}),A=(Z,ue,y)=>{let z=new Ie(new ht(2.4,2.4,1.2,6),ge.black);z.position.set(ue,.4,y),Z.add(z)},N={"01":Z=>{let ue=L(5),y=L(85),z=[ue[0]*le.edge,ue[1]*le.edge],Y=[y[0]*le.edge,y[1]*le.edge],ne=H(z,Y);Z.add(pe([[0,0],Y,ne,z],-le.insertT,0,ge.insert)),A(Z,ne[0]/2,ne[1]/2),Z.add(pe([[.9,1.4],[z[0]+.6,z[1]+.2],[2,30],[27,30],[27,9],[Y[0]+.4,Y[1]+.9]],-le.insertT-le.shank,-le.insertT,ge.tool)),Z.add(Re(le.a0,le.a1,-le.insertT-le.shank,-le.insertT,30,le.b1,ge.tool))},"02":Z=>{let y=L(3),z=L(58),Y=[y[0]*11,y[1]*11],ne=[z[0]*11,z[1]*11],q=H(Y,ne);Z.add(pe([[0,0],ne,q,Y],-3.97,0,ge.insert)),A(Z,q[0]/2,q[1]/2),Z.add(pe([[.8,1.6],[Y[0]+.5,Y[1]+.3],[2,25],[22,25],[22,12],[ne[0]+.4,ne[1]+.8]],-23.97,-3.97,ge.tool)),Z.add(Re(2,22,-23.97,-3.97,25,140,ge.tool))},"03":Z=>{Z.add(pe([[0,0],[5.5,9.5],[-5.5,9.5]],-3.5,0,ge.insert)),Z.add(Re(-5.5,12,-3.5,0,9.5,16,ge.insert)),A(Z,0,11),Z.add(Re(-5,14,-23.5,-3.5,3,18,ge.tool)),Z.add(Re(-2,18,-23.5,-3.5,16,140,ge.tool))},"08":Z=>{Z.add(Re(0,3,-16,0,0,60,ge.steel)),Z.add(Re(0,20,-36,-16,24,140,ge.tool)),Z.add(Re(0,20,-16,-4,50,140,ge.tool))},"09":Z=>{Z.add(Re(0,3,-4,0,0,4,ge.insert)),Z.add(Re(.2,2.8,-16,0,4,22,ge.tool)),Z.add(Re(0,20,-36,-16,22,140,ge.tool)),Z.add(Re(0,20,-16,-6,22,50,ge.tool))}},T=new $e;B.add(T),e.tool=T;let O=[0,1,2,3].map(Z=>{let ue=new $e;ue.rotation.y=-Z*Math.PI/2,T.add(ue);let y=new Ie(new ni(13,13),ae(Z+1));return y.rotation.x=-Math.PI/2,y.position.set(-30,40.5,-32),ue.add(y),ue}),V=[null,null,null,null],se=["","","",""];function G(Z,ue,y){if(se[Z]===ue)return;if(V[Z]){let ne=new Set;V[Z].traverse(q=>{q.isMesh&&(ne.add(q),q.geometry.dispose())}),O[Z].remove(V[Z]),Me.tool=(Me.tool||[]).filter(q=>!ne.has(q))}let z=new $e;N[ue]?.(z);let Y=new Ie(new Ei(1.2,10,8),E);z.add(Y),z.position.set(-de.a+y.off.a,0,-de.b+y.off.b),O[Z].add(z),z.traverse(ne=>{ne.isMesh&&(ne.userData.part="tool",(Me.tool||(Me.tool=[])).includes(ne)||Me.tool.push(ne))}),V[Z]=z,se[Z]=ue}let $={cur:0,target:0,active:0};function ee(Z,ue,y){for(let Y=0;Y<4;Y++)G(Y,Z[Y],ue[Y]);let z=((y-$.active)%4+4)%4;$.active=y,$.target+=z*Math.PI/2}function re(Z){return Math.abs($.target-$.cur)<1e-4?$.cur=$.target:$.cur+=Math.sign($.target-$.cur)*Math.min(Math.abs($.target-$.cur),Z*4),B.rotation.y=$.cur,$.cur!==$.target}let me=new _t;me.position.set(-Ot.x,0,-Ot.r),te.add(me),k.add(Re(-51,-49,Ee+100,Ee+130,-50,260,new dn({color:Qe.cross.hex}))),S.add(Re(-91,-89,Ee+5,Ee+40,-175,175,new dn({color:Qe.carriage.hex}))),te.add(Re(-105,150,Ee+190,Ee+196,50,51,new dn({color:Qe.compound.hex})));let ce={carriage:F,cross:X,compound:Q};e.wheelCarriage=F.group,e.wheelCross=X.group,e.wheelCompound=Q.group;let xe=[["bed",r],["legs",a],["headstock",o],["levers",l],["estop",c],["feedbox",h],["leadscrew",d],["feedrod",u],["chuck",p],...v.map(Z=>["jaws",Z]),...m.map(Z=>["jaws",Z]),["work",_],["tailstock",x],["tailWheel",w.group],["carriage",S],["apron",M],["feedLever",U],["wheelCarriage",F.group],["cross",k],["wheelCross",X.group],["compound",K],["wheelCompound",Q.group],["toolpost",W],["tool",T]],Me={};for(let[Z,ue]of xe)ue.traverse(y=>{y.isMesh&&(y.userData.part=y.userData.partHint||Z)});t.traverse(Z=>{var ue;Z.isMesh&&Z.userData.part&&(Me[ue=Z.userData.part]||(Me[ue]=[])).push(Z)});let Be=-1,Le=null;function be(Z){if(Z===Le&&Z.version===Be)return!1;Le=Z,Be=Z.version,Ye(Z);let ue=Z.profile(),y=ue.length-1;for(;y>0&&ue[y][1]<1e-6;)y--;let z=ue[y][0],Y=[[-Z.grip,0],...ue.slice(0,y+1),[z,0]],ne=[];for(let q=0;q+1<Y.length;q++){let[he,ve]=Y[q],[_e,Se]=Y[q+1];Math.abs(_e-he)<1e-9&&Math.abs(Se-ve)<1e-9||ne.push(new os([new oe(ve,he),new oe(Se,_e)],72))}return _.geometry.dispose(),_.geometry=ye(ne),!0}let Xe=3;function Ye(Z){let ue=(Z||Le)?.dia0/2||20,y=g.type==="4";for(let ne of v)ne.position.y=ue,ne.parent.visible=!y;let[z,Y]=g.e.map(ne=>ne*Xe);[ue+z,ue+Y,ue-z,ue-Y].forEach((ne,q)=>{m[q].position.y=ne,m[q].parent.visible=y}),_.position.set(0,y?z:0,y?Y:0)}function et(Z,ue=[0,0],y){g.type=Z,g.e=Z==="4"?ue:[0,0],Ye(),y!==void 0&&(p.rotation.x=y*Math.PI/180)}function ye(Z){let ue=0,y=0;for(let _e of Z)ue+=_e.attributes.position.count,y+=_e.index.count;let z=new Float32Array(ue*3),Y=new Float32Array(ue*3),ne=new Uint32Array(y),q=0,he=0;for(let _e of Z){z.set(_e.attributes.position.array,q*3),Y.set(_e.attributes.normal.array,q*3);let Se=_e.index.array;for(let Ae=0;Ae<Se.length;Ae++)ne[he+Ae]=Se[Ae]+q;q+=_e.attributes.position.count,he+=Se.length,_e.dispose()}let ve=new nt;return ve.setAttribute("position",new wt(z,3)),ve.setAttribute("normal",new wt(Y,3)),ve.setIndex(new wt(ne,1)),ve.computeBoundingSphere(),ve}let De=400,qe=Ee-352,jt=new la(new ii(4,.8,4,12,Math.PI*1.6),new Ti({color:10466504,metalness:.8,roughness:.3}),De);jt.instanceMatrix.setUsage(xu),jt.frustumCulled=!1,t.add(jt);let En=Array.from({length:De},()=>({p:new D(0,-1e5,0),v:new D,rot:new Kt,spin:0,live:!1})),Pt=0,kt=0,$t=new _t;function J(Z,ue){for(kt+=Math.min(ue/15,6);kt>=1;){kt--;let y=En[Pt];Pt=(Pt+1)%De,y.p.set(Z.x+Math.random()*3,-2+Math.random()*2,Z.r+1),y.v.set((Math.random()-.3)*120,60+Math.random()*140,120+Math.random()*160),y.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),y.spin=(Math.random()-.5)*20,y.live=!0}}function Hn(Z){Z=Math.min(Z,.05);let ue=!1;for(let y=0;y<De;y++){let z=En[y];z.live&&(ue=!0,z.v.y-=2500*Z,z.p.addScaledVector(z.v,Z),z.rot.x+=z.spin*Z,z.rot.y+=z.spin*.7*Z,z.p.y<qe&&(z.p.y=qe,z.live=!1,z.p.z=Math.min(z.p.z,300))),$t.position.copy(z.p),$t.rotation.copy(z.rot),$t.updateMatrix(),jt.setMatrixAt(y,$t.matrix)}return jt.instanceMatrix.needsUpdate=!0,ue}function Ms(){for(let Z of En)Z.p.set(0,-1e5,0),Z.live=!1;Hn(0)}Ms();let dt=new dn({color:16765286,transparent:!0,opacity:.85,depthTest:!1}),qt=new Ie(new ii(1,.03,8,64),dt);qt.rotation.y=Math.PI/2,qt.renderOrder=5,qt.visible=!1;let fn=new Ie(new ht(1.5,1.5,1,10),dt);fn.rotation.z=Math.PI/2,fn.renderOrder=5,fn.visible=!1,t.add(qt,fn);function or(Z){if(qt.visible=!!Z&&!Z.rod,fn.visible=!!Z&&!!Z.rod,!!Z)if(Z.rod){let ue=Le?Le.endX():100,y=Math.max(.5,ue+40-Z.x);fn.scale.set(1,y,1),fn.position.set(Z.x+y/2,Z.r,0)}else qt.scale.setScalar(Math.max(1,Z.r+.4)),qt.position.set(Z.x,0,0),qt.geometry.dispose(),qt.geometry=new ii(1,1.2/Math.max(1,Z.r),8,64)}function lr(Z,ue){let y=Math.min(Z.rpm,240)/60;p.rotation.x=(p.rotation.x+Z.spindle.dir*y*2*Math.PI*ue)%(Math.PI*2)}let oi=new D;function bs(Z){S.position.x=Z.carriageX(),k.position.z=Z.crossR(),K.rotation.y=-Z.angle*Math.PI/180,te.position.x=-Z.compoundS(),me.position.set(-Ot.x+Z.toolOff.a,0,-Ot.r+Z.toolOff.b);for(let ue of Object.keys(ce))ce[ue].spin.rotation.z=-Qe[ue].sense*Z.ticks[ue]/Qe[ue].div*Math.PI*2}function cr(){return t.updateMatrixWorld(!0),me.getWorldPosition(oi),{x:oi.x,y:oi.y,r:oi.z}}let Ss=new Sa;function Tn(Z,ue){Ss.setFromCamera(Z,ue);for(let y of Ss.intersectObject(t,!0)){if(!y.object.isMesh)continue;let z=!0;for(let Y=y.object;Y;Y=Y.parent)if(!Y.visible){z=!1;break}if(z)return y.object.userData.part||null}return null}let li=new Map,wn=new Map;function hr(Z=[]){for(let[ue,y]of wn)ue.material=y;wn.clear();for(let[ue,y]of Z)if(ue)for(let z of Me[ue]||[]){wn.has(z)&&(z.material=wn.get(z));let Y=z.material,ne=Y.uuid+y;if(!li.has(ne)){let q=Y.clone();q.emissive?(q.emissive.setHex(y),q.emissiveIntensity=.55,q.color.lerp(new Ce(y),.55)):q.color.setHex(y),li.set(ne,q)}wn.has(z)||wn.set(z,Y),z.material=li.get(ne)}}let Vn=new Bt,Es=new Bt;function Pi(Z){t.updateMatrixWorld(!0),Vn.makeEmpty();for(let ue of Me[Z]||[])Es.setFromObject(ue),Vn.union(Es);return Vn.clone()}return{root:t,parts:e,wheels:ce,update:bs,tipWorld:cr,syncWork:be,spin:lr,setMarker:or,emitChips:J,stepChips:Hn,clearChips:Ms,spindle:p,pick:Tn,highlight:hr,partBox:Pi,partMeshes:Me,setTurret:ee,stepTurret:re,turretAngle:()=>B.rotation.y,setChuck:et,chuckType:()=>g.type,chipCount:()=>En.filter(Z=>Z.p.y>-1e4).length}}function Vu(i,e,t,{pos:n,div:s,per:r,big:a,sense:o,sp:l}){let c=e/2,h=c-2,d=t>=76,u=t*.07,p=Math.round(t*(d?.36:.3)),f=U=>String(+U.toFixed(2));i.clearRect(0,0,e,t),i.save(),i.beginPath(),i.ellipse(c,u,h,u,0,Math.PI,2*Math.PI),i.lineTo(c+h,t-u),i.ellipse(c,t-u,h,u,0,0,Math.PI),i.closePath(),i.clip();let v=i.createLinearGradient(c-h,0,c+h,0);for(let[U,I]of[[0,"#3c4348"],[.1,"#7d868d"],[.3,"#c9d0d4"],[.48,"#f6f8f9"],[.56,"#eef1f3"],[.74,"#bcc4c9"],[.91,"#737c83"],[1,"#363d42"]])v.addColorStop(U,I);i.fillStyle=v,i.fillRect(0,0,e,t),i.fillStyle="rgba(30,42,52,.34)",i.fillRect(0,0,e,p);let m=i.createLinearGradient(0,p,0,p+t*.07);m.addColorStop(0,"rgba(0,0,0,.3)"),m.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=m,i.fillRect(0,p,e,t*.07),i.fillStyle="#1a2127",i.fillRect(0,p-1,e,1.4);let g=Math.floor(n),_=n-g,x=Math.ceil(1.5*h/l);i.textAlign="center",i.textBaseline="top";for(let U=-x;U<=x;U++){let I=(U-_)*l/h;if(Math.abs(I)>1.5)continue;let R=Math.cos(I),F=c-o*h*Math.sin(I),k=((g+U)%s+s)%s,j=k%a===0,X=k%5===0,K=t*(j?d?.27:.32:X?d?.17:.25:.12),C=(j?2.4:X?1.8:1.3)*Math.max(.4,R);i.globalAlpha=.4+.6*R,i.fillStyle="#0d1317",i.fillRect(F-C/2,p,C,K),!(!j&&!(X&&d))&&(i.save(),i.translate(F,p+K+t*.025),i.scale(Math.max(R,.05),1),i.font=`${j?700:500} ${j?Math.max(13,t*.2):Math.max(11,t*.115)}px Consolas, "Noto Sans TC", sans-serif`,i.fillText(f(k*r),0,0),i.restore())}i.globalAlpha=1,i.restore();let b=d?t*.055:6,w=p*(d?.24:.15),S=p-b*1.9,M=d?b*.38:0;i.beginPath(),M&&(i.moveTo(c-M,w),i.lineTo(c+M,w),i.lineTo(c+M,S)),i.lineTo(c+b,S),i.lineTo(c,p),i.lineTo(c-b,S),M&&i.lineTo(c-M,S),i.closePath(),i.fillStyle="#e8590c",i.fill(),i.strokeStyle="#fff",i.lineWidth=1,i.stroke()}var Gu={carriage:10,cross:25,compound:25},Wu=10,Xu=0,ju=()=>{let i=performance.now();if(i-Xu>40&&navigator.vibrate){Xu=i;try{navigator.vibrate(4)}catch{}}},Jf=i=>String(+i.toFixed(2));function $u(i,e,t){let n=Math.min(devicePixelRatio||1,2);i.width=Math.round(e*n),i.height=Math.round(t*n),i.style.width=e+"px",i.style.height=t+"px";let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s}var qu=[],Ic=()=>document.querySelector("#prbar.open")?98:52,ms=class{constructor(e,t,n,s,r={}){this.m=e,this.key=t,this.w=Qe[t],this.onActive=s,this.float=!!r.float,this.onToggle=r.onToggle,this.float&&qu.push(this);let a=this.w,o=document.createElement("section");if(o.className="wheelpanel panel"+(this.float?" float":""),o.id="wp-"+t,o.style.setProperty("--c",a.color),o.innerHTML=`
      <div class="wp-head">
        <span class="dot"></span><b>${a.name}</b><span class="part">${a.part}</span>
        <span class="spec">1 \u683C ${a.diameter?"\xD8":""}${a.perDiv}\uFF5C1 \u5708 ${a.diameter?"\xD8":""}${a.perRev} mm</span>
        ${this.float?'<button class="wp-close" title="\u95DC\u9589\u624B\u8F2A\u8996\u7A97">\u2715</button>':""}
      </div>
      <canvas class="strip"></canvas>
      <div class="wp-body">
        <div class="knobbox">
          <canvas class="knob" title="${a.sense>0?"\u9806\u6642\u91DD":"\u9006\u6642\u91DD"}\u62D6\u66F3 = +\uFF1B\u6ED1\u9F20\u6EFE\u8F2A\u534A\u683C\u3001\u6309\u4F4F Shift 10 \u683C"></canvas>
          <div class="turnhint">${a.sense>0?"\u21BB \u9806\u6642\u91DD":"\u21BA \u9006\u6642\u91DD"} = ${a.plus}</div>
        </div>
        <div class="readout">
          <div class="row"><span class="k">\u523B\u5EA6</span><span class="v ring">0</span></div>
          <div class="row"><span class="k">\u8F49\u4E86</span><span class="v since">0 \u683C</span></div>
          <div class="row"><span class="k">\u65B9\u5411</span><span class="dir"></span></div>
        </div>
      </div>
      <div class="calcrow"><span class="calc"></span><span class="calc2"></span></div>
      <div class="pos"></div>
      <div class="wp-btns">
        <button data-d="-10">\u221210</button><button data-d="-1">\u22121 \u683C</button>${this.float?'<button data-d="-0.5">\u2212\u534A\u683C</button><button data-d="0.5">+\u534A\u683C</button>':""}
        <button data-d="1">+1 \u683C</button><button data-d="10">+10</button>
      </div>
      <div class="wp-zero">
        <button class="zero" title="\u50CF\u5BE6\u6A5F\u4E00\u6A23\u628A\u523B\u5EA6\u74B0\u8F49\u5230 0 \u5C0D\u6E96\u57FA\u6E96\u7DDA\uFF08\u53EA\u6539\u523B\u5EA6\u8B80\u6578\uFF09">\u24EA \u523B\u5EA6\u6B78\u96F6</button>
        <button class="zero-n" title="\u300C\u8F49\u4E86\u5E7E\u683C\u3001\u63DB\u7B97\u5E7E mm\u300D\u5F9E 0 \u91CD\u65B0\u7B97\uFF08\u523B\u5EA6\u74B0\u4E0D\u52D5\uFF09">\u24EA \u6578\u503C\u6B78\u96F6</button>
        <button class="ringlock" title="\u50CF\u7528\u624B\u6309\u4F4F\u523B\u5EA6\u74B0\uFF1A\u63DB\u65B9\u5411\u6642\uFF0C\u7A7A\u8F49\u7684\u683C\u6578\u4E0D\u7B97\u9032\u523B\u5EA6\uFF1B\u7259\u9762\u8CBC\u4F4F\u5F8C\uFF0C\u523B\u5EA6\u624D\u8DDF\u8457\u8D70"></button>
      </div>
      <div class="msg"></div>`,n.appendChild(o),this.el=o,this.$=m=>o.querySelector(m),this.strip=this.$(".strip"),this.knob=this.$(".knob"),this.resize(),t==="compound"){let m=document.createElement("label");m.className="angle",m.innerHTML='\u89D2\u5EA6 <button data-a="-1">\u2212</button><input type="number" step="0.5" min="-90" max="90" value="0"><button data-a="1">\uFF0B</button> \xB0',this.$(".pos").after(m);let g=m.querySelector("input");g.addEventListener("change",()=>{this.m.setAngle(+g.value||0)}),m.querySelectorAll("button").forEach(_=>_.addEventListener("click",()=>this.m.setAngle(this.m.angle+ +_.dataset.a*.5))),this.angleInput=g}let l=0,c=null,h=m=>{let g=this.knob.getBoundingClientRect();return Math.atan2(m.clientY-g.top-g.height/2,m.clientX-g.left-g.width/2)},d=!1;this.knob.addEventListener("pointerdown",m=>{c=h(m),l=0,d=m.pointerType==="touch",this.knob.setPointerCapture(m.pointerId),m.preventDefault()}),this.knob.addEventListener("pointermove",m=>{if(c===null)return;let g=h(m),_=g-c;_>Math.PI&&(_-=2*Math.PI),_<-Math.PI&&(_+=2*Math.PI),c=g,l+=a.sense*_/(2*Math.PI)*a.div;let x=Math.trunc(l*2)/2;l-=x,this.more=l,x&&(this.turn(x),d&&ju()),this.draw()});let u=()=>{c=null,this.more=0,this.draw()};this.knob.addEventListener("pointerup",u),this.knob.addEventListener("pointercancel",u);let p=null,f=0;this.strip.style.touchAction="none",this.strip.addEventListener("pointerdown",m=>{p=m.clientX,f=0,d=m.pointerType==="touch",this.strip.setPointerCapture(m.pointerId),m.preventDefault()}),this.strip.addEventListener("pointermove",m=>{if(p===null)return;let g=this.sw/this.strip.getBoundingClientRect().width;f+=a.sense*(m.clientX-p)*g/Wu,p=m.clientX;let _=Math.trunc((f+Math.sign(f)*1e-6)*2)/2;f-=_,this.more=f,_&&(this.turn(_),d&&ju()),this.draw()});let v=()=>{p=null,this.more=0,this.draw()};if(this.strip.addEventListener("pointerup",v),this.strip.addEventListener("pointercancel",v),o.addEventListener("wheel",m=>{m.preventDefault(),this.turn((m.deltaY<0?1:-1)*(m.shiftKey?10:.5))},{passive:!1}),o.querySelectorAll(".wp-btns button[data-d]").forEach(m=>{let g=null,_=null,x=()=>{clearTimeout(g),clearInterval(_),g=_=null};m.addEventListener("pointerdown",b=>{b.button>0||(x(),this.turn(+m.dataset.d),g=setTimeout(()=>{_=setInterval(()=>{!this.turn(+m.dataset.d)&&this.m.last?.crash&&x()},90)},400))}),["pointerup","pointerleave","pointercancel"].forEach(b=>m.addEventListener(b,x)),m.addEventListener("click",b=>{b.detail===0&&this.turn(+m.dataset.d)})}),!this.float&&document.body.classList.contains("mobile")){let m=this.$(".wp-zero");m.querySelector(".zero").innerHTML="\u523B\u5EA6<br>\u6B78\u96F6",m.querySelector(".zero-n").innerHTML="\u6578\u503C<br>\u6B78\u96F6",this.$(".wp-btns").append(...m.children),m.remove()}if(this.$(".ringlock").addEventListener("click",()=>{this.m.setRingLock(!this.m.ringLock),this.onActive?.(t),this.draw()}),this.$(".zero").addEventListener("click",()=>{this.m.resetZero(t),this.onActive?.(t)}),this.$(".zero-n").addEventListener("click",()=>{this.m.resetCount(t),this.onActive?.(t)}),this.float){o.addEventListener("pointerdown",()=>this.front(),!0),this.$(".wp-close").addEventListener("click",()=>this.close());let m=this.$(".wp-head"),g=null;m.addEventListener("pointerdown",x=>{if(x.target.closest("button"))return;let b=o.getBoundingClientRect();g={dx:x.clientX-b.left,dy:x.clientY-b.top},m.setPointerCapture(x.pointerId),x.preventDefault()}),m.addEventListener("pointermove",x=>{g&&this.moveTo(x.clientX-g.dx,x.clientY-g.dy)});let _=()=>{g=null};m.addEventListener("pointerup",_),m.addEventListener("pointercancel",_)}this.draw()}get isOpen(){return!this.float||this.el.classList.contains("open")}front(){if(this.float)for(let e of qu)e.el.style.zIndex=e===this?7:6}moveTo(e,t){let n=this.el.getBoundingClientRect();e=Math.max(0,Math.min(innerWidth-Math.min(n.width,120),e)),t=Math.max(46,Math.min(innerHeight-40,t)),this.el.style.left=Math.round(e)+"px",this.el.style.top=Math.round(t)+"px",this.placed=!0}open(e){if(this.float){if(this.el.classList.add("open"),e)this.moveTo(e.x,e.y);else if(!this.placed){let t=this.defaultPos();this.moveTo(t.x,t.y)}this.front(),this.draw(),this.onToggle?.(this.key,!0)}}close(){this.float&&(this.el.classList.remove("open"),this.onToggle?.(this.key,!1))}toggle(){this.isOpen?this.close():this.open()}defaultPos(){let e=this.el.getBoundingClientRect(),t=84,n=Ic();return this.key==="carriage"?{x:t,y:n}:this.key==="compound"?{x:t,y:Math.max(n,innerHeight-e.height-10)}:{x:innerWidth-e.width-10,y:n}}turn(e){let t=this.m.turn(this.key,e);this.onActive?.(this.key);let n=this.m.last||{};if(n.crash)this.flash(n.crash.msg);else if(n.limited)this.flash("\u5DF2\u5230\u884C\u7A0B\u6975\u9650");else if(n.idle&&n.locked){let s=this.m.slack(this.key,Math.sign(e));this.flash(s?`\u6263\u80CC\u9699\u4E2D\uFF1A\u523B\u5EA6\u9396\u4F4F\u4E0D\u52D5\uFF08\u9084\u5DEE ${s} \u683C\uFF09`:"\u80CC\u9699\u6263\u5B8C\u4E86\uFF0C\u518D\u8F49\u523B\u5EA6\u548C\u62D6\u677F\u6703\u4E00\u8D77\u52D5","idle")}else if(n.idle&&!n.moved){let s=this.m.slack(this.key,Math.sign(e));this.flash(s?`\u80CC\u9699\u7A7A\u8F49\uFF1A\u523B\u5EA6\u8F49\u4E86\uFF0C\u62D6\u677F\u6C92\u52D5\uFF08\u9084\u5DEE ${s} \u683C\uFF09`:"\u80CC\u9699\u7A7A\u8F49\uFF1A\u523B\u5EA6\u8F49\u4E86\uFF0C\u62D6\u677F\u6C92\u52D5\uFF08\u80CC\u9699\u5DF2\u5403\u5B8C\uFF0C\u4E0B\u4E00\u683C\u5C31\u6703\u52D5\uFF09","idle")}else n.idle&&this.flash(`\u5148\u7A7A\u8F49 ${n.idle} \u683C\uFF08\u80CC\u9699\uFF09\uFF0C\u62D6\u677F\u624D\u958B\u59CB\u8D70`,"idle");return t}flash(e,t="limit"){let n=this.$(".msg");n.textContent=e,n.className="msg "+t,this.el.classList.remove("limit","idle"),this.el.classList.add(t),clearTimeout(this._ft),this._ft=setTimeout(()=>{this.el.classList.remove("limit","idle"),n.textContent=""},t==="idle"?1800:1500)}resize(){let e=document.body.classList,t=e.contains("mobile"),n=e.contains("land"),s=t&&!n&&innerHeight<=600,r=!t&&innerHeight<700;this.sw=t?300:this.float?336:280,this.sh=n||s?48:t?60:this.float?r?84:112:58,this.kw=n?104:s?86:t?112:this.float?r?170:200:118,this.gs=$u(this.strip,this.sw,this.sh),this.gk=$u(this.knob,this.kw,this.kw)}ringMore(){let e=this.more||0;return this.m.ringLock&&e&&this.m.slack(this.key,Math.sign(e))>0?0:e}drawStrip(e){let t=this.w;Vu(this.gs,this.sw,this.sh,{pos:e.ring+this.ringMore(),div:t.div,per:t.perDiv,big:Gu[this.key],sense:t.sense,sp:Wu})}drawKnob(e){let t=this.gk,n=this.kw,s=n/2,r=this.w,a=s-3,o=2*Math.PI/r.div,l=n>=150;t.clearRect(0,0,n,n),t.fillStyle="#28313c",t.beginPath(),t.arc(s,s,a,0,2*Math.PI),t.fill(),t.strokeStyle=r.color,t.lineWidth=5,t.beginPath(),t.arc(s,s,a-3,0,2*Math.PI),t.stroke();let c=r.sense;t.strokeStyle="#dfe6ee";for(let u=0;u<r.div;u++){let p=Gu[this.key],f=u%p===0,v=u%5===0;if(!v&&r.div>0&&n<100)continue;let m=-Math.PI/2+c*(e.ring+this.ringMore()-u)*o,g=(f?11:v?7:3.5)*(l?1.25:1);t.lineWidth=f?l?2:1.6:.8;let _=a-7;if(t.beginPath(),t.moveTo(s+Math.cos(m)*_,s+Math.sin(m)*_),t.lineTo(s+Math.cos(m)*(_-g),s+Math.sin(m)*(_-g)),t.stroke(),l&&f){let x=_-g-10;t.save(),t.fillStyle=u===0?"#ffd166":"#eef3f8",t.font=`bold ${n>=190?13:12}px Consolas, monospace`,t.textAlign="center",t.textBaseline="middle",t.translate(s+Math.cos(m)*x,s+Math.sin(m)*x),t.rotate(m+Math.PI/2),t.fillText(Jf(u*r.perDiv),0,0),t.restore()}}let h=-Math.PI/2+c*(this.m.ticks[this.key]+(this.more||0))*o;t.strokeStyle="#8b97a5",t.lineWidth=5;let d=l?a-46:a-22;for(let u=0;u<3;u++){let p=h+u*2*Math.PI/3;t.beginPath(),t.moveTo(s,s),t.lineTo(s+Math.cos(p)*d,s+Math.sin(p)*d),t.stroke()}t.fillStyle="#a9b4c0",t.beginPath(),t.arc(s,s,l?14:11,0,2*Math.PI),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(s+Math.cos(h)*(d-2),s+Math.sin(h)*(d-2),l?10:8,0,2*Math.PI),t.fill(),t.strokeStyle=r.color,t.lineWidth=2,t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.moveTo(s-6,0),t.lineTo(s+6,0),t.lineTo(s,l?13:10),t.fill()}draw(){let e=this.m.reading(this.key),t=this.w,n=this.key,s=this.$(".ringlock"),r=this.m.ringLock;s.dataset.on!==String(r)&&(s.dataset.on=r,s.classList.toggle("on",r),s.setAttribute("aria-pressed",r),s.innerHTML=s.closest(".wp-btns")?r?"\u{1F512}\u6263<br>\u80CC\u9699":"\u{1F513}\u6263<br>\u80CC\u9699":`${r?"\u{1F512} \u5DF2\u9396\u4F4F":"\u{1F513} \u9396\u4F4F"}\uFF08\u6263\u80CC\u9699\uFF09`),this.drawStrip(e),this.drawKnob(e),this.$(".ring").innerHTML=`${t.diameter?"\xD8":""}${(e.ring*t.perDiv).toFixed(t.perDiv>=.1&&Number.isInteger(e.ring)?1:2)}<small> mm\u30FB${e.ring} \u683C</small>`,this.$(".since").textContent=`${e.since>0?"+":""}${e.since} \u683C`;let a=this.$(".dir");a.textContent=e.since>0?t.plus:e.since<0?t.minus:"\u2014",a.className="dir"+(e.since?" on":"");let o=Math.abs(e.since),l=o*t.perDiv;t.diameter?(this.$(".calc").innerHTML=`${o} \u683C \xD7 ${t.perDiv} = <b>\xD8 ${ot(l,2)} mm</b>`,this.$(".calc2").textContent=`\u5200\u5BE6\u8D70 ${ot(l/2,2)}`):(this.$(".calc").innerHTML=`${o} \u683C \xD7 ${t.perDiv} = <b>${ot(l,2)} mm</b>`,this.$(".calc2").textContent=e.since?`${ot(Math.abs(e.revs),2)} \u5708`:"");let c=this.m.tip();n==="carriage"&&(this.$(".pos").innerHTML=`\u5200\u5C16 Z <b>${ot(c.x,2)}</b> mm <small>\uFF08\u8DDD\u593E\u722A\u9762\uFF09</small>`),n==="cross"&&(this.$(".pos").innerHTML=`\u5200\u5C16 \xD8 <b>${ot(c.dia,2)}</b> mm`),n==="compound"&&(this.$(".pos").innerHTML=`\u5C0F\u5200\u5EA7 <b>${ot(this.m.compoundS(),2)}</b> mm`,document.activeElement!==this.angleInput&&(this.angleInput.value=this.m.angle))}};var fs=[{key:"bed",name:"\u5E8A\u53F0",short:"\u8ECA\u5E8A\u7684\u9AA8\u67B6\uFF0C\u4E0A\u9762\u6709\u5C0E\u8ECC",desc:"\u6574\u53F0\u8ECA\u5E8A\u7684\u9AA8\u67B6\u3002\u4E0A\u65B9\u5169\u689D\u7CBE\u5BC6\u5C0E\u8ECC\u8B93\u5F80\u5FA9\u53F0\u548C\u5C3E\u5EA7\u6ED1\u52D5\u3002S480 \u5169\u5FC3\u9593\u8DDD 1000 mm\u3001\u5E8A\u5BEC 300 mm\u3002",op:"\u5C0E\u8ECC\u8981\u4FDD\u6301\u4E7E\u6DE8\u3001\u5E38\u4E0A\u6CB9\uFF1B\u4E0D\u53EF\u4EE5\u628A\u5DE5\u5177\u3001\u91CF\u5177\u653E\u5728\u5C0E\u8ECC\u4E0A\u3002",off:[750,140,150],dx:30,dy:60},{key:"legs",name:"\u5E8A\u8173\u3001\u5207\u5C51\u76E4",short:"\u652F\u6490\u5E8A\u53F0\u3001\u63A5\u5207\u5C51",desc:"\u5DE6\u53F3\u5E8A\u8173\u652F\u6490\u5E8A\u53F0\uFF1B\u4E2D\u9593\u7684\u5207\u5C51\u76E4\u63A5\u4F4F\u5207\u5C51\u548C\u5207\u524A\u6DB2\u3002",op:"\u6E05\u5207\u5C51\u8981\u7528\u5207\u5C51\u9264\u6216\u5237\u5B50\uFF0C\u7D55\u5C0D\u4E0D\u53EF\u4EE5\u7528\u624B\u76F4\u63A5\u6293\uFF08\u5207\u5C51\u975E\u5E38\u5229\uFF09\u3002",dx:0,dy:40},{key:"headstock",name:"\u4E3B\u8EF8\u7BB1\uFF08\u982D\u5EA7\uFF09",short:"\u5E36\u52D5\u593E\u982D\u65CB\u8F49\u3001\u8B8A\u63DB\u8F49\u901F",desc:"\u88E1\u9762\u6709\u4E3B\u8EF8\u548C\u8B8A\u901F\u9F52\u8F2A\uFF0C\u99AC\u9054\u7D93\u904E\u9F52\u8F2A\u5E36\u52D5\u4E3B\u8EF8\u548C\u593E\u982D\u65CB\u8F49\u3002S480 \u8F49\u901F 20\uFF5E2000 rpm\uFF0C\u5171 12 \u6BB5\u3002",op:"\u958B\u6A5F\u524D\u78BA\u8A8D\u6F64\u6ED1\u6CB9\u91CF\uFF1B\u4E3B\u8EF8\u8F49\u52D5\u6642\u4E0D\u53EF\u4EE5\u6253\u958B\u9F52\u8F2A\u7BB1\u84CB\u3002",dx:-40,dy:-70},{key:"levers",name:"\u8B8A\u901F\u687F",short:"\u9078\u64C7\u4E3B\u8EF8\u8F49\u901F",desc:"\u7528\u8B8A\u901F\u687F\u7684\u7D44\u5408\u9078\u64C7\u4E3B\u8EF8\u8F49\u901F\uFF0812 \u6BB5\uFF09\u3002\u5DE5\u4EF6\u8D8A\u7C97\u3001\u6750\u6599\u8D8A\u786C\uFF0C\u8F49\u901F\u8981\u8D8A\u4F4E\u3002",op:"\u4E00\u5B9A\u8981\u7B49\u4E3B\u8EF8\u5B8C\u5168\u505C\u6B62\u624D\u80FD\u63DB\u6A94\uFF0C\u5426\u5247\u6703\u6253\u58DE\u9F52\u8F2A\u3002",dx:-60,dy:-50},{key:"estop",name:"\u7DCA\u6025\u505C\u6B62\u958B\u95DC",short:"\u767C\u751F\u5371\u96AA\u7ACB\u523B\u62CD\u4E0B",desc:"\u7D05\u8272\u8548\u72C0\u6309\u9215\u3002\u62CD\u4E0B\u5F8C\u99AC\u9054\u7ACB\u523B\u65B7\u96FB\uFF0C\u4E3B\u8EF8\u505C\u6B62\u3002",op:"\u767C\u751F\u5371\u96AA\uFF08\u8863\u670D\u88AB\u6372\u3001\u649E\u5200\u3001\u5DE5\u4EF6\u9B06\u812B\uFF09\u7ACB\u523B\u62CD\u4E0B\u3002\u6392\u9664\u72C0\u6CC1\u5F8C\u65CB\u8F49\u6309\u9215\u624D\u80FD\u5FA9\u6B78\u3002",dx:30,dy:-70},{key:"chuck",name:"\u4E09\u722A\u593E\u982D",short:"\u593E\u4F4F\u5DE5\u4EF6\u4E00\u8D77\u65CB\u8F49",desc:"10 \u540B\u4E09\u722A\u81EA\u52D5\u5B9A\u5FC3\u593E\u982D\uFF0C\u88DD\u5728\u4E3B\u8EF8\u524D\u7AEF\u3002\u7528\u593E\u982D\u6273\u624B\u8F49\u52D5\uFF0C\u4E09\u500B\u593E\u722A\u540C\u6642\u958B\u5408\uFF0C\u9069\u5408\u593E\u5713\u68D2\u3002\uFF082.0\uFF1A\u63DB\u5DE5\u4EF6\u6642\u53EF\u4EE5\u6539\u7528\u56DB\u722A\u593E\u982D\uFF0C\u56DB\u722A\u5404\u81EA\u8ABF\u6574\uFF0C\u8981\u7528\u6307\u793A\u9336\u6821\u6B63\uFF09",op:"\u593E\u597D\u5DE5\u4EF6\u5F8C\u300C\u6273\u624B\u4E00\u5B9A\u8981\u7ACB\u523B\u62FF\u4E0B\u4F86\u300D\uFF0C\u6273\u624B\u7559\u5728\u593E\u982D\u4E0A\u958B\u6A5F\u6703\u98DB\u51FA\u53BB\u50B7\u4EBA\u3002",dx:-30,dy:-110},{key:"jaws",name:"\u593E\u722A",short:"\u4E09\u722A\u540C\u6642\u79FB\u52D5\u593E\u7DCA\u5DE5\u4EF6",desc:"\u4E09\u500B\u593E\u722A\u540C\u6642\u5F80\u4E2D\u5FC3\u79FB\u52D5\uFF0C\u81EA\u52D5\u628A\u5713\u68D2\u593E\u5728\u4E2D\u5FC3\u3002",op:"\u5DE5\u4EF6\u4F38\u51FA\u593E\u722A\u4E0D\u8981\u592A\u9577\uFF0C\u4E00\u822C\u4E0D\u8D85\u904E\u76F4\u5F91\u7684 3 \u500D\uFF0C\u592A\u9577\u8981\u7528\u5C3E\u5EA7\u9802\u5FC3\u9802\u4F4F\u3002",dx:0,dy:-115},{key:"work",name:"\u5DE5\u4EF6",short:"\u8981\u88AB\u8ECA\u524A\u7684\u6750\u6599",desc:"\u88AB\u593E\u5728\u593E\u982D\u4E0A\u65CB\u8F49\u3001\u8B93\u8ECA\u5200\u5207\u524A\u7684\u6750\u6599\uFF08\u672C\u6A21\u64EC\u5668\u662F\u5713\u68D2\uFF09\u3002",op:"\u593E\u6301\u9577\u5EA6\u8981\u8DB3\u5920\u3001\u78BA\u5BE6\u593E\u7DCA\uFF1B\u8ECA\u524A\u6642\u4E0D\u53EF\u4EE5\u7528\u624B\u6478\u65CB\u8F49\u4E2D\u7684\u5DE5\u4EF6\u3002",dx:45,dy:-100},{key:"tailstock",name:"\u5C3E\u5EA7",short:"\u9802\u4F4F\u9577\u5DE5\u4EF6\u3001\u947D\u5B54",desc:"\u53EF\u4EE5\u5728\u5E8A\u53F0\u4E0A\u5DE6\u53F3\u79FB\u52D5\u4E26\u9396\u7DCA\u3002\u5FC3\u8EF8\u88DD\u9802\u5FC3\u53EF\u4EE5\u9802\u4F4F\u9577\u5DE5\u4EF6\uFF0C\u88DD\u947D\u982D\u53EF\u4EE5\u947D\u4E2D\u5FC3\u5B54\u3002",op:"\u79FB\u52D5\u5230\u4F4D\u7F6E\u5F8C\u8981\u9396\u7DCA\uFF1B\u7528\u9802\u5FC3\u6642\u5FC3\u8EF8\u4F38\u51FA\u4E0D\u8981\u592A\u9577\u3002",dx:20,dy:-90},{key:"tailWheel",name:"\u5C3E\u5EA7\u624B\u8F2A",short:"\u8B93\u5C3E\u5EA7\u5FC3\u8EF8\u524D\u9032\u5F8C\u9000",desc:"\u8F49\u52D5\u5C3E\u5EA7\u624B\u8F2A\uFF0C\u5FC3\u8EF8\uFF08\u9802\u5FC3\u6216\u947D\u982D\uFF09\u524D\u9032\u6216\u5F8C\u9000\u3002",op:"\u947D\u5B54\u6642\u6162\u6162\u9032\u7D66\uFF0C\u5E38\u9000\u51FA\u4F86\u6392\u5C51\u3002",dx:50,dy:-40},{key:"carriage",name:"\u5F80\u5FA9\u53F0\uFF08\u5927\u62D6\u677F\uFF09",short:"\u5E36\u5200\u5177\u6CBF\u5E8A\u53F0\u7E31\u5411\u79FB\u52D5",desc:"\u7531\u5E8A\u978D\u548C\u8B77\u677F\u7D44\u6210\uFF0C\u9A0E\u5728\u5E8A\u53F0\u5C0E\u8ECC\u4E0A\uFF0C\u8F09\u8457\u6A6B\u5411\u9032\u5200\u53F0\u3001\u8907\u5F0F\u5200\u5EA7\u548C\u5200\u5177\uFF0C\u6CBF\u4E3B\u8EF8\u65B9\u5411\uFF08Z \u5411\uFF09\u5DE6\u53F3\u79FB\u52D5\u3002",op:"\u7528\u5927\u624B\u8F2A\u6216\u81EA\u52D5\u9032\u7D66\u79FB\u52D5\uFF1B\u9760\u8FD1\u593E\u982D\u6642\u8981\u7279\u5225\u5C0F\u5FC3\uFF0C\u907F\u514D\u649E\u5230\u593E\u722A\u3002",dx:-120,dy:70},{key:"apron",name:"\u8B77\u677F\uFF08\u6E9C\u677F\u7BB1\uFF09",short:"\u88DD\u5927\u624B\u8F2A\u548C\u81EA\u52D5\u9032\u7D66\u6A5F\u69CB",desc:"\u639B\u5728\u5F80\u5FA9\u53F0\u524D\u9762\uFF08\u53C8\u7A31\u6E9C\u677F\u7BB1\u3001\u5E8A\u5E37\uFF09\uFF0C\u88E1\u9762\u6709\u9F52\u8F2A\uFF0C\u6B63\u9762\u88DD\u5927\u624B\u8F2A\u3001\u81EA\u52D5\u9032\u7D66\u628A\u624B\u548C\u5C0D\u5408\u87BA\u5E3D\u628A\u624B\u3002",op:"\u81EA\u52D5\u9032\u7D66\u548C\u624B\u52D5\u4E0D\u8981\u540C\u6642\u64CD\u4F5C\u3002",dx:95,dy:35},{key:"wheelCarriage",name:"\u5927\u624B\u8F2A\uFF08\u7E31\u5411\u624B\u8F2A\uFF09",short:"\u5F80\u5FA9\u53F0\u7E31\u5411\u79FB\u52D5\uFF08Z\uFF09",wheel:"carriage",desc:"\u8F49\u52D5\u8B93\u5F80\u5FA9\u53F0\u6CBF\u4E3B\u8EF8\u65B9\u5411\u79FB\u52D5\uFF0C\u63A7\u5236\u8ECA\u524A\u300C\u9577\u5EA6\u300D\u30021 \u683C = 0.1 mm\uFF0C1 \u5708 = 20 mm\u3002",op:"\u9006\u6642\u91DD\u5F80\u593E\u982D\uFF08+\uFF0C\u523B\u5EA6\u7531\u5C0F\u8B8A\u5927\uFF09\u3001\u9806\u6642\u91DD\u5F80\u5C3E\u5EA7\uFF0C\u8DDF\u4E00\u822C\u8ECA\u5E8A\u4E00\u6A23\u3002\u5FEB\u5230\u5C3A\u5BF8\u6642\u6539\u6210\u4E00\u683C\u4E00\u683C\u8F49\u3002",dx:-80,dy:50},{key:"cross",name:"\u6A6B\u5411\u9032\u5200\u53F0\uFF08\u4E2D\u62D6\u677F\uFF09",short:"\u5200\u5177\u6A6B\u5411\u9032\u5200\uFF08X\uFF09",desc:"\u5728\u5F80\u5FA9\u53F0\u4E0A\u524D\u5F8C\u79FB\u52D5\uFF0C\u63A7\u5236\u5200\u5B50\u9032\u591A\u6DF1\uFF0C\u4E5F\u5C31\u662F\u8ECA\u51FA\u4F86\u7684\u300C\u76F4\u5F91\u300D\u3002",op:"\u7528\u4E2D\u624B\u8F2A\u64CD\u4F5C\uFF1B\u6BCF\u6B21\u9032\u5200\u524D\u5148\u78BA\u8A8D\u5200\u5B50\u9000\u958B\u5DE5\u4EF6\u3002",dx:140,dy:-5},{key:"wheelCross",name:"\u4E2D\u624B\u8F2A\uFF08\u6A6B\u5411\u624B\u8F2A\uFF09",short:"\u6A6B\u5411\u9032\u5200\u53F0\u9032\u5200\u3001\u63A7\u5236\u76F4\u5F91",wheel:"cross",desc:"\u8F49\u52D5\u8B93\u6A6B\u5411\u9032\u5200\u53F0\u524D\u5F8C\u79FB\u52D5\u3002\u523B\u5EA6\u662F\u300C\u76F4\u5F91\u503C\u300D\uFF1A1 \u683C = \u76F4\u5F91\u5C11 0.04 mm\uFF08\u5200\u5B50\u5BE6\u969B\u8D70 0.02 mm\uFF09\uFF0C1 \u5708 = \u76F4\u5F91 10 mm\u3002",op:"\u9806\u6642\u91DD\u9032\u5200\uFF08\u76F4\u5F91\u8B8A\u5C0F\uFF09\u3001\u9006\u6642\u91DD\u9000\u5200\u3002\u63DB\u65B9\u5411\u6642\u8981\u6CE8\u610F\u80CC\u9699\u3002",dx:80,dy:40},{key:"compound",name:"\u8907\u5F0F\u5200\u5EA7\uFF08\u5C0F\u5200\u5EA7\uFF09",short:"\u53EF\u8F49\u89D2\u5EA6\uFF0C\u8ECA\u9310\u5EA6\u3001\u7CBE\u7D30\u9032\u5200",desc:"\u88DD\u5728\u6A6B\u5411\u9032\u5200\u53F0\u4E0A\uFF0C\u5E95\u5EA7\u53EF\u4EE5\u8F49\u89D2\u5EA6\u3002\u8F49\u5230\u9700\u8981\u7684\u89D2\u5EA6\u5F8C\uFF0C\u7528\u5C0F\u624B\u8F2A\u8ECA\u9310\u5EA6\u6216\u505A\u7CBE\u7D30\u9032\u5200\u3002",op:"\u8F49\u89D2\u5EA6\u5F8C\u4E00\u5B9A\u8981\u628A\u5E95\u5EA7\u87BA\u5E3D\u9396\u7DCA\u3002\u884C\u7A0B\u8F03\u77ED\uFF08\u7D04 125 mm\uFF09\u3002",dx:120,dy:-55},{key:"wheelCompound",name:"\u5C0F\u624B\u8F2A\uFF08\u8907\u5F0F\u5200\u5EA7\u624B\u8F2A\uFF09",short:"\u8907\u5F0F\u5200\u5EA7\u524D\u9032\u5F8C\u9000",wheel:"compound",desc:"\u8F49\u52D5\u8B93\u8907\u5F0F\u5200\u5EA7\u6CBF\u8457\u8A2D\u5B9A\u7684\u89D2\u5EA6\u79FB\u52D5\u30021 \u683C = 0.02 mm\uFF0C1 \u5708 = 4 mm\u3002",op:"\u8ECA\u9310\u5EA6\u6642\u7528\u96D9\u624B\u8F2A\u6D41\u3001\u7B49\u901F\u8F49\u52D5\uFF0C\u8868\u9762\u624D\u6703\u6F02\u4EAE\u3002",dx:70,dy:-50},{key:"toolpost",name:"\u56DB\u65B9\u5200\u5EA7",short:"\u56FA\u5B9A\u8ECA\u5200\u3001\u8F49\u52D5\u63DB\u5200",desc:"\u56DB\u9762\u90FD\u53EF\u4EE5\u88DD\u8ECA\u5200\uFF0C\u9B06\u958B\u628A\u624B\u8F49 90\xB0 \u5C31\u80FD\u63DB\u5200\u3002\uFF082.0\uFF1A\u6309\u4E3B\u8EF8\u9762\u677F\u7684 \u{1F527} \u63DB\u5200\uFF0C4 \u500B\u5200\u4F4D\u5404\u88DD\u4E00\u628A\u5200\uFF09",op:"\u5200\u5C16\u8981\u5C0D\u6E96\u4E3B\u8EF8\u4E2D\u5FC3\u9AD8\uFF1B\u63DB\u5200\u6642\u8981\u5148\u9000\u5200\uFF0C\u9060\u96E2\u5DE5\u4EF6\u3002",dx:75,dy:-95},{key:"tool",name:"\u8ECA\u5200",short:"\u5207\u524A\u5DE5\u4EF6\u7684\u5200\u5177",desc:"\u593E\u5728\u5200\u5EA7\u4E0A\u5207\u524A\u5DE5\u4EF6\u30021 \u865F\u5200\u4F4D\u662F\u6368\u68C4\u5F0F\u5916\u5F91\u8ECA\u5200\uFF1A\u5200\u687F 25\xD725\uFF0C80\xB0 \u83F1\u5F62\u5200\u7247\uFF08C \u578B\uFF09\u7528\u87BA\u7D72\u58D3\u7DCA\uFF0C\u5200\u5203\u920D\u4E86\u63DB\u4E00\u500B\u89D2\u6216\u63DB\u5200\u7247\u30022.0 \u53E6\u6709\u5916\u5F91\u7CBE\u8ECA\u5200\u3001\u87BA\u7D0B\u5200\u3001\u5207\u69FD\u5200\u3002",op:"\u5200\u5B50\u4F38\u51FA\u5200\u5EA7\u8D8A\u77ED\u8D8A\u597D\uFF08\u7D04\u5200\u687F\u9AD8\u5EA6 1.5 \u500D\u5167\uFF09\uFF0C\u5200\u5C16\u5C0D\u6E96\u4E2D\u5FC3\u3002",dx:-90,dy:55},{key:"leadscrew",name:"\u5C0E\u87BA\u687F",short:"\u8ECA\u87BA\u7D0B\u6642\u5E36\u52D5\u5F80\u5FA9\u53F0",desc:"\u6709\u7CBE\u5BC6\u87BA\u7D0B\u7684\u9577\u687F\u3002\u8ECA\u87BA\u7D0B\u6642\u5408\u4E0A\u5C0D\u5408\u87BA\u5E3D\uFF0C\u7531\u5C0E\u87BA\u687F\u5E36\u52D5\u5F80\u5FA9\u53F0\u3002",op:"\u5E73\u5E38\u8ECA\u5916\u5F91\u4E0D\u8981\u7528\u5C0E\u87BA\u687F\uFF0C\u4EE5\u4FDD\u6301\u5B83\u7684\u7CBE\u5EA6\u3002",dx:120,dy:25},{key:"feedrod",name:"\u9032\u7D66\u687F",short:"\u81EA\u52D5\u9032\u7D66\u7684\u52D5\u529B",desc:"\u6C92\u6709\u87BA\u7D0B\u3001\u6709\u4E00\u689D\u9577\u9375\u69FD\u7684\u9577\u687F\uFF08\u53C8\u53EB\u9032\u5200\u687F\uFF09\uFF0C\u81EA\u52D5\u9032\u7D66\u6642\u7531\u5B83\u5E36\u52D5\u5F80\u5FA9\u53F0\uFF08\u7E31\u5411\uFF09\u6216\u6A6B\u5411\u9032\u5200\u53F0\uFF08\u6A6B\u5411\uFF09\u3002",op:"\u81EA\u52D5\u9032\u7D66\u63A5\u8FD1\u5C3A\u5BF8\u524D\u8981\u63D0\u65E9\u812B\u958B\uFF0C\u518D\u7528\u624B\u8F2A\u88DC\u8DB3\u3002",dx:160,dy:40},{key:"feedbox",name:"\u9032\u7D66\u7BB1",short:"\u9078\u64C7\u9032\u7D66\u91CF\u3001\u87BA\u8DDD",desc:"\u7528\u628A\u624B\u7D44\u5408\u9078\u64C7\u81EA\u52D5\u9032\u7D66\u91CF\u6216\u87BA\u7D0B\u87BA\u8DDD\u3002S480 \u7E31\u5411 0.05\uFF5E0.82 mm/rev\u3001\u6A6B\u5411 0.02\uFF5E0.4 mm/rev\uFF08\u5A01\u8D6B\u578B\u9304\uFF09\u3002",op:"\u8B8A\u63DB\u9032\u7D66\u91CF\u8981\u5728\u4F4E\u901F\u6216\u505C\u6A5F\u6642\u64CD\u4F5C\u3002",dx:-50,dy:60},{key:"feedLever",name:"\u81EA\u52D5\u9032\u7D66\u628A\u624B",short:"\u63A5\u5408\u3001\u812B\u958B\u81EA\u52D5\u9032\u7D66",desc:"\u5728\u8B77\u677F\u4E0A\uFF0C\u6273\u5230\u63A5\u5408\u4F4D\u7F6E\u5C31\u63A5\u4E0A\u81EA\u52D5\u9032\u7D66\uFF0C\u5F80\u5FA9\u53F0\u6703\u81EA\u5DF1\u79FB\u52D5\uFF08\u6273\u6CD5\u4F9D\u6A5F\u578B\u4E0D\u540C\uFF09\u3002",op:"\u63A5\u5408\u524D\u78BA\u8A8D\u65B9\u5411\u548C\u884C\u7A0B\u4E0D\u6703\u649E\u5230\u593E\u982D\uFF1B\u624B\u8981\u96A8\u6642\u80FD\u6273\u958B\u3002",dx:80,dy:70}],bn=Object.fromEntries(fs.map((i,e)=>[i.key,{...i,no:e+1}])),Yu={chuck:["chuck","jaws"],carriage:["carriage"]},Dc=["wheelCarriage","wheelCross","wheelCompound"],Zu=["chuck","tailstock","carriage","cross","compound","toolpost","headstock","estop","apron","tailWheel","levers","leadscrew","feedrod"],Ju=8,Fa=2;var Ba={hover:5943551,sel:16765286,ok:2278750,bad:15680580},Ku="lathe.quizPassed";function Uc(){try{return localStorage.getItem(Ku)==="1"}catch{return!1}}function Qu({lathe:i,camera:e,controls:t,canvas:n,setView:s}){let r=B=>document.getElementById(B),a=document.body,o={mode:"off",hover:null,sel:null,flash:null,quiz:null},l=document.createElement("div");l.id="parttip",document.body.appendChild(l);let c=document.createElement("div");c.id="labels",c.innerHTML="<svg></svg>",document.body.appendChild(c);let h=c.querySelector("svg"),d={};for(let B of fs){let W=bn[B.key].no,ie=document.createElement("button");ie.className="badge",ie.dataset.part=B.key,ie.textContent=W,ie.title=B.name,B.wheel&&ie.style.setProperty("--c",Qe[B.wheel].color),ie.addEventListener("click",()=>g(B.key)),c.appendChild(ie);let ae=document.createElementNS("http://www.w3.org/2000/svg","line"),pe=document.createElementNS("http://www.w3.org/2000/svg","circle");pe.setAttribute("r",3),h.append(ae,pe),d[B.key]={b:ie,line:ae,dot:pe}}let u=document.createElement("aside");u.id="learn",u.className="panel",u.innerHTML=`
    <div class="lp-head"><b>\u8A8D\u8B58\u8ECA\u5E8A</b><span class="sub">\u9EDE\u7DE8\u865F\u3001\u6E05\u55AE\u6216 3D \u96F6\u4EF6\u770B\u8AAA\u660E</span></div>
    <div class="lp-card"></div>
    <ol class="lp-list">${fs.map(B=>`<li data-part="${B.key}"><span class="no"${B.wheel?` style="--c:${Qe[B.wheel].color}"`:""}>${bn[B.key].no}</span>${B.name}</li>`).join("")}</ol>
    <div class="lp-quiz"></div>
    <div class="lp-btns">
      <button class="go-quiz">\u{1F3AF} \u627E\u96F6\u4EF6\u5C0F\u6E2C\u9A57</button>
      <button class="toggle-num">\u96B1\u85CF\u7DE8\u865F</button>
      <button class="close">\u96E2\u958B</button>
    </div>`,document.body.appendChild(u);let p=u.querySelector(".lp-card"),f=u.querySelector(".lp-quiz");u.querySelectorAll(".lp-list li").forEach(B=>B.addEventListener("click",()=>g(B.dataset.part))),u.querySelector(".go-quiz").addEventListener("click",()=>w()),u.querySelector(".close").addEventListener("click",()=>m("off"));let v=u.querySelector(".toggle-num");v.addEventListener("click",()=>{c.classList.toggle("hide"),v.textContent=c.classList.contains("hide")?"\u986F\u793A\u7DE8\u865F":"\u96B1\u85CF\u7DE8\u865F"});function m(B){o.mode=B,a.classList.toggle("learning",B!=="off"),a.classList.toggle("quizzing",B==="quiz"),r("btn-learn")?.classList.toggle("on",B!=="off"),B==="off"&&(o.sel=null,o.quiz=null),B==="learn"&&(o.quiz=null,_()),B!=="off"&&s("learn"),l.style.display="none",o.hover=null,I(),x(),de()}function g(B){o.mode!=="quiz"&&(o.mode==="off"&&m("learn"),o.sel=B,_(),x(),u.querySelectorAll(".lp-list li").forEach(W=>W.classList.toggle("on",W.dataset.part===B)),u.querySelector(`.lp-list li[data-part="${B}"]`)?.scrollIntoView({block:"nearest"}),de())}function _(){let B=o.sel&&bn[o.sel];if(!B){p.innerHTML='<div class="empty">\u{1F446} \u5148\u9EDE\u4E00\u500B\u96F6\u4EF6</div>';return}let W=B.wheel&&Qe[B.wheel];p.innerHTML=`
      <div class="ct"><span class="no"${W?` style="--c:${W.color}"`:""}>${B.no}</span><b>${B.name}</b></div>
      <div class="cs">${B.short}</div>
      <p>${B.desc}</p>
      ${W?`<div class="spec" style="--c:${W.color}">1 \u683C ${W.diameter?"\xD8":""}${W.perDiv} mm\u3000\uFF5C\u30001 \u5708 ${W.diameter?"\xD8":""}${W.perRev} mm\u3000\uFF5C\u3000${W.div} \u683C\uFF0F\u5708</div>`:""}
      <div class="op"><b>\u26A0 \u64CD\u4F5C\u91CD\u9EDE</b>${B.op}</div>`}function x(){let B=[];o.mode!=="quiz"&&o.hover&&o.hover!==o.sel&&o.mode!=="off"&&B.push([o.hover,Ba.hover]),o.mode==="learn"&&o.sel&&B.push([o.sel,Ba.sel]),o.flash&&B.push([o.flash.key,o.flash.color]),i.highlight(B)}function b(B){for(let W=B.length-1;W>0;W--){let ie=Math.floor(Math.random()*(W+1));[B[W],B[ie]]=[B[ie],B[W]]}return B}function w(){let B=b(Zu.slice()).slice(0,Ju-Dc.length);o.quiz={qs:b([...Dc,...B]),i:0,miss:0,msg:"",tone:"",done:null},o.sel=null,m("quiz")}function S(B){let W=o.quiz;if(!W||W.done||W.busy)return;let ie=W.qs[W.i];if(!B){W.msg="\u6C92\u6709\u9EDE\u5230\u96F6\u4EF6\uFF0C\u518D\u8A66\u4E00\u6B21",W.tone="",I(),de();return}(Yu[ie]||[ie]).includes(B)?(W.msg=`\u2714 \u7B54\u5C0D\u4E86\uFF01\u9019\u662F\u300C${bn[ie].name}\u300D`,W.tone="ok",U(B,Ba.ok),W.busy=!0,setTimeout(()=>{W.busy=!1,W.i++,W.msg="",W.tone="",W.i>=W.qs.length&&M(),I(),de()},650)):(W.miss++,W.msg=`\u2718 \u9019\u662F\u300C${bn[B].name}\u300D\uFF0C\u4E0D\u662F\u300C${bn[ie].name}\u300D\uFF0C\u518D\u627E\u627E\u770B`,W.tone="bad",U(B,Ba.bad)),I(),de()}function M(){let B=o.quiz;if(B.done=B.miss<=Fa?"pass":"fail",B.done==="pass")try{localStorage.setItem(Ku,"1")}catch{}}function U(B,W){o.flash={key:B,color:W},x(),clearTimeout(U.t),U.t=setTimeout(()=>{o.flash=null,x()},650)}function I(){let B=o.quiz;if(o.mode!=="quiz"||!B){f.innerHTML="";return}if(B.done){let ie=B.done==="pass";f.innerHTML=`
        <div class="qres ${ie?"ok":"bad"}">${ie?"\u{1F389} \u901A\u904E\uFF01":"\u{1F605} \u9084\u5DEE\u4E00\u9EDE"}</div>
        <div class="qline">\u5171 ${B.qs.length} \u984C\uFF0C\u9EDE\u932F <b>${B.miss}</b> \u6B21\uFF08${Fa} \u6B21\u4EE5\u5167\u901A\u904E\uFF09</div>
        <div class="qline">${ie?"\u4F60\u5DF2\u7D93\u8A8D\u5F97\u8ECA\u5E8A\u7684\u96F6\u4EF6\u4E86\uFF0C\u53EF\u4EE5\u9032\u5165\u7DF4\u7FD2\u6A21\u5F0F\u3002":"\u5148\u56DE\u300C\u8A8D\u8B58\u8ECA\u5E8A\u300D\u770B\u4E00\u770B\uFF0C\u518D\u6311\u6230\u4E00\u6B21\u3002"}</div>
        <div class="qbtns"><button class="again">\u518D\u6E2C\u4E00\u6B21</button><button class="back">\u56DE\u8A8D\u8B58\u8ECA\u5E8A</button></div>`,f.querySelector(".again").onclick=()=>w(),f.querySelector(".back").onclick=()=>m("learn");return}let W=bn[B.qs[B.i]];f.innerHTML=`
      <div class="qprog">\u7B2C <b>${B.i+1}</b> / ${B.qs.length} \u984C\u3000\uFF5C\u3000\u9EDE\u932F <b class="${B.miss>Fa?"red":""}">${B.miss}</b> \u6B21</div>
      <div class="qbar"><i style="width:${B.i/B.qs.length*100}%"></i></div>
      <div class="qq">\u8ACB\u5728 3D \u756B\u9762\u4E0A\u9EDE\u51FA<br><b>\u300C${W.name}\u300D</b></div>
      <div class="qmsg ${B.tone}">${B.msg||"\u53EF\u4EE5\u5148\u65CB\u8F49\u3001\u7E2E\u653E\u756B\u9762\u518D\u9EDE"}</div>
      <div class="qbtns"><button class="back">\u7D50\u675F\u6E2C\u9A57</button></div>`,f.querySelector(".back").onclick=()=>m("learn")}let R=new oe,F=null,k=null,j=(B,W)=>{let ie=n.getBoundingClientRect();return R.set((B-ie.left)/ie.width*2-1,-(W-ie.top)/ie.height*2+1),R};n.addEventListener("pointerdown",B=>{F={x:B.clientX,y:B.clientY,t:performance.now()},l.style.display="none"}),n.addEventListener("pointerup",B=>{if(!F)return;let W=Math.hypot(B.clientX-F.x,B.clientY-F.y),ie=performance.now()-F.t;if(F=null,W>6||ie>600)return;let ae=i.pick(j(B.clientX,B.clientY),e);o.mode==="quiz"?S(ae):o.mode==="learn"&&ae&&g(ae)}),n.addEventListener("pointermove",B=>{B.pointerType==="mouse"&&!B.buttons&&(k={x:B.clientX,y:B.clientY})}),n.addEventListener("pointerleave",()=>{k=null,X(null)});function X(B,W,ie){if(o.mode==="quiz"&&(B=null),B!==o.hover&&(o.hover=B,x(),de()),!B){l.style.display="none";return}let ae=bn[B];l.innerHTML=`<b>${ae.no}. ${ae.name}</b><span>${ae.short}</span>`,l.style.display="block";let pe=l.offsetWidth;l.style.left=Math.min(W+16,innerWidth-pe-6)+"px",l.style.top=ie+18+"px"}let K=new D,C={};function Q(B){i.partBox(B).getCenter(K);let ie=bn[B].off;if(ie&&K.add(new D(...ie)),K.project(e),K.z>1)return null;let ae=n.getBoundingClientRect();return{x:(K.x+1)/2*ae.width+ae.left,y:(1-K.y)/2*ae.height+ae.top}}function te(){if(k&&(X(i.pick(j(k.x,k.y),e),k.x,k.y),k=null),!(o.mode!=="learn"||c.classList.contains("hide")))for(let B of fs){let W=C[B.key]=Q(B.key),{b:ie,line:ae,dot:pe}=d[B.key];if(!W){ie.style.display="none";continue}ie.style.display="";let le=W.x+B.dx,P=W.y+B.dy;ie.style.transform=`translate(${le-12}px, ${P-12}px)`,ie.classList.toggle("on",o.sel===B.key),ae.classList.toggle("on",o.sel===B.key),pe.classList.toggle("on",o.sel===B.key),ae.setAttribute("x1",W.x),ae.setAttribute("y1",W.y),ae.setAttribute("x2",le),ae.setAttribute("y2",P),pe.setAttribute("cx",W.x),pe.setAttribute("cy",W.y)}}function de(){let B=a.dataset;B.learn=o.mode,B.hoverPart=o.hover||"",B.selPart=o.sel||"";let W=o.quiz;B.quizI=W?W.i:"",B.quizN=W?W.qs.length:"",B.quizQ=W&&!W.done?W.qs[W.i]:"",B.quizMiss=W?W.miss:"",B.quizDone=W?.done||"",B.quizMsg=W?.msg||"",B.quizPassed=Uc()?1:0}return document.addEventListener("test:anchors",()=>{t.update(),e.updateMatrixWorld();let B=n.getBoundingClientRect(),W={},ie=(r("topbar")?.getBoundingClientRect().bottom||0)+4,ae=[...document.querySelectorAll("#learn, .dock .wheelpanel, .wheelpanel.float.open, #wheelbar, #labels .badge")].filter(le=>le.offsetParent!==null||getComputedStyle(le).position==="fixed"&&getComputedStyle(le).display!=="none").map(le=>le.getBoundingClientRect()),pe=(le,P)=>P>ie&&P<B.bottom-2&&le>B.left+2&&le<B.right-2&&!ae.some(L=>le>=L.left&&le<=L.right&&P>=L.top&&P<=L.bottom);for(let le of fs){let P=i.partBox(le.key),L=1/0,H=-1/0,E=1/0,A=-1/0;for(let $=0;$<8;$++){K.set($&1?P.max.x:P.min.x,$&2?P.max.y:P.min.y,$&4?P.max.z:P.min.z).project(e);let ee=(K.x+1)/2*B.width+B.left,re=(1-K.y)/2*B.height+B.top;L=Math.min(L,ee),H=Math.max(H,ee),E=Math.min(E,re),A=Math.max(A,re)}let N=24,T=[];for(let $=0;$<=N;$++)for(let ee=0;ee<=N;ee++)T.push([Math.round(L+(H-L)*$/N),Math.round(E+(A-E)*ee/N)]);let O=(L+H)/2,V=(E+A)/2;T.sort(($,ee)=>Math.hypot($[0]-O,$[1]-V)-Math.hypot(ee[0]-O,ee[1]-V));let se=($,ee)=>pe($,ee)&&i.pick(j($,ee),e)===le.key,G=T.find(([$,ee])=>se($,ee)&&se($-4,ee)&&se($+4,ee)&&se($,ee-4)&&se($,ee+4))||T.find(([$,ee])=>se($,ee));G&&(W[le.key]=G)}a.dataset.anchors=JSON.stringify(W)}),m("off"),{frame:te,setMode:m,select:g,startQuiz:w,get mode(){return o.mode}}}var za=class{constructor(){this.on=!0,this.ctx=null,this.cutLevel=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.on?.6:0,this.master.connect(t.destination),this.hum=t.createOscillator(),this.hum.type="sawtooth",this.hum.frequency.value=50,this.humF=t.createBiquadFilter(),this.humF.type="lowpass",this.humF.frequency.value=400,this.humG=t.createGain(),this.humG.gain.value=0,this.hum.connect(this.humF).connect(this.humG).connect(this.master),this.hum.start();let n=t.createBuffer(1,t.sampleRate,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=t.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.cutF=t.createBiquadFilter(),this.cutF.type="bandpass",this.cutF.frequency.value=2400,this.cutF.Q.value=1.4,this.cutG=t.createGain(),this.cutG.gain.value=0,this.noise.connect(this.cutF).connect(this.cutG).connect(this.master),this.noise.start()}setOn(e){this.on=e,this.master&&(this.master.gain.value=e?.6:0)}frame(e,t,n){if(!this.ctx)return;let s=this.ctx.currentTime;this.humG.gain.setTargetAtTime(e?.05+Math.min(e,2e3)/2e3*.05:0,s,.15),this.hum.frequency.setTargetAtTime(35+e/14,s,.2),this.cutLevel=t?Math.min(1,this.cutLevel+n*12):Math.max(0,this.cutLevel-n*6),this.cutG.gain.setTargetAtTime(this.cutLevel*.22,s,.03),this.cutF.frequency.setTargetAtTime(1500+Math.min(e,2e3)*1.2,s,.1)}alarm(){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime;for(let s=0;s<3;s++){let r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="square",r.frequency.value=880,a.gain.setValueAtTime(1e-4,e+s*.28),a.gain.exponentialRampToValueAtTime(.25,e+s*.28+.02),a.gain.exponentialRampToValueAtTime(1e-4,e+s*.28+.2),r.connect(a).connect(this.master),r.start(e+s*.28),r.stop(e+s*.28+.22)}let t=this.ctx.createBufferSource();t.buffer=this.noise.buffer;let n=this.ctx.createGain();n.gain.setValueAtTime(.5,e),n.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(n).connect(this.master),t.start(e),t.stop(e+.4)}};var ir=[{key:"low",name:"\u4F4E\u78B3\u92FC",note:"S15C\u3001SS400 \u7B49",v:{hss:[25,30],carbide:[100,150]}},{key:"mid",name:"\u4E2D\u78B3\u92FC",note:"S45C \u7B49",v:{hss:[20,25],carbide:[80,120]}},{key:"cast",name:"\u9444\u9435",note:"FC200 \u7B49",v:{hss:[15,20],carbide:[60,90]}},{key:"brass",name:"\u9EC3\u9285",note:"C3604 \u7B49",v:{hss:[50,60],carbide:[150,200]}},{key:"al",name:"\u92C1",note:"6061 \u7B49",v:{hss:[80,100],carbide:[250,350]}}],sr=[{key:"hss",name:"\u9AD8\u901F\u92FC"},{key:"carbide",name:"\u78B3\u5316\u7269\uFF08\u6368\u68C4\u5F0F\u5200\u7247\uFF09"}],ed=[{key:"rough",name:"\u7C97\u8ECA"},{key:"fine",name:"\u7CBE\u8ECA"}],Fn=i=>ir.find(e=>e.key===i)||ir[0];function Nc(i,e="carbide",t="rough"){let n=Fn(i);return(n.v[e]||n.v.carbide)[t==="fine"?1:0]}function ri(i,e,t,n){let s=Nc(i,e,t),r=1e3*s/(Math.PI*n),a=0;for(let c=0;c<Xt.length;c++)Xt[c]<=r+1e-9&&(a=c);let o=Xt[a],l=Math.PI*n*o/1e3;return{V:s,N:r,idx:a,rpm:o,Vact:l,low:Xt[0]>r}}var Ha=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild};function td({machine:i,work:e,sound:t,lathe:n}){let s=M=>document.getElementById(M),r={crashes:0,msgT:0},a={mat:"low",tool:"carbide",fin:"rough",auto:!0,chuck:"3"},o={};e.mat=e.mat||a.mat;let l=Ha(`
    <section id="spindle" class="panel">
      <div class="sp-row">
        <button class="sp-btn sp-fwd" title="\u4E3B\u8EF8\u6B63\u8F49\uFF08\u5207\u524A\u7528\uFF09">\u25B6 \u6B63\u8F49</button>
        <button class="sp-btn sp-rev" title="\u4E3B\u8EF8\u53CD\u8F49">\u25C0 \u53CD\u8F49</button>
        <button class="sp-btn sp-stop" title="\u4E3B\u8EF8\u505C\u6B62">\u25A0 \u505C\u6B62</button>
        <div class="sp-speed" title="\u8F49\u901F\uFF08\u4E3B\u8EF8\u505C\u6B62\u6642\u624D\u80FD\u63DB\u6A94\uFF09">
          <button data-s="-1">\u2212</button>
          <div class="sp-rpm"><b>0</b><span> rpm</span><small>\u7B2C 1 \u6BB5</small></div>
          <button data-s="1">\uFF0B</button>
        </div>
        <div class="sp-info"><div class="sp-state">\u505C\u6B62</div><div class="sp-v">V <b>0</b> m/min</div></div>
        <button class="estop" title="\u7DCA\u6025\u505C\u6B62">\u7DCA\u6025<br>\u505C\u6B62</button>
      </div>
      <div class="sp-row2">
        <button class="sp-work" title="\u63DB\u5DE5\u4EF6\uFF08\u6750\u6599\u3001\u76F4\u5F91\u3001\u4F38\u51FA\u9577\u5EA6\uFF09">\u{1F9F1} \u5DE5\u4EF6</button>
        <button class="sp-tip" title="\u4F9D\u6750\u6599\u548C\u76EE\u524D\u6700\u5927\u76F4\u5F91\u67E5\u5207\u524A\u901F\u5EA6\u8868\uFF0C\u6309\u4E00\u4E0B\u5207\u5230\u5EFA\u8B70\u8F49\u901F\uFF08\u4E3B\u8EF8\u505C\u6B62\u6642\uFF09">\u{1F4A1} \u5EFA\u8B70 <b>0</b> rpm</button>
        <span class="sp-msg"></span>
      </div>
    </section>`);document.body.appendChild(l);let c=M=>l.querySelector(M),h=(M,U="warn")=>{let I=c(".sp-msg");I.textContent=M,I.className="sp-msg "+U,clearTimeout(r.msgT),r.msgT=setTimeout(()=>{I.textContent=""},2600)};c(".sp-fwd").onclick=()=>d(1),c(".sp-rev").onclick=()=>d(-1),c(".sp-stop").onclick=()=>{i.spindleStop()},c(".estop").onclick=()=>{i.spindleStop(),h("\u7DCA\u6025\u505C\u6B62\uFF1A\u4E3B\u8EF8\u5DF2\u505C\u6B62","bad")},l.querySelectorAll(".sp-speed button").forEach(M=>M.onclick=()=>{t.init();let U=i.setSpeed(i.spindle.idx+ +M.dataset.s);U&&h(U,"bad")});function d(M){if(t.init(),document.body.classList.contains("measuring")){h("\u91CF\u6E2C\u4E2D\u4E0D\u80FD\u958B\u4E3B\u8EF8\uFF0C\u8ACB\u5148\u6536\u8D77\u5361\u5C3A","bad");return}if(i.spindle.on&&i.spindle.dir!==M){h("\u6B63\u53CD\u8F49\u5207\u63DB\u524D\u8981\u5148\u505C\u8ECA","bad");return}let U=i.spindleStart(M);U?h(U,"bad"):M<0&&h("\u53CD\u8F49\uFF1A\u9019\u628A\u8ECA\u5200\u4E0D\u80FD\u5207\u524A\uFF0C\u53EA\u80FD\u9000\u5200","warn")}function u(){let M=i.spindle,U=Xt[M.idx];c(".sp-rpm b").textContent=U,c(".sp-rpm small").textContent=`\u7B2C ${M.idx+1} / 12 \u6BB5`;let I=c(".sp-state");I.textContent=M.on?M.dir>0?"\u6B63\u8F49\u4E2D":"\u53CD\u8F49\u4E2D":"\u505C\u6B62",I.className="sp-state "+(M.on?M.dir>0?"fwd":"rev":""),c(".sp-fwd").classList.toggle("on",M.on&&M.dir>0),c(".sp-rev").classList.toggle("on",M.on&&M.dir<0),l.querySelectorAll(".sp-speed button").forEach(Q=>Q.disabled=M.on);let R=i.tip(),F=e.diameterAt(R.x)||e.maxDia(),k=Math.PI*F*U/1e3;c(".sp-v b").textContent=M.on?Math.round(k):0;let j=Nc(e.mat,a.tool,a.fin);c(".sp-v").classList.toggle("over",M.on&&k>j*1.2),c(".sp-v").title=`\u5EFA\u8B70 V \u2264 ${j} m/min\uFF08${Fn(e.mat).name}\uFF09`,c(".sp-work").textContent=`\u{1F9F1} ${Fn(e.mat).name} \xD8${ot(e.dia0,0)} \xD7 \u4F38\u51FA ${ot(e.stick,0)}`;let X=ri(e.mat,a.tool,a.fin,e.maxDia()),K=c(".sp-tip");K.querySelector("b").textContent=X.rpm,K.classList.toggle("match",M.idx===X.idx),K.title=`${Fn(e.mat).name}\u30FB${sr.find(Q=>Q.key===a.tool).name}\u30FB${a.fin==="fine"?"\u7CBE\u8ECA":"\u7C97\u8ECA"}\uFF1AV = ${X.V} m/min\uFF0C\xD8${ot(e.maxDia(),1)} \u2192 N = ${Math.round(X.N)} rpm \u2192 \u7B2C ${X.idx+1} \u6BB5 ${X.rpm} rpm`+(M.idx===X.idx?"\uFF08\u76EE\u524D\u5C31\u662F\u5EFA\u8B70\u8F49\u901F\uFF09":`
\u6309\u4E00\u4E0B\u5207\u5230\u5EFA\u8B70\u8F49\u901F\uFF08\u4E3B\u8EF8\u505C\u6B62\u6642\uFF09`);let C=document.body.dataset;C.csMat=e.mat,C.csTool=a.tool,C.csFin=a.fin,C.csRpm=X.rpm,C.csIdx=X.idx,s("btn-backlash").textContent=`\u80CC\u9699\uFF1A${i.backlashOn?"\u958B":"\u95DC"}`,s("btn-backlash").classList.toggle("on",i.backlashOn)}let p=Ha(`
    <div id="workdlg" class="modal">
      <div class="panel box">
        <h3>\u{1F9F1} \u63DB\u5DE5\u4EF6\uFF08\u5713\u68D2\uFF09</h3>
        <div class="presets">
          <button data-p="40,100,40">\xD840 \xD7 \u4F38\u51FA 100</button>
          <button data-p="50,80,40">\xD850 \xD7 \u4F38\u51FA 80</button>
          <button data-p="30,60,30">\xD830 \xD7 \u4F38\u51FA 60</button>
          <button data-p="60,120,45">\xD860 \xD7 \u4F38\u51FA 120</button>
        </div>
        <label>\u76F4\u5F91 \xD8<input name="dia" type="number" min="10" max="150" step="1"> mm <small>10\uFF5E150</small></label>
        <label>\u4F38\u51FA\u593E\u722A<input name="stick" type="number" min="10" max="300" step="1"> mm <small>10\uFF5E300</small></label>
        <label>\u593E\u6301\u9577\u5EA6<input name="grip" type="number" min="15" max="60" step="1"> mm <small>15\uFF5E60</small></label>
        <div class="hint">\u4F38\u51FA\u592A\u9577\uFF08\u8D85\u904E\u76F4\u5F91 3 \u500D\uFF09\u5BE6\u969B\u4E0A\u8981\u7528\u5C3E\u5EA7\u9802\u5FC3\u9802\u4F4F</div>
        <div class="cs-row cs-chuck"><span>\u593E\u982D</span><div class="cs-seg" data-g="chuck"><button data-v="3" title="\u4E09\u722A\u4E00\u8D77\u52D5\uFF0C\u81EA\u52D5\u5C0D\u4E2D\u5FC3">\u4E09\u722A\uFF08\u81EA\u52D5\u5C0D\u5FC3\uFF09</button><button data-v="4" title="\u56DB\u722A\u5404\u81EA\u8ABF\u6574\uFF0C\u593E\u597D\u8981\u7528\u6307\u793A\u9336\u6821\u6B63">\u56DB\u722A\uFF08\u8981\u6821\u6B63\uFF09</button></div></div>
        <div class="cs">
          <div class="cs-row"><span>\u6750\u6599</span><div class="cs-seg" data-g="mat">${ir.map(M=>`<button data-v="${M.key}" title="${M.note}">${M.name}</button>`).join("")}</div></div>
          <div class="cs-row"><span>\u5200\u5177</span><div class="cs-seg" data-g="tool">${sr.map(M=>`<button data-v="${M.key}">${M.key==="hss"?"\u9AD8\u901F\u92FC":"\u78B3\u5316\u7269"}</button>`).join("")}</div></div>
          <div class="cs-row"><span>\u8ECA\u524A</span><div class="cs-seg" data-g="fin">${ed.map(M=>`<button data-v="${M.key}">${M.name}</button>`).join("")}</div></div>
          <div class="cs-sug"></div>
          <label class="sw cs-auto"><input type="checkbox" name="auto"> \u63DB\u6599\u5F8C\u4E3B\u8EF8\u81EA\u52D5\u5207\u5230\u5EFA\u8B70\u8F49\u901F</label>
          <details class="cs-tbl"><summary>\u{1F4CB} \u5207\u524A\u901F\u5EA6\u8868\uFF08m/min\uFF09</summary>
            <table><tr><th>\u6750\u6599</th><th>\u9AD8\u901F\u92FC<br>\u7C97\u8ECA</th><th>\u9AD8\u901F\u92FC<br>\u7CBE\u8ECA</th><th>\u78B3\u5316\u7269<br>\u7C97\u8ECA</th><th>\u78B3\u5316\u7269<br>\u7CBE\u8ECA</th></tr>
            ${ir.map(M=>`<tr data-m="${M.key}"><th>${M.name}</th>${["hss","carbide"].map(U=>M.v[U].map((I,R)=>`<td data-c="${U}-${R?"fine":"rough"}">${I}</td>`).join("")).join("")}</tr>`).join("")}
            </table><div class="hint">N = 1000 \xD7 V \xF7 (\u03C0 \xD7 D)\uFF0C\u8F49\u901F\u9078\u300C\u4E0D\u8D85\u904E\u8A08\u7B97\u503C\u3001\u6700\u63A5\u8FD1\u300D\u7684\u90A3\u4E00\u6BB5\uFF0C\u6BD4\u5EFA\u8B70\u503C\u4F4E\u4E00\u9EDE\u6BD4\u8F03\u5B89\u5168\u3002</div>
          </details>
        </div>
        <div class="err"></div>
        <div class="btns"><button class="ok">\u63DB\u6599</button><button class="cancel">\u53D6\u6D88</button></div>
      </div>
    </div>`);document.body.appendChild(p);let f=M=>p.querySelector(`input[name=${M}]`);c(".sp-work").onclick=()=>{if(i.spindle.on){h("\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5DE5\u4EF6\uFF0C\u8ACB\u5148\u505C\u8ECA","bad");return}f("dia").value=e.dia0,f("stick").value=e.stick,f("grip").value=e.grip,a.mat=e.mat,a.chuck=e.chuck||"3",f("auto").checked=a.auto,v(),p.querySelector(".err").textContent="",p.classList.add("open")},p.querySelectorAll(".presets button").forEach(M=>M.onclick=()=>{let[U,I,R]=M.dataset.p.split(",");f("dia").value=U,f("stick").value=I,f("grip").value=R,v()}),p.querySelectorAll(".cs-seg button").forEach(M=>M.onclick=()=>{a[M.parentElement.dataset.g]=M.dataset.v,v()}),f("dia").addEventListener("input",v),f("auto").addEventListener("change",()=>{a.auto=f("auto").checked});function v(){p.querySelectorAll(".cs-seg").forEach(R=>R.querySelectorAll("button").forEach(F=>F.classList.toggle("on",a[R.dataset.g]===F.dataset.v))),p.querySelectorAll(".cs-tbl td").forEach(R=>R.classList.toggle("on",R.parentElement.dataset.m===a.mat&&R.dataset.c===`${a.tool}-${a.fin}`));let M=+f("dia").value,U=p.querySelector(".cs-sug");if(!(M>=10&&M<=150)){U.innerHTML='<span class="bad">\u5148\u8F38\u5165\u76F4\u5F91 10\uFF5E150 mm\uFF0C\u624D\u7B97\u5F97\u51FA\u8F49\u901F</span>';return}let I=ri(a.mat,a.tool,a.fin,M);U.innerHTML=`
      <div>\u5EFA\u8B70\u5207\u524A\u901F\u5EA6 <b class="v">V = ${I.V}</b> m/min</div>
      <div class="f">N = 1000 \xD7 ${I.V} \xF7 (\u03C0 \xD7 ${ot(M,0)}) = <b>${Math.round(I.N)}</b> rpm</div>
      <div class="big">\u5EFA\u8B70\u8F49\u901F <b>${I.rpm}</b> rpm <small>\u7B2C ${I.idx+1} \u6BB5</small></div>
      <div class="f">\u5BE6\u969B V = \u03C0 \xD7 ${ot(M,0)} \xD7 ${I.rpm} \xF7 1000 = ${ot(I.Vact,1)} m/min${I.low?"\uFF08\u6700\u4F4E\u6BB5\u4ECD\u504F\u5FEB\uFF0C\u9032\u5200\u8981\u653E\u6162\uFF09":"\uFF08\u4E0D\u8D85\u904E\u5EFA\u8B70\u503C\uFF0C\u6BD4\u8F03\u5B89\u5168\uFF09"}</div>`}p.querySelector(".cancel").onclick=()=>p.classList.remove("open"),p.querySelector(".ok").onclick=()=>{let M=m(+f("dia").value,+f("stick").value,+f("grip").value,a.mat,a.chuck);if(M){p.querySelector(".err").textContent=M;return}if(p.classList.remove("open"),a.auto){let U=ri(a.mat,a.tool,a.fin,e.dia0);i.setSpeed(U.idx),h(`${Fn(a.mat).name} \xD8${ot(e.dia0,0)}\uFF1A\u4E3B\u8EF8\u5207\u5230\u5EFA\u8B70\u8F49\u901F ${U.rpm} rpm`,"ok")}u()};function m(M,U,I,R,F,k={}){if(!(M>=10&&M<=150))return"\u76F4\u5F91\u8981\u5728 10\uFF5E150 mm \u4E4B\u9593\uFF0810 \u540B\u4E09\u722A\u593E\u982D\uFF1B\u5361\u5C3A\u91CF\u7A0B 150\uFF09";if(!(U>=10&&U<=300))return"\u4F38\u51FA\u9577\u5EA6\u8981\u5728 10\uFF5E300 mm \u4E4B\u9593";if(!(I>=15&&I<=60))return"\u593E\u6301\u9577\u5EA6\u8981\u5728 15\uFF5E60 mm \u4E4B\u9593";if(i.spindle.on)return"\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5DE5\u4EF6";let j=[e.dia0,e.stick,e.grip,e.r,e.n];return e.reset(M,U,I),i.guard?.(i,{key:"work",noCut:!0})?([e.dia0,e.stick,e.grip,e.r,e.n]=j,e.version++,"\u5200\u5B50\u6703\u78B0\u5230\u65B0\u5DE5\u4EF6\u6216\u593E\u982D\uFF0C\u8ACB\u5148\u628A\u5200\u9000\u958B\uFF08\u4E2D\u624B\u8F2A\u9000\u5200\u3001\u5927\u624B\u8F2A\u5F80\u5C3E\u5EA7\uFF09"):(R&&(e.mat=R),n?.clearChips(),o.onWork?.(F||e.chuck||"3",k),i.emit({type:"work"}),null)}let g=Ha(`
    <div id="settings" class="panel">
      <h3>\u2699 \u80CC\u9699\u8A2D\u5B9A</h3>
      <label class="sw"><input type="checkbox" name="on"> \u6A21\u64EC\u80CC\u9699\uFF08\u63DB\u65B9\u5411\u6642\u523B\u5EA6\u5148\u7A7A\u8F49\uFF09</label>
      <table>
        ${["carriage","cross","compound"].map(M=>`<tr style="--c:${Qe[M].color}">
          <th><span class="dot"></span>${Qe[M].name}</th>
          <td><input type="number" name="${M}" min="0" max="20" step="1"> \u683C</td>
          <td class="mm" data-k="${M}"></td></tr>`).join("")}
      </table>
      <label class="sw"><input type="checkbox" name="sound"> \u8072\u97F3</label>
      <div class="hint">\u80CC\u9699 = \u63DB\u65B9\u5411\u6642\uFF0C\u624B\u8F2A\u8981\u5148\u7A7A\u8F49\u7684\u683C\u6578\u3002\u5BE6\u969B\u8ECA\u5E8A\u7D04 2\uFF5E5 \u683C\uFF0C\u8D8A\u820A\u8D8A\u5927\u3002</div>
      <div class="btns"><button class="close">\u95DC\u9589</button></div>
    </div>`);document.body.appendChild(g);let _=M=>g.querySelector(`input[name=${M}]`);function x(){_("on").checked=i.backlashOn,_("sound").checked=t.on;for(let M of["carriage","cross","compound"]){_(M).value=i.backlash[M];let U=Qe[M],I=i.backlash[M]*U.perDiv;g.querySelector(`.mm[data-k=${M}]`).textContent=U.diameter?`= \xD8${ot(I,2)} mm`:`= ${ot(I,2)} mm`}}function b(){let M={};for(let U of["carriage","cross","compound"])M[U]=Math.max(0,Math.min(20,Math.round(+_(U).value||0)));i.setBacklash(_("on").checked,M),t.setOn(_("sound").checked),x()}g.querySelectorAll("input").forEach(M=>M.addEventListener("change",b)),g.querySelector(".close").onclick=()=>g.classList.remove("open"),s("btn-set").onclick=()=>{x(),g.classList.toggle("open")},s("btn-backlash").onclick=()=>{i.setBacklash(!i.backlashOn),x()};let w=Ha(`
    <div id="alarm" class="modal">
      <div class="panel box">
        <div class="al-icon">\u26A0</div>
        <h2>\u649E\u5200\uFF01\u4E3B\u8EF8\u5DF2\u7DCA\u6025\u505C\u6B62</h2>
        <div class="al-msg"></div>
        <div class="al-tip"></div>
        <div class="btns"><button class="ok">\u6211\u77E5\u9053\u4E86\uFF08\u5FA9\u6B78\uFF09</button></div>
      </div>
    </div>`);document.body.appendChild(w);let S={chuck:"\u5200\u5177\u592A\u9760\u8FD1\u593E\u982D\u3002\u8ECA\u524A\u6642\u5200\u5C16\u8981\u548C\u593E\u722A\u4FDD\u6301\u8DDD\u96E2\uFF0C\u63A5\u8FD1\u593E\u982D\u6642\u6539\u6210\u4E00\u683C\u4E00\u683C\u8F49\u5927\u624B\u8F2A\u3002",tail:"\u5F80\u5FA9\u53F0\u5F80\u5C3E\u5EA7\u8D70\u592A\u9060\uFF0C\u649E\u5230\u5C3E\u5EA7\u3002",nospin:"\u8981\u5148\u6309\u300C\u25B6 \u6B63\u8F49\u300D\u8B93\u4E3B\u8EF8\u8F49\u8D77\u4F86\uFF0C\u5200\u5B50\u624D\u80FD\u78B0\u5DE5\u4EF6\u3002",reverse:"\u5916\u5F91\u8ECA\u5200\u8981\u7528\u6B63\u8F49\u5207\u524A\u3002\u53CD\u8F49\u53EA\u80FD\u7528\u5728\u7279\u6B8A\u5200\u5177\u3002",deep:"\u6BCF\u4E00\u5200\u4E0D\u8981\u5403\u592A\u6DF1\uFF1A\u5148\u628A\u5200\u5C16\u8F15\u78B0\u5DE5\u4EF6\u5916\u5F91\uFF0C\u518D\u7528\u4E2D\u624B\u8F2A\u4E00\u9EDE\u4E00\u9EDE\u9032\u5200\u3002",side:"\u5207\u69FD\u5200\u53EA\u80FD\u7528\u4E2D\u624B\u8F2A\u76F4\u76F4\u9032\u5200\u3001\u9000\u5200\u3002\u8981\u8ECA\u5BEC\u4E00\u9EDE\u7684\u69FD\uFF1A\u5148\u9000\u5200\uFF0C\u5927\u624B\u8F2A\u79FB\u52D5\u4E0D\u8D85\u904E\u5200\u5BEC\uFF0C\u518D\u91CD\u65B0\u9032\u5200\u3002"};return c(".sp-tip").onclick=()=>{t.init();let M=ri(e.mat,a.tool,a.fin,e.maxDia());if(i.spindle.idx===M.idx){h(`\u76EE\u524D\u5C31\u662F\u5EFA\u8B70\u8F49\u901F ${M.rpm} rpm`,"ok");return}let U=i.setSpeed(M.idx);U?h(U,"bad"):h(`\u5DF2\u5207\u5230\u5EFA\u8B70\u8F49\u901F ${M.rpm} rpm\uFF08V = ${ot(M.Vact,0)} m/min\uFF09`,"ok")},w.querySelector(".ok").onclick=()=>{i.resetAlarm()},i.on(M=>{M.type==="alarm"&&(M.crash?(r.crashes++,w.querySelector(".al-msg").textContent=M.crash.msg,w.querySelector(".al-tip").textContent=S[M.crash.kind]||"",w.classList.add("open"),t.alarm()):w.classList.remove("open")),M.type==="angle"&&M.refused&&h(M.refused,"bad"),u()}),u(),{draw:u,msg:h,changeWork:m,cs:a,hooks:o,recommend:()=>ri(e.mat,a.tool,a.fin,e.maxDia()),get crashes(){return r.crashes}}}var it={range:150,vDiv:50,vPitch:.98,least:.02,jawW:8};function Va(i){let e=0,t=1/0;for(let n=0;n<=it.vDiv;n++){let s=i+n*it.vPitch,r=Math.abs(s-Math.round(s));r<t-1e-12&&(t=r,e=n)}return e===it.vDiv?0:e}function Ga(i){let e=Math.floor(i+1e-9),t=Va(i),n=e;t===0&&i-e>.5&&(n=e+1);let s=n+t*it.least;return{main:n,line:t,frac:+(t*it.least).toFixed(2),value:+s.toFixed(2),text:`\u4E3B\u5C3A\u8B80\u526F\u5C3A 0 \u523B\u5EA6\u5DE6\u908A\uFF1A${n} mm\uFF1B\u526F\u5C3A\u7B2C ${t} \u683C\u5C0D\u9F4A \u2192 ${t} \xD7 0.02 = ${(t*it.least).toFixed(2)} mm\uFF1B\u5408\u8A08 ${s.toFixed(2)} mm`}}var gs={least:.01,div:100,perRev:1};function vs(i){let e=Math.round(i/gs.least+1e-9)*gs.least,t=Math.floor(e+1e-9),n=Math.round((e-t)/gs.least),s=t+n*gs.least;return{main:t,needle:n,frac:+(n*gs.least).toFixed(2),value:+s.toFixed(2),text:`\u4E3B\u5C3A\u770B\u6ED1\u6846\u908A\u7DE3\u5DE6\u908A\uFF1A${t} mm\uFF1B\u9336\u91DD\u6307\u7B2C ${n} \u683C \u2192 ${n} \xD7 0.01 = ${(n*gs.least).toFixed(2)} mm\uFF1B\u5408\u8A08 ${s.toFixed(2)} mm`}}var _s={vernier:{key:"vernier",name:"\u6E38\u6A19\u5361\u5C3A",short:"\u6E38\u6A19",least:.02,sub:"\u6700\u5C0F\u8B80\u6578 0.02 mm\uFF5C\u91CF\u7A0B 0\uFF5E150 mm"},dial:{key:"dial",name:"\u9644\u9336\u5361\u5C3A",short:"\u9644\u9336",least:.01,sub:"\u6700\u5C0F\u8B80\u6578 0.01 mm\uFF08\u9336\u4E00\u5708 1 mm\uFF09\uFF5C\u91CF\u7A0B 0\uFF5E150 mm"}};function nd(i,e){return i==="dial"?vs(e).value:Ga(e).value}function id(i,e){let t=it.jawW/2;return i.maxDia(Math.max(.01,e-t),e+t)}function Oc(i,e){let t=i.endX(),n=i.idx(t),s=i.idx(0);if(e<=0)return{err:"\u6DF1\u5EA6\u687F\u8981\u5728\u5DE5\u4EF6\u4E2D\u5FC3\u7DDA\u4EE5\u4E0A"};if(i.r[n]>=e)return{err:"\u6DF1\u5EA6\u687F\u78B0\u5230\u7AEF\u9762\u4E86\uFF0C\u8ACB\u628A\u6DF1\u5EA6\u687F\u79FB\u9AD8\u4E00\u9EDE\uFF08\u5728\u80A9\u90E8\u7684\u9AD8\u5EA6\uFF09"};for(let r=n-1;r>s;r--)if(i.r[r]>=e)return{len:+(t-i.x(r)).toFixed(6),at:i.x(r),what:"\u80A9\u90E8"};return e<i.dia0/2+70?{len:+t.toFixed(6),at:0,what:"\u593E\u722A\u9762"}:{err:"\u6DF1\u5EA6\u687F\u9AD8\u904E\u593E\u722A\u4E86\uFF0C\u91CF\u4E0D\u5230\u6771\u897F"}}var bt={bg:"#e9ecef",beam:"#75797e",beamHi:"#8a8f94",slider:"#64686d",sliderHi:"#777b80",edge:"#45494e",ink:"#141414",part:"#f59e0b",partEdge:"#b45309",label:"#334155",screw:"#2b2b2b"};function sd(i,e,t,n,s="vernier",r="od"){n=Math.max(0,Math.min(it.range,n));let a=236,o=(e-8)/a,l=4+24*o,c=I=>l+I*o,h=t/104,d=36*h,u=56*h,p=186,f=r==="od";i.clearRect(0,0,e,t),i.fillStyle=bt.bg,i.fillRect(0,0,e,t);let v=(I,R,F,k)=>{let j=i.createLinearGradient(0,I,0,R);return j.addColorStop(0,F),j.addColorStop(1,k),j},m=(I,R,F)=>{i.beginPath(),I.forEach(([k,j],X)=>X?i.lineTo(k,j):i.moveTo(k,j)),i.closePath(),i.fillStyle=F?bt.part:R,i.fill(),i.lineWidth=F?1.6:.8,i.strokeStyle=F?bt.partEdge:bt.edge,i.stroke()},g=(d+u)/2-1.4*h,_=g+2.8*h,x=Math.min(n,a);m([[c(p),g],[c(p+x),g],[c(p+x)-3*h,_],[c(p),_]],"#8d9196",!f),m([[c(-20),d+2*h],[c(-18),d],[c(p),d],[c(p),u],[c(-18),u],[c(-20),u-2*h]],v(d,u,bt.beamHi,bt.beam)),m([[c(-10),u],[c(0),u],[c(0),u+44*h],[c(-1.2),u+46*h],[c(-3),u+46*h],[c(-16),u]],v(u,u+46*h,bt.beamHi,bt.beam),f),m([[c(-9),d],[c(-9),d-4*h],[c(-2),d-8*h],[c(-2),d-26*h],[c(0),d-26*h],[c(0),d]],bt.beam),i.fillStyle=bt.ink,i.font=`bold ${Math.round(Math.max(8,8.5*h))}px Consolas, monospace`,i.textAlign="center",i.textBaseline="top";for(let I=0;I<=160;I++){if(o<1.8&&I%5)continue;let R=(I%10===0?6:I%5===0?4.5:3)*h;i.fillRect(c(I)-.4,d+1,.8,R),I%10===0&&I<=150&&i.fillText(String(I/10),c(I),d+7*h)}if(i.font=`bold ${Math.round(Math.max(8,8*h))}px Consolas, monospace`,i.fillText(s==="dial"?"0.01mm":"0.02mm",c(-12),d+9*h),s==="dial"){i.fillStyle="#3a3d41";for(let I=0;I<=165;I+=1)i.fillRect(c(I)-.35,u-7*h,.7,5*h)}let b=n-4,w=n+(s==="dial"?50:46);if(m([[c(n),u+6*h],[c(n+14),u+6*h],[c(n+4),u+40*h],[c(n+1.2),u+46*h],[c(n),u+44*h]],v(u,u+46*h,bt.sliderHi,bt.slider),f),m([[c(n),d],[c(n+9),d-4*h],[c(n+9),d-4*h],[c(n+2),d-8*h],[c(n+2),d-26*h],[c(n),d-26*h]],bt.slider),m([[c(b),d-4*h],[c(w),d-4*h],[c(w),u+6*h],[c(b),u+6*h]],v(d,u,bt.sliderHi,bt.slider)),s==="vernier"){i.fillStyle=bt.ink;for(let k=0;k<=50;k++){let j=(k%5===0?4:2.2)*h;o<2.4&&k%5||i.fillRect(c(n+k*it.vPitch)-.35,u-j-1*h,.7,j)}let I=c(n+26),R=u+12*h,F=5.2*h;i.fillStyle="#2a2c2f",i.beginPath(),i.arc(I,R,F,0,7),i.fill(),i.strokeStyle="#6b6f74",i.lineWidth=.7;for(let k=0;k<24;k++){let j=k/24*Math.PI*2;i.beginPath(),i.moveTo(I+Math.cos(j)*F*.75,R+Math.sin(j)*F*.75),i.lineTo(I+Math.cos(j)*F,R+Math.sin(j)*F),i.stroke()}}else{let I=Math.round((n-Math.floor(n+1e-9))*100)/100;rr(i,c(n+22),(d+u)/2,15.5*h,I,{mini:!0})}let S=c(n+(s==="dial"?40:36));i.fillStyle=bt.screw,i.fillRect(S-1.6*h,d-9*h,3.2*h,5*h),Kf(i,S-4.5*h,d-14*h,9*h,5.5*h,1.5*h),i.fill(),i.font=`${Math.round(Math.max(10,11*h))}px "Microsoft JhengHei", sans-serif`,i.textBaseline="middle";let M=(I,R,F,k,j,X)=>{i.strokeStyle=X?bt.partEdge:"#64748b",i.lineWidth=1,i.beginPath(),i.moveTo(R,F),i.lineTo(k,j),i.stroke(),i.fillStyle=X?"#b45309":bt.label,i.textAlign=k<R?"right":"left",i.font=`${X?"bold ":""}${Math.round(Math.max(10,11*h))}px "Microsoft JhengHei", sans-serif`,i.fillText(I,k+(k<R?-3:3),j)},U=c(w)+70<e;M("\u4E3B\u5C3A\uFF08\u672C\u5C3A\uFF09",c(Math.min(p-12,w+16)),d+4*h,c(Math.min(p-12,w+16))+12,10*h),M(s==="dial"?"\u6ED1\u6846\uFF08\u9644\u9336\uFF09":"\u6E38\u5C3A\uFF08\u526F\u5C3A\uFF09",c(w-4),u+4*h,U?c(w)+18:c(b)-18,u+24*h),M("\u5916\u6E2C\u722A",c(-5),u+30*h,c(-5)+34+n*o*.45,t-7*h,f),M("\u5167\u6E2C\u722A",c(-1),d-18*h,c(-1)+26,7*h),M("\u56FA\u5B9A\u87BA\u7D72",S+5*h,d-11*h,S+34,7*h),c(p)+70<e?M("\u6DF1\u5EA6\u687F",c(p+Math.min(n,40)*.6),_,c(p)+20,t-7*h,!f):M("\u6DF1\u5EA6\u687F",c(p)-4,_,c(p)-36,t-7*h,!f)}function Kf(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function rr(i,e,t,n,s,r={}){let a=c=>-Math.PI/2+c*Math.PI*2;i.beginPath(),i.arc(e,t,n*1.12,0,7);let o=i.createRadialGradient(e-n*.3,t-n*.3,n*.2,e,t,n*1.15);o.addColorStop(0,"#c4c7cb"),o.addColorStop(1,"#7b7f84"),i.fillStyle=o,i.fill(),i.strokeStyle="#4a4e53",i.lineWidth=1,i.stroke(),i.beginPath(),i.arc(e,t,n,0,7),i.fillStyle=r.mini?"#a9aca8":"#f4f4ef",i.fill(),i.strokeStyle="#555",i.lineWidth=.8,i.stroke(),i.strokeStyle="#111",i.fillStyle="#111";for(let c=0;c<100;c++){if(r.mini&&c%2)continue;let h=a(c/100),d=c%10===0,u=c%5===0,p=n*(d?.16:u?.11:.07);i.lineWidth=r.mini?.5:d?1.6:.9,i.beginPath(),i.moveTo(e+Math.cos(h)*n*.97,t+Math.sin(h)*n*.97),i.lineTo(e+Math.cos(h)*(n*.97-p),t+Math.sin(h)*(n*.97-p)),i.stroke()}i.textAlign="center",i.textBaseline="middle",i.font=`bold ${Math.max(6,Math.round(n*.15))}px Consolas, monospace`;for(let c=0;c<100;c+=10){let h=a(c/100);i.fillText(String(c),e+Math.cos(h)*n*.66,t+Math.sin(h)*n*.66)}r.mini||(i.font=`${Math.max(7,Math.round(n*.1))}px Consolas, monospace`,i.fillStyle="#333",i.fillText("1mm/rev",e,t-n*.3),i.fillText("0.01mm",e,t+n*.32)),r.hi&&s>.001&&(i.beginPath(),i.moveTo(e,t),i.arc(e,t,n*.8,a(0),a(s)),i.closePath(),i.fillStyle="rgba(245, 158, 11, .28)",i.fill());let l=a(s);i.strokeStyle="#c81e1e",i.lineCap="round",i.lineWidth=Math.max(1,n*(r.mini?.06:.035)),i.beginPath(),i.moveTo(e-Math.cos(l)*n*.2,t-Math.sin(l)*n*.2),i.lineTo(e+Math.cos(l)*n*.88,t+Math.sin(l)*n*.88),i.stroke(),i.lineCap="butt",i.beginPath(),i.arc(e,t,Math.max(1.5,n*.07),0,7),i.fillStyle="#222",i.fill()}function rd(i,e,t,n,s,r,a={}){let o=f=>(f-r)*s,l=Math.round(t*.55)+.5;i.clearRect(0,0,e,t);let c=i.createLinearGradient(0,0,0,l);c.addColorStop(0,"#eef1f4"),c.addColorStop(1,"#cdd3d9"),i.fillStyle=c,i.fillRect(0,0,e,l),i.fillStyle="#7d8790",i.fillRect(0,l,e,t-l);let h=s>30?1.6:1;i.fillStyle="#111",i.textAlign="center";let d=Math.floor(r)-1,u=Math.ceil(r+e/s)+1;for(let f=Math.max(0,d);f<=Math.min(it.range+10,u);f++){let v=o(f),m=f%10===0?t*.32:f%5===0?t*.23:t*.15;i.fillRect(Math.round(v-h/2),l-m,h,m),(f%10===0||s>=9)&&(i.font=`${f%10===0?"bold ":""}${Math.round(Math.min(t*(f%10===0?.17:.13),15))}px Consolas, monospace`,i.textBaseline="bottom",i.fillText(f%10===0?String(f/10):String(f%10),v,l-m-2))}let p=o(n);if(c=i.createLinearGradient(0,l-t*.1,0,t),c.addColorStop(0,"#9aa1a8"),c.addColorStop(1,"#6c737a"),i.fillStyle=c,i.fillRect(p,l-t*.08,e-p+2,t-l+t*.08),i.fillStyle="#e11d48",i.fillRect(Math.round(p)-1,l-t*.12,2.5,t-l+t*.12),i.font=`bold ${Math.round(Math.min(t*.17,13))}px "Microsoft JhengHei", sans-serif`,i.fillStyle="#fff",i.textAlign="left",i.textBaseline="middle",i.fillText("\u25C0 \u6ED1\u6846\u908A\u7DE3",p+6,(l+t)/2+2),a.hiMain!==void 0){let f=o(a.hiMain);i.fillStyle="#e11d48",i.fillRect(Math.round(f)-1,2,3,l-2)}i.fillStyle="#555",i.fillRect(0,l,e,.6)}var ad=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild};function Wa(i,e,t){let n=Math.min(devicePixelRatio||1,2);i.width=Math.round(e*n),i.height=Math.round(t*n),i.style.width=e+"px",i.style.height=t+"px";let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s}function od(i,e,t,n,s,r,a={}){let o=p=>(p-r)*s,l=Math.round(t*.52)+.5;i.clearRect(0,0,e,t);let c=i.createLinearGradient(0,0,0,l);c.addColorStop(0,"#eef1f4"),c.addColorStop(1,"#cdd3d9"),i.fillStyle=c,i.fillRect(0,0,e,l),c=i.createLinearGradient(0,l,0,t),c.addColorStop(0,"#dfe4e9"),c.addColorStop(1,"#aeb6be"),i.fillStyle="#7d8790",i.fillRect(0,l,e,t-l),i.fillStyle=c,i.fillRect(o(n-4),l,57*s,t-l),i.strokeStyle="#4b545d",i.lineWidth=1,i.strokeRect(o(n-4)+.5,l,57*s,t-l-.5);let h=s>30?1.6:1;i.fillStyle="#111",i.textAlign="center";let d=Math.floor(r)-1,u=Math.ceil(r+e/s)+1;for(let p=Math.max(0,d);p<=Math.min(it.range+10,u);p++){let f=o(p),v=p%10===0?t*.3:p%5===0?t*.21:t*.13;i.fillRect(Math.round(f-h/2),l-v,h,v),p%10===0&&(i.font=`bold ${Math.round(Math.min(t*.17,16))}px Consolas, monospace`,i.textBaseline="bottom",i.fillText(String(p/10),f,l-v-2))}s>=8&&(i.font=`${Math.round(Math.min(t*.11,11))}px Consolas, monospace`,i.textAlign="left",i.textBaseline="top",i.fillStyle="#566",i.fillText("mm",4,3),i.fillStyle="#111",i.textAlign="center");for(let p=0;p<=it.vDiv;p++){let f=o(n+p*it.vPitch);if(f<-20||f>e+20)continue;let v=p%5===0?t*.24:t*.14;i.fillStyle=a.hiLine===p?"#e11d48":"#111",i.fillRect(Math.round(f-h/2),l,a.hiLine===p?h+1:h,v),p%5===0&&(i.font=`bold ${Math.round(Math.min(t*.15,14))}px Consolas, monospace`,i.textBaseline="top",i.fillText(String(p/5),f,l+v+1))}i.fillStyle="#111",a.box&&(i.strokeStyle="#e11d48",i.lineWidth=2,i.strokeRect(o(a.box[0]),1,(a.box[1]-a.box[0])*s,t-2)),i.fillStyle="#555",i.fillRect(0,l,e,.6)}function ld({machine:i,work:e,lathe:t,setView:n,onOpen:s}){let r={open:!1,kind:"vernier",mode:"od",x:60,rod:25,jaw:60,rodLen:0,magC:0,tries:0,result:"",log:[],showHow:!1},a=ad(`
    <section id="caliper" class="panel">
      <div class="cl-head">
        <b>\u{1F4CF} \u5361\u5C3A</b>
        <div class="cl-kind" title="2.0\uFF1A\u63DB\u5361\u5C3A\uFF08\u6E38\u6A19\u5361\u5C3A 0.02\uFF0F\u9644\u9336\u5361\u5C3A 0.01\uFF09"><button data-k="vernier">\u6E38\u6A19\u5361\u5C3A 0.02</button><button data-k="dial">\u9644\u9336\u5361\u5C3A 0.01</button></div>
        <span class="sub"></span>
        <div class="cl-tabs"><button data-m="od">\u5916\u5F91</button><button data-m="len">\u9577\u5EA6\uFF08\u6DF1\u5EA6\u687F\uFF09</button></div>
        <span class="grow"></span>
        <button class="cl-close">\u2715 \u6536\u8D77\u5361\u5C3A</button>
      </div>
      <div class="cl-body">
        <div class="cl-left">
          <canvas class="cl-work" title="\u62D6\u66F3\uFF1A\u5916\u5F91\u6A21\u5F0F\u79FB\u52D5\u91CF\u6E2C\u4F4D\u7F6E\uFF0F\u9577\u5EA6\u6A21\u5F0F\u79FB\u52D5\u6DF1\u5EA6\u687F\u9AD8\u5EA6"></canvas>
          <div class="cl-pos"></div>
          <div class="cl-move"></div>
        </div>
        <div class="cl-right">
          <canvas class="cl-look" title="\u5361\u5C3A\u5404\u90E8\u540D\u7A31\uFF1A\u6A58\u8272 = \u9019\u6B21\u7528\u5230\u7684\u90E8\u4F4D"></canvas>
          <canvas class="cl-scale" title="\u5DE6\u53F3\u62D6\u66F3\uFF1A\u79FB\u52D5\u526F\u5C3A\uFF08\u5F35\u958B\uFF0F\u593E\u7DCA\uFF09\uFF1B\u9EDE\u4E00\u4E0B\uFF1A\u653E\u5927\u93E1\u79FB\u5230\u9019\u88E1"></canvas>
          <div class="cl-maglabel">\u{1F50D} \u526F\u5C3A\u653E\u5927\uFF08\u5DE6\u53F3\u62D6\u66F3\u627E\u51FA\u300C\u5C0D\u9F4A\u300D\u7684\u90A3\u4E00\u689D\u7DDA\uFF09</div>
          <canvas class="cl-mag"></canvas>
          <div class="cl-act">
            <button class="cl-zero" title="\u91CF\u6E2C\u524D\uFF1A\u91CF\u722A\u9589\u5408\uFF0C\u770B\u4E3B\u5C3A 0 \u548C\u526F\u5C3A 0 \u6709\u6C92\u6709\u5C0D\u9F4A">\u25CE \u6B78\u96F6\u6AA2\u67E5</button><button class="cl-clamp">\u21E5 \u593E\u7DCA</button><button class="cl-loose">\u21E4 \u9B06\u958B</button>
            <span class="cl-state"></span>
          </div>
          <div class="cl-ans">
            <label>\u4F60\u7684\u8B80\u6578 <input type="number" step="0.02" min="0" max="150" inputmode="decimal"> mm</label>
            <button class="cl-check">\u6838\u5C0D</button>
            <button class="cl-how">\u600E\u9EBC\u8B80\uFF1F</button>
          </div>
          <div class="cl-msg"></div>
        </div>
      </div>
    </section>`);document.body.appendChild(a);let o=E=>a.querySelector(E),l=o(".cl-work"),c=o(".cl-scale"),h=o(".cl-mag"),d=o(".cl-look"),u,p,f,v,m={};function g(){let E=document.body.classList,A=E.contains("mobile")&&E.contains("land"),N=E.contains("mobile")&&!A,T=a.clientWidth-24,O=N?T:Math.min(360,Math.round(T*(A?.34:.36))),V=N?T:T-O-(A?10:14);m=A?{lw:O,lh:100,rw:V,sh:60,mh:76,bh:0}:{lw:O,lh:N?120:190,rw:V,sh:N?74:92,mh:N?92:112,bh:N?78:104},o(".cl-left").style.width=N?"":m.lw+"px",u=Wa(l,m.lw,m.lh),p=Wa(c,m.rw,m.sh),r.kind==="dial"&&(m.mh=A?118:N?150:176),f=Wa(h,m.rw,m.mh),d.style.display=m.bh?"":"none",m.bh&&(v=Wa(d,m.rw,m.bh))}function _(){m.bh&&sd(v,m.rw,m.bh,S(),r.kind,r.mode)}let x=10,b=()=>r.mode==="od"&&r.x-it.jawW/2>=e.endX()-1e-9,w=()=>{if(r.mode==="od")return b()?0:id(e,r.x);let E=Oc(e,r.rod);return E.err?null:E.len},S=()=>r.mode==="od"?r.jaw:r.rodLen,M=()=>{let E=w();return E!==null&&Math.abs(S()-E)<.005};function U(E){r.mode=E,r.result="",r.tries=0,r.showHow=!1,a.querySelectorAll(".cl-tabs button").forEach(A=>A.classList.toggle("on",A.dataset.m===E)),R()}function I(){r.mode==="od"&&!b()&&(r.x=e.endX()+x);let E=S(),A=performance.now();r.zeroed=!0,r.result="",r.showHow=!1;let N=()=>{let T=Math.min(1,(performance.now()-A)/300),O=E*Math.pow(1-T,3);r.mode==="od"?r.jaw=O:r.rodLen=O,r.magC=Math.max(-1,O-1),C(),T<1?requestAnimationFrame(N):k(`\u25CE ${r.mode==="od"?"\u5361\u5C3A\u96E2\u958B\u5DE5\u4EF6\u3001":""}\u91CF\u722A\u9589\u5408\uFF1A${r.kind==="dial"?"<b>\u6ED1\u6846\u908A\u7DE3\u5C0D\u4E3B\u5C3A 0\u3001\u9336\u91DD\u6307 0</b>":"<b>\u4E3B\u5C3A 0 \u548C\u526F\u5C3A 0 \u5C0D\u9F4A</b>\uFF08\u526F\u5C3A\u7B2C 50 \u683C\u525B\u597D\u5C0D\u4E3B\u5C3A 49 mm\uFF09"} \u2192 \u5361\u5C3A\u6B78\u96F6\u6B63\u5E38\u3002<br><small>${r.kind==="dial"?"\u9644\u9336\u5361\u5C3A\u9336\u91DD\u6C92\u6307 0 \u6642\uFF0C\u53EF\u4EE5\u8F49\u9336\u6846\u628A 0 \u5C0D\u6E96\u6307\u91DD\u3002":""}\u91CF\u722A\u8981\u5148\u64E6\u4E7E\u6DE8\uFF1B\u6C92\u6709\u5C0D\u9F4A\u8868\u793A\u5361\u5C3A\u6709\u8AA4\u5DEE\uFF0C\u8981\u9001\u6821\u6B63\u3002${r.mode==="od"?"\u63A5\u8457\u6309 \u25C0 \u628A\u5361\u5C3A\u79FB\u56DE\u5DE5\u4EF6\u4E0A\uFF0C\u518D\u6309\u300C\u21E5 \u593E\u7DCA\u300D":"\u63A5\u8457\u6309\u300C\u21E5 \u593E\u7DCA\u300D\u91CF\u5DE5\u4EF6"}</small>`,"how")};N()}function R(){let E=w();r.mode==="od"?r.jaw=Math.min(it.range,(E??e.dia0)+6):r.rodLen=Math.max(0,(E??10)-8),r.magC=S()+.98*25-4,r.result="",r.showHow=!1,C()}function F(){let E=w();if(E===null){r.result="err",k(Oc(e,r.rod).err,"bad"),C();return}if(E>it.range){k(`\u8D85\u904E\u5361\u5C3A\u91CF\u7A0B ${it.range} mm`,"bad");return}let A=b(),N=S(),T=performance.now(),O=()=>{let V=Math.min(1,(performance.now()-T)/250),se=N+(E-N)*(1-Math.pow(1-V,3));r.mode==="od"?r.jaw=V>=1?E:se:r.rodLen=V>=1?E:se,C(),V<1?requestAnimationFrame(O):(r.magC=A?-1:Math.max(r.magC,S()),C())};O(),r.result="",k(A?`\u25CE \u5361\u5C3A\u5728\u5DE5\u4EF6\u5916\u9762\uFF0C\u91CF\u722A\u5B8C\u5168\u9589\u5408\uFF1A\u770B\u770B<b>${r.kind==="dial"?"\u9336\u91DD\u6709\u6C92\u6709\u6307 0":"\u4E3B\u5C3A 0 \u548C\u526F\u5C3A 0 \u6709\u6C92\u6709\u5C0D\u9F4A"}</b>\uFF08\u6B78\u96F6\uFF09\u3002\u91CF\u5DE5\u4EF6\u8981\u6309 \u25C0 \u79FB\u56DE\u5DE5\u4EF6\u4E0A`:"",A?"how":"")}function k(E,A=""){let N=o(".cl-msg");N.innerHTML=E,N.className="cl-msg "+A}function j(){let E=o(".cl-ans input"),A=parseFloat(E.value);if(!M()){r.result="notclamped",k("\u5361\u5C3A\u9084\u6C92\u78B0\u5230\u5DE5\u4EF6\uFF1A\u5148\u6309\u300C\u21E5 \u593E\u7DCA\u300D","bad"),H();return}if(!(A>=0)){k("\u8ACB\u8F38\u5165\u8B80\u6578\uFF08\u4F8B\u5982 39.60\uFF09","bad");return}let N=r.kind==="dial",T=N?vs(S()):Ga(S()),O=T.value;if(b()){k(Math.abs(A)<.005?"\u2714 \u5C0D\uFF01\u91CF\u722A\u9589\u5408\u8B80\u6578 <b>0.00 mm</b>\uFF0C\u5361\u5C3A\u6B78\u96F6\u6B63\u5E38":`\u2718 \u91CF\u722A\u9589\u5408\u6642${N?"\u9336\u91DD\u6307 0":"\u4E3B\u5C3A 0 \u5C0D\u526F\u5C3A 0"}\uFF0C\u8B80\u6578\u61C9\u8A72\u662F <b>0.00 mm</b>`,Math.abs(A)<.005?"ok":"bad"),r.result=Math.abs(A)<.005?"zero-ok":"zero-bad",H();return}r.tries++;let V=Math.abs(A-O)<.005;r.result=V?"ok":"bad";let se=r.mode==="od"?`\u5916\u5F91\uFF08Z${ot(r.x,1)}\uFF09`:"\u9577\u5EA6";r.log.unshift({what:se,mode:r.mode,kind:r.kind,at:r.mode==="od"?r.x:r.rod,input:A,truth:O,ok:V}),V?k(`\u2714 \u8B80\u5C0D\u4E86\uFF01${se} = <b>${O.toFixed(2)} mm</b>\uFF08${_s[r.kind].name}\uFF09`,"ok"):Math.floor(A+1e-9)!==T.main?k(N?"\u2718 \u4E3B\u5C3A\u8B80\u932F\u4E86\uFF1A\u770B<b>\u6ED1\u6846\u908A\u7DE3\u5DE6\u908A</b>\u662F\u4E3B\u5C3A\u7684\u7B2C\u5E7E mm":"\u2718 \u4E3B\u5C3A\u8B80\u932F\u4E86\uFF1A\u770B<b>\u526F\u5C3A 0 \u523B\u5EA6\u7DDA\u5DE6\u908A</b>\u662F\u4E3B\u5C3A\u7684\u7B2C\u5E7E mm","bad"):k(N?`\u2718 \u4E3B\u5C3A ${T.main} mm \u5C0D\u4E86\uFF0C\u518D\u6578<b>\u9336\u91DD\u6307\u7B2C\u5E7E\u683C</b>\uFF08\u6BCF\u683C 0.01\uFF0C\u4E00\u5708 100 \u683C = 1 mm\uFF09`:`\u2718 \u4E3B\u5C3A ${T.main} mm \u5C0D\u4E86\uFF0C\u518D\u627E\u526F\u5C3A<b>\u54EA\u4E00\u689D\u7DDA\u8DDF\u4E3B\u5C3A\u5C0D\u9F4A</b>\uFF08\u6BCF\u683C 0.02\uFF09`,"bad"),!V&&r.tries>=2&&o(".cl-how").classList.add("blink"),te(),H()}function X(){if(!M()){k("\u5148\u6309\u300C\u21E5 \u593E\u7DCA\u300D\u518D\u770B\u8B80\u6CD5","bad");return}if(r.showHow=!0,r.kind==="dial"){let A=vs(S());k(`\u{1F4D6} ${A.text}<br><small>\u4E3B\u5C3A\u689D\u4E0A\u7D05\u7DDA = \u4E3B\u5C3A ${A.main} mm\uFF1B\u9336\u9762\u6A58\u8272\u6247\u5F62 = \u6307\u91DD\u8D70\u904E\u7684 ${A.needle} \u683C\u3002\u6700\u5C0F\u8B80\u6578 = \u9336\u4E00\u5708 1 mm \xF7 100 \u683C = 0.01 mm\uFF1B\u9336\u9762\u6578\u5B57 10 = 0.10 mm</small>`,"how"),o(".cl-how").classList.remove("blink"),C(),H();return}let E=Ga(S());r.magC=S()+E.line*it.vPitch-m.rw/70/2,k(`\u{1F4D6} ${E.text}<br><small>\u653E\u5927\u93E1\u88E1\u7D05\u8272\u90A3\u4E00\u689D\u5C31\u662F\u5C0D\u9F4A\u7684\u7DDA\uFF08\u7B2C ${E.line} \u683C = \u526F\u5C3A\u6578\u5B57 ${(E.line/5).toFixed(1)} \u7684\u4F4D\u7F6E\uFF09\u3002\u6700\u5C0F\u8B80\u6578 = 1 mm \xF7 \u526F\u5C3A 50 \u683C = 0.02 mm\uFF1B\u526F\u5C3A\u6578\u5B57 1 = 0.1 mm</small>`,"how"),o(".cl-how").classList.remove("blink"),C(),H()}function K(){let E=u,A=m.lw,N=m.lh,T=e.endX(),O=e.dia0/2,V=-18,se=Math.max(T+30,60),G=Math.min((A-10)/(se-V),(N-28)/(2*O+30)),$=ce=>5+(ce-V)*G,ee=N/2+6,re=ce=>ee-ce*G;E.clearRect(0,0,A,N),E.fillStyle="#18202a",E.fillRect(0,0,A,N),E.strokeStyle="#3c4a5c",E.setLineDash([6,4]),E.beginPath(),E.moveTo(0,ee),E.lineTo(A,ee),E.stroke(),E.setLineDash([]),E.fillStyle="#5f6872",E.fillRect($(-18),re(O+34),18*G,34*G),E.fillRect($(-18),ee+O*G,18*G,34*G);let me=[[0,e.radiusAt(0)],...e.profile(.01).filter(([ce])=>ce>0&&ce<=T)];E.fillStyle="#c9d3dc",E.beginPath(),E.moveTo($(0),ee);for(let[ce,xe]of me)E.lineTo($(ce),re(xe));E.lineTo($(T),ee);for(let ce=me.length-1;ce>=0;ce--){let[xe,Me]=me[ce];E.lineTo($(xe),ee+Me*G)}if(E.closePath(),E.fill(),E.strokeStyle="#8b98a6",E.stroke(),E.fillStyle="#8fa1b5",E.font='11px "Microsoft JhengHei", sans-serif',E.textAlign="left",E.textBaseline="top",E.fillText("\u593E\u982D",4,4),E.textAlign="right",E.fillText("\u5C3E\u5EA7\u5074 \u2192",A-4,4),E.fillStyle="rgba(255, 209, 102, .9)",E.strokeStyle="#ffd166",r.mode==="od"){let ce=it.jawW*G,xe=r.jaw/2;E.fillRect($(r.x)-ce/2,re(xe)-16,ce,16),E.fillRect($(r.x)-ce/2,ee+xe*G,ce,16),E.globalAlpha=.35,E.fillRect($(r.x)-ce/2,re(xe),ce,xe*2*G),E.globalAlpha=1,b()&&(E.fillStyle="#ffd166",E.font='11px "Microsoft JhengHei", sans-serif',E.textAlign="center",E.textBaseline="bottom",E.fillText("\u96E2\u958B\u5DE5\u4EF6",$(r.x),re(xe)-18))}else{let ce=re(r.rod);E.fillRect($(T),ce-9,A-$(T),9),E.fillRect($(T-r.rodLen),ce-1.5,r.rodLen*G,3),E.beginPath(),E.arc($(T-r.rodLen),ce,3,0,7),E.fill()}}function C(){if(!r.open)return;let E=w();K(),_(),o(".cl-pos").innerHTML=r.mode==="od"?`\u91CF\u6E2C\u4F4D\u7F6E Z <b>${ot(r.x,1)}</b> mm <small>${b()?`\uFF08\u96E2\u958B\u5DE5\u4EF6 ${ot(r.x-e.endX(),1)} mm\uFF0C\u53EF\u4EE5\u770B\u6B78\u96F6\uFF09`:"\uFF08\u62D6\u66F3\u5DE5\u4EF6\u5716\u6216\u6309 \u25C0 \u25B6\uFF1B\u5F80\u53F3\u53EF\u4EE5\u79FB\u51FA\u5DE5\u4EF6 10 mm \u770B\u6B78\u96F6\uFF09"}</small>`:`\u6DF1\u5EA6\u687F\u9AD8\u5EA6 r <b>${ot(r.rod,1)}</b> mm <small>\uFF08\u62D6\u66F3\u5DE5\u4EF6\u5716\u6216\u6309 \u25B2 \u25BC\uFF09</small>`;let A=S(),N=m.rw/70,T=Math.max(-2,A-6),O=m.rw/62;if(r.kind==="dial"){let G=vs(A),$=m.rw/34;rd(p,m.rw,m.sh,A,$,A-14,{hiMain:r.showHow?G.main:void 0}),Q(G)}else od(p,m.rw,m.sh,A,O,T,{box:[r.magC,r.magC+N]}),od(f,m.rw,m.mh,A,70,r.magC,{hiLine:r.showHow?Va(A):void 0});let V=M(),se=o(".cl-state");se.textContent=E===null?"\u26A0 \u91CF\u4E0D\u5230":V?"\u2714 \u5DF2\u593E\u7DCA\uFF08\u78B0\u5230\u5DE5\u4EF6\uFF09":r.mode==="od"?"\u5F35\u958B\u4E2D":"\u6DF1\u5EA6\u687F\u6C92\u78B0\u5230",se.className="cl-state "+(V?"ok":""),t?.setMarker(r.open&&S()>.5?r.mode==="od"?{x:r.x,r:r.jaw/2}:{x:e.endX()-r.rodLen,r:r.rod,rod:!0}:null),H()}function Q(E){let A=f,N=m.rw,T=m.mh;A.clearRect(0,0,N,T),A.fillStyle="#18202a",A.fillRect(0,0,N,T);let O=T/2-12,V=O+22,se=T/2,G=S(),$=G-Math.floor(G+1e-9);rr(A,V,se,O,Math.min(.9999,Math.max(0,$)),{hi:r.showHow});let ee=V+O*1.12+22;if(ee+120>N)return;A.textAlign="left",A.textBaseline="middle";let re=(me,ce)=>`${ce?"bold ":""}${Math.max(11.5,me)}px "Microsoft JhengHei", sans-serif`;A.fillStyle="#fda4af",A.font=re(Math.round(Math.min(15,T*.09)),!0),A.fillText("\u9644\u9336\u5361\u5C3A\u8B80\u6CD5",ee,se-T*.3),A.fillStyle="#c4d0dc",A.font=re(Math.round(Math.min(14,T*.085))),A.fillText("\u2460 \u4E3B\u5C3A\uFF1A\u770B\u6ED1\u6846\u908A\u7DE3\u5DE6\u908A\u662F\u5E7E mm",ee,se-T*.1),A.fillText("\u2461 \u9336\uFF1A\u6307\u91DD\u6307\u7B2C\u5E7E\u683C \xD7 0.01 mm",ee,se+T*.06),r.showHow&&M()?(A.fillStyle="#ffd166",A.font=`bold ${Math.round(Math.min(20,T*.12))}px Consolas, monospace`,A.fillText(`${E.main} + ${E.needle} \xD7 0.01 = ${E.value.toFixed(2)} mm`,ee,se+T*.27)):(A.fillStyle="#8fa1b5",A.font=re(Math.round(Math.min(13,T*.08))),A.fillText("\u2462 \u5169\u500B\u52A0\u8D77\u4F86\u5C31\u662F\u8B80\u6578\uFF08\u4E00\u5708 100 \u683C = 1 mm\uFF09",ee,se+T*.24))}function te(){o(".cl-move").innerHTML=r.log.length?"<b>\u91CF\u6E2C\u7D00\u9304</b>"+r.log.slice(0,4).map(E=>`<div class="${E.ok?"ok":"bad"}">${E.ok?"\u2714":"\u2718"} ${E.what}<small>\uFF08${_s[E.kind||"vernier"].short}\uFF09</small>\uFF1A\u4F60\u8B80 ${E.input.toFixed(2)}${E.ok?"":`\uFF08\u6B63\u78BA ${E.truth.toFixed(2)}\uFF09`}</div>`).join(""):""}a.querySelectorAll(".cl-tabs button").forEach(E=>E.onclick=()=>U(E.dataset.m)),a.querySelectorAll(".cl-kind button").forEach(E=>E.onclick=()=>de(E.dataset.k));function de(E){r.kind=_s[E]?E:"vernier",a.querySelectorAll(".cl-kind button").forEach(N=>N.classList.toggle("on",N.dataset.k===r.kind)),a.classList.toggle("dial",r.kind==="dial"),o(".cl-head .sub").textContent=_s[r.kind].sub,o(".cl-maglabel").textContent=r.kind==="dial"?"\u{1F552} \u9336\u9762\uFF08\u6BCF\u683C 0.01 mm\uFF0C\u4E00\u5708 1 mm\uFF09":"\u{1F50D} \u526F\u5C3A\u653E\u5927\uFF08\u5DE6\u53F3\u62D6\u66F3\u627E\u51FA\u300C\u5C0D\u9F4A\u300D\u7684\u90A3\u4E00\u689D\u7DDA\uFF09";let A=o(".cl-ans input");A.step=String(_s[r.kind].least),A.placeholder=r.kind==="dial"?"\u4F8B 39.67":"\u4F8B 39.60",o(".cl-scale").title=r.kind==="dial"?"\u5DE6\u53F3\u62D6\u66F3\uFF1A\u79FB\u52D5\u6ED1\u6846\uFF08\u5F35\u958B\uFF0F\u593E\u7DCA\uFF09\uFF1B\u6ED1\u6846\u908A\u7DE3\u5DE6\u908A = \u4E3B\u5C3A\u6574\u6578 mm":"\u5DE6\u53F3\u62D6\u66F3\uFF1A\u79FB\u52D5\u526F\u5C3A\uFF08\u5F35\u958B\uFF0F\u593E\u7DCA\uFF09\uFF1B\u9EDE\u4E00\u4E0B\uFF1A\u653E\u5927\u93E1\u79FB\u5230\u9019\u88E1",r.result="",r.tries=0,r.showHow=!1,o(".cl-how").classList.remove("blink"),r.open&&(g(),R()),H()}o(".cl-close").onclick=()=>L(),o(".cl-clamp").onclick=()=>F(),o(".cl-zero").onclick=()=>I(),o(".cl-loose").onclick=()=>R(),o(".cl-check").onclick=()=>j(),o(".cl-ans input").addEventListener("keydown",E=>{E.key==="Enter"&&j(),E.stopPropagation()}),o(".cl-how").onclick=()=>X();function B(E){r.mode==="od"?r.x=Math.max(it.jawW/2,Math.min(e.endX()+x,E)):r.rod=Math.max(.5,Math.min(e.dia0/2+60,E)),R()}let W=E=>{let A=l.getBoundingClientRect(),N=e.endX(),T=e.dia0/2,O=-18,V=Math.max(N+30,60),se=Math.min((m.lw-10)/(V-O),(m.lh-28)/(2*T+30)),G=E.clientX-A.left,$=E.clientY-A.top;return r.mode==="od"?O+(G-5)/se:Math.abs(m.lh/2+6-$)/se},ie=!1;l.addEventListener("pointerdown",E=>{ie=!0,l.setPointerCapture(E.pointerId),B(W(E))}),l.addEventListener("pointermove",E=>{ie&&B(W(E))}),l.addEventListener("pointerup",()=>{ie=!1});let ae=null;c.addEventListener("pointerdown",E=>{ae={x:E.clientX,v:S(),moved:!1},c.setPointerCapture(E.pointerId)}),c.addEventListener("pointermove",E=>{if(!ae)return;let A=(E.clientX-ae.x)/(m.rw/62);if(Math.abs(E.clientX-ae.x)>4&&(ae.moved=!0),!ae.moved)return;let N=w(),T=Math.max(N??0,Math.min(it.range,ae.v+A));r.mode==="od"?r.jaw=T:r.rodLen=Math.min(T,N??T),r.result="",C()}),c.addEventListener("pointerup",E=>{if(ae&&!ae.moved){let A=c.getBoundingClientRect(),N=S(),T=Math.max(-2,N-6);r.magC=T+(E.clientX-A.left)/(m.rw/62)-m.rw/70/2,C()}ae=null});let pe=null;h.addEventListener("pointerdown",E=>{pe={x:E.clientX,c:r.magC},h.setPointerCapture(E.pointerId)}),h.addEventListener("pointermove",E=>{pe&&(r.magC=pe.c-(E.clientX-pe.x)/70,C())}),h.addEventListener("pointerup",()=>{pe=null});let le=ad('<div class="cl-nudge"><button data-d="-5">\u25C0\u25C0</button><button data-d="-1">\u25C0</button><button data-d="1">\u25B6</button><button data-d="5">\u25B6\u25B6</button></div>');o(".cl-pos").after(le),le.querySelectorAll("button").forEach(E=>E.onclick=()=>{let A=+E.dataset.d;B(r.mode==="od"?r.x+A:r.rod+A*.5)});function P(){return i.spindle.on?"\u91CF\u6E2C\u524D\u4E3B\u8EF8\u4E00\u5B9A\u8981\u5B8C\u5168\u505C\u6B62\uFF08\u5B89\u5168\u898F\u5B9A\uFF09":i.alarm?"\u5148\u628A\u649E\u5200\u8B66\u5831\u5FA9\u6B78":(r.open=!0,document.body.classList.add("measuring"),a.classList.add("open"),g(),r.x=Math.max(it.jawW/2,Math.min(e.endX()-it.jawW/2-1,e.endX()*.6)),r.rod=Math.min(e.dia0/2+8,e.dia0/2+60),U(r.mode),n("measure"),s?.(!0),null)}function L(){r.open=!1,document.body.classList.remove("measuring"),a.classList.remove("open"),t?.setMarker(null),s?.(!1),H()}addEventListener("resize",()=>{r.open&&(g(),C())});function H(){let E=document.body.dataset,A=w();E.calOpen=r.open,E.calMode=r.mode,E.calX=r.x.toFixed(2),E.calRod=r.rod.toFixed(2),E.calValue=S().toFixed(4),E.calContact=A===null?"":A.toFixed(4),E.calClamped=M(),E.calTruth=M()?nd(r.kind,S()).toFixed(2):"",E.calKind=r.kind,E.calNeedle=vs(S()).needle,E.calLine=Va(S()),E.calMag=r.magC.toFixed(2),E.calResult=r.result,E.calOff=b(),E.calLog=r.log.length}return document.addEventListener("test:calset",()=>{let E=+document.body.dataset.calSet;B(E)}),de("vernier"),H(),{open:P,close:L,setKind:de,get kind(){return r.kind},get isOpen(){return r.open},get log(){return r.log},draw:C}}var kc=[{id:1,title:"\u7AEF\u9762\u8ECA\u524A",focus:"\u5927\u624B\u8F2A\u3001\u4E2D\u624B\u8F2A\u7684\u57FA\u672C\u64CD\u4F5C",stock:{dia:40,stick:100,grip:40},target:[{dia:40,len:98}],feats:[{type:"len",key:"L",name:"\u4F38\u51FA\u9577\u5EA6 L",nominal:98,tol:.1},{type:"flat",key:"F",name:"\u7AEF\u9762\u8ECA\u5230\u4E2D\u5FC3"}],steps:["\u4E3B\u8EF8\u6B63\u8F49\uFF08\u25B6 \u6B63\u8F49\uFF09","\u4E2D\u624B\u8F2A\u9000\u5230\u5DE5\u4EF6\u5916\u5F91\u4EE5\u4E0A\uFF0C\u5927\u624B\u8F2A\u8B93\u5200\u5C16\u8F15\u78B0\u7AEF\u9762\uFF0C\u5927\u624B\u8F2A\u523B\u5EA6\u6B78\u96F6\u3001\u6578\u503C\u6B78\u96F6","\u4E2D\u624B\u8F2A\u9000\u5200\u96E2\u958B\u5DE5\u4EF6\uFF0C\u5927\u624B\u8F2A\u5F80\u593E\u982D\u9032 20 \u683C\uFF082.0 mm\uFF09","\u4E2D\u624B\u8F2A\u4E00\u683C\u4E00\u683C\u5F80\u4E2D\u5FC3\u9032\u5200\uFF0C\u8ECA\u904E\u4E2D\u5FC3\uFF08\xD8 \u8B8A\u6210 0 \u4EE5\u4E0B\uFF09\u624D\u7B97\u8ECA\u5B8C","\u505C\u8ECA\uFF0C\u7528\u5361\u5C3A\u6DF1\u5EA6\u687F\u91CF\u4F38\u51FA\u9577\u5EA6\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]},{id:2,title:"\u55AE\u4E00\u5916\u5F91",focus:"\u4E2D\u624B\u8F2A\u7684\u76F4\u5F91\u523B\u5EA6\u3001\u80CC\u9699",stock:{dia:40,stick:100,grip:40},target:[{dia:36,len:60},{dia:40,len:100}],feats:[{type:"dia",key:"D",name:"\u5916\u5F91 \xD8D",nominal:36,tol:.05,from:5,to:55},{type:"step",key:"L",name:"\u9577\u5EA6 L",nominal:60,tol:.1,small:36,big:40}],steps:["\u4E3B\u8EF8\u6B63\u8F49\uFF1B\u5200\u5C16\u8F15\u78B0\u5916\u5F91\uFF08\xD840\uFF09\uFF0C\u4E2D\u624B\u8F2A\u523B\u5EA6\u6B78\u96F6\u3001\u6578\u503C\u6B78\u96F6\uFF0C\u5927\u624B\u8F2A\u9000\u5230\u7AEF\u9762\u5916","\u5200\u5C16\u8F15\u78B0\u7AEF\u9762\uFF0C\u5927\u624B\u8F2A\u523B\u5EA6\u6B78\u96F6\u3001\u6578\u503C\u6B78\u96F6\uFF08\u9577\u5EA6\u5F9E\u9019\u88E1\u7B97\uFF09","\u4E2D\u624B\u8F2A\u9032 50 \u683C\uFF08\xD82.00\uFF09\uFF0C\u5927\u624B\u8F2A\u8ECA\u5230 600 \u683C\uFF0860 mm\uFF09\u505C\uFF0C\u9000\u51FA\u4F86","\u518D\u9032 50 \u683C\u8ECA\u7B2C\u4E8C\u5200\uFF0C\u5230 \xD836.00\u3002\u6CE8\u610F\uFF1A\u4E2D\u624B\u8F2A\u63DB\u65B9\u5411\u8981\u5148\u8F49\u904E\u80CC\u9699","\u505C\u8ECA\uFF0C\u7528\u5361\u5C3A\u91CF\u5916\u5F91\u548C\u9577\u5EA6\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]},{id:3,title:"\u968E\u68AF\u8EF8",focus:"\u5927\u624B\u8F2A\u63A7\u5236\u9577\u5EA6",stock:{dia:40,stick:100,grip:40},target:[{dia:30,len:30},{dia:36,len:60},{dia:40,len:100}],feats:[{type:"dia",key:"D1",name:"\u5916\u5F91 \xD8D1",nominal:30,tol:.05,from:3,to:27},{type:"step",key:"L1",name:"\u9577\u5EA6 L1",nominal:30,tol:.1,small:30,big:36},{type:"dia",key:"D2",name:"\u5916\u5F91 \xD8D2",nominal:36,tol:.05,from:33,to:57},{type:"step",key:"L2",name:"\u9577\u5EA6 L2",nominal:60,tol:.1,small:36,big:40}],steps:["\u5148\u8ECA\u5927\u7684\uFF1A\xD836 \u9577 60\uFF08\u540C\u7B49\u7D1A 2\uFF09","\u518D\u8ECA\u5C0F\u7684\uFF1A\xD830 \u9577 30\u3002\u6BCF\u5200\u5403 \xD82.00\uFF0850 \u683C\uFF09\u4EE5\u5167","\u9577\u5EA6\u7528\u5927\u624B\u8F2A\u523B\u5EA6\u63A7\u5236\uFF1A\u78B0\u7AEF\u9762\u6B78\u96F6\u5F8C\uFF0C30 mm = 300 \u683C","\u505C\u8ECA\uFF0C\u91CF \xD8D1\u3001L1\u3001\xD8D2\u3001L2\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]},{id:4,title:"\u9310\u5EA6",focus:"\u8907\u5F0F\u5200\u5EA7\u7684\u89D2\u5EA6\u548C\u5C0F\u624B\u8F2A",stock:{dia:40,stick:100,grip:40},target:[{taper:[33,40],len:40},{dia:40,len:100}],feats:[{type:"diaAt",key:"d",name:"\u5C0F\u5F91 \xD8d\uFF08\u7AEF\u9762\uFF09",nominal:33,tol:.1,at:0},{type:"taperLen",key:"L",name:"\u9310\u9577 L",nominal:40,tol:.3,big:40},{type:"angle",key:"A",name:"\u9310\u5EA6\u534A\u89D2 \u03B1",nominal:5,tol:.25,from:5,to:30,unit:"\xB0"}],steps:["\u5C0F\u5200\u5EA7\u89D2\u5EA6\u8A2D \u22125\xB0\uFF08\u524D\u9032\u6642\u5200\u5C16\u5F80\u5916\u8D70 \u2192 \u8D8A\u9760\u593E\u982D\u8D8A\u7C97\uFF09","\u4E3B\u8EF8\u6B63\u8F49\uFF1B\u5927\u624B\u8F2A\u3001\u4E2D\u624B\u8F2A\u628A\u5200\u5C16\u653E\u5230\u7AEF\u9762\u3001\xD833 \u7684\u4F4D\u7F6E\uFF08\u5C0F\u5F91\uFF09","\u53EA\u8F49\u5C0F\u624B\u8F2A\u5F80\u524D\uFF08+\uFF09\u9032\u7D66\uFF0C\u5200\u5C16\u6703\u6CBF 5\xB0 \u659C\u7DDA\u5F80\u593E\u982D\u3001\u5F80\u5916\u8D70","\u5403\u5200\u592A\u6DF1\u6703\u65B7\u5200\uFF1A\u53EF\u4EE5\u5148\u5728 \xD835 \u8ECA\u4E00\u5200\uFF0C\u518D\u56DE\u5230 \xD833 \u8ECA\u7B2C\u4E8C\u5200","\u505C\u8ECA\uFF0C\u91CF\u5C0F\u5F91\u3001\u9310\u9577\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]}],Xa=(i,e)=>i.radiusAt(e);function cd(i,e){let t=i.endX();for(let n=i.idx(t);n>i.idx(0);n--)if(i.r[n]>=e-1e-9)return n===i.idx(t)?null:i.x(n);return 0}function Qf(i,e){let t=i.endX();switch(e.type){case"len":{let n=t;return{actual:n,err:n-e.nominal,ok:Math.abs(n-e.nominal)<=e.tol+1e-9}}case"flat":{let n=Xa(i,t),s=i.maxDia(t-3,t)/2,r=n>=s*.95,a=0;if(!r)for(let o=i.idx(t);o>0&&i.r[o]<s*.95;o--)a=t-i.x(o-1);return{actual:r?"\u5E73\u6574":`\u4E2D\u5FC3\u51F8\u9EDE \xD8${(2*n).toFixed(2)}\u3001\u9577 ${a.toFixed(2)}`,ok:r,text:r?"\u6709\u8ECA\u5230\u4E2D\u5FC3":"\u6C92\u6709\u8ECA\u904E\u4E2D\u5FC3"}}case"dia":{let n=t-e.to,s=t-e.from,r=1/0,a=-1/0;for(let l=Math.max(0,i.idx(n));l<=Math.min(i.n-1,i.idx(s));l++)r=Math.min(r,2*i.r[l]),a=Math.max(a,2*i.r[l]);if(!isFinite(r))return{actual:null,ok:!1,text:"\u91CF\u4E0D\u5230\uFF08\u5DE5\u4EF6\u592A\u77ED\uFF09"};let o=Math.abs(a-e.nominal)>Math.abs(r-e.nominal)?a:r;return{actual:o,min:r,max:a,err:o-e.nominal,ok:Math.abs(a-e.nominal)<=e.tol+1e-9&&Math.abs(r-e.nominal)<=e.tol+1e-9}}case"diaAt":{let n=2*Xa(i,t-e.at);return{actual:n,err:n-e.nominal,ok:Math.abs(n-e.nominal)<=e.tol+1e-9}}case"step":{let n=(e.small+e.big)/4,s=cd(i,n);if(s===null)return{actual:null,ok:!1,text:"\u627E\u4E0D\u5230\u80A9\u90E8\uFF08\u7AEF\u9762\u5C31\u662F\u5927\u5F91\uFF09"};let r=t-s;return{actual:r,err:r-e.nominal,ok:Math.abs(r-e.nominal)<=e.tol+1e-9}}case"taperLen":{let n=cd(i,e.big/2-.002);if(n===null)return{actual:null,ok:!1,text:"\u7AEF\u9762\u5C31\u662F\u5927\u5F91\uFF0C\u6C92\u6709\u9310\u5EA6"};let s=t-n;return{actual:s,err:s-e.nominal,ok:Math.abs(s-e.nominal)<=e.tol+1e-9}}case"angle":{let n=2*Xa(i,t-e.from),s=2*Xa(i,t-e.to),r=Math.atan((s-n)/2/(e.to-e.from))*180/Math.PI;return{actual:r,err:r-e.nominal,ok:Math.abs(r-e.nominal)<=e.tol+1e-9}}}return{actual:null,ok:!1}}function hd(i,e){let t=e.feats.map(n=>({...n,...Qf(i,n)}));return{items:t,pass:t.every(n=>n.ok)}}function ud(i){return i.actual===null||i.actual===void 0?"\u2014":typeof i.actual=="string"?i.actual:i.unit==="\xB0"?i.actual.toFixed(2)+"\xB0":i.actual.toFixed(2)}function Ri(i){if(i.type==="flat")return"\u8ECA\u5230\u4E2D\u5FC3";let e=i.unit||"";return`${i.type==="dia"||i.type==="diaAt"?"\xD8":""}${i.nominal.toFixed(i.unit?1:2)}${e} \xB1${i.tol}${e}`}var dd=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild},md="lathe.practice",pd=()=>{try{return JSON.parse(localStorage.getItem(md)||"{}")}catch{return{}}},eg=i=>{try{localStorage.setItem(md,JSON.stringify(i))}catch{}};function tg(i,e=560,t=230){let n=[],s=0;for(let R of i.target){let[F,k]=R.taper?R.taper:[R.dia,R.dia];n.push({x0:s,x1:R.len,d0:F,d1:k}),s=R.len}let r=s,a=Math.max(...n.map(R=>Math.max(R.d0,R.d1))),o=Math.max(1,i.feats.filter(R=>R.type==="step"||R.type==="taperLen"||R.type==="len").length),l=i.feats.filter(R=>R.type==="dia"||R.type==="diaAt"||R.type==="angle").length,c=i.feats.some(R=>R.type==="flat"),h=34+26*o+(c?18:0),d=22+16*l,u=Math.min((e-120)/r,(t-h-d)/a),p=e-40,f=t-d-a*u/2,v=R=>p-R*u,m=R=>f-R*u,g="",_=Math.min(10*u,12);g+=`<rect x="${v(r)-26}" y="${m(a/2)-_}" width="26" height="${a*u+2*_}" fill="#5f6872" opacity=".55"/>`,g+=`<text x="${v(r)-13}" y="${m(a/2)-_-4}" class="t s" text-anchor="middle">\u593E\u722A</text>`;let x=`M${v(r)},${m(0)} `,b=[];for(let R=n.length-1;R>=0;R--){let F=n[R];b.push([F.x1,F.d1/2],[F.x0,F.d0/2])}for(let[R,F]of b)x+=`L${v(R)},${m(F)} `;x+=`L${v(0)},${m(0)} `;for(let R=b.length-1;R>=0;R--)x+=`L${v(b[R][0])},${m(-b[R][1])} `;x+="Z",g+=`<path d="${x}" fill="#dfe6ee" stroke="#e6edf3" stroke-width="1.5"/>`;for(let R of n)R.x1<r&&(g+=`<line x1="${v(R.x1)}" y1="${m(R.d1/2)}" x2="${v(R.x1)}" y2="${m(-R.d1/2)}" stroke="#9aa6b2"/>`);g+=`<line x1="${v(r)-30}" y1="${f}" x2="${p+20}" y2="${f}" stroke="#ffd166" stroke-dasharray="10 3 2 3" stroke-width=".8"/>`;let w=(R,F,k,j,X="")=>{let K=Math.min(R,F),C=Math.max(R,F);return`<line x1="${K}" y1="${k}" x2="${C}" y2="${k}" class="dim"/><path d="M${K},${k} l7,-3 v6 Z M${C},${k} l-7,-3 v6 Z" class="arw"/><text x="${(K+C)/2}" y="${k-5}" class="t ${X}" text-anchor="middle">${j}</text>`},S=0,M=()=>m(-a/2)+17+16*S++,U=(R,F,k,j)=>{let X=`<line x1="${R}" y1="${F}" x2="${R}" y2="${k}" class="dim"/><path d="M${R},${F} l-3,7 h6 Z M${R},${k} l-3,-7 h6 Z" class="arw"/>`;if(j){let K=M();X+=`<line x1="${R}" y1="${k}" x2="${R}" y2="${K-11}" class="ext"/><text x="${R}" y="${K}" class="t" text-anchor="middle">${j}</text>`}return X},I=0;for(let R of i.feats)if(R.type==="len"){let F=m(a/2)-26;g+=`<line x1="${v(r)}" y1="${m(a/2)-4}" x2="${v(r)}" y2="${F-6}" class="ext"/><line x1="${p}" y1="${m(a/2)-4}" x2="${p}" y2="${F-6}" class="ext"/>`,g+=w(v(r),p,F,`${R.key} = ${Ri(R)}`)}else if(R.type==="step"||R.type==="taperLen"){let F=m(a/2)-22-I*26;I++,g+=`<line x1="${v(R.nominal)}" y1="${m(a/2)-2}" x2="${v(R.nominal)}" y2="${F-6}" class="ext"/><line x1="${p}" y1="${m(0)-2}" x2="${p}" y2="${F-6}" class="ext"/>`,g+=w(v(R.nominal),p,F,`${R.key} = ${Ri(R)}`)}else if(R.type==="dia"){let F=v((R.from+R.to)/2);g+=U(F,m(R.nominal/2),m(-R.nominal/2),`${R.key} ${Ri(R)}`)}else R.type==="diaAt"?(g+=U(p+12,m(R.nominal/2),m(-R.nominal/2),""),g+=`<text x="${p+16}" y="${M()}" class="t" text-anchor="end">${R.key} = ${Ri(R)}\uFF08\u7AEF\u9762\u8655\uFF09</text>`):R.type==="angle"?g+=`<text x="${p+16}" y="${M()}" class="t a" text-anchor="end">${R.key} = ${Ri(R)}\uFF08\u5C0F\u5200\u5EA7 \u2212${R.nominal}\xB0\uFF09</text>`:R.type==="flat"&&(g+=`<text x="${p+4}" y="${m(a/2)-50}" class="t a" text-anchor="end">\u7AEF\u9762\u8ECA\u5230\u4E2D\u5FC3\uFF08\u4E0D\u7559\u51F8\u9EDE\uFF09</text>`);return`<svg viewBox="0 0 ${e} ${t}" class="drawing" xmlns="http://www.w3.org/2000/svg">${g}</svg>`}function fd({machine:i,work:e,panelUI:t,caliper:n,chuck4:s,learn:r,setView:a,getCrashes:o}){let l={view:"off",level:null,t0:0,crash0:0,log0:0,result:null,chuck:"3",rpm:null},c=dd('<div id="practice" class="modal"><div class="panel box"></div></div>');document.body.appendChild(c);let h=c.querySelector(".box"),d=dd(`
    <div id="prbar" class="panel">
      <span class="pr-title"></span>
      <span class="pr-stat"></span>
      <button class="pr-draw">\u{1F4C4} \u5716\u9762</button>
      <button class="pr-submit">\u2705 \u4EA4\u4EF6\u8A55\u5206</button>
      <button class="pr-quit">\u2716 \u7D50\u675F</button>
    </div>`);document.body.appendChild(d),d.querySelector(".pr-draw").onclick=()=>u("brief"),d.querySelector(".pr-submit").onclick=()=>_(),d.querySelector(".pr-quit").onclick=()=>{l.level=null,d.classList.remove("open"),document.body.classList.remove("practicing"),b()};function u(w){if(l.view=w,c.classList.toggle("open",w!=="off"&&w!=="run"),w==="gate"&&(h.innerHTML=`
        <h3>\u{1F3AF} \u7DF4\u7FD2\u6A21\u5F0F</h3>
        <p class="pr-p">\u8981\u5148\u901A\u904E\u300C\u627E\u96F6\u4EF6\u5C0F\u6E2C\u9A57\u300D\uFF0C\u8A8D\u5F97\u8ECA\u5E8A\u7684\u96F6\u4EF6\uFF0C\u624D\u80FD\u9032\u5165\u7DF4\u7FD2\u6A21\u5F0F\u3002</p>
        <div class="btns"><button class="ok go">\u53BB\u505A\u5C0F\u6E2C\u9A57</button><button class="cancel">\u53D6\u6D88</button></div>`,h.querySelector(".go").onclick=()=>{u("off"),n.isOpen&&n.close(),r.startQuiz()},h.querySelector(".cancel").onclick=()=>u("off")),w==="list"){let S=pd();h.innerHTML=`
        <h3>\u{1F3AF} \u7DF4\u7FD2\u6A21\u5F0F\uFF1A\u9078\u984C\u76EE</h3>
        <div class="pr-list">${kc.map(M=>{let U=S[M.id],I=U?U.pass?'<span class="pr-badge ok">\u2714 \u5408\u683C</span>':`<span class="pr-badge bad">\u7DF4\u7FD2\u904E ${U.tries} \u6B21</span>`:"";return`<button class="pr-card" data-id="${M.id}"><span class="lv">\u7B49\u7D1A ${M.id}</span><b>${M.title}</b>${I}<small>${M.focus}</small></button>`}).join("")}</div>
        <div class="btns"><button class="cancel">\u95DC\u9589</button></div>`,h.querySelectorAll(".pr-card").forEach(M=>M.onclick=()=>{l.level=kc.find(U=>U.id===+M.dataset.id),u("brief")}),h.querySelector(".cancel").onclick=()=>u(l.level&&document.body.classList.contains("practicing")?"run":"off")}if(w==="brief"){let S=l.level,M=document.body.classList.contains("practicing");h.innerHTML=`
        <h3>\u7B49\u7D1A ${S.id}\uFF1A${S.title} <small>\u7DF4\u7FD2\u91CD\u9EDE\uFF1A${S.focus}</small></h3>
        ${tg(S)}
        <div class="pr-stock">\u6750\u6599\uFF1A${Fn(e.mat).name} \xD8${S.stock.dia} \u5713\u68D2\uFF0C\u4F38\u51FA\u593E\u722A ${S.stock.stick} mm\uFF5C\u55AE\u4F4D mm</div>
        ${M?"":'<div class="pr-chuck">\u593E\u982D\uFF1A<button data-c="3">\u4E09\u722A</button><button data-c="4">\u56DB\u722A\uFF08\u8981\u5148\u6821\u6B63\uFF09</button></div>'}
        <ol class="pr-steps">${S.steps.map(I=>`<li>${I}</li>`).join("")}</ol>
        <div class="btns">${M?'<button class="ok back">\u56DE\u53BB\u8ECA\u524A</button>':'<button class="ok start">\u958B\u59CB\u7DF4\u7FD2\uFF08\u63DB\u65B0\u6599\uFF09</button><button class="cancel">\u63DB\u4E00\u984C</button>'}</div>`,h.querySelector(".start")?.addEventListener("click",f),h.querySelector(".cancel")?.addEventListener("click",()=>u("list")),h.querySelector(".back")?.addEventListener("click",()=>u("run"));let U=()=>h.querySelectorAll(".pr-chuck button").forEach(I=>I.classList.toggle("on",I.dataset.c===l.chuck));h.querySelectorAll(".pr-chuck button").forEach(I=>I.onclick=()=>{l.chuck=I.dataset.c,U(),b()}),U()}w==="rpm"&&v(),w==="result"&&x(),b()}function p(){if(!Uc()){u("gate");return}if(document.body.classList.contains("practicing")&&l.level){u("brief");return}u("list")}function f(){let w=l.level;n.isOpen&&n.close(),r.mode!=="off"&&r.setMode("off"),i.home();let S=t.changeWork(w.stock.dia,w.stock.stick,w.stock.grip,void 0,l.chuck,{noCal:!0});if(S){t.msg(S,"bad");return}l.t0=performance.now(),l.crash0=o(),l.log0=n.log.length,document.body.classList.add("practicing"),d.classList.add("open"),d.querySelector(".pr-title").textContent=`\u{1F3AF} \u7B49\u7D1A ${w.id}\uFF1A${w.title}`,a("all");let M=ri(e.mat,t.cs.tool,"rough",e.dia0);l.rpm={ans:M,pick:null,tries:0,firstOk:null},u("rpm"),g()}function v(){let w=l.rpm,S=w.ans,M=e.dia0,U=sr.find(R=>R.key===t.cs.tool)?.name||"";h.innerHTML=`
      <h3>\u2699 \u958B\u59CB\u524D\uFF1A\u9078\u8F49\u901F <small>V = \u03C0 D N \xF7 1000</small></h3>
      <div class="pr-rpmq">\u6750\u6599 <b>${Fn(e.mat).name}</b>\uFF5C\u5200\u5177 <b>${U}</b>\uFF5C<b>\u7C97\u8ECA</b>\uFF5C\u5DE5\u4EF6\u76F4\u5F91 <b>D = ${M}</b> mm<br>
        \u67E5\u5207\u524A\u901F\u5EA6\u8868\uFF1A<b class="v">V = ${S.V} m/min</b>\u3002\u7B97\u51FA N = 1000 \xD7 V \xF7 (\u03C0 \xD7 D)\uFF0C\u9078<b>\u4E0D\u8D85\u904E\u8A08\u7B97\u503C\u3001\u6700\u63A5\u8FD1</b>\u7684\u90A3\u4E00\u6BB5\uFF1A</div>
      <div class="pr-sp">${Xt.map((R,F)=>`<button data-i="${F}" class="${w.pick===F?F===S.idx?"ok":"bad":""}">${R}</button>`).join("")}</div>
      <div class="pr-rpmmsg"></div>
      <div class="btns"><button class="ok pr-go" ${w.pick===S.idx?"":"disabled"}>\u958B\u59CB\u8ECA\u524A</button></div>`;let I=h.querySelector(".pr-rpmmsg");if(w.pick!==null){let R=`N = 1000 \xD7 ${S.V} \xF7 (\u03C0 \xD7 ${M}) = <b>${Math.round(S.N)}</b> rpm \u2192 \u9078 <b>${S.rpm}</b> rpm\uFF08\u7B2C ${S.idx+1} \u6BB5\uFF09`;w.pick===S.idx?I.innerHTML=`<span class="ok">\u2714 \u5C0D\u4E86\uFF01</span>${R}\uFF1B\u5BE6\u969B V = ${S.Vact.toFixed(1)} m/min`:I.innerHTML=`<span class="bad">\u2718 ${Xt[w.pick]} rpm ${Xt[w.pick]>S.N?"\u592A\u5FEB\u4E86\uFF08\u8D85\u904E\u8A08\u7B97\u503C\uFF09":"\u592A\u6162\u4E86\uFF08\u9084\u6709\u66F4\u63A5\u8FD1\u7684\u4E00\u6BB5\uFF09"}</span><br>\u6B63\u78BA\u7B97\u6CD5\uFF1A${R}\u3002\u518D\u9078\u4E00\u6B21`}h.querySelectorAll(".pr-sp button").forEach(R=>R.onclick=()=>{let F=+R.dataset.i;w.tries++,w.pick=F,w.firstOk===null&&(w.firstOk=F===S.idx),v(),b()}),h.querySelector(".pr-go").onclick=()=>{i.setSpeed(S.idx),u("run"),e.chuck==="4"&&s?.open()}}function m(){let w=o()-l.crash0,S=n.log.slice(0,n.log.length-l.log0);return{crashes:w,meas:S.length,measOk:S.filter(M=>M.ok).length,sec:Math.round((performance.now()-l.t0)/1e3)}}function g(){if(!document.body.classList.contains("practicing"))return;let w=m();d.querySelector(".pr-stat").innerHTML=`\u649E\u5200 <b class="${w.crashes?"red":""}">${w.crashes}</b>\uFF5C\u91CF\u6E2C <b>${w.meas}</b>\uFF5C${Math.floor(w.sec/60)}:${String(w.sec%60).padStart(2,"0")}`,clearTimeout(g.t),g.t=setTimeout(g,500)}function _(){if(i.spindle.on){t.msg("\u4EA4\u4EF6\u524D\u5148\u505C\u8ECA\uFF08\u25A0 \u505C\u6B62\uFF09","bad");return}n.isOpen&&n.close();let w=l.level,S=hd(e,w),M=m();g(),l.result={...S,...M,rpm:l.rpm,cal:e.chuck==="4"&&s?{ok:s.model.ok,adj:s.model.adjusts,tir:s.model.tir??s.model.trueTIR()}:null};let U=pd(),I=U[w.id]||{tries:0,pass:!1};I.tries++,I.pass=I.pass||S.pass;let R=new Date;I.last=`${R.getFullYear()}-${String(R.getMonth()+1).padStart(2,"0")}-${String(R.getDate()).padStart(2,"0")}`,U[w.id]=I,eg(U),u("result")}function x(){let w=l.level,S=l.result;h.innerHTML=`
      <h3>\u{1F4CB} \u8A55\u5206\u7D50\u679C\uFF1A\u7B49\u7D1A ${w.id} ${w.title}</h3>
      <div class="pr-verdict ${S.pass?"ok":"bad"}">${S.pass?"\u{1F389} \u5408\u683C":"\u2718 \u4E0D\u5408\u683C"}</div>
      <table class="pr-table">
        <tr><th>\u9805\u76EE</th><th>\u5716\u9762\u5C3A\u5BF8</th><th>\u5BE6\u969B</th><th>\u8AA4\u5DEE</th><th>\u5224\u5B9A</th></tr>
        ${S.items.map(M=>`<tr class="${M.ok?"ok":"bad"}">
          <td>${M.name}</td><td>${Ri(M)}</td><td>${ud(M)}${M.min!==void 0&&Math.abs(M.max-M.min)>.005?`<small>\uFF08${M.min.toFixed(2)}\uFF5E${M.max.toFixed(2)}\uFF09</small>`:""}</td>
          <td>${typeof M.err=="number"?(M.err>=0?"+":"")+M.err.toFixed((M.unit,2))+(M.unit||""):M.text||""}</td>
          <td>${M.ok?"\u2714":"\u2718"}</td></tr>`).join("")}
      </table>
      <div class="pr-meta">
        \u649E\u5200 <b class="${S.crashes?"red":""}">${S.crashes}</b> \u6B21${S.crashes?"\uFF08\u5BE6\u969B\u4E0A\u6703\u640D\u58DE\u5200\u5177\uFF0C\u8981\u7279\u5225\u5C0F\u5FC3\uFF09":""}\uFF5C
        \u5361\u5C3A\u91CF\u6E2C <b>${S.meas}</b> \u6B21\uFF08\u8B80\u5C0D ${S.measOk} \u6B21\uFF09\uFF5C\u7528\u6642 ${Math.floor(S.sec/60)} \u5206 ${S.sec%60} \u79D2
      </div>
      ${S.rpm?`<div class="pr-meta">\u8F49\u901F\u9078\u64C7 <b class="${S.rpm.firstOk?"okc":"red"}">${S.rpm.firstOk?"\u2714 \u7B2C\u4E00\u6B21\u5C31\u9078\u5C0D":`\u2718 \u9078\u4E86 ${S.rpm.tries} \u6B21\u624D\u5C0D`}</b>\uFF08${S.rpm.ans.rpm} rpm\uFF09</div>`:""}
      ${S.cal?`<div class="pr-meta">\u56DB\u722A\u6821\u6B63 ${S.cal.ok?`<b class="okc">\u2714 \u5408\u683C</b>\uFF1A\u8ABF\u6574 ${S.cal.adj} \u6B21\u3001\u6700\u5F8C\u7E3D\u8DF3\u52D5 <b>${S.cal.tir.toFixed(2)}</b> mm`:'<b class="red">\u2718 \u6C92\u6709\u6821\u6B63</b>'}</div>`:""}
      ${S.meas===0?'<div class="pr-tip">\u{1F4A1} \u4EA4\u4EF6\u524D\u5148\u7528 \u{1F4CF} \u5361\u5C3A\u91CF\u904E\uFF0C\u78BA\u8A8D\u5C3A\u5BF8\u518D\u4EA4\uFF0C\u9019\u662F\u597D\u7FD2\u6163\u3002</div>':""}
      <div class="btns"><button class="ok again">\u540C\u4E00\u984C\u518D\u7DF4\u4E00\u6B21</button><button class="cont">\u7E7C\u7E8C\u8ECA\u9019\u4E00\u4EF6</button><button class="cancel">\u56DE\u984C\u76EE\u5217\u8868</button></div>`,h.querySelector(".again").onclick=()=>f(),h.querySelector(".cont").onclick=()=>u("run"),h.querySelector(".cancel").onclick=()=>{l.level=null,d.classList.remove("open"),document.body.classList.remove("practicing"),u("list")}}function b(){let w=document.body.dataset;w.prView=l.view,w.prLevel=l.level?.id||"",w.prPass=l.result?l.result.pass:"",w.prItems=l.result?JSON.stringify(l.result.items.map(S=>({k:S.key,a:typeof S.actual=="number"?+S.actual.toFixed(3):S.actual,ok:S.ok}))):"",w.prCrashes=l.result?l.result.crashes:"",w.prMeas=l.result?l.result.meas:"",w.prChuck=l.chuck,w.prRpmIdx=l.rpm?l.rpm.ans.idx:"",w.prRpmPick=l.rpm?.pick??"",w.prRpmFirst=l.rpm?.firstOk??""}return b(),{open:p,show:u,get running(){return document.body.classList.contains("practicing")}}}var gd=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild},vd={a:55,b:100};function ng(i,e,t=300,n=270){let r=([l,c])=>`${((l-vd.a)*.95).toFixed(1)},${((c-vd.b)*.95).toFixed(1)}`,a="",o="";return i.forEach((l,c)=>{let h=kn(l),d=h.off,u=h.foot,[p,f,v,m]=u.shank,g=c===e?" on":"",_=[[p,v],[f,v],[f,m],[p,m]].map(([S,M])=>r([S+d.a,M+d.b])).join(" "),x=u.tip.map(([S,M])=>r([S+d.a,M+d.b])).join(" "),[b,w]=r([d.a,d.b]).split(",");a+=`<g transform="rotate(${c*90})" class="tc-st${g}"><polygon points="${_}" class="tc-shank"/></g>`,o+=`<g transform="rotate(${c*90})" class="tc-st${g}" data-k="${c}">
      <polygon points="${x}" class="tc-ins ${h.side==="groove"?"hss":""}"/><circle cx="${b}" cy="${w}" r="2.6" class="tc-tip"/>
      <g transform="translate(-30,-28)"><circle r="10" class="tc-num"/><text y="4.5" text-anchor="middle" transform="rotate(${-c*90+e*90})">${c+1}</text></g>
    </g>`}),`<svg viewBox="${-t/2} ${-n*.62} ${t} ${n}" class="tc-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="${-t/2}" y="${-n*.62}" width="${t}" height="16" class="tc-work"/>
    <text x="${-t/2+6}" y="${-n*.62+12}" class="tc-lab">\u5DE5\u4EF6\uFF08\u4E3B\u8EF8\u4E2D\u5FC3\u7DDA\uFF09</text>
    <text x="${-t/2+4}" y="${n*.38-6}" class="tc-lab">\u2190 \u593E\u982D\u5074</text>
    <text x="${t/2-4}" y="${n*.38-6}" class="tc-lab" text-anchor="end">\u5C3E\u5EA7\u5074 \u2192</text>
    <g class="tc-rot" style="transform: rotate(${-e*90}deg)">
      ${a}
      <rect x="-50" y="-50" width="100" height="100" rx="4" class="tc-post"/>
      <circle r="9" class="tc-bolt"/>
      ${o}
    </g>
  </svg>`}function _d({machine:i,lathe:e,panelUI:t}){let n={slots:[...Ou],active:0,changed:!1},s=()=>n.slots.map(kn),r=()=>kn(n.slots[n.active]),a=gd('<button class="sp-toolbtn" title="\u63DB\u5200\uFF08\u56DB\u65B9\u5200\u5EA7 4 \u500B\u5200\u4F4D\uFF1B\u4E3B\u8EF8\u505C\u6B62\u6642\uFF09">\u{1F527} <span></span></button>');document.querySelector("#spindle .sp-work").after(a);let o=gd(`
    <div id="tooldlg" class="modal">
      <div class="panel box">
        <h3>\u{1F527} \u63DB\u5200\uFF08\u56DB\u65B9\u5200\u5EA7\uFF09</h3>
        <div class="tc-body">
          <div class="tc-left"><div class="tc-view"></div><div class="tc-cap">\u5F9E\u4E0A\u9762\u5F80\u4E0B\u770B\uFF1A\u4EAE\u9EC3\u8272\u90A3\u4E00\u628A\u671D\u5411\u5DE5\u4EF6\uFF0C\u5C31\u662F\u73FE\u5728\u7528\u7684\u5200</div></div>
          <div class="tc-right">
            <table class="tc-tbl"><tr><th>\u5200\u4F4D</th><th>\u88DD\u54EA\u4E00\u628A\u5200</th><th></th></tr>
              ${[0,1,2,3].map(v=>`<tr data-k="${v}"><th>${v+1} \u865F</th><td><select data-k="${v}">${Nu.map(m=>`<option value="${m}">${m}\u3000${Ua[m].name}</option>`).join("")}</select></td><td class="tc-mark"></td></tr>`).join("")}
            </table>
            <div class="tc-info"></div>
            <div class="tc-height">\u2714 \u5DF2\u5C0D\u597D\u4E2D\u5FC3\u9AD8\u5EA6</div>
          </div>
        </div>
        <div class="err"></div>
        <div class="btns"><button class="tc-turn">\u21BB \u8F49\u5200\u5EA7\uFF08\u4E0B\u4E00\u500B\u5200\u4F4D\uFF09</button><button class="ok">\u5B8C\u6210</button></div>
      </div>
    </div>`);document.body.appendChild(o);let l=v=>o.querySelector(v);function c(){let v=r();a.querySelector("span").innerHTML=`${n.active+1}\u865F<i class="nm"> ${v.name}</i>`,a.title=`\u76EE\u524D\uFF1A${n.active+1} \u865F\u5200\u4F4D ${v.key} ${v.name}\uFF08${v.model}\uFF09
\u6309\u4E00\u4E0B\u63DB\u5200\uFF08\u4E3B\u8EF8\u505C\u6B62\u6642\uFF09`,l(".tc-view").innerHTML=ng(n.slots,n.active),o.querySelectorAll(".tc-tbl tr[data-k]").forEach(m=>{let g=+m.dataset.k;m.classList.toggle("on",g===n.active),m.querySelector("select").value=n.slots[g],m.querySelector(".tc-mark").textContent=g===n.active?"\u25C0 \u4F7F\u7528\u4E2D":""}),l(".tc-info").innerHTML=`<b>${v.key} ${v.name}</b>\u3000${v.model}<br>\u7528\u9014\uFF1A${v.use}\uFF5C\u5200\u5C16\uFF1A${v.shape}`+(v.side==="groove"?'<br><span class="warn">\u26A0 \u5207\u69FD\u5200\u53EA\u80FD\u7528\u4E2D\u624B\u8F2A\u76F4\u76F4\u9032\u5200\uFF0C\u4E0D\u80FD\u7528\u5927\u624B\u8F2A\u5F9E\u5074\u9762\u63A8</span>':"")+(v.key==="03"?'<br><span class="warn">\u9019\u6B21\u53EA\u5207 60\xB0 V \u5F62\u6E9D\uFF08\u8ECA\u87BA\u7D0B\u4E4B\u5F8C\u518D\u505A\uFF09</span>':""),f()}function h(v){l(".err").textContent=v||""}function d(){t.msg(`\u63DB\u6210 ${n.active+1} \u865F ${r().name}\uFF1A\u5200\u5C16\u4F4D\u7F6E\u4E0D\u4E00\u6A23\uFF0C\u8981\u91CD\u65B0\u78B0\u5200\u3001\u523B\u5EA6\u6B78\u96F6`,"warn")}function u(v){if(i.spindle.on)return"\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5200\uFF0C\u8ACB\u5148\u505C\u8ECA";if(v===n.active)return null;let m=i.setTool(kn(n.slots[v]));return m||(n.active=v,n.changed=!0,e?.setTurret(n.slots,s(),n.active),c(),d(),null)}function p(v,m){if(i.spindle.on)return"\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5200\uFF0C\u8ACB\u5148\u505C\u8ECA";if(!Ua[m])return"\u6C92\u6709\u9019\u628A\u5200";if(v===n.active){let g=i.setTool(kn(m));if(g)return g;n.changed=!0}return n.slots[v]=m,e?.setTurret(n.slots,s(),n.active),c(),v===n.active&&d(),null}a.onclick=()=>{if(i.spindle.on){t.msg("\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5200\uFF0C\u8ACB\u5148\u505C\u8ECA","bad");return}if(document.body.classList.contains("measuring")){t.msg("\u91CF\u6E2C\u4E2D\u4E0D\u80FD\u63DB\u5200\uFF0C\u8ACB\u5148\u6536\u8D77\u5361\u5C3A","bad");return}h(""),c(),o.classList.add("open")},l(".ok").onclick=()=>o.classList.remove("open"),l(".tc-turn").onclick=()=>{h(u((n.active+1)%4))},o.querySelectorAll("select").forEach(v=>v.addEventListener("change",()=>{let m=p(+v.dataset.k,v.value);m?(h(m),c()):h("")}));function f(){let v=document.body.dataset;v.toolKey=r().key,v.toolSlot=n.active+1,v.toolSlots=n.slots.join(","),v.toolOpen=o.classList.contains("open"),e&&(v.turret3d=(e.turretAngle()/(Math.PI/2)).toFixed(3))}return document.addEventListener("test:toolturn",()=>{document.body.dataset.toolErr=u(+document.body.dataset.toolTurn-1)||""}),document.addEventListener("test:toolset",()=>{let[v,m]=document.body.dataset.toolSet.split(",");document.body.dataset.toolErr=p(+v-1,m)||""}),i.setTool(kn(n.slots[0])),e?.setTurret(n.slots,s(),n.active),c(),setInterval(f,250),{turnTo:u,mount:p,get active(){return n.active},get slots(){return n.slots},current:r}}var xd=.02,ig=[2,3,0,1],Bc=class{constructor(e=Math.random){this.reset(e)}reset(e=Math.random){let t=300+e()*1200,n=(Math.floor(e()*4)*90+20+e()*50)*Math.PI/180,s=r=>Math.round(r/10)*10+Math.sign(r)*Math.round(e()*9);this.e=[s(t*Math.cos(n)),s(t*Math.sin(n))],this.slack=[0,0,0,0],this.adjusts=0,this.ok=!1,this.tir=null}setE(e,t){this.e=[Math.round(e*1e3),Math.round(t*1e3)],this.ok=!1}dial(e){let t=e*Math.PI/180;return(this.e[0]*Math.cos(t)+this.e[1]*Math.sin(t))/1e3}ecc(){return Math.hypot(this.e[0],this.e[1])/1e3}trueTIR(){return 2*this.ecc()}allTight(){return this.slack.every(e=>e===0)}loosen(e,t){let n=Math.round(t*1e3);return this.slack[e]+n>3e3?"\u9B06\u592A\u591A\u4E86\uFF0C\u5DE5\u4EF6\u6703\u6389\u4E0B\u4F86":(this.slack[e]+=n,this.ok=!1,null)}tighten(e,t){let n=Math.round(t*1e3),s=Math.min(this.slack[e],n),r=n-s,a=ig[e];if(r>0&&this.slack[a]<r)return`\u5C0D\u9762\u7684 ${a+1} \u865F\u722A\u8981\u5148\u9B06\u958B\uFF08\u9084\u8981\u518D\u9B06 ${((r-this.slack[a])/1e3).toFixed(2)} mm\uFF09\uFF0C\u624D\u9396\u5F97\u4E0B\u53BB`;if(this.slack[e]-=s,r>0){this.slack[a]-=r;let o=e%2,l=e<2?-1:1;this.e[o]+=l*r,this.adjusts++}return this.ok=!1,null}sweep(){let e=1/0,t=-1/0;for(let n=0;n<360;n+=2){let s=this.dial(n);e=Math.min(e,s),t=Math.max(t,s)}return{min:e,max:t,tir:t-e}}},Fc=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild};function yd(i,e,t){let n=Math.min(devicePixelRatio||1,2);i.width=Math.round(e*n),i.height=Math.round(t*n),i.style.width=e+"px",i.style.height=t+"px";let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s}function Md({machine:i,work:e,lathe:t,panelUI:n}){let s=new Bc,r={open:!1,deg:0,rec:null,step:.05,tol:xd,anim:0,how:!1};e.chuck=e.chuck||"3";let a=Fc('<button class="sp-c4" title="\u56DB\u722A\u593E\u982D\u6821\u6B63\uFF08\u6307\u793A\u9336\uFF09">\u{1F3AF} \u6821\u6B63</button>');document.querySelector("#spindle .sp-row2 .sp-tip").before(a),a.onclick=()=>S(),i.interlock=()=>e.chuck==="4"&&!s.ok?"\u56DB\u722A\u593E\u982D\u8981\u5148\u6821\u6B63\uFF08\u6309 \u{1F3AF} \u6821\u6B63\uFF09":null;let o=Fc(`
    <div id="c4dlg" class="modal">
      <div class="panel box">
        <h3>\u{1F3AF} \u56DB\u722A\u593E\u982D\u6821\u6B63 <small>\u91DD\u76E4\u6307\u793A\u9336\u3000\u6BCF\u683C 0.01 mm</small></h3>
        <div class="c4-body">
          <div class="c4-left">
            <canvas class="c4-chuck" title="\u62D6\u66F3\uFF1A\u7528\u624B\u6162\u6162\u8F49\u593E\u982D\uFF08\u5BE6\u969B\u4E0A\u8981\u6253\u7A7A\u6A94\u3001\u7528\u624B\u8F49\uFF09"></canvas>
            <div class="c4-rot"><button data-d="-15">\u27F2 15\xB0</button><button data-d="-1">\u27F2 1\xB0</button><button data-d="1">1\xB0 \u27F3</button><button data-d="15">15\xB0 \u27F3</button></div>
            <div class="c4-go">\u8F49\u5230\u9336\u4E0B\uFF1A${[1,2,3,4].map(C=>`<button data-j="${C-1}">${C} \u865F\u722A</button>`).join("")}</div>
          </div>
          <div class="c4-right">
            <canvas class="c4-dial"></canvas>
            <div class="c4-rec"></div>
            <div class="c4-jaws">
              <div class="c4-step">\u6BCF\u6B21\u8ABF ${[.01,.05,.1].map(C=>`<button data-s="${C}">${C.toFixed(2)}</button>`).join("")} mm</div>
              ${[0,1,2,3].map(C=>`<div class="c4-jaw" data-j="${C}"><b>${C+1} \u865F\u722A</b><button class="lo" data-j="${C}">\u9B06</button><button class="ti" data-j="${C}">\u7DCA</button><span class="sl"></span></div>`).join("")}
            </div>
          </div>
        </div>
        <div class="c4-msg"></div>
        <div class="btns"><button class="c4-how">\u600E\u9EBC\u6821\uFF1F</button><button class="ok c4-check">\u2714 \u6AA2\u67E5\uFF08\u8F49\u4E00\u5708\uFF09</button><button class="c4-close">\u95DC\u9589</button></div>
      </div>
    </div>`);document.body.appendChild(o);let l=C=>o.querySelector(C),c=l(".c4-chuck"),h=l(".c4-dial"),d,u,p={};function f(){let C=document.body.classList.contains("mobile");p=C&&document.body.classList.contains("land")?{c:180,dw:230,dh:120}:C?{c:200,dw:220,dh:150}:{c:280,dw:300,dh:210},d=yd(c,p.c,p.c),u=yd(h,p.dw,p.dh)}let v=()=>s.dial(r.deg);function m(C){r.rec||(r.rec={min:C,max:C}),r.rec.min=Math.min(r.rec.min,C),r.rec.max=Math.max(r.rec.max,C)}function g(C){r.deg=((r.deg+C)%360+360)%360,m(v()),w()}function _(C,Q=""){let te=l(".c4-msg");te.innerHTML=C,te.className="c4-msg "+Q}function x(){let C=d,Q=p.c,te=Q/2,de=Q/2+8,B=Q*.36;C.clearRect(0,0,Q,Q),C.fillStyle="#18202a",C.fillRect(0,0,Q,Q);let W=r.deg*Math.PI/180,ie=(T,O)=>[te+T*Math.cos(O),de-T*Math.sin(O)];C.beginPath(),C.arc(te,de,B,0,7),C.fillStyle="#6b7580",C.fill(),C.strokeStyle="#3c4652",C.lineWidth=2,C.stroke();let ae=15,pe=s.e[0]/1e3*ae,le=s.e[1]/1e3*ae,P=Math.PI/2+W,L=W,H=te+(pe*Math.cos(P)+le*Math.cos(L))*B/40,E=de-(pe*Math.sin(P)+le*Math.sin(L))*B/40,A=B*.42;for(let T=0;T<4;T++){let O=Math.PI/2-T*Math.PI/2+W,V=(H-te)*Math.cos(O)-(E-de)*Math.sin(O),se=A+V+s.slack[T]/1e3*ae*B/40,G=B*.16;C.save(),C.translate(te,de),C.rotate(-O),C.fillStyle=s.slack[T]?"#b45309":"#3a424b",C.strokeStyle="#1e2530",C.lineWidth=1,C.fillRect(se,-G/2,B*.5,G),C.strokeRect(se,-G/2,B*.5,G),C.restore();let[$,ee]=ie(B+13,O);C.fillStyle=T===0?"#ffd166":"#e6edf3",C.font="bold 13px Arial",C.textAlign="center",C.textBaseline="middle",C.fillText(String(T+1),$,ee)}C.beginPath(),C.arc(H,E,A,0,7),C.fillStyle="#c9d3dc",C.fill(),C.strokeStyle="#8b98a6",C.stroke(),C.strokeStyle="#ef4444",C.lineWidth=1.2,C.beginPath(),C.moveTo(te-7,de),C.lineTo(te+7,de),C.moveTo(te,de-7),C.lineTo(te,de+7),C.stroke(),C.beginPath(),C.arc(H,E,3,0,7),C.fillStyle="#3b82f6",C.fill();let N=E-A;C.fillStyle="#ffd166",C.fillRect(te-2,4,4,Math.max(0,N-4)),C.beginPath(),C.arc(te,N,3.5,0,7),C.fill(),C.fillStyle="#8fa1b5",C.font='11px "Microsoft JhengHei", sans-serif',C.textAlign="left",C.textBaseline="top",C.fillText(`\u593E\u982D ${Math.round(r.deg)}\xB0`,6,4),C.textAlign="right",C.fillText("\u504F\u5FC3\u653E\u5927 15 \u500D",Q-6,4),C.fillStyle="#ef4444",C.fillText("+ \u4E3B\u8EF8\u4E2D\u5FC3",Q-6,Q-30),C.fillStyle="#60a5fa",C.fillText("\u25CF \u5DE5\u4EF6\u4E2D\u5FC3",Q-6,Q-16)}function b(){let C=u,Q=p.dw,te=p.dh;C.clearRect(0,0,Q,te),C.fillStyle="#18202a",C.fillRect(0,0,Q,te);let de=v(),B=te/2-14,W=B+16,ie=te/2;rr(C,W,ie,B,(de%1+1)%1),C.fillStyle="#e6edf3",C.font=`bold ${Math.round(te*.1)}px Consolas, monospace`,C.textAlign="left",C.textBaseline="middle";let ae=W+B*1.12+10;C.fillStyle="#8fa1b5",C.font=`${Math.round(te*.075)}px "Microsoft JhengHei", sans-serif`,C.fillText("\u9336\u91DD\u8B80\u6578",ae,ie-te*.22),C.fillStyle="#ffd166",C.font=`bold ${Math.round(te*.11)}px Consolas, monospace`,C.fillText(`${de>=0?"+":""}${de.toFixed(2)}`,ae,ie-te*.06),C.fillStyle="#8fa1b5",C.font=`${Math.round(te*.075)}px "Microsoft JhengHei", sans-serif`,C.fillText("mm",ae,ie+te*.1)}function w(){if(!r.open)return;x(),b();let C=r.rec;l(".c4-rec").innerHTML=C?`\u6700\u9AD8 <b>${C.max>=0?"+":""}${C.max.toFixed(2)}</b>\u3000\u6700\u4F4E <b>${C.min>=0?"+":""}${C.min.toFixed(2)}</b>\u3000\u5DEE <b class="d">${(C.max-C.min).toFixed(2)}</b> mm <button class="c4-clr">\u91CD\u65B0\u8A18\u9304</button>`:"\u8F49\u593E\u982D\uFF0C\u6700\u9AD8\u3001\u6700\u4F4E\u6703\u8A18\u4E0B\u4F86",l(".c4-clr")?.addEventListener("click",()=>{r.rec=null,m(v()),w()}),o.querySelectorAll(".c4-step button").forEach(Q=>Q.classList.toggle("on",+Q.dataset.s===r.step)),o.querySelectorAll(".c4-jaw").forEach(Q=>{let te=+Q.dataset.j,de=s.slack[te];Q.querySelector(".sl").textContent=de?`\u9B06\u958B ${(de/1e3).toFixed(2)}`:"\u9396\u7DCA",Q.classList.toggle("loose",de>0)}),t?.setChuck("4",s.e.map(Q=>Q/1e3),r.deg),K()}function S(){if(e.chuck!=="4"){n.msg("\u73FE\u5728\u662F\u4E09\u722A\u593E\u982D\uFF0C\u4E0D\u7528\u6821\u6B63","ok");return}if(i.spindle.on){n.msg("\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u6821\u6B63\uFF0C\u8ACB\u5148\u505C\u8ECA","bad");return}r.open=!0,o.classList.add("open"),f(),r.rec=null,m(v()),_(s.ok?`\u2714 \u5DF2\u7D93\u6821\u6B63\u597D\u4E86\uFF08\u7E3D\u8DF3\u52D5 ${s.tir.toFixed(2)} mm\uFF09`:"\u7528\u624B\u8F49\u593E\u982D\uFF0C\u770B\u9336\u91DD\u6700\u9AD8\u3001\u6700\u4F4E\u5728\u54EA\u4E00\u722A\u3002\u6309\u300C\u600E\u9EBC\u6821\uFF1F\u300D\u770B\u6B65\u9A5F",s.ok?"ok":""),w()}function M(){r.open=!1,o.classList.remove("open"),t?.setChuck(e.chuck,s.e.map(C=>C/1e3),0),e.chuck==="4"&&!s.ok&&n.msg("\u56DB\u722A\u593E\u982D\u9084\u6C92\u6821\u6B63\u597D\uFF1A\u4E0D\u80FD\u958B\u4E3B\u8EF8","bad"),K(),U()}function U(){a.style.display=e.chuck==="4"?"":"none",a.classList.toggle("need",e.chuck==="4"&&!s.ok),a.textContent=e.chuck==="4"&&s.ok?"\u{1F3AF} \u5DF2\u6821\u6B63":"\u{1F3AF} \u6821\u6B63"}function I(){if(r.anim)return;let C=performance.now(),Q=r.deg;r.rec=null;let te=()=>{let de=Math.min(1,(performance.now()-C)/1200);if(r.deg=(Q+360*de)%360,m(v()),w(),de<1){r.anim=requestAnimationFrame(te);return}r.anim=0;let B=s.sweep(),W=+B.tir.toFixed(3);if(!s.allTight()){_(`\u2718 \u9084\u6709\u722A\u6C92\u6709\u9396\u7DCA\uFF08${s.slack.map((ie,ae)=>ie?`${ae+1} \u865F`:"").filter(Boolean).join("\u3001")}\uFF09\uFF1A\u8ECA\u524A\u6642\u5DE5\u4EF6\u6703\u98DB\u51FA\u4F86\uFF0C\u6BCF\u4E00\u722A\u90FD\u8981\u9396\u7DCA`,"bad");return}W<=r.tol+1e-9?(s.ok=!0,s.tir=W,_(`\u2714 \u6821\u6B63\u5B8C\u6210\uFF01\u7E3D\u8DF3\u52D5 <b>${W.toFixed(2)} mm</b>\uFF08\u5408\u683C \u2264 ${r.tol.toFixed(2)}\uFF09\uFF0C\u8ABF\u6574\u4E86 ${s.adjusts} \u6B21`,"ok"),U(),K(),setTimeout(()=>{r.open&&s.ok&&M()},1500)):_(`\u2718 \u7E3D\u8DF3\u52D5 ${W.toFixed(2)} mm\uFF0C\u9084\u8981 \u2264 ${r.tol.toFixed(2)} mm\u3002\u8F49\u5230\u6700\u9AD8\u9EDE\uFF0C\u770B\u662F\u54EA\u4E00\u722A\uFF0C\u628A\u504F\u5FC3\u91CF\uFF08\u9336\u5DEE\u7684\u4E00\u534A\uFF09\u8ABF\u56DE\u4F86`,"bad")};te()}function R(){r.how=!0,_(`\u{1F4D6} <b>\u56DB\u722A\u6821\u6B63\u6B65\u9A5F</b><br>
      \u2460 \u8F49\u593E\u982D\uFF0C\u8B93 <b>1 \u865F\u722A</b>\u5728\u9336\u4E0B\u9762\uFF0C\u8A18\u8B80\u6578\uFF1B\u518D\u8F49\u5230 <b>3 \u865F\u722A</b>\uFF0C\u8A18\u8B80\u6578\u3002<br>
      \u2461 \u8B80\u6578\u5DEE\u7684<b>\u4E00\u534A</b>\u5C31\u662F\u504F\u5FC3\u91CF\u3002\u8B80\u6578\u5927\u7684\u90A3\u4E00\u722A = \u5DE5\u4EF6\u504F\u5411\u90A3\u908A \u2192 <b>\u5148\u9B06\u5C0D\u9762\u90A3\u4E00\u722A\uFF0C\u518D\u9396\u8B80\u6578\u5927\u7684\u90A3\u4E00\u722A</b>\uFF0C\u9396\u9032\u53BB\u504F\u5FC3\u91CF\u90A3\u9EBC\u591A\u3002<br>
      \u2462 1-3 \u65B9\u5411\u8ABF\u597D\uFF0C\u63DB <b>2 \u865F\u30014 \u865F\u722A</b>\u4E00\u6A23\u505A\u3002<br>
      \u2463 \u5168\u90E8\u722A\u90FD\u9396\u7DCA\uFF0C\u6309\u300C\u2714 \u6AA2\u67E5\u300D\u8F49\u4E00\u6574\u5708\uFF1A\u7E3D\u8DF3\u52D5 \u2264 ${r.tol.toFixed(2)} mm \u5C31\u5408\u683C\u3002<br>
      <small>\u4F8B\uFF1A1 \u865F\u722A\u5728\u9336\u4E0B +0.40\u30013 \u865F\u722A \u22120.20 \u2192 \u5DEE 0.60\uFF0C\u504F\u5FC3 0.30\uFF1A\u5148\u9B06 3 \u865F\u722A 0.30\uFF0C\u518D\u9396 1 \u865F\u722A 0.30\u3002</small>`,"how")}o.querySelectorAll(".c4-rot button").forEach(C=>C.onclick=()=>g(+C.dataset.d)),o.querySelectorAll(".c4-go button").forEach(C=>C.onclick=()=>{r.deg=+C.dataset.j*90%360,m(v()),w()}),o.querySelectorAll(".c4-step button").forEach(C=>C.onclick=()=>{r.step=+C.dataset.s,w()}),o.querySelectorAll(".c4-jaw .lo").forEach(C=>C.onclick=()=>{let Q=s.loosen(+C.dataset.j,r.step);_(Q||`${+C.dataset.j+1} \u865F\u722A\u9B06\u958B ${r.step.toFixed(2)} mm`,Q?"bad":""),w(),U()}),o.querySelectorAll(".c4-jaw .ti").forEach(C=>C.onclick=()=>{let Q=+C.dataset.j,te=s.tighten(Q,r.step);_(te||`${Q+1} \u865F\u722A\u9396\u7DCA ${r.step.toFixed(2)} mm`,te?"bad":""),r.rec=null,m(v()),w(),U()}),l(".c4-check").onclick=()=>I(),l(".c4-how").onclick=()=>R(),l(".c4-close").onclick=()=>M();let F=null,k=C=>{let Q=c.getBoundingClientRect();return Math.atan2(-(C.clientY-Q.top-(p.c/2+8)),C.clientX-Q.left-p.c/2)*180/Math.PI};c.addEventListener("pointerdown",C=>{F=k(C),c.setPointerCapture(C.pointerId)}),c.addEventListener("pointermove",C=>{if(F===null)return;let Q=k(C),te=Q-F;te>180&&(te-=360),te<-180&&(te+=360),F=Q,g(te)}),c.addEventListener("pointerup",()=>{F=null}),addEventListener("resize",()=>{r.open&&(f(),w())});let j=document.getElementById("settings");if(j){let C=Fc('<label class="sw c4-tol">\u56DB\u722A\u6821\u6B63\u5408\u683C\uFF1A\u7E3D\u8DF3\u52D5 \u2264 <input type="number" name="c4tol" min="0.01" max="0.2" step="0.01"> mm</label>');j.querySelector(".hint").before(C);let Q=C.querySelector("input");Q.value=r.tol.toFixed(2),Q.addEventListener("change",()=>{r.tol=Math.max(.01,Math.min(.2,Math.round((+Q.value||xd)*100)/100)),Q.value=r.tol.toFixed(2),K()})}function X(C,Q={}){e.chuck=C==="4"?"4":"3",e.chuck==="4"?s.reset():s.ok=!1,r.deg=0,t?.setChuck(e.chuck,s.e.map(te=>te/1e3),0),U(),K(),e.chuck==="4"&&!Q.noCal&&setTimeout(S,50)}function K(){let C=document.body.dataset;C.chuck=e.chuck,C.c4Ok=s.ok,C.c4Open=r.open,C.c4E=s.e.join(","),C.c4Slack=s.slack.join(","),C.c4Adj=s.adjusts,C.c4Deg=Math.round(r.deg),C.c4Dial=v().toFixed(3),C.c4Tir=s.tir??"",C.c4Tol=r.tol}return document.addEventListener("test:c4set",()=>{let[C,Q]=document.body.dataset.c4Set.split(",").map(Number);s.setE(C,Q),s.slack=[0,0,0,0],s.adjusts=0,r.rec=null,w(),U(),K()}),U(),K(),{open:S,close:M,onWork:X,model:s,get isOpen(){return r.open},get tol(){return r.tol}}}var Ve=i=>document.getElementById(i),zn={ready:!1,gl:!1,info:null,frames:0},bd=new URLSearchParams(location.search).get("mobile"),Et=bd!==null?bd==="1":/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&Math.min(innerWidth,innerHeight)<820;Et&&document.body.classList.add("mobile");Ve("dev").textContent=Et?"\u624B\u6A5F\uFF0F\u5E73\u677F":navigator.maxTouchPoints>1?"\u5E73\u677F\uFF08\u96FB\u8166\u7248\u9762\uFF09":"\u96FB\u8166";var We=new Ia,Lt=new Da(40,100,40),Td=new za,xs={last:-1,count:0,vol:0};We.guard=zu(Lt,{onCut:(i,e)=>{xs.last=performance.now(),xs.count++,xs.vol+=i,ut?.emitChips(e,i)}});window.__lathe={machine:We,work:Lt,status:zn};var sg=Ve("view"),pn,ut,Rt,Bn,Sn;try{pn=new sa({antialias:!0}),zn.gl=!0,Ve("gl").textContent="WebGL \u6B63\u5E38"}catch{Ve("gl").textContent="\u4E0D\u652F\u63F4 WebGL"}var ai={carriage:0,cross:0,compound:0},wd={all:()=>Et&&innerHeight>innerWidth?{pos:[330,900,3300],target:[230,-320,0]}:{pos:[420,650,2150],target:[230,-280,0]},measure:()=>{let i=Lt.endX();return Et?{pos:[i*.5,160,520],target:[i*.5,-60,0]}:{pos:[i*.45,120,360],target:[i*.45,-55,0]}},learn:()=>Et&&innerWidth>innerHeight?{pos:[-330,700,2800],target:[-330,-560,0]}:Et?{pos:[250,750,3800],target:[250,-1250,0]}:{pos:[-60,640,2500],target:[-60,-360,0]},tool:()=>{let i=We.tip();return{pos:[i.x-75,120,i.r+165],target:[i.x+8,-4,i.r*.55]}},top:()=>{let i=We.tip(),e=-140,t=Math.max(i.x+160,Lt.endX()+80),n=innerHeight>innerWidth,s=Math.max(900,(t-e)*(n?4.2:2.1)),r=(e+t)/2,a=Math.max(40,i.r*.5);return{pos:[r,s,a+.5],target:[r,0,a]}}},mn=null;function ar(i){let e=wd[i]();Rt&&(mn={t:0,p0:Rt.position.clone(),t0:Bn.target.clone(),p1:new D(...e.pos),t1:new D(...e.target)},document.querySelectorAll("[data-view]").forEach(t=>t.classList.toggle("on",t.dataset.view===i)))}if(pn){pn.setPixelRatio(Math.min(devicePixelRatio,2)),pn.setSize(innerWidth,innerHeight),sg.appendChild(pn.domElement);let i=new aa;i.background=new Ce(2765890),i.fog=new ra(2765890,3500,7e3),Rt=new Nt(Et?50:38,innerWidth/innerHeight,5,9e3),Bn=new Pa(Rt,pn.domElement),Bn.enableDamping=!0,Bn.maxDistance=4e3,Bn.minDistance=150;let e=wd.all();Rt.position.set(...e.pos),Bn.target.set(...e.target),i.add(new Ma(16777215,3818576,1));let t=new er(16777215,1.45);t.position.set(500,1200,900),i.add(t);let n=new er(12571903,.45);n.position.set(-800,300,-600),i.add(n),ut=Hu(i),ut.syncWork(Lt),ut.update(We),Sn=Qu({lathe:ut,camera:Rt,controls:Bn,canvas:pn.domElement,setView:ar});let s=pn.domElement,r={wheelCarriage:"carriage",wheelCross:"cross",wheelCompound:"compound"},a=null;s.addEventListener("pointerdown",h=>{a={x:h.clientX,y:h.clientY}}),s.addEventListener("pointerup",h=>{if(!a||Math.hypot(h.clientX-a.x,h.clientY-a.y)>6){a=null;return}if(a=null,Sn.mode!=="off"||document.body.classList.contains("measuring"))return;let d=s.getBoundingClientRect(),u=r[ut.pick({x:(h.clientX-d.left)/d.width*2-1,y:-(h.clientY-d.top)/d.height*2+1},Rt)];u&&(ai[u]=1,Et?($a(u,!0),document.body.classList.remove("wpmin")):ft[u].open())});let o=new ba,l=0,c=0;pn.setAnimationLoop(()=>{let h=o.getDelta();ut.spin(We,h),ut.syncWork(Lt),ut.stepChips(h),ut.stepTurret(h),Td.frame(We.rpm,performance.now()-xs.last<150,h);for(let d in ai)ai[d]=Math.max(0,ai[d]-h*1.6),ut.wheels[d].rimMat.emissiveIntensity=ai[d]*.9;if(mn){mn.t=Math.min(1,mn.t+h*1.8);let d=1-Math.pow(1-mn.t,3);Rt.position.lerpVectors(mn.p0,mn.p1,d),Bn.target.lerpVectors(mn.t0,mn.t1,d),mn.t>=1&&(mn=null)}Bn.update(),Sn.frame(),pn.render(i,Rt),zn.frames++,l+=h,c++,l>=1&&(Ve("fps").textContent=Math.round(c/l),l=0,c=0)}),addEventListener("resize",()=>{Rt.aspect=innerWidth/innerHeight,Rt.updateProjectionMatrix(),pn.setSize(innerWidth,innerHeight),Hc=""})}var ft={},Vc=i=>{ai[i]=1,$a(i,!1)},Ad=Ve("wheelbar"),rg=(i,e)=>{Ad.querySelector(`[data-wheel="${i}"]`)?.classList.toggle("on",e),qa()},Gc={float:!Et,onToggle:rg};ft.carriage=new ms(We,"carriage",Et?Ve("dock-left"):document.body,Vc,Gc);ft.compound=new ms(We,"compound",Et?Ve("dock-left"):document.body,Vc,Gc);ft.cross=new ms(We,"cross",Et?Ve("dock-right"):document.body,Vc,Gc);var ag=i=>`<svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="16" fill="none" stroke="${i}" stroke-width="4"/>`+[0,120,240].map(e=>`<line x1="20" y1="20" x2="${20+14*Math.cos(e*Math.PI/180-Math.PI/2)}" y2="${20+14*Math.sin(e*Math.PI/180-Math.PI/2)}" stroke="#a9b4c0" stroke-width="3"/>`).join("")+`<circle cx="20" cy="20" r="4.5" fill="#a9b4c0"/><circle cx="20" cy="6" r="3.2" fill="#111" stroke="${i}" stroke-width="1.5"/></svg>`;for(let i of["carriage","cross","compound"]){let e=Qe[i],t=document.createElement("button");t.dataset.wheel=i,t.style.setProperty("--c",e.color),t.title=`${e.name}\uFF08${e.part}\uFF09\uFF1A\u9EDE\u4E00\u4E0B\u6253\u958B\uFF0F\u95DC\u9589\u624B\u8F2A\u8996\u7A97`,t.innerHTML=ag(e.color)+`<span>${e.name}</span>`,t.addEventListener("click",()=>ft[i].toggle()),Ad.appendChild(t)}function Cd(){if(Et)return;let i=ft.carriage.el.offsetWidth||360,e=Ic();ft.carriage.open({x:84,y:e}),ft.compound.open({x:84+i+10,y:e}),ft.cross.open({x:innerWidth-i-10,y:e})}window.__lathe.openWheels=Cd;document.addEventListener("test:openwheels",Cd);var Li=td({machine:We,work:Lt,sound:Td,lathe:ut}),og=_d({machine:We,lathe:ut,panelUI:Li});window.__lathe.toolUI=og;var Wc=Md({machine:We,work:Lt,lathe:ut,panelUI:Li});Li.hooks.onWork=(i,e)=>Wc.onWork(i,e);window.__lathe.chuck4=Wc;var ys=ld({machine:We,work:Lt,lathe:ut,setView:ar}),lg=fd({machine:We,work:Lt,panelUI:Li,caliper:ys,chuck4:Wc,learn:Sn||{mode:"off",setMode(){},startQuiz(){}},setView:ar,getCrashes:()=>Li.crashes});Ve("btn-practice").addEventListener("click",()=>lg.open());Ve("btn-cal").addEventListener("click",()=>{if(ys.isOpen){ys.close(),ar("all");return}Sn&&Sn.mode!=="off"&&Sn.setMode("off");let i=ys.open();i&&Li.msg(i,"bad")});We.on(()=>{ut?.update(We);for(let i in ft)ft[i].draw();qa()});var Sd="cross";function $a(i,e=!0){if(!(!document.body.classList.contains("mobile")||!e)){i===Sd&&e==="tap"?document.body.classList.toggle("wpmin"):e==="tap"&&document.body.classList.remove("wpmin"),Sd=i;for(let t in ft)ft[t].el.classList.toggle("show",t===i);document.querySelectorAll("#tabs button").forEach(t=>t.classList.toggle("on",t.dataset.key===i)),cg()}}document.querySelectorAll("#tabs button").forEach(i=>{i.style.setProperty("--c",Qe[i.dataset.key].color),i.addEventListener("click",()=>$a(i.dataset.key,"tap"))});$a("cross");if(Et){Ve("topbar").querySelector(".title").firstChild.textContent="\u8ECA\u5E8A\u6A21\u64EC\u5668 ",Ve("btn-learn").textContent="\u{1F50D} \u8A8D\u8B58";let i=Ve("more");for(let e of["#viewsel","#btn-backlash","#btn-set","#btn-help","#conn"]){let t=document.querySelector(e);t&&i.appendChild(t)}Ve("btn-more").addEventListener("click",e=>{e.stopPropagation(),i.classList.toggle("open"),Ve("btn-more").classList.toggle("on",i.classList.contains("open"))}),i.addEventListener("click",e=>{e.target.closest("button")&&(i.classList.remove("open"),Ve("btn-more").classList.remove("on"))}),addEventListener("pointerdown",e=>{i.classList.contains("open")&&!e.target.closest("#more, #btn-more")&&(i.classList.remove("open"),Ve("btn-more").classList.remove("on"))})}function ja(){let i=Et&&innerWidth>innerHeight,e=document.body.classList.contains("land");document.body.classList.toggle("land",i);let t=`${i}:${innerHeight<=600}`;if(e!==i||t!==ja.sz)for(let n in ft)ft[n].resize(),ft[n].draw();ja.sz=t,Xc()}var zc=i=>i&&getComputedStyle(i).display!=="none"&&i.getBoundingClientRect().height>0,Hc="";function Xc(){let i=innerWidth,e=innerHeight,t=0,n=e,s=0,r=i,a=document.body.classList.contains("learning")||document.body.classList.contains("measuring");if(Et&&!a){let d=document.body.classList.contains("land"),u=Ve("topbar").getBoundingClientRect().bottom,p=zc(Ve("spindle"))?Ve("spindle").getBoundingClientRect():null,f=zc(Ve("prbar"))?Ve("prbar").getBoundingClientRect():null,v=[...document.querySelectorAll(".wheelpanel.show")].map(m=>m.getBoundingClientRect());zc(Ve("tabs"))&&v.push(Ve("tabs").getBoundingClientRect()),document.body.style.setProperty("--spb",Math.round(p?p.bottom+4:u+4)+"px"),d?(t=Math.max(u,p?p.bottom:0,f?f.bottom:0),v.length&&(r=Math.min(...v.map(m=>m.left))-4)):(t=Math.max(u,p?p.bottom:0,f?f.bottom:0),v.length&&(n=Math.min(...v.map(m=>m.top))))}let o=Math.round(i/2-(s+r)/2),l=Math.round(e/2-(t+n)/2),c=!Et||a?1:document.body.classList.contains("land")?Math.min(1,1.3*Math.min((r-s)/i,(n-t)/e)):.85,h=`${i}x${e}:${o},${l}:${c.toFixed(3)}`;h===Hc||!Rt||(Hc=h,Rt.zoom=c,o||l?Rt.setViewOffset(i,e,o,l,i,e):Rt.clearViewOffset(),Rt.updateProjectionMatrix(),document.body.dataset.viewOff=`${o},${l}`,document.body.dataset.freeArea=`${Math.round(s)},${Math.round(t)},${Math.round(r)},${Math.round(n)}`)}var Ed=0;function cg(){clearTimeout(Ed),Ed=setTimeout(Xc,30)}addEventListener("resize",ja);setInterval(Xc,400);ja();addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||document.body.classList.contains("measuring"))return;let e=i.shiftKey?10:i.ctrlKey?.5:1,n={ArrowLeft:["carriage",e],ArrowRight:["carriage",-e],ArrowUp:["cross",e],ArrowDown:["cross",-e],KeyZ:["compound",e],KeyX:["compound",-e]}[i.code];n&&(i.preventDefault(),ft[n[0]].turn(n[1]))});document.querySelectorAll("[data-view]").forEach(i=>i.addEventListener("click",()=>ar(i.dataset.view)));document.querySelector('[data-view="all"]').classList.add("on");Ve("conn").addEventListener("click",()=>Ve("info").classList.toggle("open"));Ve("btn-help").addEventListener("click",()=>Ve("help").classList.toggle("open"));Ve("btn-learn").addEventListener("click",()=>{Sn&&(ys.isOpen&&ys.close(),Sn.setMode(Sn.mode==="off"?"learn":"off"))});Ve("help").addEventListener("click",()=>Ve("help").classList.remove("open"));function qa(){let i=document.body.dataset;i.ready=zn.ready,i.gl=zn.gl,i.frames=zn.frames,i.info=zn.info?1:0;for(let t of["carriage","cross","compound"]){let n=We.reading(t);i[t+"Ticks"]=We.ticks[t],i[t+"Since"]=n.since,i[t+"Ring"]=n.ring,i[t+"Zero"]=We.zero[t],i[t+"Count0"]=We.count0[t]}let e=We.tip();i.tipX=e.x.toFixed(4),i.tipDia=e.dia.toFixed(4),i.carriageX=We.carriageX().toFixed(4),i.crossR=We.crossR().toFixed(4),i.compoundS=We.compoundS().toFixed(4),i.angle=We.angle;for(let t of["carriage","cross","compound"])i[t+"Slide"]=We.slide[t];if(i.backlashOn=We.backlashOn,i.backlash=JSON.stringify(We.backlash),i.spindleOn=We.spindle.on,i.spindleDir=We.spindle.dir,i.rpm=We.rpm,i.speedIdx=We.spindle.idx,i.alarm=We.alarm?.kind||"",i.crashes=Li.crashes,i.workDia0=Lt.dia0,i.workStick=Lt.stick,i.workGrip=Lt.grip,i.workEnd=Lt.endX().toFixed(3),i.workVer=Lt.version,i.cuts=xs.count,i.cutVol=xs.vol.toFixed(1),i.qx!==void 0&&i.qx!==""&&(i.qdia=Lt.diameterAt(+i.qx).toFixed(4)),ut){let t=ut.tipWorld();i.tip3dX=t.x.toFixed(4),i.tip3dDia=(2*t.r).toFixed(4),i.tip3dY=t.y.toFixed(4),i.carriage3d=ut.parts.carriage.position.x.toFixed(4);for(let n of["carriage","cross","compound"])i[n+"Rot"]=ut.wheels[n].spin.rotation.z.toFixed(6);i.glow=Object.keys(ai).filter(n=>ai[n]>0).join(","),i.wheelOpen=Object.keys(ft).filter(n=>ft[n].isOpen&&(Et?ft[n].el.classList.contains("show"):!0)).join(","),i.chips=ut.chipCount(),i.spinRot=ut.spindle.rotation.x.toFixed(4)}}setInterval(qa,200);async function Rd(){try{let e=await(await fetch("api/info",{cache:"no-store"})).json();zn.info=e,Ve("ver").textContent=e.version,Ve("cip").textContent=e.client_ip;let t=Ve("conn");t.textContent="\u5DF2\u9023\u7DDA",t.title="\u9EDE\u4E00\u4E0B\u770B\u7248\u672C\u8CC7\u8A0A",t.className="pill ok"}catch{let e=Ve("conn");e.textContent="\u9023\u7DDA\u4E2D\u65B7",e.className="pill bad"}}Rd();setInterval(Rd,5e3);zn.ready=!0;qa();
