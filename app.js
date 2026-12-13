var yo="170",bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Qu=0,ed=1,td=2;var pi=100,nd=101,id=102;var rd=200,sd=201,ad=202,od=203,Mo=204,bo=205,ld=206,cd=207,hd=208,ud=209,dd=210,pd=211,md=212,fd=213,gd=214,vd=0,_d=1,xd=2,yd=3,Md=4,bd=5,Sd=6,Ed=7;var Gh=300,Yi=301,$i=302,So=303,Eo=304,ca=306,To=1e3,Rr=1001,wo=1002,fn=1003,Td=1004;var $r=1005;var Un=1006,Ba=1007;var Gi=1008;var Jn=1009,Wh=1010,Xh=1011,Cr=1012,Kl=1013,gi=1014,bn=1015,Gr=1016,Ql=1017,ec=1018,Zi=1020,jh=35902,qh=1021,Yh=1022,Sn=1023,$h=1024,Zh=1025,Pr=1026,Ji=1027,tc=1028,nc=1029,Jh=1030,ic=1031;var rc=1033,ws=33776,As=33777,Rs=33778,Cs=33779,Ao=35840,Ro=35841,Co=35842,Po=35843,Lo=36196,Io=37492,Do=37496,Uo=37808,No=37809,Oo=37810,Fo=37811,Bo=37812,ko=37813,zo=37814,Ho=37815,Vo=37816,Go=37817,Wo=37818,Xo=37819,jo=37820,qo=37821,Ps=36492,Yo=36494,$o=36495,Kh=36283,Zo=36284,Jo=36285,Ko=36286;var Ls=2300,Qo=2301,ka=2302,Pc=2400,Lc=2401,Ic=2402;var Hi="",Qt="srgb",rr="srgb-linear",ha="linear",Ke="srgb";var Ai=7680;var wd=512,Ad=513,Rd=514,Cd=515,Pd=516,Ld=517,Id=518,Dd=519,Dc=35044,Qh=35048;var Uc="300 es",Ki=2e3,Is=2001,On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=1234567,Xi=Math.PI/180,Lr=180/Math.PI;function Ei(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&n]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function el(i,e){return(i%e+e)%e}function Er(i,e,t){return(1-t)*i+t*e}function Vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var eu={DEG2RAD:Xi,RAD2DEG:Lr,generateUUID:Ei,clamp:_t,euclideanModulo:el,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Er,damp:function(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(el(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Nc=i);let e=Nc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Xi},radToDeg:function(i){return i*Lr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),m=s((n-e)/2),f=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*f,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*f,a*c);break;case"ZYZ":i.set(l*f,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ot,denormalize:Vi},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],f=n[8],M=r[0],p=r[3],g=r[6],_=r[1],v=r[4],y=r[7],E=r[2],S=r[5],N=r[8];return s[0]=o*M+a*_+l*E,s[3]=o*p+a*v+l*S,s[6]=o*g+a*y+l*N,s[1]=c*M+h*_+d*E,s[4]=c*p+h*v+d*S,s[7]=c*g+h*y+d*N,s[2]=u*M+m*_+f*E,s[5]=u*p+m*v+f*S,s[8]=u*g+m*y+f*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,m=c*s-o*l,f=t*d+n*u+r*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/f;return e[0]=d*M,e[1]=(r*c-h*n)*M,e[2]=(a*n-r*o)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=m*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new Fe;function tu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Ds("canvas");return i.style.display="block",i}var Oc={};function Sr(i){i in Oc||(Oc[i]=!0,console.warn(i))}var Ye={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ke&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ke&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function ji(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Fc=[.64,.33,.3,.6,.15,.06],Bc=[.2126,.7152,.0722],kc=[.3127,.329],zc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ri;Ye.define({[rr]:{primaries:Fc,whitePoint:kc,transfer:ha,toXYZ:zc,fromXYZ:Hc,luminanceCoefficients:Bc,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:Fc,whitePoint:kc,transfer:Ke,toXYZ:zc,fromXYZ:Hc,luminanceCoefficients:Bc,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});var tl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Ds("canvas")),Ri.width=e.width,Ri.height=e.height;let n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=255*Nn(s[o]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Nn(t[n]/255)):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nd=0,Us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ha(r[o].image)):s.push(Ha(r[o]))}else s=Ha(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Od=0,Yt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ei(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x=e.x-Math.floor(e.x);break;case Rr:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y=e.y-Math.floor(e.y);break;case Rr:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=Gh,Yt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],f=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(m+1)/2,E=(g+1)/2,S=(h+u)/4,N=(d+M)/4,B=(f+p)/4;return v>y&&v>E?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=S/n,s=N/n):y>E?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=B/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=N/s,r=B/s),this.set(n,r,s,t),this}let _=Math.sqrt((p-f)*(p-f)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-f)/_,this.y=(d-M)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Yt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Us(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[o+0],m=s[o+1],f=s[o+2],M=s[o+3];if(a===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(a===1)return e[t+0]=u,e[t+1]=m,e[t+2]=f,void(e[t+3]=M);if(d!==M||l!==u||c!==m||h!==f){let p=1-a,g=l*u+c*m+h*f+d*M,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,g*_);p=Math.sin(p*S)/E,a=Math.sin(a*S)/E}let y=a*_;if(l=l*p+u*y,c=c*p+m*y,h=h*p+f*y,d=d*p+M*y,p===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[o],u=s[o+1],m=s[o+2],f=s[o+3];return e[t]=a*f+h*d+l*m-c*u,e[t+1]=l*f+h*u+c*d-a*m,e[t+2]=c*f+h*m+a*u-l*d,e[t+3]=h*f-a*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),d=a(s/2),u=l(n/2),m=l(r/2),f=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"YXZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"ZXY":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"ZYX":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"YZX":this._x=u*h*d+c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d-u*m*f;break;case"XZY":this._x=u*h*d-c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d+u*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new R,Vc=new $t,Ht=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),Jr.subVectors(this.max,mr),Ci.subVectors(e.a,mr),Pi.subVectors(e.b,mr),Li.subVectors(e.c,mr),Gn.subVectors(Pi,Ci),Wn.subVectors(Li,Pi),ai.subVectors(Ci,Li);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ai.z,ai.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ai.z,0,-ai.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ai.y,ai.x,0];return!!Ga(t,Ci,Pi,Li,Jr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ga(t,Ci,Pi,Li,Jr)&&(Kr.crossVectors(Gn,Wn),t=[Kr.x,Kr.y,Kr.z],Ga(t,Ci,Pi,Li,Jr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(un).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new R,new R,new R,new R,new R,new R,new R,new R],un=new R,Zr=new Ht,Ci=new R,Pi=new R,Li=new R,Gn=new R,Wn=new R,ai=new R,mr=new R,Jr=new R,Kr=new R,oi=new R;function Ga(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){oi.fromArray(i,s);let a=r.x*Math.abs(oi.x)+r.y*Math.abs(oi.y)+r.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fd=new Ht,fr=new R,Wa=new R,vn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Wa)),this.expandByPoint(fr.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new R,Xa=new R,Qr=new R,Xn=new R,ja=new R,es=new R,qa=new R,Bn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xa.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Xa);let s=.5*e.distanceTo(t),o=-this.direction.dot(Qr),a=Xn.dot(this.direction),l=-Xn.dot(Qr),c=Xn.lengthSq(),h=Math.abs(1-o*o),d,u,m,f;if(h>0)if(d=o*l-a,u=o*a-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let M=1/h;d*=M,u*=M,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Xa).addScaledVector(Qr,u),m}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r?null:((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>r?null:((a>n||n!=n)&&(n=a),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,r,s){ja.subVectors(t,e),es.subVectors(n,e),qa.crossVectors(ja,es);let o,a=this.direction.dot(qa);if(a>0){if(r)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}Xn.subVectors(this.origin,e);let l=o*this.direction.dot(es.crossVectors(Xn,es));if(l<0)return null;let c=o*this.direction.dot(ja.cross(Xn));if(c<0||l+c>a)return null;let h=-o*Xn.dot(qa);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,r,s,o,a,l,c,h,d,u,m,f,M,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,d,u,m,f,M,p)}set(e,t,n,r,s,o,a,l,c,h,d,u,m,f,M,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=m,g[7]=f,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),o=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,m=o*d,f=a*h,M=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+f*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=f+m*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,f=c*h,M=c*d;t[0]=u+M*a,t[4]=f*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-f,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,f=c*h,M=c*d;t[0]=u-M*a,t[4]=-o*d,t[8]=f+m*a,t[1]=m+f*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,m=o*d,f=a*h,M=a*d;t[0]=l*h,t[4]=f*c-m,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=m*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,m=o*c,f=a*l,M=a*c;t[0]=l*h,t[4]=M-u*d,t[8]=f*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+f,t[10]=u-M*d}else if(e.order==="XZY"){let u=o*l,m=o*c,f=a*l,M=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=o*h,t[9]=m*d-f,t[2]=f*d-m,t[6]=a*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,kd)}lookAt(e,t,n){let r=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),jn.crossVectors(n,jt),jn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),jn.crossVectors(n,jt)),jn.normalize(),ts.crossVectors(jt,jn),r[0]=jn.x,r[4]=ts.x,r[8]=jt.x,r[1]=jn.y,r[5]=ts.y,r[9]=jt.y,r[2]=jn.z,r[6]=ts.z,r[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],f=n[2],M=n[6],p=n[10],g=n[14],_=n[3],v=n[7],y=n[11],E=n[15],S=r[0],N=r[4],B=r[8],H=r[12],P=r[1],G=r[5],z=r[9],$=r[13],j=r[2],J=r[6],ee=r[10],se=r[14],re=r[3],de=r[7],k=r[11],F=r[15];return s[0]=o*S+a*P+l*j+c*re,s[4]=o*N+a*G+l*J+c*de,s[8]=o*B+a*z+l*ee+c*k,s[12]=o*H+a*$+l*se+c*F,s[1]=h*S+d*P+u*j+m*re,s[5]=h*N+d*G+u*J+m*de,s[9]=h*B+d*z+u*ee+m*k,s[13]=h*H+d*$+u*se+m*F,s[2]=f*S+M*P+p*j+g*re,s[6]=f*N+M*G+p*J+g*de,s[10]=f*B+M*z+p*ee+g*k,s[14]=f*H+M*$+p*se+g*F,s[3]=_*S+v*P+y*j+E*re,s[7]=_*N+v*G+y*J+E*de,s[11]=_*B+v*z+y*ee+E*k,s[15]=_*H+v*$+y*se+E*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14];return e[3]*(+s*l*d-r*c*d-s*a*u+n*c*u+r*a*m-n*l*m)+e[7]*(+t*l*m-t*c*u+s*o*u-r*o*m+r*c*h-s*l*h)+e[11]*(+t*c*d-t*a*m-s*o*d+n*o*m+s*a*h-n*c*h)+e[15]*(-r*a*h-t*l*d+t*a*u+r*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],f=e[12],M=e[13],p=e[14],g=e[15],_=d*p*c-M*u*c+M*l*m-a*p*m-d*l*g+a*u*g,v=f*u*c-h*p*c-f*l*m+o*p*m+h*l*g-o*u*g,y=h*M*c-f*d*c+f*a*m-o*M*m-h*a*g+o*d*g,E=f*d*l-h*M*l-f*a*u+o*M*u+h*a*p-o*d*p,S=t*_+n*v+r*y+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/S;return e[0]=_*N,e[1]=(M*u*s-d*p*s-M*r*m+n*p*m+d*r*g-n*u*g)*N,e[2]=(a*p*s-M*l*s+M*r*c-n*p*c-a*r*g+n*l*g)*N,e[3]=(d*l*s-a*u*s-d*r*c+n*u*c+a*r*m-n*l*m)*N,e[4]=v*N,e[5]=(h*p*s-f*u*s+f*r*m-t*p*m-h*r*g+t*u*g)*N,e[6]=(f*l*s-o*p*s-f*r*c+t*p*c+o*r*g-t*l*g)*N,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*m+t*l*m)*N,e[8]=y*N,e[9]=(f*d*s-h*M*s-f*n*m+t*M*m+h*n*g-t*d*g)*N,e[10]=(o*M*s-f*a*s+f*n*c-t*M*c-o*n*g+t*a*g)*N,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*m-t*a*m)*N,e[12]=E*N,e[13]=(h*M*r-f*d*r+f*n*u-t*M*u-h*n*p+t*d*p)*N,e[14]=(f*a*r-o*M*r-f*n*l+t*M*l+o*n*p-t*a*p)*N,e[15]=(o*d*r-h*a*r+h*n*l-t*d*l-o*n*u+t*a*u)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,m=s*h,f=s*d,M=o*h,p=o*d,g=a*d,_=l*c,v=l*h,y=l*d,E=n.x,S=n.y,N=n.z;return r[0]=(1-(M+g))*E,r[1]=(m+y)*E,r[2]=(f-v)*E,r[3]=0,r[4]=(m-y)*S,r[5]=(1-(u+g))*S,r[6]=(p+_)*S,r[7]=0,r[8]=(f+v)*N,r[9]=(p-_)*N,r[10]=(1-(u+M))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ii.set(r[0],r[1],r[2]).length(),o=Ii.set(r[4],r[5],r[6]).length(),a=Ii.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],dn.copy(this);let l=1/s,c=1/o,h=1/a;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r),m,f;if(a===Ki)m=-(o+s)/(o-s),f=-2*o*s/(o-s);else{if(a!==Is)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);m=-o/(o-s),f=-o*s/(o-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),d=1/(o-s),u=(t+e)*c,m=(n+r)*h,f,M;if(a===Ki)f=(o+s)*d,M=-2*d;else{if(a!==Is)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=s*d,M=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ii=new R,dn=new ze,Bd=new R(0,0,0),kd=new R(1,1,1),jn=new R,ts=new R,jt=new R,Gc=new ze,Wc=new $t,en=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},zd=0,Xc=new R,Di=new $t,Ln=new ze,ns=new R,gr=new R,Hd=new R,Vd=new $t,jc=new R(1,0,0),qc=new R(0,1,0),Yc=new R(0,0,1),$c={type:"added"},Gd={type:"removed"},Ui={type:"childadded",child:null},Ya={type:"childremoved",child:null},xt=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new en,n=new $t,r=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new Fe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Yc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ns.copy(e):ns.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(gr,ns,this.up):Ln.lookAt(ns,gr,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),Di.setFromRotationMatrix(Ln),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),m=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};xt.DEFAULT_UP=new R(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new R,In=new R,$a=new R,Dn=new R,Ni=new R,Oi=new R,Zc=new R,Za=new R,Ja=new R,Ka=new R,Qa=new lt,eo=new lt,to=new lt,$n=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pn.subVectors(e,t),r.cross(pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){pn.subVectors(r,t),In.subVectors(n,t),$a.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(In),l=pn.dot($a),c=In.dot(In),h=In.dot($a),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,m=(c*l-a*h)*u,f=(o*h-a*l)*u;return s.set(1-m-f,f,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dn)!==null&&Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Qa.setScalar(0),eo.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Qa,s.x),o.addScaledVector(eo,s.y),o.addScaledVector(to,s.z),o}static isFrontFacing(e,t,n,r){return pn.subVectors(n,t),In.subVectors(e,t),pn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),.5*pn.cross(In).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ni.subVectors(r,n),Oi.subVectors(s,n),Za.subVectors(e,n);let l=Ni.dot(Za),c=Oi.dot(Za);if(l<=0&&c<=0)return t.copy(n);Ja.subVectors(e,r);let h=Ni.dot(Ja),d=Oi.dot(Ja);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ni,o);Ka.subVectors(e,s);let m=Ni.dot(Ka),f=Oi.dot(Ka);if(f>=0&&m<=f)return t.copy(s);let M=m*c-l*f;if(M<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Oi,a);let p=h*f-m*d;if(p<=0&&d-h>=0&&m-f>=0)return Zc.subVectors(s,r),a=(d-h)/(d-h+(m-f)),t.copy(r).addScaledVector(Zc,a);let g=1/(p+M+u);return o=M*g,a=u*g,t.copy(n).addScaledVector(Ni,o).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},is={h:0,s:0,l:0};function no(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=el(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=no(o,s,e+1/3),this.g=no(o,s,e),this.b=no(o,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=Qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Ye.fromWorkingColorSpace(Dt.copy(this),e),65536*Math.round(_t(255*Dt.r,0,255))+256*Math.round(_t(255*Dt.g,0,255))+Math.round(_t(255*Dt.b,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Qt){Ye.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,r=Dt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(is);let n=Er(qn.h,is.h,t),r=Er(qn.s,is.s,t),s=Er(qn.l,is.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new De;De.NAMES=nu;var Wd=0,Kn=class extends On{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ei(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=bo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mf=Xd();function Xd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}var ft=new R,rs=new ie,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXY(t,rs.x,rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}};var Os=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jd=0,Kt=new ze,io=new xt,Fi=new R,qt=new Ht,vr=new Ht,Tt=new R,st=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tu(e)?Fs:Os)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(qt.min,vr.min),qt.expandByPoint(Tt),Tt.addVectors(qt.max,vr.max),qt.expandByPoint(Tt)):(qt.expandByPoint(vr.min),qt.expandByPoint(vr.max))}qt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tt.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(e,c),Tt.add(Fi)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new R,l[B]=new R;let c=new R,h=new R,d=new R,u=new ie,m=new ie,f=new ie,M=new R,p=new R;function g(B,H,P){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,P),u.fromBufferAttribute(s,B),m.fromBufferAttribute(s,H),f.fromBufferAttribute(s,P),h.sub(c),d.sub(c),m.sub(u),f.sub(u);let G=1/(m.x*f.y-f.x*m.y);isFinite(G)&&(M.copy(h).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(G),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-f.x).multiplyScalar(G),a[B].add(M),a[H].add(M),a[P].add(M),l[B].add(p),l[H].add(p),l[P].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let B=0,H=_.length;B<H;++B){let P=_[B],G=P.start;for(let z=G,$=G+P.count;z<$;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new R,y=new R,E=new R,S=new R;function N(B){E.fromBufferAttribute(r,B),S.copy(E);let H=a[B];v.copy(H),v.sub(E.multiplyScalar(E.dot(H))).normalize(),y.crossVectors(S,H);let P=y.dot(l[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,P)}for(let B=0,H=_.length;B<H;++B){let P=_[B],G=P.start;for(let z=G,$=G+P.count;z<$;z+=3)N(e.getX(z+0)),N(e.getX(z+1)),N(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,m=e.count;u<m;u+=3){let f=e.getX(u+0),M=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,f=0;for(let M=0,p=l.length;M<p;M++){m=a.isInterleavedBufferAttribute?l[M]*a.data.stride+a.offset:l[M]*h;for(let g=0;g<h;g++)u[f++]=c[m++]}return new Pt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=e(r[a],n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jc=new ze,li=new Bn,ss=new vn,Kc=new R,as=new R,os=new R,ls=new R,ro=new R,cs=new R,Qc=new R,hs=new R,Ne=class extends xt{constructor(e=new st,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){cs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(ro.fromBufferAttribute(d,e),o?cs.addScaledVector(ro,h):cs.addScaledVector(ro.sub(t),h))}t.add(cs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(s),li.copy(e.ray).recast(e.near),ss.containsPoint(li.origin)===!1&&(li.intersectSphere(ss,Kc)===null||li.origin.distanceToSquared(Kc)>(e.far-e.near)**2))return;Jc.copy(s).invert(),li.copy(e.ray).applyMatrix4(Jc),n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,li)}}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,M=u.length;f<M;f++){let p=u[f],g=o[p.materialIndex];for(let _=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));_<v;_+=3)r=us(this,g,e,n,c,h,d,a.getX(_),a.getX(_+1),a.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let f=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);f<M;f+=3)r=us(this,o,e,n,c,h,d,a.getX(f),a.getX(f+1),a.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(o))for(let f=0,M=u.length;f<M;f++){let p=u[f],g=o[p.materialIndex];for(let _=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));_<v;_+=3)r=us(this,g,e,n,c,h,d,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let f=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);f<M;f+=3)r=us(this,o,e,n,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function us(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,as),i.getVertexPosition(l,os),i.getVertexPosition(c,ls);let h=function(d,u,m,f,M,p,g,_){let v;if(v=u.side===1?f.intersectTriangle(g,p,M,!0,_):f.intersectTriangle(M,p,g,u.side===0,_),v===null)return null;hs.copy(_),hs.applyMatrix4(d.matrixWorld);let y=m.ray.origin.distanceTo(hs);return y<m.near||y>m.far?null:{distance:y,point:hs.clone(),object:d}}(i,e,t,n,as,os,ls,Qc);if(h){let d=new R;$n.getBarycoord(Qc,as,os,ls,d),r&&(h.uv=$n.getInterpolatedAttribute(r,a,l,c,d,new ie)),s&&(h.uv1=$n.getInterpolatedAttribute(s,a,l,c,d,new ie)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};$n.getNormal(as,os,ls,u.normal),h.face=u,h.barycoord=d}return h}var Qn=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;function f(M,p,g,_,v,y,E,S,N,B,H){let P=y/N,G=E/B,z=y/2,$=E/2,j=S/2,J=N+1,ee=B+1,se=0,re=0,de=new R;for(let k=0;k<ee;k++){let F=k*G-$;for(let Q=0;Q<J;Q++){let le=Q*P-z;de[M]=le*_,de[p]=F*v,de[g]=j,c.push(de.x,de.y,de.z),de[M]=0,de[p]=0,de[g]=S>0?1:-1,h.push(de.x,de.y,de.z),d.push(Q/N),d.push(1-k/B),se+=1}}for(let k=0;k<B;k++)for(let F=0;F<N;F++){let Q=u+F+J*k,le=u+F+J*(k+1),pe=u+(F+1)+J*(k+1),oe=u+(F+1)+J*k;l.push(Q,le,oe),l.push(le,pe,oe),re+=6}a.addGroup(m,re,H),m+=re,u+=se}f("z","y","x",-1,-1,n,t,e,o,s,0),f("z","y","x",1,-1,n,t,-e,o,s,1),f("x","z","y",1,1,e,n,t,r,o,2),f("x","z","y",1,-1,e,n,-t,r,o,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let r in n)e[r]=n[r]}return e}function iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var qd={clone:Qi,merge:Ft},Tn=class extends Kn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Dr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new R,eh=new ie,th=new ie,Bt=class extends Dr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Lr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Xi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Lr*Math.atan(Math.tan(.5*Xi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Xi*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bi=-90,rl=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(Bi,1,e,t);r.layers=this.layers,this.add(r);let s=new Bt(Bi,1,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Bi,1,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Bi,1,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Bi,1,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Bi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Is)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Bs=class extends Yt{constructor(e,t,n,r,s,o,a,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Yi,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qn(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let o=new Ne(r,s),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Un),new rl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},so=new R,Yd=new R,$d=new Fe,mn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=so.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(so),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$d.getNormalMatrix(e),r=this.coplanarPoint(so).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new vn,ds=new R,er=class{constructor(e=new mn,t=new mn,n=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],m=r[8],f=r[9],M=r[10],p=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(l-s,u-c,p-m,y-g).normalize(),n[1].setComponents(l+s,u+c,p+m,y+g).normalize(),n[2].setComponents(l+o,u+h,p+f,y+_).normalize(),n[3].setComponents(l-o,u-h,p-f,y-_).normalize(),n[4].setComponents(l-a,u-d,p-M,y-v).normalize(),t===Ki)n[5].setComponents(l+a,u+d,p+M,y+v).normalize();else{if(t!==Is)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(a,d,M,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ds.x=r.normal.x>0?e.max.x:e.min.x,ds.y=r.normal.y>0?e.max.y:e.min.y,ds.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ds)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ru(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Zd(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,function(s,o){let a=s.array,l=s.usage,c=a.byteLength,h=i.createBuffer(),d;if(i.bindBuffer(o,h),i.bufferData(o,a,l),s.onUploadCallback(),a instanceof Float32Array)d=i.FLOAT;else if(a instanceof Uint16Array)d=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);d=i.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}}(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let l=o.array,c=o.updateRanges;if(i.bindBuffer(a,s),c.length===0)i.bufferSubData(a,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],m=c[d];m.start<=u.start+u.count+1?u.count=Math.max(u.count,m.start+m.count-u.start):(++h,c[h]=m)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let m=c[d];i.bufferSubData(a,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}o.clearUpdateRanges()}o.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var vi=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,m=[],f=[],M=[],p=[];for(let g=0;g<h;g++){let _=g*u-o;for(let v=0;v<c;v++){let y=v*d-s;f.push(y,-_,0),M.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let v=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),S=_+1+c*g;m.push(v,y,S),m.push(y,E,S)}this.setIndex(m),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Mn={basic:{uniforms:Ft([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ft([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new De(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ft([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ft([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ft([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new De(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ft([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ft([me.points,me.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ft([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ft([me.common,me.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ft([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ft([me.sprite,me.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ft([me.common,me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ft([me.lights,me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Mn.physical={uniforms:Ft([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var ps={r:0,b:0,g:0},hi=new en,Jd=new ze;function Kd(i,e,t,n,r,s,o){let a=new De(0),l,c,h=s===!0?0:1,d=null,u=0,m=null;function f(p){let g=p.isScene===!0?p.background:null;return g&&g.isTexture&&(g=(p.backgroundBlurriness>0?t:e).get(g)),g}function M(p,g){p.getRGB(ps,iu(i)),n.buffers.color.setClear(ps.r,ps.g,ps.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(p,g=1){a.set(p),h=g,M(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,M(a,h)},render:function(p){let g=!1,_=f(p);_===null?M(a,h):_&&_.isColor&&(M(_,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(p,g){let _=f(g);_&&(_.isCubeTexture||_.mapping===ca)?(c===void 0&&(c=new Ne(new Qn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Qi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),hi.copy(g.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jd.makeRotationFromEuler(hi)),c.material.toneMapped=Ye.getTransfer(_.colorSpace)!==Ke,d===_&&u===_.version&&m===i.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ne(new vi(2,2),new Tn({name:"BackgroundMaterial",uniforms:Qi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(_.colorSpace)!==Ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&m===i.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}}}function Qd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,o=!1;function a(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],v=[],y=[];for(let E=0;E<t;E++)_[E]=0,v[E]=0,y[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,v=g.length;_<v;_++)g[_]=0}function d(g){u(g,0)}function u(g,_){let v=s.newAttributes,y=s.enabledAttributes,E=s.attributeDivisors;v[g]=1,y[g]===0&&(i.enableVertexAttribArray(g),y[g]=1),E[g]!==_&&(i.vertexAttribDivisor(g,_),E[g]=_)}function m(){let g=s.newAttributes,_=s.enabledAttributes;for(let v=0,y=_.length;v<y;v++)_[v]!==g[v]&&(i.disableVertexAttribArray(v),_[v]=0)}function f(g,_,v,y,E,S,N){N===!0?i.vertexAttribIPointer(g,_,v,E,S):i.vertexAttribPointer(g,_,v,y,E,S)}function M(){p(),o=!0,s!==r&&(s=r,a(s.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,_,v,y,E){let S=!1,N=function(B,H,P){let G=P.wireframe===!0,z=n[B.id];z===void 0&&(z={},n[B.id]=z);let $=z[H.id];$===void 0&&($={},z[H.id]=$);let j=$[G];return j===void 0&&(j=c(i.createVertexArray()),$[G]=j),j}(y,v,_);s!==N&&(s=N,a(s.object)),S=function(B,H,P,G){let z=s.attributes,$=H.attributes,j=0,J=P.getAttributes();for(let ee in J)if(J[ee].location>=0){let se=z[ee],re=$[ee];if(re===void 0&&(ee==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),ee==="instanceColor"&&B.instanceColor&&(re=B.instanceColor)),se===void 0||se.attribute!==re||re&&se.data!==re.data)return!0;j++}return s.attributesNum!==j||s.index!==G}(g,y,v,E),S&&function(B,H,P,G){let z={},$=H.attributes,j=0,J=P.getAttributes();for(let ee in J)if(J[ee].location>=0){let se=$[ee];se===void 0&&(ee==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),ee==="instanceColor"&&B.instanceColor&&(se=B.instanceColor));let re={};re.attribute=se,se&&se.data&&(re.data=se.data),z[ee]=re,j++}s.attributes=z,s.attributesNum=j,s.index=G}(g,y,v,E),E!==null&&e.update(E,i.ELEMENT_ARRAY_BUFFER),(S||o)&&(o=!1,function(B,H,P,G){h();let z=G.attributes,$=P.getAttributes(),j=H.defaultAttributeValues;for(let J in $){let ee=$[J];if(ee.location>=0){let se=z[J];if(se===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(se=B.instanceColor)),se!==void 0){let re=se.normalized,de=se.itemSize,k=e.get(se);if(k===void 0)continue;let F=k.buffer,Q=k.type,le=k.bytesPerElement,pe=Q===i.INT||Q===i.UNSIGNED_INT||se.gpuType===Kl;if(se.isInterleavedBufferAttribute){let oe=se.data,w=oe.stride,x=se.offset;if(oe.isInstancedInterleavedBuffer){for(let C=0;C<ee.locationSize;C++)u(ee.location+C,oe.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let C=0;C<ee.locationSize;C++)d(ee.location+C);i.bindBuffer(i.ARRAY_BUFFER,F);for(let C=0;C<ee.locationSize;C++)f(ee.location+C,de/ee.locationSize,Q,re,w*le,(x+de/ee.locationSize*C)*le,pe)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<ee.locationSize;oe++)u(ee.location+oe,se.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<ee.locationSize;oe++)d(ee.location+oe);i.bindBuffer(i.ARRAY_BUFFER,F);for(let oe=0;oe<ee.locationSize;oe++)f(ee.location+oe,de/ee.locationSize,Q,re,de*le,de/ee.locationSize*oe*le,pe)}}else if(j!==void 0){let re=j[J];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(ee.location,re);break;case 3:i.vertexAttrib3fv(ee.location,re);break;case 4:i.vertexAttrib4fv(ee.location,re);break;default:i.vertexAttrib1fv(ee.location,re)}}}}m()}(g,_,v,y),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:M,resetDefaultState:p,dispose:function(){M();for(let g in n){let _=n[g];for(let v in _){let y=_[v];for(let E in y)l(y[E].object),delete y[E];delete _[v]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let v in _){let y=_[v];for(let E in y)l(y[E].object),delete y[E];delete _[v]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let _ in n){let v=n[_];if(v[g.id]===void 0)continue;let y=v[g.id];for(let E in y)l(y[E].object),delete y[E];delete v[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:m}}function ep(i,e,t){let n;function r(s,o,a){a!==0&&(i.drawArraysInstanced(n,s,o,a),t.update(o,n,a))}this.setMode=function(s){n=s},this.render=function(s,o){i.drawArrays(n,s,o),t.update(o,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,o,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,o,a,l){if(a===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,o,0,l,0,a);let h=0;for(let d=0;d<a;d++)h+=o[d]*l[d];t.update(h,n,1)}}}function tp(i,e,t,n){let r;function s(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===Sn||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let m=u===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Jn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==bn&&!m)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function np(i){let e=this,t=null,n=0,r=!1,s=!1,o=new mn,a=new Fe,l={value:null,needsUpdate:!1};function c(h,d,u,m){let f=h!==null?h.length:0,M=null;if(f!==0){if(M=l.value,m!==!0||M===null){let p=u+4*f,g=d.matrixWorldInverse;a.getNormalMatrix(g),(M===null||M.length<p)&&(M=new Float32Array(p));for(let _=0,v=u;_!==f;++_,v+=4)o.copy(h[_]).applyMatrix4(g,a),o.normal.toArray(M,v),M[v+3]=o.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,M}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||r;return r=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,f=h.clipIntersection,M=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!M)s?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let g=s?0:n,_=4*g,v=p.clippingState||null;l.value=v,v=c(m,d,_,u);for(let y=0;y!==_;++y)v[y]=t[y];p.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function ip(i){let e=new WeakMap;function t(r,s){return s===So?r.mapping=Yi:s===Eo&&(r.mapping=$i),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===So||s===Eo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let o=r.image;if(o&&o.height>0){let a=new sl(o.height);return a.fromEquirectangularTexture(i,r),e.set(r,a),r.addEventListener("dispose",n),t(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ks=class extends Dr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=[.125,.215,.35,.446,.526,.582],_r=20,ao=new ks,ih=new De,oo=null,lo=0,co=0,ho=!1,di=(1+Math.sqrt(5))/2,ki=1/di,rh=[new R(-di,ki,0),new R(di,ki,0),new R(-ki,0,di),new R(ki,0,di),new R(0,di,-ki),new R(0,di,ki),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oo,lo,co),this._renderer.xr.enabled=ho,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Gr,format:Sn,colorSpace:rr,depthBuffer:!1},r=sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(o){let a=[],l=[],c=[],h=o,d=o-4+1+nh.length;for(let u=0;u<d;u++){let m=Math.pow(2,h);l.push(m);let f=1/m;u>o-4?f=nh[u-o+4-1]:u===0&&(f=0),c.push(f);let M=1/(m-2),p=-M,g=1+M,_=[p,p,g,p,g,g,p,p,g,g,p,g],v=6,y=6,E=3,S=2,N=1,B=new Float32Array(E*y*v),H=new Float32Array(S*y*v),P=new Float32Array(N*y*v);for(let z=0;z<v;z++){let $=z%3*2/3-1,j=z>2?0:-1,J=[$,j,0,$+2/3,j,0,$+2/3,j+1,0,$,j,0,$+2/3,j+1,0,$,j+1,0];B.set(J,E*y*z),H.set(_,S*y*z);let ee=[z,z,z,z,z,z];P.set(ee,N*y*z)}let G=new st;G.setAttribute("position",new Pt(B,E)),G.setAttribute("uv",new Pt(H,S)),G.setAttribute("faceIndex",new Pt(P,N)),a.push(G),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}}(s)),this._blurMaterial=function(o,a,l){let c=new Float32Array(_r),h=new R(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return r}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,n,r){let s=new Bt(90,1,t,n),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(ih),l.toneMapping=0,l.autoClear=!1;let d=new En({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Ne(new Qn,d),m=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,m=!0):(d.color.copy(ih),m=!0);for(let M=0;M<6;M++){let p=M%3;p===0?(s.up.set(0,o[M],0),s.lookAt(a[M],0,0)):p===1?(s.up.set(0,0,o[M]),s.lookAt(0,a[M],0)):(s.up.set(0,o[M],0),s.lookAt(0,0,a[M]));let g=this._cubeSize;ms(r,p*g,M>2?g:0,g,g),l.setRenderTarget(r),m&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Yi||e.mapping===$i;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let a=this._cubeSize;ms(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,ao)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rh[(r-s-1)%rh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ne(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/m,M=isFinite(s)?1+Math.floor(3*f):_r;M>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${M} samples when the maximum is set to 20`);let p=[],g=0;for(let y=0;y<_r;++y){let E=y/f,S=Math.exp(-E*E/2);p.push(S),y===0?g+=S:y<M&&(g+=2*S)}for(let y=0;y<p.length;y++)p[y]=p[y]/g;d.envMap.value=e.texture,d.samples.value=M,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let v=this._sizeLods[r];ms(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,ao)}};function sh(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ah(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function oh(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function rp(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,o=s===So||s===Eo,a=s===Yi||s===$i;if(o||a){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new zs(i)),l=o?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return o&&h&&h.height>0||a&&h&&function(d){let u=0,m=6;for(let f=0;f<m;f++)d[f]!==void 0&&u++;return u===m}(h)?(t===null&&(t=new zs(i)),l=o?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function sp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ap(i,e,t,n){let r={},s=new WeakMap;function o(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let m=0,f=u.length;m<f;m++)e.remove(u[m])}c.removeEventListener("dispose",o),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let M=h.array;u=h.version;for(let p=0,g=M.length;p<g;p+=3){let _=M[p+0],v=M[p+1],y=M[p+2];c.push(_,v,v,y,y,_)}}else{if(d===void 0)return;{let M=d.array;u=d.version;for(let p=0,g=M.length/3-1;p<g;p+=3){let _=p+0,v=p+1,y=p+2;c.push(_,v,v,y,y,_)}}}let m=new(tu(c)?Fs:Os)(c,1);m.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,m)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let m=0,f=u.length;m<f;m++)e.update(u[m],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return s.get(l)}}}function op(i,e,t){let n,r,s;function o(a,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,a*s,c),t.update(l,n,c))}this.setMode=function(a){n=a},this.setIndex=function(a){r=a.type,s=a.bytesPerElement},this.render=function(a,l){i.drawElements(n,l,r,a*s),t.update(l,n,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,a,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<a.length;u++)o(a[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,r,a,0,h,0,c);let u=0;for(let m=0;m<c;m++)u+=l[m]*h[m];t.update(u,n,1)}}}function lp(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function cp(i,e,t){let n=new WeakMap,r=new lt;return{update:function(s,o,a){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let B=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),f===!0&&(_=3);let v=o.attributes.position.count*_,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*y*4*h),S=new Ns(E,v,y,h);S.type=bn,S.needsUpdate=!0;let N=4*_;for(let H=0;H<h;H++){let P=M[H],G=p[H],z=g[H],$=v*y*4*H;for(let j=0;j<P.count;j++){let J=j*N;u===!0&&(r.fromBufferAttribute(P,j),E[$+J+0]=r.x,E[$+J+1]=r.y,E[$+J+2]=r.z,E[$+J+3]=0),m===!0&&(r.fromBufferAttribute(G,j),E[$+J+4]=r.x,E[$+J+5]=r.y,E[$+J+6]=r.z,E[$+J+7]=0),f===!0&&(r.fromBufferAttribute(z,j),E[$+J+8]=r.x,E[$+J+9]=r.y,E[$+J+10]=r.z,E[$+J+11]=z.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new ie(v,y)},n.set(o,d),o.addEventListener("dispose",B)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let m=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}}}function hp(i,e,t,n){let r=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(o){let a=n.render.frame,l=o.geometry,c=e.get(o,l);if(r.get(c)!==a&&(e.update(c),r.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),r.get(o)!==a&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;r.get(h)!==a&&(h.update(),r.set(h,a))}return c},dispose:function(){r=new WeakMap}}}var Hs=class extends Yt{constructor(e,t,n,r,s,o,a,l,c,h=1026){if(h!==Pr&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Pr&&(n=gi),n===void 0&&h===Ji&&(n=Zi),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},su=new Yt,lh=new Hs(1,1),au=new Ns,ou=new il,lu=new Bs,ch=[],hh=[],uh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ch[r];if(s===void 0&&(s=new Float32Array(r),ch[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ua(i,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function up(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function pp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function mp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function fp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;ph.set(n),i.uniformMatrix2fv(this.addr,!1,ph),Mt(t,n)}}function gp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),Mt(t,n)}}function vp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),Mt(t,n)}}function _p(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function yp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Mp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function Ep(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function Tp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function wp(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(lh.compareFunction=515,s=lh):s=su,t.setTexture2D(e||s,r)}function Ap(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ou,r)}function Rp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||lu,r)}function Cp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||au,r)}function Pp(i,e){i.uniform1fv(this.addr,e)}function Lp(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ip(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dp(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Up(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Np(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Op(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fp(i,e){i.uniform1iv(this.addr,e)}function Bp(i,e){i.uniform2iv(this.addr,e)}function kp(i,e){i.uniform3iv(this.addr,e)}function zp(i,e){i.uniform4iv(this.addr,e)}function Hp(i,e){i.uniform1uiv(this.addr,e)}function Vp(i,e){i.uniform2uiv(this.addr,e)}function Gp(i,e){i.uniform3uiv(this.addr,e)}function Wp(i,e){i.uniform4uiv(this.addr,e)}function Xp(i,e,t){let n=this.cache,r=e.length,s=ua(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||su,s[o])}function jp(i,e,t){let n=this.cache,r=e.length,s=ua(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ou,s[o])}function qp(i,e,t){let n=this.cache,r=e.length,s=ua(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||lu,s[o])}function Yp(i,e,t){let n=this.cache,r=e.length,s=ua(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||au,s[o])}var al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(r){switch(r){case 5126:return up;case 35664:return dp;case 35665:return pp;case 35666:return mp;case 35674:return fp;case 35675:return gp;case 35676:return vp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return yp;case 35669:case 35673:return Mp;case 5125:return bp;case 36294:return Sp;case 36295:return Ep;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Cp}}(t.type)}},ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(r){switch(r){case 5126:return Pp;case 35664:return Lp;case 35665:return Ip;case 35666:return Dp;case 35674:return Up;case 35675:return Np;case 35676:return Op;case 5124:case 35670:return Fp;case 35667:case 35671:return Bp;case 35668:case 35672:return kp;case 35669:case 35673:return zp;case 5125:return Hp;case 36294:return Vp;case 36295:return Gp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}(t.type)}},ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},uo=/(\w+)(\])?(\[|\.)?/g;function mh(i,e){i.seq.push(e),i.map[e.id]=e}function $p(i,e,t){let n=i.name,r=n.length;for(uo.lastIndex=0;;){let s=uo.exec(n),o=uo.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===r){mh(t,c===void 0?new al(a,i,e):new ol(a,i,e));break}{let h=t.map[a];h===void 0&&(h=new ll(a),mh(t,h)),t=h}}}var qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);$p(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zp=0,gh=new Fe;function vh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+function(a,l){let c=a.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let m=d;m<u;m++){let f=m+1;h.push(`${f===l?">":" "} ${f}: ${c[m]}`)}return h.join(`
`)}(i.getShaderSource(e),o)}return r}function Jp(i,e){let t=function(n){Ye._getMatrix(gh,Ye.workingColorSpace,n);let r=`mat3( ${gh.elements.map(s=>s.toFixed(4))} )`;switch(Ye.getTransfer(n)){case ha:return[r,"LinearTransferOETF"];case Ke:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}}(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kp(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fs=new R;function Qp(){return Ye.getLuminanceCoefficients(fs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${fs.x.toFixed(4)}, ${fs.y.toFixed(4)}, ${fs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xr(i){return i!==""}function _h(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var em=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(em,nm)}var tm=new Map;function nm(i,e){let t=ke[e];if(t===void 0){let n=tm.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return cl(t)}var im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(im,rm)}function rm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sm(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=function(G){let z="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===1?z="SHADOWMAP_TYPE_PCF":G.shadowMapType===2?z="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===3&&(z="SHADOWMAP_TYPE_VSM"),z}(t),c=function(G){let z="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case Yi:case $i:z="ENVMAP_TYPE_CUBE";break;case ca:z="ENVMAP_TYPE_CUBE_UV"}return z}(t),h=function(G){let z="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===$i&&(z="ENVMAP_MODE_REFRACTION"),z}(t),d=function(G){let z="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case 0:z="ENVMAP_BLENDING_MULTIPLY";break;case 1:z="ENVMAP_BLENDING_MIX";break;case 2:z="ENVMAP_BLENDING_ADD"}return z}(t),u=function(G){let z=G.envMapCubeUVHeight;if(z===null)return null;let $=Math.log2(z)-2,j=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:j,maxMip:$}}(t),m=function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}(t),f=function(G){let z=[];for(let $ in G){let j=G[$];j!==!1&&z.push("#define "+$+" "+j)}return z.join(`
`)}(s),M=r.createProgram(),p,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xr).join(`
`),g.length>0&&(g+=`
`)):(p=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),g=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ke.tonemapping_pars_fragment:"",t.toneMapping!==0?Kp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Jp("linearToOutputTexel",t.outputColorSpace),Qp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),o=cl(o),o=_h(o,t),o=xh(o,t),a=cl(a),a=_h(a,t),a=xh(a,t),o=yh(o),a=yh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+p+o,y=_+g+a,E=fh(r,r.VERTEX_SHADER,v),S=fh(r,r.FRAGMENT_SHADER,y);function N(G){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(M).trim(),$=r.getShaderInfoLog(E).trim(),j=r.getShaderInfoLog(S).trim(),J=!0,ee=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,E,S);else{let se=vh(r,E,"vertex"),re=vh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+z+`
`+se+`
`+re)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):$!==""&&j!==""||(ee=!1);ee&&(G.diagnostics={runnable:J,programLog:z,vertexShader:{log:$,prefix:p},fragmentShader:{log:j,prefix:g}})}r.deleteShader(E),r.deleteShader(S),B=new qi(r,M),H=function(z,$){let j={},J=z.getProgramParameter($,z.ACTIVE_ATTRIBUTES);for(let ee=0;ee<J;ee++){let se=z.getActiveAttrib($,ee),re=se.name,de=1;se.type===z.FLOAT_MAT2&&(de=2),se.type===z.FLOAT_MAT3&&(de=3),se.type===z.FLOAT_MAT4&&(de=4),j[re]={type:se.type,location:z.getAttribLocation($,re),locationSize:de}}return j}(r,M)}let B,H;r.attachShader(M,E),r.attachShader(M,S),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M),this.getUniforms=function(){return B===void 0&&N(this),B},this.getAttributes=function(){return H===void 0&&N(this),H};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(M,37297)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zp++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=S,this}var am=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ul(e),t.set(e,n)),n}},ul=class{constructor(e){this.id=am++,this.code=e,this.usedTimes=0}};function om(i,e,t,n,r,s,o){let a=new Ir,l=new hl,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,m=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,_,v,y){let E=v.fog,S=y.geometry,N=p.isMeshStandardMaterial?v.environment:null,B=(p.isMeshStandardMaterial?t:e).get(p.envMap||N),H=B&&B.mapping===ca?B.image.height:null,P=f[p.type];p.precision!==null&&(m=r.getMaxPrecision(p.precision),m!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",m,"instead."));let G=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,z=G!==void 0?G.length:0,$,j,J,ee,se=0;if(S.morphAttributes.position!==void 0&&(se=1),S.morphAttributes.normal!==void 0&&(se=2),S.morphAttributes.color!==void 0&&(se=3),P){let Zt=Mn[P];$=Zt.vertexShader,j=Zt.fragmentShader}else $=p.vertexShader,j=p.fragmentShader,l.update(p),J=l.getVertexShaderID(p),ee=l.getFragmentShaderID(p);let re=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),k=y.isInstancedMesh===!0,F=y.isBatchedMesh===!0,Q=!!p.map,le=!!p.matcap,pe=!!B,oe=!!p.aoMap,w=!!p.lightMap,x=!!p.bumpMap,C=!!p.normalMap,I=!!p.displacementMap,T=!!p.emissiveMap,D=!!p.metalnessMap,b=!!p.roughnessMap,U=p.anisotropy>0,L=p.clearcoat>0,V=p.dispersion>0,O=p.iridescence>0,W=p.sheen>0,q=p.transmission>0,K=U&&!!p.anisotropyMap,he=L&&!!p.clearcoatMap,ue=L&&!!p.clearcoatNormalMap,_e=L&&!!p.clearcoatRoughnessMap,Se=O&&!!p.iridescenceMap,Ce=O&&!!p.iridescenceThicknessMap,Pe=W&&!!p.sheenColorMap,ge=W&&!!p.sheenRoughnessMap,Ue=!!p.specularMap,Ze=!!p.specularColorMap,Te=!!p.specularIntensityMap,fe=q&&!!p.transmissionMap,Le=q&&!!p.thicknessMap,Ge=!!p.gradientMap,Rt=!!p.alphaMap,rn=p.alphaTest>0,Wt=!!p.alphaHash,Xt=!!p.extensions,Rn=0;p.toneMapped&&(re!==null&&re.isXRRenderTarget!==!0||(Rn=i.toneMapping));let X={shaderID:P,shaderType:p.type,shaderName:p.name,vertexShader:$,fragmentShader:j,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:ee,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:m,batching:F,batchingColor:F&&y._colorsTexture!==null,instancing:k,instancingColor:k&&y.instanceColor!==null,instancingMorph:k&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:rr,alphaToCoverage:!!p.alphaToCoverage,map:Q,matcap:le,envMap:pe,envMapMode:pe&&B.mapping,envMapCubeUVHeight:H,aoMap:oe,lightMap:w,bumpMap:x,normalMap:C,displacementMap:u&&I,emissiveMap:T,normalMapObjectSpace:C&&p.normalMapType===1,normalMapTangentSpace:C&&p.normalMapType===0,metalnessMap:D,roughnessMap:b,anisotropy:U,anisotropyMap:K,clearcoat:L,clearcoatMap:he,clearcoatNormalMap:ue,clearcoatRoughnessMap:_e,dispersion:V,iridescence:O,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:W,sheenColorMap:Pe,sheenRoughnessMap:ge,specularMap:Ue,specularColorMap:Ze,specularIntensityMap:Te,transmission:q,transmissionMap:fe,thicknessMap:Le,gradientMap:Ge,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:Rt,alphaTest:rn,alphaHash:Wt,combine:p.combine,mapUv:Q&&M(p.map.channel),aoMapUv:oe&&M(p.aoMap.channel),lightMapUv:w&&M(p.lightMap.channel),bumpMapUv:x&&M(p.bumpMap.channel),normalMapUv:C&&M(p.normalMap.channel),displacementMapUv:I&&M(p.displacementMap.channel),emissiveMapUv:T&&M(p.emissiveMap.channel),metalnessMapUv:D&&M(p.metalnessMap.channel),roughnessMapUv:b&&M(p.roughnessMap.channel),anisotropyMapUv:K&&M(p.anisotropyMap.channel),clearcoatMapUv:he&&M(p.clearcoatMap.channel),clearcoatNormalMapUv:ue&&M(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&M(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&M(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&M(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(p.sheenColorMap.channel),sheenRoughnessMapUv:ge&&M(p.sheenRoughnessMap.channel),specularMapUv:Ue&&M(p.specularMap.channel),specularColorMapUv:Ze&&M(p.specularColorMap.channel),specularIntensityMapUv:Te&&M(p.specularIntensityMap.channel),transmissionMapUv:fe&&M(p.transmissionMap.channel),thicknessMapUv:Le&&M(p.thicknessMap.channel),alphaMapUv:Rt&&M(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(C||U),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(Q||Rt),fog:!!E,useFog:p.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:de,skinning:y.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:se,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rn,decodeVideoTexture:Q&&p.map.isVideoTexture===!0&&Ye.getTransfer(p.map.colorSpace)===Ke,decodeVideoTextureEmissive:T&&p.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(p.emissiveMap.colorSpace)===Ke,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xt&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&p.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let _ in p.defines)g.push(_),g.push(p.defines[_]);return p.isRawShaderMaterial===!1&&(function(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}(g,p),function(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}(g,p),g.push(i.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=f[p.type],_;if(g){let v=Mn[g];_=qd.clone(v.uniforms)}else _=p.uniforms;return _},acquireProgram:function(p,g){let _;for(let v=0,y=h.length;v<y;v++){let E=h[v];if(E.cacheKey===g){_=E,++_.usedTimes;break}}return _===void 0&&(_=new sm(i,g,p,s),h.push(_)),_},releaseProgram:function(p){if(--p.usedTimes==0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function lm(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sh(){let i=[],e=0,t=[],n=[],r=[];function s(o,a,l,c,h,d){let u=i[e];return u===void 0?(u={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:d},i[e]=u):(u.id=o.id,u.object=o,u.geometry=a,u.material=l,u.groupOrder=c,u.renderOrder=o.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let o=e,a=i.length;o<a;o++){let l=i[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){t.length>1&&t.sort(o||cm),n.length>1&&n.sort(a||bh),r.length>1&&r.sort(a||bh)}}}function hm(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Sh,i.set(e,[r])):t>=n.length?(r=new Sh,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function um(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}var dm=0;function pm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mm(i){let e=new um,t=function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new R);let r=new R,s=new ze,o=new ze;return{setup:function(a){let l=0,c=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,u=0,m=0,f=0,M=0,p=0,g=0,_=0,v=0,y=0,E=0;a.sort(pm);for(let N=0,B=a.length;N<B;N++){let H=a[N],P=H.color,G=H.intensity,z=H.distance,$=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)l+=P.r*G,c+=P.g*G,h+=P.b*G;else if(H.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(H.sh.coefficients[j],G);E++}else if(H.isDirectionalLight){let j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let J=H.shadow,ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.directionalShadow[d]=ee,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=H.shadow.matrix,p++}n.directional[d]=j,d++}else if(H.isSpotLight){let j=e.get(H);j.position.setFromMatrixPosition(H.matrixWorld),j.color.copy(P).multiplyScalar(G),j.distance=z,j.coneCos=Math.cos(H.angle),j.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),j.decay=H.decay,n.spot[m]=j;let J=H.shadow;if(H.map&&(n.spotLightMap[v]=H.map,v++,J.updateMatrices(H),H.castShadow&&y++),n.spotLightMatrix[m]=J.matrix,H.castShadow){let ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.spotShadow[m]=ee,n.spotShadowMap[m]=$,_++}m++}else if(H.isRectAreaLight){let j=e.get(H);j.color.copy(P).multiplyScalar(G),j.halfWidth.set(.5*H.width,0,0),j.halfHeight.set(0,.5*H.height,0),n.rectArea[f]=j,f++}else if(H.isPointLight){let j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),j.distance=H.distance,j.decay=H.decay,H.castShadow){let J=H.shadow,ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,n.pointShadow[u]=ee,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=H.shadow.matrix,g++}n.point[u]=j,u++}else if(H.isHemisphereLight){let j=e.get(H);j.skyColor.copy(H.color).multiplyScalar(G),j.groundColor.copy(H.groundColor).multiplyScalar(G),n.hemi[M]=j,M++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===d&&S.pointLength===u&&S.spotLength===m&&S.rectAreaLength===f&&S.hemiLength===M&&S.numDirectionalShadows===p&&S.numPointShadows===g&&S.numSpotShadows===_&&S.numSpotMaps===v&&S.numLightProbes===E||(n.directional.length=d,n.spot.length=m,n.rectArea.length=f,n.point.length=u,n.hemi.length=M,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=_+v-y,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,S.directionalLength=d,S.pointLength=u,S.spotLength=m,S.rectAreaLength=f,S.hemiLength=M,S.numDirectionalShadows=p,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=E,n.version=dm++)},setupView:function(a,l){let c=0,h=0,d=0,u=0,m=0,f=l.matrixWorldInverse;for(let M=0,p=a.length;M<p;M++){let g=a[M];if(g.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),c++}else if(g.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),d++}else if(g.isRectAreaLight){let _=n.rectArea[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),o.identity(),s.copy(g.matrixWorld),s.premultiply(f),o.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),u++}else if(g.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(f),m++}}},state:n}}function Eh(i){let e=new mm(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function fm(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Eh(i),e.set(t,[s])):n>=r.length?(s=new Eh(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var dl=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gm(i,e,t){let n=new er,r=new ie,s=new ie,o=new lt,a=new dl({depthPacking:3201}),l=new pl,c={},h=t.maxTextureSize,d={[Qu]:1,[ed]:0,[td]:2},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let f=new st;f.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ne(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(S,N){let B=e.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(r.x,r.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(N,null,B,u,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(N,null,B,m,M,null)}function v(S,N,B,H){let P=null,G=B.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(G!==void 0)P=G;else if(P=B.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let z=P.uuid,$=N.uuid,j=c[z];j===void 0&&(j={},c[z]=j);let J=j[$];J===void 0&&(J=P.clone(),j[$]=J,N.addEventListener("dispose",E)),P=J}return P.visible=N.visible,P.wireframe=N.wireframe,P.side=H===3?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:d[N.side],P.alphaMap=N.alphaMap,P.alphaTest=N.alphaTest,P.map=N.map,P.clipShadows=N.clipShadows,P.clippingPlanes=N.clippingPlanes,P.clipIntersection=N.clipIntersection,P.displacementMap=N.displacementMap,P.displacementScale=N.displacementScale,P.displacementBias=N.displacementBias,P.wireframeLinewidth=N.wireframeLinewidth,P.linewidth=N.linewidth,B.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(i.properties.get(P).light=B),P}function y(S,N,B,H,P){if(S.visible===!1)return;if(S.layers.test(N.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld);let z=e.update(S),$=S.material;if(Array.isArray($)){let j=z.groups;for(let J=0,ee=j.length;J<ee;J++){let se=j[J],re=$[se.materialIndex];if(re&&re.visible){let de=v(S,re,H,P);S.onBeforeShadow(i,S,N,B,z,de,se),i.renderBufferDirect(B,null,z,de,S,se),S.onAfterShadow(i,S,N,B,z,de,se)}}}else if($.visible){let j=v(S,$,H,P);S.onBeforeShadow(i,S,N,B,z,j,null),i.renderBufferDirect(B,null,z,j,S,null),S.onAfterShadow(i,S,N,B,z,j,null)}}let G=S.children;for(let z=0,$=G.length;z<$;z++)y(G[z],N,B,H,P)}function E(S){S.target.removeEventListener("dispose",E);for(let N in c){let B=c[N],H=S.target.uuid;H in B&&(B[H].dispose(),delete B[H])}}this.render=function(S,N,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let H=i.getRenderTarget(),P=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),z=i.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=g!==3&&this.type===3,j=g===3&&this.type!==3;for(let J=0,ee=S.length;J<ee;J++){let se=S[J],re=se.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);let de=re.getFrameExtents();if(r.multiply(de),s.copy(re.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/de.x),r.x=s.x*de.x,re.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/de.y),r.y=s.y*de.y,re.mapSize.y=s.y)),re.map===null||$===!0||j===!0){let F=this.type!==3?{minFilter:fn,magFilter:fn}:{};re.map!==null&&re.map.dispose(),re.map=new Fn(r.x,r.y,F),re.map.texture.name=se.name+".shadowMap",re.camera.updateProjectionMatrix()}i.setRenderTarget(re.map),i.clear();let k=re.getViewportCount();for(let F=0;F<k;F++){let Q=re.getViewport(F);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),z.viewport(o),re.updateMatrices(se,F),n=re.getFrustum(),y(N,B,re.camera,se,this.type)}re.isPointLightShadow!==!0&&this.type===3&&_(re,B),re.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(H,P,G)}}var vm={[vd]:1,[xd]:6,[Md]:7,[yd]:5,[_d]:0,[Sd]:2,[Ed]:4,[bd]:3};function _m(i,e){let t=new function(){let b=!1,U=new lt,L=null,V=new lt(0,0,0,0);return{setMask:function(O){L===O||b||(i.colorMask(O,O,O,O),L=O)},setLocked:function(O){b=O},setClear:function(O,W,q,K,he){he===!0&&(O*=K,W*=K,q*=K),U.set(O,W,q,K),V.equals(U)===!1&&(i.clearColor(O,W,q,K),V.copy(U))},reset:function(){b=!1,L=null,V.set(-1,0,0,0)}}},n=new function(){let b=!1,U=!1,L=null,V=null,O=null;return{setReversed:function(W){if(U!==W){let q=e.get("EXT_clip_control");U?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT);let K=O;O=null,this.setClear(K)}U=W},getReversed:function(){return U},setTest:function(W){W?pe(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(W){L===W||b||(i.depthMask(W),L=W)},setFunc:function(W){if(U&&(W=vm[W]),V!==W){switch(W){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}V=W}},setLocked:function(W){b=W},setClear:function(W){O!==W&&(U&&(W=1-W),i.clearDepth(W),O=W)},reset:function(){b=!1,L=null,V=null,O=null,U=!1}}},r=new function(){let b=!1,U=null,L=null,V=null,O=null,W=null,q=null,K=null,he=null;return{setTest:function(ue){b||(ue?pe(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(ue){U===ue||b||(i.stencilMask(ue),U=ue)},setFunc:function(ue,_e,Se){L===ue&&V===_e&&O===Se||(i.stencilFunc(ue,_e,Se),L=ue,V=_e,O=Se)},setOp:function(ue,_e,Se){W===ue&&q===_e&&K===Se||(i.stencilOp(ue,_e,Se),W=ue,q=_e,K=Se)},setLocked:function(ue){b=ue},setClear:function(ue){he!==ue&&(i.clearStencil(ue),he=ue)},reset:function(){b=!1,U=null,L=null,V=null,O=null,W=null,q=null,K=null,he=null}}},s=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],d=null,u=!1,m=null,f=null,M=null,p=null,g=null,_=null,v=null,y=new De(0,0,0),E=0,S=!1,N=null,B=null,H=null,P=null,G=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=j>=2);let ee=null,se={},re=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),k=new lt().fromArray(re),F=new lt().fromArray(de);function Q(b,U,L,V){let O=new Uint8Array(4),W=i.createTexture();i.bindTexture(b,W),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let q=0;q<L;q++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(U+q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return W}let le={};function pe(b){a[b]!==!0&&(i.enable(b),a[b]=!0)}function oe(b){a[b]!==!1&&(i.disable(b),a[b]=!1)}le[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),pe(i.DEPTH_TEST),n.setFunc(3),I(!1),T(1),pe(i.CULL_FACE),C(0);let w={[pi]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};w[103]=i.MIN,w[104]=i.MAX;let x={[rd]:i.ZERO,[sd]:i.ONE,[ad]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(b,U,L,V,O,W,q,K,he,ue){if(b!==0){if(u===!1&&(pe(i.BLEND),u=!0),b===5)O=O||U,W=W||L,q=q||V,U===f&&O===g||(i.blendEquationSeparate(w[U],w[O]),f=U,g=O),L===M&&V===p&&W===_&&q===v||(i.blendFuncSeparate(x[L],x[V],x[W],x[q]),M=L,p=V,_=W,v=q),K.equals(y)!==!1&&he===E||(i.blendColor(K.r,K.g,K.b,he),y.copy(K),E=he),m=b,S=!1;else if(b!==m||ue!==S){if(f===pi&&g===pi||(i.blendEquation(i.FUNC_ADD),f=pi,g=pi),ue)switch(b){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}M=null,p=null,_=null,v=null,y.set(0,0,0),E=0,m=b,S=ue}}else u===!0&&(oe(i.BLEND),u=!1)}function I(b){N!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),N=b)}function T(b){b!==0?(pe(i.CULL_FACE),b!==B&&(b===1?i.cullFace(i.BACK):b===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),B=b}function D(b,U,L){b?(pe(i.POLYGON_OFFSET_FILL),P===U&&G===L||(i.polygonOffset(U,L),P=U,G=L)):oe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:pe,disable:oe,bindFramebuffer:function(b,U){return l[b]!==U&&(i.bindFramebuffer(b,U),l[b]=U,b===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=U),b===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=U),!0)},drawBuffers:function(b,U){let L=h,V=!1;if(b){L=c.get(U),L===void 0&&(L=[],c.set(U,L));let O=b.textures;if(L.length!==O.length||L[0]!==i.COLOR_ATTACHMENT0){for(let W=0,q=O.length;W<q;W++)L[W]=i.COLOR_ATTACHMENT0+W;L.length=O.length,V=!0}}else L[0]!==i.BACK&&(L[0]=i.BACK,V=!0);V&&i.drawBuffers(L)},useProgram:function(b){return d!==b&&(i.useProgram(b),d=b,!0)},setBlending:C,setMaterial:function(b,U){b.side===2?oe(i.CULL_FACE):pe(i.CULL_FACE);let L=b.side===1;U&&(L=!L),I(L),b.blending===1&&b.transparent===!1?C(0):C(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let V=b.stencilWrite;r.setTest(V),V&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),D(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:I,setCullFace:T,setLineWidth:function(b){b!==H&&($&&i.lineWidth(b),H=b)},setPolygonOffset:D,setScissorTest:function(b){b?pe(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+z-1),ee!==b&&(i.activeTexture(b),ee=b)},bindTexture:function(b,U,L){L===void 0&&(L=ee===null?i.TEXTURE0+z-1:ee);let V=se[L];V===void 0&&(V={type:void 0,texture:void 0},se[L]=V),V.type===b&&V.texture===U||(ee!==L&&(i.activeTexture(L),ee=L),i.bindTexture(b,U||le[b]),V.type=b,V.texture=U)},unbindTexture:function(){let b=se[ee];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,U){let L=o.get(U);L===void 0&&(L=new WeakMap,o.set(U,L));let V=L.get(b);V===void 0&&(V=i.getUniformBlockIndex(U,b.name),L.set(b,V))},uniformBlockBinding:function(b,U){let L=o.get(U).get(b);s.get(U)!==L&&(i.uniformBlockBinding(U,L,b.__bindingPointIndex),s.set(U,L))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){k.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),k.copy(b))},viewport:function(b){F.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),F.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),a={},ee=null,se={},l={},c=new WeakMap,h=[],d=null,u=!1,m=null,f=null,M=null,p=null,g=null,_=null,v=null,y=new De(0,0,0),E=0,S=!1,N=null,B=null,H=null,P=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Th(i,e,t,n){let r=function(s){switch(s){case Jn:case Wh:return{byteLength:1,components:1};case Cr:case Xh:case Gr:return{byteLength:2,components:1};case Ql:case ec:return{byteLength:2,components:4};case gi:case Kl:case bn:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(t){case qh:case $h:return i*e;case Zh:return i*e*2;case tc:case nc:return i*e/r.components*r.byteLength;case Jh:case ic:return i*e*2/r.components*r.byteLength;case Yh:return i*e*3/r.components*r.byteLength;case Sn:case rc:return i*e*4/r.components*r.byteLength;case ws:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ps:case Yo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xm(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,x){return m?new OffscreenCanvas(w,x):Ds("canvas")}function M(w,x,C){let I=1,T=oe(w);if((T.width>C||T.height>C)&&(I=C/Math.max(T.width,T.height)),I<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let D=Math.floor(I*T.width),b=Math.floor(I*T.height);d===void 0&&(d=f(D,b));let U=x?f(D,b):d;return U.width=D,U.height=b,U.getContext("2d").drawImage(w,0,0,D,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+D+"x"+b+")."),U}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),w}return w}function p(w){return w.generateMipmaps}function g(w){i.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,x,C,I,T=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let D=x;if(x===i.RED&&(C===i.FLOAT&&(D=i.R32F),C===i.HALF_FLOAT&&(D=i.R16F),C===i.UNSIGNED_BYTE&&(D=i.R8)),x===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(D=i.R8UI),C===i.UNSIGNED_SHORT&&(D=i.R16UI),C===i.UNSIGNED_INT&&(D=i.R32UI),C===i.BYTE&&(D=i.R8I),C===i.SHORT&&(D=i.R16I),C===i.INT&&(D=i.R32I)),x===i.RG&&(C===i.FLOAT&&(D=i.RG32F),C===i.HALF_FLOAT&&(D=i.RG16F),C===i.UNSIGNED_BYTE&&(D=i.RG8)),x===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(D=i.RG8UI),C===i.UNSIGNED_SHORT&&(D=i.RG16UI),C===i.UNSIGNED_INT&&(D=i.RG32UI),C===i.BYTE&&(D=i.RG8I),C===i.SHORT&&(D=i.RG16I),C===i.INT&&(D=i.RG32I)),x===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(D=i.RGB8UI),C===i.UNSIGNED_SHORT&&(D=i.RGB16UI),C===i.UNSIGNED_INT&&(D=i.RGB32UI),C===i.BYTE&&(D=i.RGB8I),C===i.SHORT&&(D=i.RGB16I),C===i.INT&&(D=i.RGB32I)),x===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),C===i.UNSIGNED_INT&&(D=i.RGBA32UI),C===i.BYTE&&(D=i.RGBA8I),C===i.SHORT&&(D=i.RGBA16I),C===i.INT&&(D=i.RGBA32I)),x===i.RGB&&C===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),x===i.RGBA){let b=T?ha:Ye.getTransfer(I);C===i.FLOAT&&(D=i.RGBA32F),C===i.HALF_FLOAT&&(D=i.RGBA16F),C===i.UNSIGNED_BYTE&&(D=b===Ke?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return D!==i.R16F&&D!==i.R32F&&D!==i.RG16F&&D!==i.RG32F&&D!==i.RGBA16F&&D!==i.RGBA32F||e.get("EXT_color_buffer_float"),D}function y(w,x){let C;return w?x===null||x===gi||x===Zi?C=i.DEPTH24_STENCIL8:x===bn?C=i.DEPTH32F_STENCIL8:x===Cr&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gi||x===Zi?C=i.DEPTH_COMPONENT24:x===bn?C=i.DEPTH_COMPONENT32F:x===Cr&&(C=i.DEPTH_COMPONENT16),C}function E(w,x){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==fn&&w.minFilter!==Un?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function S(w){let x=w.target;x.removeEventListener("dispose",S),function(C){let I=n.get(C);if(I.__webglInit===void 0)return;let T=C.source,D=u.get(T);if(D){let b=D[I.__cacheKey];b.usedTimes--,b.usedTimes===0&&B(C),Object.keys(D).length===0&&u.delete(T)}n.remove(C)}(x),x.isVideoTexture&&h.delete(x)}function N(w){let x=w.target;x.removeEventListener("dispose",N),function(C){let I=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(I.__webglFramebuffer[D]))for(let b=0;b<I.__webglFramebuffer[D].length;b++)i.deleteFramebuffer(I.__webglFramebuffer[D][b]);else i.deleteFramebuffer(I.__webglFramebuffer[D]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[D])}else{if(Array.isArray(I.__webglFramebuffer))for(let D=0;D<I.__webglFramebuffer.length;D++)i.deleteFramebuffer(I.__webglFramebuffer[D]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let D=0;D<I.__webglColorRenderbuffer.length;D++)I.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[D]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let T=C.textures;for(let D=0,b=T.length;D<b;D++){let U=n.get(T[D]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(T[D])}n.remove(C)}(x)}function B(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let C=w.source;delete u.get(C)[x.__cacheKey],o.memory.textures--}let H=0;function P(w,x){let C=n.get(w);if(w.isVideoTexture&&function(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}(w),w.isRenderTargetTexture===!1&&w.version>0&&C.__version!==w.version){let I=w.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(I.complete!==!1)return void ee(C,w,x);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+x)}let G={[To]:i.REPEAT,[Rr]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},z={[fn]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},$={[wd]:i.NEVER,[Dd]:i.ALWAYS,[Ad]:i.LESS,[Cd]:i.LEQUAL,[Rd]:i.EQUAL,[Id]:i.GEQUAL,[Pd]:i.GREATER,[Ld]:i.NOTEQUAL};function j(w,x){if(x.type!==bn||e.has("OES_texture_float_linear")!==!1||x.magFilter!==Un&&x.magFilter!==Ba&&x.magFilter!==$r&&x.magFilter!==Gi&&x.minFilter!==Un&&x.minFilter!==Ba&&x.minFilter!==$r&&x.minFilter!==Gi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,G[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,G[x.wrapT]),w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,G[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,z[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,z[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,$[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fn||x.minFilter!==$r&&x.minFilter!==Gi||x.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function J(w,x){let C=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",S));let I=x.source,T=u.get(I);T===void 0&&(T={},u.set(I,T));let D=function(b){let U=[];return U.push(b.wrapS),U.push(b.wrapT),U.push(b.wrapR||0),U.push(b.magFilter),U.push(b.minFilter),U.push(b.anisotropy),U.push(b.internalFormat),U.push(b.format),U.push(b.type),U.push(b.generateMipmaps),U.push(b.premultiplyAlpha),U.push(b.flipY),U.push(b.unpackAlignment),U.push(b.colorSpace),U.join()}(x);if(D!==w.__cacheKey){T[D]===void 0&&(T[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),T[D].usedTimes++;let b=T[w.__cacheKey];b!==void 0&&(T[w.__cacheKey].usedTimes--,b.usedTimes===0&&B(x)),w.__cacheKey=D,w.__webglTexture=T[D].texture}return C}function ee(w,x,C){let I=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(I=i.TEXTURE_3D);let T=J(w,x),D=x.source;t.bindTexture(I,w.__webglTexture,i.TEXTURE0+C);let b=n.get(D);if(D.version!==b.__version||T===!0){t.activeTexture(i.TEXTURE0+C);let U=Ye.getPrimaries(Ye.workingColorSpace),L=x.colorSpace===Hi?null:Ye.getPrimaries(x.colorSpace),V=x.colorSpace===Hi||U===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let O=M(x.image,!1,r.maxTextureSize);O=pe(x,O);let W=s.convert(x.format,x.colorSpace),q=s.convert(x.type),K,he=v(x.internalFormat,W,q,x.colorSpace,x.isVideoTexture);j(I,x);let ue=x.mipmaps,_e=x.isVideoTexture!==!0,Se=b.__version===void 0||T===!0,Ce=D.dataReady,Pe=E(x,O);if(x.isDepthTexture)he=y(x.format===Ji,x.type),Se&&(_e?t.texStorage2D(i.TEXTURE_2D,1,he,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,he,O.width,O.height,0,W,q,null));else if(x.isDataTexture)if(ue.length>0){_e&&Se&&t.texStorage2D(i.TEXTURE_2D,Pe,he,ue[0].width,ue[0].height);for(let ge=0,Ue=ue.length;ge<Ue;ge++)K=ue[ge],_e?Ce&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,K.width,K.height,W,q,K.data):t.texImage2D(i.TEXTURE_2D,ge,he,K.width,K.height,0,W,q,K.data);x.generateMipmaps=!1}else _e?(Se&&t.texStorage2D(i.TEXTURE_2D,Pe,he,O.width,O.height),Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,W,q,O.data)):t.texImage2D(i.TEXTURE_2D,0,he,O.width,O.height,0,W,q,O.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){_e&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,he,ue[0].width,ue[0].height,O.depth);for(let ge=0,Ue=ue.length;ge<Ue;ge++)if(K=ue[ge],x.format!==Sn)if(W!==null)if(_e){if(Ce)if(x.layerUpdates.size>0){let Ze=Th(K.width,K.height,x.format,x.type);for(let Te of x.layerUpdates){let fe=K.data.subarray(Te*Ze/K.data.BYTES_PER_ELEMENT,(Te+1)*Ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Te,K.width,K.height,1,W,fe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,O.depth,W,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,he,K.width,K.height,O.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,O.depth,W,q,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,he,K.width,K.height,O.depth,0,W,q,K.data)}else{_e&&Se&&t.texStorage2D(i.TEXTURE_2D,Pe,he,ue[0].width,ue[0].height);for(let ge=0,Ue=ue.length;ge<Ue;ge++)K=ue[ge],x.format!==Sn?W!==null?_e?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,K.width,K.height,W,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,he,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ce&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,K.width,K.height,W,q,K.data):t.texImage2D(i.TEXTURE_2D,ge,he,K.width,K.height,0,W,q,K.data)}else if(x.isDataArrayTexture)if(_e){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,he,O.width,O.height,O.depth),Ce)if(x.layerUpdates.size>0){let ge=Th(O.width,O.height,x.format,x.type);for(let Ue of x.layerUpdates){let Ze=O.data.subarray(Ue*ge/O.data.BYTES_PER_ELEMENT,(Ue+1)*ge/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,O.width,O.height,1,W,q,Ze)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,W,q,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,O.width,O.height,O.depth,0,W,q,O.data);else if(x.isData3DTexture)_e?(Se&&t.texStorage3D(i.TEXTURE_3D,Pe,he,O.width,O.height,O.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,W,q,O.data)):t.texImage3D(i.TEXTURE_3D,0,he,O.width,O.height,O.depth,0,W,q,O.data);else if(x.isFramebufferTexture){if(Se)if(_e)t.texStorage2D(i.TEXTURE_2D,Pe,he,O.width,O.height);else{let ge=O.width,Ue=O.height;for(let Ze=0;Ze<Pe;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,he,ge,Ue,0,W,q,null),ge>>=1,Ue>>=1}}else if(ue.length>0){if(_e&&Se){let ge=oe(ue[0]);t.texStorage2D(i.TEXTURE_2D,Pe,he,ge.width,ge.height)}for(let ge=0,Ue=ue.length;ge<Ue;ge++)K=ue[ge],_e?Ce&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,W,q,K):t.texImage2D(i.TEXTURE_2D,ge,he,W,q,K);x.generateMipmaps=!1}else if(_e){if(Se){let ge=oe(O);t.texStorage2D(i.TEXTURE_2D,Pe,he,ge.width,ge.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W,q,O)}else t.texImage2D(i.TEXTURE_2D,0,he,W,q,O);p(x)&&g(I),b.__version=D.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function se(w,x,C,I,T,D){let b=s.convert(C.format,C.colorSpace),U=s.convert(C.type),L=v(C.internalFormat,b,U,C.colorSpace),V=n.get(x),O=n.get(C);if(O.__renderTarget=x,!V.__hasExternalTextures){let W=Math.max(1,x.width>>D),q=Math.max(1,x.height>>D);T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?t.texImage3D(T,D,L,W,q,x.depth,0,b,U,null):t.texImage2D(T,D,L,W,q,0,b,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),le(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,T,O.__webglTexture,0,Q(x)):(T===i.TEXTURE_2D||T>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,T,O.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(w,x,C){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let I=x.depthTexture,T=I&&I.isDepthTexture?I.type:null,D=y(x.stencilBuffer,T),b=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=Q(x);le(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,D,x.width,x.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,D,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,D,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,w)}else{let I=x.textures;for(let T=0;T<I.length;T++){let D=I[T],b=s.convert(D.format,D.colorSpace),U=s.convert(D.type),L=v(D.internalFormat,b,U,D.colorSpace),V=Q(x);C&&le(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,L,x.width,x.height):le(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,L,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,L,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(w){let x=n.get(w),C=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let I=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),I){let T=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,I.removeEventListener("dispose",T)};I.addEventListener("dispose",T),x.__depthDisposeCallback=T}x.__boundDepthTexture=I}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");(function(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(T.depthTexture);D.__renderTarget=T,D.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),P(T.depthTexture,0);let b=D.__webglTexture,U=Q(T);if(T.depthTexture.format===Pr)le(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,b,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,b,0);else{if(T.depthTexture.format!==Ji)throw new Error("Unknown depthTexture format");le(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,b,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,b,0)}})(x.__webglFramebuffer,w)}else if(C){x.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[I]),x.__webglDepthbuffer[I]===void 0)x.__webglDepthbuffer[I]=i.createRenderbuffer(),re(x.__webglDepthbuffer[I],w,!1);else{let T=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=x.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,T,i.RENDERBUFFER,D)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),re(x.__webglDepthbuffer,w,!1);else{let I=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,T=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,T),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,T)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let k=[],F=[];function Q(w){return Math.min(r.maxSamples,w.samples)}function le(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pe(w,x){let C=w.colorSpace,I=w.format,T=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||C!==rr&&C!==Hi&&(Ye.getTransfer(C)===Ke?I===Sn&&T===Jn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),x}function oe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=H;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),H+=1,w},this.resetTextureUnits=function(){H=0},this.setTexture2D=P,this.setTexture2DArray=function(w,x){let C=n.get(w);w.version>0&&C.__version!==w.version?ee(C,w,x):t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+x)},this.setTexture3D=function(w,x){let C=n.get(w);w.version>0&&C.__version!==w.version?ee(C,w,x):t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+x)},this.setTextureCube=function(w,x){let C=n.get(w);w.version>0&&C.__version!==w.version?function(I,T,D){if(T.image.length!==6)return;let b=J(I,T),U=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+D);let L=n.get(U);if(U.version!==L.__version||b===!0){t.activeTexture(i.TEXTURE0+D);let V=Ye.getPrimaries(Ye.workingColorSpace),O=T.colorSpace===Hi?null:Ye.getPrimaries(T.colorSpace),W=T.colorSpace===Hi||V===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let q=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,he=[];for(let fe=0;fe<6;fe++)he[fe]=q||K?K?T.image[fe].image:T.image[fe]:M(T.image[fe],!0,r.maxCubemapSize),he[fe]=pe(T,he[fe]);let ue=he[0],_e=s.convert(T.format,T.colorSpace),Se=s.convert(T.type),Ce=v(T.internalFormat,_e,Se,T.colorSpace),Pe=T.isVideoTexture!==!0,ge=L.__version===void 0||b===!0,Ue=U.dataReady,Ze,Te=E(T,ue);if(j(i.TEXTURE_CUBE_MAP,T),q){Pe&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ce,ue.width,ue.height);for(let fe=0;fe<6;fe++){Ze=he[fe].mipmaps;for(let Le=0;Le<Ze.length;Le++){let Ge=Ze[Le];T.format!==Sn?_e!==null?Pe?Ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le,0,0,Ge.width,Ge.height,_e,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le,Ce,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le,0,0,Ge.width,Ge.height,_e,Se,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le,Ce,Ge.width,Ge.height,0,_e,Se,Ge.data)}}}else{if(Ze=T.mipmaps,Pe&&ge){Ze.length>0&&Te++;let fe=oe(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ce,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(K){Pe?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,he[fe].width,he[fe].height,_e,Se,he[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ce,he[fe].width,he[fe].height,0,_e,Se,he[fe].data);for(let Le=0;Le<Ze.length;Le++){let Ge=Ze[Le].image[fe].image;Pe?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le+1,0,0,Ge.width,Ge.height,_e,Se,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le+1,Ce,Ge.width,Ge.height,0,_e,Se,Ge.data)}}else{Pe?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,_e,Se,he[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ce,_e,Se,he[fe]);for(let Le=0;Le<Ze.length;Le++){let Ge=Ze[Le];Pe?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le+1,0,0,_e,Se,Ge.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le+1,Ce,_e,Se,Ge.image[fe])}}}p(T)&&g(i.TEXTURE_CUBE_MAP),L.__version=U.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}(C,w,x):t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+x)},this.rebindTextures=function(w,x,C){let I=n.get(w);x!==void 0&&se(I.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&de(w)},this.setupRenderTarget=function(w){let x=w.texture,C=n.get(w),I=n.get(x);w.addEventListener("dispose",N);let T=w.textures,D=w.isWebGLCubeRenderTarget===!0,b=T.length>1;if(b||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=x.version,o.memory.textures++),D){C.__webglFramebuffer=[];for(let U=0;U<6;U++)if(x.mipmaps&&x.mipmaps.length>0){C.__webglFramebuffer[U]=[];for(let L=0;L<x.mipmaps.length;L++)C.__webglFramebuffer[U][L]=i.createFramebuffer()}else C.__webglFramebuffer[U]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){C.__webglFramebuffer=[];for(let U=0;U<x.mipmaps.length;U++)C.__webglFramebuffer[U]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(b)for(let U=0,L=T.length;U<L;U++){let V=n.get(T[U]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&le(w)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let U=0;U<T.length;U++){let L=T[U];C.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[U]);let V=s.convert(L.format,L.colorSpace),O=s.convert(L.type),W=v(L.internalFormat,V,O,L.colorSpace,w.isXRRenderTarget===!0),q=Q(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,C.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),re(C.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),j(i.TEXTURE_CUBE_MAP,x);for(let U=0;U<6;U++)if(x.mipmaps&&x.mipmaps.length>0)for(let L=0;L<x.mipmaps.length;L++)se(C.__webglFramebuffer[U][L],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,L);else se(C.__webglFramebuffer[U],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);p(x)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let U=0,L=T.length;U<L;U++){let V=T[U],O=n.get(V);t.bindTexture(i.TEXTURE_2D,O.__webglTexture),j(i.TEXTURE_2D,V),se(C.__webglFramebuffer,w,V,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,0),p(V)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(U=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,I.__webglTexture),j(U,x),x.mipmaps&&x.mipmaps.length>0)for(let L=0;L<x.mipmaps.length;L++)se(C.__webglFramebuffer[L],w,x,i.COLOR_ATTACHMENT0,U,L);else se(C.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,U,0);p(x)&&g(U),t.unbindTexture()}w.depthBuffer&&de(w)},this.updateRenderTargetMipmap=function(w){let x=w.textures;for(let C=0,I=x.length;C<I;C++){let T=x[C];if(p(T)){let D=_(w),b=n.get(T).__webglTexture;t.bindTexture(D,b),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(le(w)===!1){let x=w.textures,C=w.width,I=w.height,T=i.COLOR_BUFFER_BIT,D=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=n.get(w),U=x.length>1;if(U)for(let L=0;L<x.length;L++)t.bindFramebuffer(i.FRAMEBUFFER,b.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let L=0;L<x.length;L++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(T|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(T|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,b.__webglColorRenderbuffer[L]);let V=n.get(x[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,C,I,0,0,C,I,T,i.NEAREST),l===!0&&(k.length=0,F.length=0,k.push(i.COLOR_ATTACHMENT0+L),w.depthBuffer&&w.resolveDepthBuffer===!1&&(k.push(D),F.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let L=0;L<x.length;L++){t.bindFramebuffer(i.FRAMEBUFFER,b.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,b.__webglColorRenderbuffer[L]);let V=n.get(x[L]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=le}function ym(i,e){return{convert:function(t,n=""){let r,s=Ye.getTransfer(n);if(t===Jn)return i.UNSIGNED_BYTE;if(t===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(t===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(t===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Wh)return i.BYTE;if(t===Xh)return i.SHORT;if(t===Cr)return i.UNSIGNED_SHORT;if(t===Kl)return i.INT;if(t===gi)return i.UNSIGNED_INT;if(t===bn)return i.FLOAT;if(t===Gr)return i.HALF_FLOAT;if(t===qh)return i.ALPHA;if(t===Yh)return i.RGB;if(t===Sn)return i.RGBA;if(t===$h)return i.LUMINANCE;if(t===Zh)return i.LUMINANCE_ALPHA;if(t===Pr)return i.DEPTH_COMPONENT;if(t===Ji)return i.DEPTH_STENCIL;if(t===tc)return i.RED;if(t===nc)return i.RED_INTEGER;if(t===Jh)return i.RG;if(t===ic)return i.RG_INTEGER;if(t===rc)return i.RGBA_INTEGER;if(t===ws||t===As||t===Rs||t===Cs)if(s===Ke){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===As)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Rs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Cs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ao||t===Ro||t===Co||t===Po){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Lo||t===Io||t===Do){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Lo||t===Io)return s===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Do)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Uo||t===No||t===Oo||t===Fo||t===Bo||t===ko||t===zo||t===Ho||t===Vo||t===Go||t===Wo||t===Xo||t===jo||t===qo){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Uo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===No)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Oo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Fo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Bo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===ko)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===zo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ho)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Vo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Go)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Wo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Xo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===jo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===qo)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ps||t===Yo||t===$o){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ps)return s===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Kh||t===Zo||t===Jo||t===Ko){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ps)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Zi?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var ml=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&u>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Yt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends On{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,f=null,M=new fl,p=t.getContextAttributes(),g=null,_=null,v=[],y=[],E=new ie,S=null,N=new Bt;N.viewport=new lt;let B=new Bt;B.viewport=new lt;let H=[N,B],P=new ml,G=null,z=null;function $(F){let Q=y.indexOf(F.inputSource);if(Q===-1)return;let le=v[Q];le!==void 0&&(le.update(F.inputSource,F.frame,c||o),le.dispatchEvent({type:F.type,data:F.inputSource}))}function j(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",J);for(let F=0;F<v.length;F++){let Q=y[F];Q!==null&&(y[F]=null,v[F].disconnect(Q))}G=null,z=null,M.reset(),e.setRenderTarget(g),m=null,u=null,d=null,r=null,_=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function J(F){for(let Q=0;Q<F.removed.length;Q++){let le=F.removed[Q],pe=y.indexOf(le);pe>=0&&(y[pe]=null,v[pe].disconnect(le))}for(let Q=0;Q<F.added.length;Q++){let le=F.added[Q],pe=y.indexOf(le);if(pe===-1){for(let w=0;w<v.length;w++){if(w>=y.length){y.push(le),pe=w;break}if(y[w]===null){y[w]=le,pe=w;break}}if(pe===-1)break}let oe=v[pe];oe&&oe.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Q=v[F];return Q===void 0&&(Q=new Tr,v[F]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(F){let Q=v[F];return Q===void 0&&(Q=new Tr,v[F]=Q),Q.getGripSpace()},this.getHand=function(F){let Q=v[F];return Q===void 0&&(Q=new Tr,v[F]=Q),Q.getHandSpace()},this.setFramebufferScaleFactor=function(F){s=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",j),r.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Fn(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,le=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?Ji:Pr,le=p.stencil?Zi:gi);let oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(oe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Fn(u.textureWidth,u.textureHeight,{format:Sn,type:Jn,depthTexture:new Hs(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),k.setContext(r),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};let ee=new R,se=new R;function re(F,Q){Q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let Q=F.near,le=F.far;M.texture!==null&&(M.depthNear>0&&(Q=M.depthNear),M.depthFar>0&&(le=M.depthFar)),P.near=B.near=N.near=Q,P.far=B.far=N.far=le,G===P.near&&z===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),G=P.near,z=P.far),N.layers.mask=2|F.layers.mask,B.layers.mask=4|F.layers.mask,P.layers.mask=N.layers.mask|B.layers.mask;let pe=F.parent,oe=P.cameras;re(P,pe);for(let w=0;w<oe.length;w++)re(oe[w],pe);oe.length===2?function(w,x,C){ee.setFromMatrixPosition(x.matrixWorld),se.setFromMatrixPosition(C.matrixWorld);let I=ee.distanceTo(se),T=x.projectionMatrix.elements,D=C.projectionMatrix.elements,b=T[14]/(T[10]-1),U=T[14]/(T[10]+1),L=(T[9]+1)/T[5],V=(T[9]-1)/T[5],O=(T[8]-1)/T[0],W=(D[8]+1)/D[0],q=b*O,K=b*W,he=I/(-O+W),ue=he*-O;if(x.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ue),w.translateZ(he),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),T[10]===-1)w.projectionMatrix.copy(x.projectionMatrix),w.projectionMatrixInverse.copy(x.projectionMatrixInverse);else{let _e=b+he,Se=U+he,Ce=q-ue,Pe=K+(I-ue),ge=L*U/Se*_e,Ue=V*U/Se*_e;w.projectionMatrix.makePerspective(Ce,Pe,ge,Ue,_e,Se),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}(P,N,B):P.projectionMatrix.copy(N.projectionMatrix),function(w,x,C){C===null?w.matrix.copy(x.matrixWorld):(w.matrix.copy(C.matrixWorld),w.matrix.invert(),w.matrix.multiply(x.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(x.projectionMatrix),w.projectionMatrixInverse.copy(x.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Lr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}(F,P,pe)},this.getCamera=function(){return P},this.getFoveation=function(){if(u!==null||m!==null)return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(P)};let de=null,k=new ru;k.setAnimationLoop(function(F,Q){if(h=Q.getViewerPose(c||o),f=Q,h!==null){let le=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let pe=!1;le.length!==P.cameras.length&&(P.cameras.length=0,pe=!0);for(let w=0;w<le.length;w++){let x=le[w],C=null;if(m!==null)C=m.getViewport(x);else{let T=d.getViewSubImage(u,x);C=T.viewport,w===0&&(e.setRenderTargetTextures(_,T.colorTexture,u.ignoreDepthValues?void 0:T.depthStencilTexture),e.setRenderTarget(_))}let I=H[w];I===void 0&&(I=new Bt,I.layers.enable(w),I.viewport=new lt,H[w]=I),I.matrix.fromArray(x.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(x.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(C.x,C.y,C.width,C.height),w===0&&(P.matrix.copy(I.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pe===!0&&P.cameras.push(I)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let w=d.getDepthInformation(le[0]);w&&w.isValid&&w.texture&&M.init(e,w,r.renderState)}}for(let le=0;le<v.length;le++){let pe=y[le],oe=v[le];pe!==null&&oe!==void 0&&oe.update(pe,Q,c||o)}de&&de(F,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),f=null}),this.setAnimationLoop=function(F){de=F},this.dispose=function(){}}},ui=new en,bm=new ze;function Sm(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let o=e.get(s),a=o.envMap,l=o.envMapRotation;a&&(r.envMap.value=a,ui.copy(l),ui.x*=-1,ui.y*=-1,ui.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),r.envMapRotation.value.setFromMatrix4(bm.makeRotationFromEuler(ui)),r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,iu(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,o,a,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(r,s)):s.isMeshPhongMaterial?(n(r,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(r,s)):s.isMeshStandardMaterial?(n(r,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(r,s),s.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(r,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(r,s)):s.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,s,o,a):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Em(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,m,f){let M=d.value,p=u+"_"+m;if(f[p]===void 0)return f[p]=typeof M=="number"||typeof M=="boolean"?M:M.clone(),!0;{let g=f[p];if(typeof M=="number"||typeof M=="boolean"){if(g!==M)return f[p]=M,!0}else if(g.equals(M)===!1)return g.copy(M),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=o.indexOf(u.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let m=u.program;n.uniformBlockBinding(d,m)},update:function(d,u){let m=r[d.id];m===void 0&&(function(p){let g=p.uniforms,_=0,v=16;for(let E=0,S=g.length;E<S;E++){let N=Array.isArray(g[E])?g[E]:[g[E]];for(let B=0,H=N.length;B<H;B++){let P=N[B],G=Array.isArray(P.value)?P.value:[P.value];for(let z=0,$=G.length;z<$;z++){let j=c(G[z]),J=_%v,ee=J%j.boundary,se=J+ee;_+=ee,se!==0&&v-se<j.storage&&(_+=v-se),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=j.storage}}}let y=_%v;y>0&&(_+=v-y),p.__size=_,p.__cache={}}(d),m=function(p){let g=function(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();p.__bindingPointIndex=g;let _=i.createBuffer(),v=p.__size,y=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,_),_}(d),r[d.id]=m,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let M=e.render.frame;s[d.id]!==M&&(function(p){let g=r[p.id],_=p.uniforms,v=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let y=0,E=_.length;y<E;y++){let S=Array.isArray(_[y])?_[y]:[_[y]];for(let N=0,B=S.length;N<B;N++){let H=S[N];if(l(H,y,N,v)===!0){let P=H.__offset,G=Array.isArray(H.value)?H.value:[H.value],z=0;for(let $=0;$<G.length;$++){let j=G[$],J=c(j);typeof j=="number"||typeof j=="boolean"?(H.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,P+z,H.__data)):j.isMatrix3?(H.__data[0]=j.elements[0],H.__data[1]=j.elements[1],H.__data[2]=j.elements[2],H.__data[3]=0,H.__data[4]=j.elements[3],H.__data[5]=j.elements[4],H.__data[6]=j.elements[5],H.__data[7]=0,H.__data[8]=j.elements[6],H.__data[9]=j.elements[7],H.__data[10]=j.elements[8],H.__data[11]=0):(j.toArray(H.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(d),s[d.id]=M)},dispose:function(){for(let d in r)i.deleteBuffer(r[d]);o=[],r={},s={}}}}var Vs=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,m;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let f=new Uint32Array(4),M=new Int32Array(4),p=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,E=!1,S=0,N=0,B=null,H=-1,P=null,G=new lt,z=new lt,$=null,j=new De(0),J=0,ee=t.width,se=t.height,re=1,de=null,k=null,F=new lt(0,0,ee,se),Q=new lt(0,0,ee,se),le=!1,pe=new er,oe=!1,w=!1,x=new ze,C=new ze,I=new R,T=new lt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function U(){return B===null?re:1}let L,V,O,W,q,K,he,ue,_e,Se,Ce,Pe,ge,Ue,Ze,Te,fe,Le,Ge,Rt,rn,Wt,Xt,Rn,X=n;function Zt(A,Y){return t.getContext(A,Y)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yo}`),t.addEventListener("webglcontextlost",ur,!1),t.addEventListener("webglcontextrestored",qr,!1),t.addEventListener("webglcontextcreationerror",ae,!1),X===null){let Y="webgl2";if(X=Zt(Y,A),X===null)throw Zt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function jr(){L=new sp(X),L.init(),Wt=new ym(X,L),V=new tp(X,L,e,Wt),O=new _m(X,L),V.reverseDepthBuffer&&u&&O.buffers.depth.setReversed(!0),W=new lp(X),q=new lm,K=new xm(X,L,O,q,V,Wt,W),he=new ip(y),ue=new rp(y),_e=new Zd(X),Xt=new Qd(X,_e),Se=new ap(X,_e,W,Xt),Ce=new hp(X,Se,_e,W),Ge=new cp(X,V,K),Te=new np(q),Pe=new om(y,he,ue,L,V,Xt,Te),ge=new Sm(y,q),Ue=new hm,Ze=new fm(L),Le=new Kd(y,he,ue,O,Ce,m,l),fe=new gm(y,Ce,V),Rn=new Em(X,W,V,O),Rt=new ep(X,L,W),rn=new op(X,L,W),W.programs=Pe.programs,y.capabilities=V,y.extensions=L,y.properties=q,y.renderLists=Ue,y.shadowMap=fe,y.state=O,y.info=W}jr();let ut=new gl(y,X);function ur(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function qr(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=W.autoReset,Y=fe.enabled,te=fe.autoUpdate,ne=fe.needsUpdate,Z=fe.type;jr(),W.autoReset=A,fe.enabled=Y,fe.autoUpdate=te,fe.needsUpdate=ne,fe.type=Z}function ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let Y=A.target;Y.removeEventListener("dispose",ye),function(te){(function(ne){let Z=q.get(ne).programs;Z!==void 0&&(Z.forEach(function(ce){Pe.releaseProgram(ce)}),ne.isShaderMaterial&&Pe.releaseShaderCache(ne))})(te),q.remove(te)}(Y)}function xe(A,Y,te){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,Yr(A,Y,te),A.side=0,A.needsUpdate=!0,Yr(A,Y,te),A.side=2):Yr(A,Y,te)}this.xr=ut,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=L.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=L.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(A){A!==void 0&&(re=A,this.setSize(ee,se,!1))},this.getSize=function(A){return A.set(ee,se)},this.setSize=function(A,Y,te=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=A,se=Y,t.width=Math.floor(A*re),t.height=Math.floor(Y*re),te===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y))},this.getDrawingBufferSize=function(A){return A.set(ee*re,se*re).floor()},this.setDrawingBufferSize=function(A,Y,te){ee=A,se=Y,re=te,t.width=Math.floor(A*te),t.height=Math.floor(Y*te),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(F)},this.setViewport=function(A,Y,te,ne){A.isVector4?F.set(A.x,A.y,A.z,A.w):F.set(A,Y,te,ne),O.viewport(G.copy(F).multiplyScalar(re).round())},this.getScissor=function(A){return A.copy(Q)},this.setScissor=function(A,Y,te,ne){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,Y,te,ne),O.scissor(z.copy(Q).multiplyScalar(re).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(A){O.setScissorTest(le=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){k=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(A=!0,Y=!0,te=!0){let ne=0;if(A){let Z=!1;if(B!==null){let ce=B.texture.format;Z=ce===rc||ce===ic||ce===nc}if(Z){let ce=B.texture.type,ve=ce===Jn||ce===gi||ce===Cr||ce===Zi||ce===Ql||ce===ec,be=Le.getClearColor(),we=Le.getClearAlpha(),Oe=be.r,Be=be.g,Ae=be.b;ve?(f[0]=Oe,f[1]=Be,f[2]=Ae,f[3]=we,X.clearBufferuiv(X.COLOR,0,f)):(M[0]=Oe,M[1]=Be,M[2]=Ae,M[3]=we,X.clearBufferiv(X.COLOR,0,M))}else ne|=X.COLOR_BUFFER_BIT}Y&&(ne|=X.DEPTH_BUFFER_BIT),te&&(ne|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ur,!1),t.removeEventListener("webglcontextrestored",qr,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ue.dispose(),Ze.dispose(),q.dispose(),he.dispose(),ue.dispose(),Ce.dispose(),Xt.dispose(),Rn.dispose(),Pe.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Et),ut.removeEventListener("sessionend",Lt),et.stop()},this.renderBufferDirect=function(A,Y,te,ne,Z,ce){Y===null&&(Y=D);let ve=Z.isMesh&&Z.matrixWorld.determinant()<0,be=function(qe,Nt,Ct,He,Ie){Nt.isScene!==!0&&(Nt=D),K.resetTextureUnits();let ln=Nt.fog,Ia=He.isMeshStandardMaterial?Nt.environment:null,dr=B===null?y.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:rr,wi=(He.isMeshStandardMaterial?ue:he).get(He.envMap||Ia),Da=He.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,Ua=!!Ct.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),Na=!!Ct.morphAttributes.position,Hn=!!Ct.morphAttributes.normal,Zu=!!Ct.morphAttributes.color,wc=0;He.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(wc=y.toneMapping));let Ac=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,Ju=Ac!==void 0?Ac.length:0,je=q.get(He),Ku=g.state.lights;if(oe===!0&&(w===!0||qe!==P)){let Jt=qe===P&&He.id===H;Te.setState(He,qe,Jt)}let cn=!1;He.version===je.__version?je.needsLights&&je.lightsStateVersion!==Ku.state.version||je.outputColorSpace!==dr||Ie.isBatchedMesh&&je.batching===!1?cn=!0:Ie.isBatchedMesh||je.batching!==!0?Ie.isBatchedMesh&&je.batchingColor===!0&&Ie.colorTexture===null||Ie.isBatchedMesh&&je.batchingColor===!1&&Ie.colorTexture!==null||Ie.isInstancedMesh&&je.instancing===!1?cn=!0:Ie.isInstancedMesh||je.instancing!==!0?Ie.isSkinnedMesh&&je.skinning===!1?cn=!0:Ie.isSkinnedMesh||je.skinning!==!0?Ie.isInstancedMesh&&je.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&je.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&je.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&je.instancingMorph===!1&&Ie.morphTexture!==null||je.envMap!==wi||He.fog===!0&&je.fog!==ln?cn=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===Te.numPlanes&&je.numIntersection===Te.numIntersection?(je.vertexAlphas!==Da||je.vertexTangents!==Ua||je.morphTargets!==Na||je.morphNormals!==Hn||je.morphColors!==Zu||je.toneMapping!==wc||je.morphTargetsCount!==Ju)&&(cn=!0):cn=!0:cn=!0:cn=!0:cn=!0:(cn=!0,je.__version=He.version);let ri=je.currentProgram;cn===!0&&(ri=Yr(He,Nt,Ie));let Rc=!1,pr=!1,Oa=!1,mt=ri.getUniforms(),Vn=je.uniforms;if(O.useProgram(ri.program)&&(Rc=!0,pr=!0,Oa=!0),He.id!==H&&(H=He.id,pr=!0),Rc||P!==qe){O.buffers.depth.getReversed()?(x.copy(qe.projectionMatrix),function(si){let at=si.elements;at[2]=.5*at[2]+.5*at[3],at[6]=.5*at[6]+.5*at[7],at[10]=.5*at[10]+.5*at[11],at[14]=.5*at[14]+.5*at[15]}(x),function(si){let at=si.elements;at[11]===-1?(at[10]=-at[10]-1,at[14]=-at[14]):(at[10]=-at[10],at[14]=1-at[14])}(x),mt.setValue(X,"projectionMatrix",x)):mt.setValue(X,"projectionMatrix",qe.projectionMatrix),mt.setValue(X,"viewMatrix",qe.matrixWorldInverse);let Jt=mt.map.cameraPosition;Jt!==void 0&&Jt.setValue(X,I.setFromMatrixPosition(qe.matrixWorld)),V.logarithmicDepthBuffer&&mt.setValue(X,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&mt.setValue(X,"isOrthographic",qe.isOrthographicCamera===!0),P!==qe&&(P=qe,pr=!0,Oa=!0)}if(Ie.isSkinnedMesh){mt.setOptional(X,Ie,"bindMatrix"),mt.setOptional(X,Ie,"bindMatrixInverse");let Jt=Ie.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),mt.setValue(X,"boneTexture",Jt.boneTexture,K))}Ie.isBatchedMesh&&(mt.setOptional(X,Ie,"batchingTexture"),mt.setValue(X,"batchingTexture",Ie._matricesTexture,K),mt.setOptional(X,Ie,"batchingIdTexture"),mt.setValue(X,"batchingIdTexture",Ie._indirectTexture,K),mt.setOptional(X,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&mt.setValue(X,"batchingColorTexture",Ie._colorsTexture,K));let Fa=Ct.morphAttributes;Fa.position===void 0&&Fa.normal===void 0&&Fa.color===void 0||Ge.update(Ie,Ct,ri),(pr||je.receiveShadow!==Ie.receiveShadow)&&(je.receiveShadow=Ie.receiveShadow,mt.setValue(X,"receiveShadow",Ie.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(Vn.envMap.value=wi,Vn.flipEnvMap.value=wi.isCubeTexture&&wi.isRenderTargetTexture===!1?-1:1),He.isMeshStandardMaterial&&He.envMap===null&&Nt.environment!==null&&(Vn.envMapIntensity.value=Nt.environmentIntensity),pr&&(mt.setValue(X,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&(hn=Oa,(yn=Vn).ambientLightColor.needsUpdate=hn,yn.lightProbe.needsUpdate=hn,yn.directionalLights.needsUpdate=hn,yn.directionalLightShadows.needsUpdate=hn,yn.pointLights.needsUpdate=hn,yn.pointLightShadows.needsUpdate=hn,yn.spotLights.needsUpdate=hn,yn.spotLightShadows.needsUpdate=hn,yn.rectAreaLights.needsUpdate=hn,yn.hemisphereLights.needsUpdate=hn),ln&&He.fog===!0&&ge.refreshFogUniforms(Vn,ln),ge.refreshMaterialUniforms(Vn,He,re,se,g.state.transmissionRenderTarget[qe.id]),qi.upload(X,Ec(je),Vn,K));var yn,hn;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(qi.upload(X,Ec(je),Vn,K),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&mt.setValue(X,"center",Ie.center),mt.setValue(X,"modelViewMatrix",Ie.modelViewMatrix),mt.setValue(X,"normalMatrix",Ie.normalMatrix),mt.setValue(X,"modelMatrix",Ie.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let Jt=He.uniformsGroups;for(let si=0,at=Jt.length;si<at;si++){let Cc=Jt[si];Rn.update(Cc,ri),Rn.bind(Cc,ri)}}return ri}(A,Y,te,ne,Z);O.setMaterial(ne,ve);let we=te.index,Oe=1;if(ne.wireframe===!0){if(we=Se.getWireframeAttribute(te),we===void 0)return;Oe=2}let Be=te.drawRange,Ae=te.attributes.position,We=Be.start*Oe,dt=(Be.start+Be.count)*Oe;ce!==null&&(We=Math.max(We,ce.start*Oe),dt=Math.min(dt,(ce.start+ce.count)*Oe)),we!==null?(We=Math.max(We,0),dt=Math.min(dt,we.count)):Ae!=null&&(We=Math.max(We,0),dt=Math.min(dt,Ae.count));let nt=dt-We;if(nt<0||nt===1/0)return;let vt;Xt.setup(Z,ne,be,te,we);let rt=Rt;if(we!==null&&(vt=_e.get(we),rt=rn,rt.setIndex(vt)),Z.isMesh)ne.wireframe===!0?(O.setLineWidth(ne.wireframeLinewidth*U()),rt.setMode(X.LINES)):rt.setMode(X.TRIANGLES);else if(Z.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),O.setLineWidth(qe*U()),Z.isLineSegments?rt.setMode(X.LINES):Z.isLineLoop?rt.setMode(X.LINE_LOOP):rt.setMode(X.LINE_STRIP)}else Z.isPoints?rt.setMode(X.POINTS):Z.isSprite&&rt.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)rt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))rt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let qe=Z._multiDrawStarts,Nt=Z._multiDrawCounts,Ct=Z._multiDrawCount,He=we?_e.get(we).bytesPerElement:1,Ie=q.get(ne).currentProgram.getUniforms();for(let ln=0;ln<Ct;ln++)Ie.setValue(X,"_gl_DrawID",ln),rt.render(qe[ln]/He,Nt[ln])}else if(Z.isInstancedMesh)rt.renderInstances(We,nt,Z.count);else if(te.isInstancedBufferGeometry){let qe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Nt=Math.min(te.instanceCount,qe);rt.renderInstances(We,nt,Nt)}else rt.render(We,nt)},this.compile=function(A,Y,te=null){te===null&&(te=A),g=Ze.get(te),g.init(Y),v.push(g),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),A!==te&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let ne=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ce=Z.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){let be=ce[ve];xe(be,te,Z),ne.add(be)}else xe(ce,te,Z),ne.add(ce)}),v.pop(),g=null,ne},this.compileAsync=function(A,Y,te=null){let ne=this.compile(A,Y,te);return new Promise(Z=>{function ce(){ne.forEach(function(ve){q.get(ve).currentProgram.isReady()&&ne.delete(ve)}),ne.size!==0?setTimeout(ce,10):Z(A)}L.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ve=null;function Et(){et.stop()}function Lt(){et.start()}let et=new ru;function sn(A,Y,te,ne){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||pe.intersectsSprite(A)){ne&&T.setFromMatrixPosition(A.matrixWorld).applyMatrix4(C);let ce=Ce.update(A),ve=A.material;ve.visible&&p.push(A,ce,ve,te,T.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||pe.intersectsObject(A))){let ce=Ce.update(A),ve=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),T.copy(A.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),T.copy(ce.boundingSphere.center)),T.applyMatrix4(A.matrixWorld).applyMatrix4(C)),Array.isArray(ve)){let be=ce.groups;for(let we=0,Oe=be.length;we<Oe;we++){let Be=be[we],Ae=ve[Be.materialIndex];Ae&&Ae.visible&&p.push(A,ce,Ae,te,T.z,Be)}}else ve.visible&&p.push(A,ce,ve,te,T.z,null)}}let Z=A.children;for(let ce=0,ve=Z.length;ce<ve;ce++)sn(Z[ce],Y,te,ne)}function an(A,Y,te,ne){let Z=A.opaque,ce=A.transmissive,ve=A.transparent;g.setupLightsView(te),oe===!0&&Te.setGlobalState(y.clippingPlanes,te),ne&&O.viewport(G.copy(ne)),Z.length>0&&on(Z,Y,te),ce.length>0&&on(ce,Y,te),ve.length>0&&on(ve,Y,te),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function zt(A,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ne.id]===void 0&&(g.state.transmissionRenderTarget[ne.id]=new Fn(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?Gr:Jn,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Z=g.state.transmissionRenderTarget[ne.id],ce=ne.viewport||G;Z.setSize(ce.z,ce.w);let ve=y.getRenderTarget();y.setRenderTarget(Z),y.getClearColor(j),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),b&&Le.render(te);let be=y.toneMapping;y.toneMapping=0;let we=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),g.setupLightsView(ne),oe===!0&&Te.setGlobalState(y.clippingPlanes,ne),on(A,te,ne),K.updateMultisampleRenderTarget(Z),K.updateRenderTargetMipmap(Z),L.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Be=0,Ae=Y.length;Be<Ae;Be++){let We=Y[Be],dt=We.object,nt=We.geometry,vt=We.material,rt=We.group;if(vt.side===2&&dt.layers.test(ne.layers)){let qe=vt.side;vt.side=1,vt.needsUpdate=!0,ii(dt,te,ne,nt,vt,rt),vt.side=qe,vt.needsUpdate=!0,Oe=!0}}Oe===!0&&(K.updateMultisampleRenderTarget(Z),K.updateRenderTargetMipmap(Z))}y.setRenderTarget(ve),y.setClearColor(j,J),we!==void 0&&(ne.viewport=we),y.toneMapping=be}function on(A,Y,te){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,ce=A.length;Z<ce;Z++){let ve=A[Z],be=ve.object,we=ve.geometry,Oe=ne===null?ve.material:ne,Be=ve.group;be.layers.test(te.layers)&&ii(be,Y,te,we,Oe,Be)}}function ii(A,Y,te,ne,Z,ce){A.onBeforeRender(y,Y,te,ne,Z,ce),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(y,Y,te,ne,A,ce),Z.transparent===!0&&Z.side===2&&Z.forceSinglePass===!1?(Z.side=1,Z.needsUpdate=!0,y.renderBufferDirect(te,Y,ne,Z,A,ce),Z.side=0,Z.needsUpdate=!0,y.renderBufferDirect(te,Y,ne,Z,A,ce),Z.side=2):y.renderBufferDirect(te,Y,ne,Z,A,ce),A.onAfterRender(y,Y,te,ne,Z,ce)}function Yr(A,Y,te){Y.isScene!==!0&&(Y=D);let ne=q.get(A),Z=g.state.lights,ce=g.state.shadowsArray,ve=Z.state.version,be=Pe.getParameters(A,Z.state,ce,Y,te),we=Pe.getProgramCacheKey(be),Oe=ne.programs;ne.environment=A.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(A.isMeshStandardMaterial?ue:he).get(A.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",ye),Oe=new Map,ne.programs=Oe);let Be=Oe.get(we);if(Be!==void 0){if(ne.currentProgram===Be&&ne.lightsStateVersion===ve)return Tc(A,be),Be}else be.uniforms=Pe.getUniforms(A),A.onBeforeCompile(be,y),Be=Pe.acquireProgram(be,we),Oe.set(we,Be),ne.uniforms=be.uniforms;let Ae=ne.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ae.clippingPlanes=Te.uniform),Tc(A,be),ne.needsLights=function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0}(A),ne.lightsStateVersion=ve,ne.needsLights&&(Ae.ambientLightColor.value=Z.state.ambient,Ae.lightProbe.value=Z.state.probe,Ae.directionalLights.value=Z.state.directional,Ae.directionalLightShadows.value=Z.state.directionalShadow,Ae.spotLights.value=Z.state.spot,Ae.spotLightShadows.value=Z.state.spotShadow,Ae.rectAreaLights.value=Z.state.rectArea,Ae.ltc_1.value=Z.state.rectAreaLTC1,Ae.ltc_2.value=Z.state.rectAreaLTC2,Ae.pointLights.value=Z.state.point,Ae.pointLightShadows.value=Z.state.pointShadow,Ae.hemisphereLights.value=Z.state.hemi,Ae.directionalShadowMap.value=Z.state.directionalShadowMap,Ae.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ae.spotShadowMap.value=Z.state.spotShadowMap,Ae.spotLightMatrix.value=Z.state.spotLightMatrix,Ae.spotLightMap.value=Z.state.spotLightMap,Ae.pointShadowMap.value=Z.state.pointShadowMap,Ae.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=Be,ne.uniformsList=null,Be}function Ec(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=qi.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Tc(A,Y){let te=q.get(A);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}et.setAnimationLoop(function(A){Ve&&Ve(A)}),typeof self<"u"&&et.setContext(self),this.setAnimationLoop=function(A){Ve=A,ut.setAnimationLoop(A),A===null?et.stop():et.start()},ut.addEventListener("sessionstart",Et),ut.addEventListener("sessionend",Lt),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Y),Y=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,Y,B),g=Ze.get(A,v.length),g.init(Y),v.push(g),C.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),pe.setFromProjectionMatrix(C),w=this.localClippingEnabled,oe=Te.init(this.clippingPlanes,w),p=Ue.get(A,_.length),p.init(),_.push(p),ut.enabled===!0&&ut.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&sn(ce,Y,-1/0,y.sortObjects)}sn(A,Y,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(de,k),b=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,b&&Le.addToRenderList(p,A),this.info.render.frame++,oe===!0&&Te.beginShadows();let te=g.state.shadowsArray;fe.render(te,A,Y),oe===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=p.opaque,Z=p.transmissive;if(g.setupLights(),Y.isArrayCamera){let ce=Y.cameras;if(Z.length>0)for(let ve=0,be=ce.length;ve<be;ve++)zt(ne,Z,A,ce[ve]);b&&Le.render(A);for(let ve=0,be=ce.length;ve<be;ve++){let we=ce[ve];an(p,A,we,we.viewport)}}else Z.length>0&&zt(ne,Z,A,Y),b&&Le.render(A),an(p,A,Y);B!==null&&(K.updateMultisampleRenderTarget(B),K.updateRenderTargetMipmap(B)),A.isScene===!0&&A.onAfterRender(y,A,Y),Xt.resetDefaultState(),H=-1,P=null,v.pop(),v.length>0?(g=v[v.length-1],oe===!0&&Te.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),p=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,Y,te){q.get(A.texture).__webglTexture=Y,q.get(A.depthTexture).__webglTexture=te;let ne=q.get(A);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||L.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){let te=q.get(A);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,te=0){B=A,S=Y,N=te;let ne=!0,Z=null,ce=!1,ve=!1;if(A){let be=q.get(A);if(be.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(X.FRAMEBUFFER,null),ne=!1;else if(be.__webglFramebuffer===void 0)K.setupRenderTarget(A);else if(be.__hasExternalTextures)K.rebindTextures(A,q.get(A.texture).__webglTexture,q.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(be.__boundDepthTexture!==Be){if(Be!==null&&q.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let Oe=q.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Z=Array.isArray(Oe[Y])?Oe[Y][te]:Oe[Y],ce=!0):Z=A.samples>0&&K.useMultisampledRTT(A)===!1?q.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[te]:Oe,G.copy(A.viewport),z.copy(A.scissor),$=A.scissorTest}else G.copy(F).multiplyScalar(re).floor(),z.copy(Q).multiplyScalar(re).floor(),$=le;if(O.bindFramebuffer(X.FRAMEBUFFER,Z)&&ne&&O.drawBuffers(A,Z),O.viewport(G),O.scissor(z),O.setScissorTest($),ce){let be=q.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be.__webglTexture,te)}else if(ve){let be=q.get(A.texture),we=Y||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,be.__webglTexture,te||0,we)}H=-1},this.readRenderTargetPixels=function(A,Y,te,ne,Z,ce,ve){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){O.bindFramebuffer(X.FRAMEBUFFER,be);try{let we=A.texture,Oe=we.format,Be=we.type;if(!V.textureFormatReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=A.width-ne&&te>=0&&te<=A.height-Z&&X.readPixels(Y,te,ne,Z,Wt.convert(Oe),Wt.convert(Be),ce)}finally{let we=B!==null?q.get(B).__webglFramebuffer:null;O.bindFramebuffer(X.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(A,Y,te,ne,Z,ce,ve){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){let we=A.texture,Oe=we.format,Be=we.type;if(!V.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-ne&&te>=0&&te<=A.height-Z){O.bindFramebuffer(X.FRAMEBUFFER,be);let Ae=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ae),X.bufferData(X.PIXEL_PACK_BUFFER,ce.byteLength,X.STREAM_READ),X.readPixels(Y,te,ne,Z,Wt.convert(Oe),Wt.convert(Be),0);let We=B!==null?q.get(B).__webglFramebuffer:null;O.bindFramebuffer(X.FRAMEBUFFER,We);let dt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await function(nt,vt,rt){return new Promise(function(qe,Nt){setTimeout(function Ct(){switch(nt.clientWaitSync(vt,nt.SYNC_FLUSH_COMMANDS_BIT,0)){case nt.WAIT_FAILED:Nt();break;case nt.TIMEOUT_EXPIRED:setTimeout(Ct,rt);break;default:qe()}},rt)})}(X,dt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ae),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ce),X.deleteBuffer(Ae),X.deleteSync(dt),ce}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,te=0){A.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);let ne=Math.pow(2,-te),Z=Math.floor(A.image.width*ne),ce=Math.floor(A.image.height*ne),ve=Y!==null?Y.x:0,be=Y!==null?Y.y:0;K.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,te,0,0,ve,be,Z,ce),O.unbindTexture()},this.copyTextureToTexture=function(A,Y,te=null,ne=null,Z=0){let ce,ve,be,we,Oe,Be,Ae,We,dt;A.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,A=arguments[1],Y=arguments[2],Z=arguments[3]||0,te=null);let nt=A.isCompressedTexture?A.mipmaps[Z]:A.image;te!==null?(ce=te.max.x-te.min.x,ve=te.max.y-te.min.y,be=te.isBox3?te.max.z-te.min.z:1,we=te.min.x,Oe=te.min.y,Be=te.isBox3?te.min.z:0):(ce=nt.width,ve=nt.height,be=nt.depth||1,we=0,Oe=0,Be=0),ne!==null?(Ae=ne.x,We=ne.y,dt=ne.z):(Ae=0,We=0,dt=0);let vt=Wt.convert(Y.format),rt=Wt.convert(Y.type),qe;Y.isData3DTexture?(K.setTexture3D(Y,0),qe=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(K.setTexture2DArray(Y,0),qe=X.TEXTURE_2D_ARRAY):(K.setTexture2D(Y,0),qe=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);let Nt=X.getParameter(X.UNPACK_ROW_LENGTH),Ct=X.getParameter(X.UNPACK_IMAGE_HEIGHT),He=X.getParameter(X.UNPACK_SKIP_PIXELS),Ie=X.getParameter(X.UNPACK_SKIP_ROWS),ln=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,nt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,nt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,we),X.pixelStorei(X.UNPACK_SKIP_ROWS,Oe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Be);let Ia=A.isDataArrayTexture||A.isData3DTexture,dr=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let wi=q.get(A),Da=q.get(Y),Ua=q.get(wi.__renderTarget),Na=q.get(Da.__renderTarget);O.bindFramebuffer(X.READ_FRAMEBUFFER,Ua.__webglFramebuffer),O.bindFramebuffer(X.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let Hn=0;Hn<be;Hn++)Ia&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,q.get(A).__webglTexture,Z,Be+Hn),A.isDepthTexture?(dr&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,q.get(Y).__webglTexture,Z,dt+Hn),X.blitFramebuffer(we,Oe,ce,ve,Ae,We,ce,ve,X.DEPTH_BUFFER_BIT,X.NEAREST)):dr?X.copyTexSubImage3D(qe,Z,Ae,We,dt+Hn,we,Oe,ce,ve):X.copyTexSubImage2D(qe,Z,Ae,We,dt+Hn,we,Oe,ce,ve);O.bindFramebuffer(X.READ_FRAMEBUFFER,null),O.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else dr?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(qe,Z,Ae,We,dt,ce,ve,be,vt,rt,nt.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(qe,Z,Ae,We,dt,ce,ve,be,vt,nt.data):X.texSubImage3D(qe,Z,Ae,We,dt,ce,ve,be,vt,rt,nt):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Z,Ae,We,ce,ve,vt,rt,nt.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Z,Ae,We,nt.width,nt.height,vt,nt.data):X.texSubImage2D(X.TEXTURE_2D,Z,Ae,We,ce,ve,vt,rt,nt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Nt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ct),X.pixelStorei(X.UNPACK_SKIP_PIXELS,He),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ie),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ln),Z===0&&Y.generateMipmaps&&X.generateMipmap(qe),O.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,te=null,ne=null,Z=0){return A.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,A=arguments[2],Y=arguments[3],Z=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,te,ne,Z)},this.initRenderTarget=function(A){q.get(A).__webglFramebuffer===void 0&&K.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?K.setTextureCube(A,0):A.isData3DTexture?K.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?K.setTexture2DArray(A,0):K.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){S=0,N=0,B=null,O.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Gs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var bf=new R;var Sf=new R,Ef=new R,Tf=new R,wf=new ie,Af=new ie,Rf=new ze,Cf=new R,Pf=new R,Lf=new R,If=new ie,Df=new ie,Uf=new ie;var Nf=new R,Of=new R;var Ff=new R,Bf=new lt,kf=new lt,zf=new R,Hf=new ze,Vf=new R,Gf=new vn,Wf=new ze,Xf=new Bn;var vl=class extends Yt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=1003,h=1003,d,u){super(null,o,a,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new ze,qf=new ze;var Xs=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new ze,wh=new ze,gs=[],Ah=new Ht,Tm=new ze,yr=new Ne,Mr=new vn,js=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Ah.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Mr.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zi),wh.multiplyMatrices(n,zi),yr.matrixWorld=wh,yr.raycast(e,gs);for(let o=0,a=gs.length;o<a;o++){let l=gs[o];l.instanceId=s,l.object=this,t.push(l)}gs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(r*this.count),r,this.count,tc,bn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _l=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},Yf=new ze,$f=new De(1,1,1),Zf=new er,Jf=new Ht,Kf=new vn,Qf=new R,eg=new R,tg=new R,ng=new _l,ig=new Ne;var qs=class extends Kn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ys=new R,$s=new R,Rh=new ze,br=new Bn,vs=new vn,po=new R,Ch=new R,xl=class extends xt{constructor(e=new st,t=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ys.fromBufferAttribute(t,r-1),$s.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ys.distanceTo($s);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(r),vs.radius+=s,e.ray.intersectsSphere(vs)===!1)return;Rh.copy(r).invert(),br.copy(e.ray).applyMatrix4(Rh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let f=u,M=m-1;f<M;f+=c){let p=h.getX(f),g=h.getX(f+1),_=_s(this,e,br,l,p,g);_&&t.push(_)}if(this.isLineLoop){let f=h.getX(m-1),M=h.getX(u),p=_s(this,e,br,l,f,M);p&&t.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let f=u,M=m-1;f<M;f+=c){let p=_s(this,e,br,l,f,f+1);p&&t.push(p)}if(this.isLineLoop){let f=_s(this,e,br,l,m-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _s(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Ys.fromBufferAttribute(o,r),$s.fromBufferAttribute(o,s),t.distanceSqToSegment(Ys,$s,po,Ch)>n)return;po.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(po);return a<e.near||a>e.far?void 0:{distance:a,point:Ch.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Ph=new R,Lh=new R,yl=class extends xl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ph.fromBufferAttribute(t,r),Lh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ph.distanceTo(Lh);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rg=new ze,sg=new Bn,ag=new vn,og=new R;var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;o=t||e*n[s-1];let a,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),a=n[r]-o,a<0)l=r+1;else{if(!(a>0)){c=r;break}c=r-1}if(r=c,n[r]===o)return r/(s-1);let h=n[r];return(r+(o-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ie:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,r=[],s=[],o=[],a=new R,l=new ze;for(let m=0;m<=e;m++){let f=m/e;r[m]=this.getTangentAt(f,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(_t(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,f))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(_t(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],m*f)),o[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends tn{constructor(e=0,t=0,n=1,r=1,s=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=o?0:r),this.aClockwise!==!0||o||(s===r?s=-r:s-=r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends Ur{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ac(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,r(o,a,u,m)},calc:function(s){let o=s*s;return i+e*s+t*o+n*(o*s)}}}var xs=new R,mo=new ac,fo=new ac,go=new ac,bl=class extends tn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?a=r[(c-1)%s]:(xs.subVectors(r[0],r[1]).add(r[0]),a=xs);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(xs.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=xs),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(d),m),M=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(l),m);M<1e-4&&(M=1),f<1e-4&&(f=M),p<1e-4&&(p=M),mo.initNonuniformCatmullRom(a.x,d.x,u.x,l.x,f,M,p),fo.initNonuniformCatmullRom(a.y,d.y,u.y,l.y,f,M,p),go.initNonuniformCatmullRom(a.z,d.z,u.z,l.z,f,M,p)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(a.x,d.x,u.x,l.x,this.tension),fo.initCatmullRom(a.y,d.y,u.y,l.y,this.tension),go.initCatmullRom(a.z,d.z,u.z,l.z,this.tension));return n.set(mo.calc(h),fo.calc(h),go.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ih(i,e,t,n,r){let s=.5*(n-e),o=.5*(r-t),a=i*i;return(2*t-2*n+s+o)*(i*a)+(-3*t+3*n-2*s-o)*a+s*i+t}function wr(i,e,t,n){return function(r,s){let o=1-r;return o*o*s}(i,e)+function(r,s){return 2*(1-r)*r*s}(i,t)+function(r,s){return r*r*s}(i,n)}function Ar(i,e,t,n,r){return function(s,o){let a=1-s;return a*a*a*o}(i,e)+function(s,o){let a=1-s;return 3*a*a*s*o}(i,t)+function(s,o){return 3*(1-s)*s*s*o}(i,n)+function(s,o){return s*s*s*o}(i,r)}var Zs=class extends tn{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,r.x,s.x,o.x,a.x),Ar(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends tn{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,r.x,s.x,o.x,a.x),Ar(e,r.y,s.y,o.y,a.y),Ar(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Js=class extends tn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends tn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends tn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wr(e,r.x,s.x,o.x),wr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends tn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wr(e,r.x,s.x,o.x),wr(e,r.y,s.y,o.y),wr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Ih(a,l.x,c.x,h.x,d.x),Ih(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this}},ta=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:bl,CubicBezierCurve:Zs,CubicBezierCurve3:Sl,EllipseCurve:Ur,LineCurve:Js,LineCurve3:El,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:Qs,SplineCurve:ea}),Tl=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ta[r.type]().fromJSON(r))}return this}},Nr=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Js(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ks(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Zs(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Ur(e,t,n,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tr=class i extends st{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_t(r,0,2*Math.PI);let s=[],o=[],a=[],l=[],c=[],h=1/t,d=new R,u=new ie,m=new R,f=new R,M=new R,p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,m.x=1*g,m.y=-p,m.z=0*g,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,m.x=1*g,m.y=-p,m.z=0*g,f.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(f)}for(let _=0;_<=t;_++){let v=n+_*h*r,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*y,d.y=e[S].y,d.z=e[S].x*E,o.push(d.x,d.y,d.z),u.x=_/t,u.y=S/(e.length-1),a.push(u.x,u.y);let N=l[3*S+0]*y,B=l[3*S+1],H=l[3*S+0]*E;c.push(N,B,H)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let y=v+_*e.length,E=y,S=y+e.length,N=y+e.length+1,B=y+1;s.push(E,S,B),s.push(N,B,S)}this.setIndex(s),this.setAttribute("position",new Re(o,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wl=class i extends tr{constructor(e=1,t=1,n=4,r=8){let s=new Nr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Al=class i extends st{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new R,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let m=n+d/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],m=[],f=0,M=[],p=n/2,g=0;function _(v){let y=f,E=new ie,S=new R,N=0,B=v===!0?e:t,H=v===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,p*H,0),u.push(0,H,0),m.push(.5,.5),f++;let P=f;for(let G=0;G<=r;G++){let z=G/r*l+a,$=Math.cos(z),j=Math.sin(z);S.x=B*j,S.y=p*H,S.z=B*$,d.push(S.x,S.y,S.z),u.push(0,H,0),E.x=.5*$+.5,E.y=.5*j*H+.5,m.push(E.x,E.y),f++}for(let G=0;G<r;G++){let z=y+G,$=P+G;v===!0?h.push($,$+1,z):h.push($+1,$,z),N+=3}c.addGroup(g,N,v===!0?1:2),g+=N}(function(){let v=new R,y=new R,E=0,S=(t-e)/n;for(let N=0;N<=s;N++){let B=[],H=N/s,P=H*(t-e)+e;for(let G=0;G<=r;G++){let z=G/r,$=z*l+a,j=Math.sin($),J=Math.cos($);y.x=P*j,y.y=-H*n+p,y.z=P*J,d.push(y.x,y.y,y.z),v.set(j,S,J).normalize(),u.push(v.x,v.y,v.z),m.push(z,1-H),B.push(f++)}M.push(B)}for(let N=0;N<r;N++)for(let B=0;B<s;B++){let H=M[B][N],P=M[B+1][N],G=M[B+1][N+1],z=M[B][N+1];(e>0||B!==0)&&(h.push(H,P,z),E+=3),(t>0||B!==s-1)&&(h.push(P,G,z),E+=3)}c.addGroup(g,E,0),g+=E})(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Or=class i extends pt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=2*Math.PI){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_i=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];function a(u,m,f,M){let p=M+1,g=[];for(let _=0;_<=p;_++){g[_]=[];let v=u.clone().lerp(f,_/p),y=m.clone().lerp(f,_/p),E=p-_;for(let S=0;S<=E;S++)g[_][S]=S===0&&_===p?v:v.clone().lerp(y,S/E)}for(let _=0;_<p;_++)for(let v=0;v<2*(p-_)-1;v++){let y=Math.floor(v/2);v%2==0?(l(g[_][y+1]),l(g[_+1][y]),l(g[_][y])):(l(g[_][y+1]),l(g[_+1][y+1]),l(g[_+1][y]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,m){let f=3*u;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function h(u,m,f,M){M<0&&u.x===1&&(o[m]=u.x-1),f.x===0&&f.z===0&&(o[m]=M/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let m=new R,f=new R,M=new R;for(let p=0;p<t.length;p+=3)c(t[p+0],m),c(t[p+1],f),c(t[p+2],M),a(m,f,M,u)})(r),function(u){let m=new R;for(let f=0;f<s.length;f+=3)m.x=s[f+0],m.y=s[f+1],m.z=s[f+2],m.normalize().multiplyScalar(u),s[f+0]=m.x,s[f+1]=m.y,s[f+2]=m.z}(n),function(){let u=new R;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let M=d(u)/2/Math.PI+.5,p=(m=u,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);o.push(M,1-p)}var m;(function(){let f=new R,M=new R,p=new R,g=new R,_=new ie,v=new ie,y=new ie;for(let E=0,S=0;E<s.length;E+=9,S+=6){f.set(s[E+0],s[E+1],s[E+2]),M.set(s[E+3],s[E+4],s[E+5]),p.set(s[E+6],s[E+7],s[E+8]),_.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),g.copy(f).add(M).add(p).divideScalar(3);let N=d(g);h(_,S+0,f,N),h(v,S+2,M,N),h(y,S+4,p,N)}})(),function(){for(let f=0;f<o.length;f+=6){let M=o[f+0],p=o[f+2],g=o[f+4],_=Math.max(M,p,g),v=Math.min(M,p,g);_>.9&&v<.1&&(M<.2&&(o[f+0]+=1),p<.2&&(o[f+2]+=1),g<.2&&(o[f+4]+=1))}}()}(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Rl=class i extends _i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ys=new R,Ms=new R,vo=new R,bs=new $n,Cl=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Xi*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},m=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:M,b:p,c:g}=bs;if(M.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),bs.getNormal(vo),d[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let v=(_+1)%3,y=d[_],E=d[v],S=bs[h[_]],N=bs[h[v]],B=`${y}_${E}`,H=`${E}_${y}`;H in u&&u[H]?(vo.dot(u[H].normal)<=s&&(m.push(S.x,S.y,S.z),m.push(N.x,N.y,N.z)),u[H]=null):B in u||(u[B]={index0:c[_],index1:c[v],normal:vo.clone()})}}for(let f in u)if(u[f]){let{index0:M,index1:p}=u[f];ys.fromBufferAttribute(a,M),Ms.fromBufferAttribute(a,p),m.push(ys.x,ys.y,ys.z),m.push(Ms.x,Ms.y,Ms.z)}this.setAttribute("position",new Re(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},nr=class extends Nr{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Nr().fromJSON(r))}return this}},wm=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Dh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,m;if(n&&(s=function(f,M,p,g){let _=[],v,y,E,S,N;for(v=0,y=M.length;v<y;v++)E=M[v]*g,S=v<y-1?M[v+1]*g:f.length,N=Dh(f,E,S,g,!1),N===N.next&&(N.steiner=!0),_.push(Um(N));for(_.sort(Lm),v=0;v<_.length;v++)p=Im(_[v],p);return p}(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)d=i[f],u=i[f+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Fr(s,o,t,a,l,m,0),o};function Dh(i,e,t,n,r){let s,o;if(r===function(a,l,c,h){let d=0;for(let u=l,m=c-h;u<c;u+=h)d+=(a[m]-a[u])*(a[u+1]+a[m+1]),m=u;return d}(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Uh(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Uh(s,i[s],i[s+1],o);return o&&da(o,o.next)&&(kr(o),o=o.next),o}function xi(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!da(n,n.next)&&ct(n.prev,n,n.next)!==0)n=n.next;else{if(kr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Fr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&function(h,d,u,m){let f=h;do f.z===0&&(f.z=Pl(f.x,f.y,d,u,m)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(M){let p,g,_,v,y,E,S,N,B=1;do{for(g=M,M=null,y=null,E=0;g;){for(E++,_=g,S=0,p=0;p<B&&(S++,_=_.nextZ,_);p++);for(N=B;S>0||N>0&&_;)S!==0&&(N===0||!_||g.z<=_.z)?(v=g,g=g.nextZ,S--):(v=_,_=_.nextZ,N--),y?y.nextZ=v:M=v,v.prevZ=y,y=v;g=_}y.nextZ=null,B*=2}while(E>1)}(f)}(i,n,r,s);let a,l,c=i;for(;i.prev!==i.next;)if(a=i.prev,l=i.next,s?Rm(i,n,r,s):Am(i))e.push(a.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),kr(i),i=l.next,c=l.next;else if((i=l)===c){o?o===1?Fr(i=Cm(xi(i),e,t),e,t,n,r,s,2):o===2&&Pm(i,e,t,n,r,s):Fr(xi(i),e,t,n,r,s,1);break}}function Am(i){let e=i.prev,t=i,n=i.next;if(ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=r<s?r<o?r:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,u=r>s?r>o?r:o:s>o?s:o,m=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=m&&Wi(r,a,s,l,o,c,f.x,f.y)&&ct(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Rm(i,e,t,n){let r=i.prev,s=i,o=i.next;if(ct(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,d=s.y,u=o.y,m=a<l?a<c?a:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,M=a>l?a>c?a:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,g=Pl(m,f,e,t,n),_=Pl(M,p,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=m&&v.x<=M&&v.y>=f&&v.y<=p&&v!==r&&v!==o&&Wi(a,h,l,d,c,u,v.x,v.y)&&ct(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=m&&y.x<=M&&y.y>=f&&y.y<=p&&y!==r&&y!==o&&Wi(a,h,l,d,c,u,y.x,y.y)&&ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=m&&v.x<=M&&v.y>=f&&v.y<=p&&v!==r&&v!==o&&Wi(a,h,l,d,c,u,v.x,v.y)&&ct(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=m&&y.x<=M&&y.y>=f&&y.y<=p&&y!==r&&y!==o&&Wi(a,h,l,d,c,u,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cm(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!da(r,s)&&cu(r,n,n.next,s)&&Br(r,s)&&Br(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),kr(n),kr(n.next),n=i=s),n=n.next}while(n!==i);return xi(n)}function Pm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nm(o,a)){let l=hu(o,a);return o=xi(o,o.next),l=xi(l,l.next),Fr(o,e,t,n,r,s,0),void Fr(l,e,t,n,r,s,0)}a=a.next}o=o.next}while(o!==i)}function Lm(i,e){return i.x-e.x}function Im(i,e){let t=function(r,s){let o,a=s,l=-1/0,c=r.x,h=r.y;do{if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let p=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=c&&p>l&&(l=p,o=a.x<a.next.x?a:a.next,p===c))return o}a=a.next}while(a!==s);if(!o)return null;let d=o,u=o.x,m=o.y,f,M=1/0;a=o;do c>=a.x&&a.x>=u&&c!==a.x&&Wi(h<m?c:l,h,u,m,h<m?l:c,h,a.x,a.y)&&(f=Math.abs(h-a.y)/(c-a.x),Br(a,r)&&(f<M||f===M&&(a.x>o.x||a.x===o.x&&Dm(o,a)))&&(o=a,M=f)),a=a.next;while(a!==d);return o}(i,e);if(!t)return e;let n=hu(t,i);return xi(n,n.next),xi(t,t.next)}function Dm(i,e){return ct(i.prev,i,e.prev)<0&&ct(e.next,i,i.next)<0}function Pl(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Um(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wi(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Nm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&cu(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1}(i,e)&&(Br(i,e)&&Br(e,i)&&function(t,n){let r=t,s=!1,o=(t.x+n.x)/2,a=(t.y+n.y)/2;do r.y>a!=r.next.y>a&&r.next.y!==r.y&&o<(r.next.x-r.x)*(a-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s}(i,e)&&(ct(i.prev,i,e.prev)||ct(i,e.prev,e))||da(i,e)&&ct(i.prev,i,i.next)>0&&ct(e.prev,e,e.next)>0)}function ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function da(i,e){return i.x===e.x&&i.y===e.y}function cu(i,e,t,n){let r=Es(ct(i,e,t)),s=Es(ct(i,e,n)),o=Es(ct(t,n,i)),a=Es(ct(t,n,e));return r!==s&&o!==a||!(r!==0||!Ss(i,t,e))||!(s!==0||!Ss(i,n,e))||!(o!==0||!Ss(t,i,n))||!(a!==0||!Ss(t,e,n))}function Ss(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Es(i){return i>0?1:i<0?-1:0}function Br(i,e){return ct(i.prev,i,i.next)<0?ct(i,e,i.next)>=0&&ct(i,i.prev,e)>=0:ct(i,e,i.prev)<0||ct(i,i.next,e)<0}function hu(i,e){let t=new Ll(i.i,i.x,i.y),n=new Ll(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Uh(i,e,t,n){let r=new Ll(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Zn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Nh(e),Oh(n,e);let o=e.length;t.forEach(Nh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Oh(n,t[l]);let a=wm(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Oh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zr=class i extends st{constructor(e=new nr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Om,v,y,E,S,N,B=!1;g&&(v=g.getSpacedPoints(h),B=!0,u=!1,y=g.computeFrenetFrames(h,!1),E=new R,S=new R,N=new R),u||(p=0,m=0,f=0,M=0);let H=a.extractPoints(c),P=H.shape,G=H.holes;if(!Zn.isClockWise(P)){P=P.reverse();for(let I=0,T=G.length;I<T;I++){let D=G[I];Zn.isClockWise(D)&&(G[I]=D.reverse())}}let z=Zn.triangulateShape(P,G),$=P;for(let I=0,T=G.length;I<T;I++){let D=G[I];P=P.concat(D)}function j(I,T,D){return T||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(T,D)}let J=P.length,ee=z.length;function se(I,T,D){let b,U,L,V=I.x-T.x,O=I.y-T.y,W=D.x-I.x,q=D.y-I.y,K=V*V+O*O,he=V*q-O*W;if(Math.abs(he)>Number.EPSILON){let ue=Math.sqrt(K),_e=Math.sqrt(W*W+q*q),Se=T.x-O/ue,Ce=T.y+V/ue,Pe=((D.x-q/_e-Se)*q-(D.y+W/_e-Ce)*W)/(V*q-O*W);b=Se+V*Pe-I.x,U=Ce+O*Pe-I.y;let ge=b*b+U*U;if(ge<=2)return new ie(b,U);L=Math.sqrt(ge/2)}else{let ue=!1;V>Number.EPSILON?W>Number.EPSILON&&(ue=!0):V<-Number.EPSILON?W<-Number.EPSILON&&(ue=!0):Math.sign(O)===Math.sign(q)&&(ue=!0),ue?(b=-O,U=V,L=Math.sqrt(K)):(b=V,U=O,L=Math.sqrt(K/2))}return new ie(b/L,U/L)}let re=[];for(let I=0,T=$.length,D=T-1,b=I+1;I<T;I++,D++,b++)D===T&&(D=0),b===T&&(b=0),re[I]=se($[I],$[D],$[b]);let de=[],k,F=re.concat();for(let I=0,T=G.length;I<T;I++){let D=G[I];k=[];for(let b=0,U=D.length,L=U-1,V=b+1;b<U;b++,L++,V++)L===U&&(L=0),V===U&&(V=0),k[b]=se(D[b],D[L],D[V]);de.push(k),F=F.concat(k)}for(let I=0;I<p;I++){let T=I/p,D=m*Math.cos(T*Math.PI/2),b=f*Math.sin(T*Math.PI/2)+M;for(let U=0,L=$.length;U<L;U++){let V=j($[U],re[U],b);pe(V.x,V.y,-D)}for(let U=0,L=G.length;U<L;U++){let V=G[U];k=de[U];for(let O=0,W=V.length;O<W;O++){let q=j(V[O],k[O],b);pe(q.x,q.y,-D)}}}let Q=f+M;for(let I=0;I<J;I++){let T=u?j(P[I],F[I],Q):P[I];B?(S.copy(y.normals[0]).multiplyScalar(T.x),E.copy(y.binormals[0]).multiplyScalar(T.y),N.copy(v[0]).add(S).add(E),pe(N.x,N.y,N.z)):pe(T.x,T.y,0)}for(let I=1;I<=h;I++)for(let T=0;T<J;T++){let D=u?j(P[T],F[T],Q):P[T];B?(S.copy(y.normals[I]).multiplyScalar(D.x),E.copy(y.binormals[I]).multiplyScalar(D.y),N.copy(v[I]).add(S).add(E),pe(N.x,N.y,N.z)):pe(D.x,D.y,d/h*I)}for(let I=p-1;I>=0;I--){let T=I/p,D=m*Math.cos(T*Math.PI/2),b=f*Math.sin(T*Math.PI/2)+M;for(let U=0,L=$.length;U<L;U++){let V=j($[U],re[U],b);pe(V.x,V.y,d+D)}for(let U=0,L=G.length;U<L;U++){let V=G[U];k=de[U];for(let O=0,W=V.length;O<W;O++){let q=j(V[O],k[O],b);B?pe(q.x,q.y+v[h-1].y,v[h-1].x+D):pe(q.x,q.y,d+D)}}}function le(I,T){let D=I.length;for(;--D>=0;){let b=D,U=D-1;U<0&&(U=I.length-1);for(let L=0,V=h+2*p;L<V;L++){let O=J*L,W=J*(L+1);w(T+b+O,T+U+O,T+U+W,T+b+W)}}}function pe(I,T,D){l.push(I),l.push(T),l.push(D)}function oe(I,T,D){x(I),x(T),x(D);let b=r.length/3,U=_.generateTopUV(n,r,b-3,b-2,b-1);C(U[0]),C(U[1]),C(U[2])}function w(I,T,D,b){x(I),x(T),x(b),x(T),x(D),x(b);let U=r.length/3,L=_.generateSideWallUV(n,r,U-6,U-3,U-2,U-1);C(L[0]),C(L[1]),C(L[3]),C(L[1]),C(L[2]),C(L[3])}function x(I){r.push(l[3*I+0]),r.push(l[3*I+1]),r.push(l[3*I+2])}function C(I){s.push(I.x),s.push(I.y)}(function(){let I=r.length/3;if(u){let T=0,D=J*T;for(let b=0;b<ee;b++){let U=z[b];oe(U[2]+D,U[1]+D,U[0]+D)}T=h+2*p,D=J*T;for(let b=0;b<ee;b++){let U=z[b];oe(U[0]+D,U[1]+D,U[2]+D)}}else{for(let T=0;T<ee;T++){let D=z[T];oe(D[2],D[1],D[0])}for(let T=0;T<ee;T++){let D=z[T];oe(D[0]+J*h,D[1]+J*h,D[2]+J*h)}}n.addGroup(I,r.length/3-I,0)})(),function(){let I=r.length/3,T=0;le($,T),T+=$.length;for(let D=0,b=G.length;D<b;D++){let U=G[D];le(U,T),T+=U.length}n.addGroup(I,r.length/3-I,1)}()}this.setAttribute("position",new Re(r,3)),this.setAttribute("uv",new Re(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];r.shapes.push(a.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ta[r.type]().fromJSON(r)),new i(n,e.options)}},Om={generateTopUV:function(i,e,t,n,r){let s=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ie(s,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*r],m=e[3*r+1],f=e[3*r+2],M=e[3*s],p=e[3*s+1],g=e[3*s+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-d),new ie(u,1-f),new ie(M,1-g)]:[new ie(a,1-l),new ie(h,1-d),new ie(m,1-f),new ie(p,1-g)]}},Il=class i extends _i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Dl=class i extends _i{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ul=class i extends st{constructor(e=.5,t=1,n=32,r=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),m=new R,f=new ie;for(let M=0;M<=r;M++){for(let p=0;p<=n;p++){let g=s+p/n*o;m.x=d*Math.cos(g),m.y=d*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let M=0;M<r;M++){let p=M*(n+1);for(let g=0;g<n;g++){let _=g+p,v=_,y=_+n+1,E=_+n+2,S=_+1;a.push(v,y,S),a.push(y,E,S)}}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nl=class i extends st{constructor(e=new nr([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),m=u.shape,f=u.holes;Zn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=f.length;p<g;p++){let _=f[p];Zn.isClockWise(_)===!0&&(f[p]=_.reverse())}let M=Zn.triangulateShape(m,f);for(let p=0,g=f.length;p<g;p++){let _=f[p];m=m.concat(_)}for(let p=0,g=m.length;p<g;p++){let _=m[p];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let p=0,g=M.length;p<g;p++){let _=M[p],v=_[0]+d,y=_[1]+d,E=_[2]+d;n.push(v,y,E),l+=3}}this.setIndex(n),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}},yi=class i extends st{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new R,u=new R,m=[],f=[],M=[],p=[];for(let g=0;g<=n;g++){let _=[],v=g/n,y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let S=E/t;d.x=-e*Math.cos(r+S*s)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(r+S*s)*Math.sin(o+v*a),f.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),p.push(S+y,1-v),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let v=h[g][_+1],y=h[g][_],E=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&m.push(v,y,S),(g!==n-1||l<Math.PI)&&m.push(y,E,S)}this.setIndex(m),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ol=class i extends _i{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ei=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new R,d=new R,u=new R;for(let m=0;m<=n;m++)for(let f=0;f<=r;f++){let M=f/r*s,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(M),d.y=(e+t*Math.cos(p))*Math.sin(M),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let f=1;f<=r;f++){let M=(r+1)*m+f-1,p=(r+1)*(m-1)+f-1,g=(r+1)*(m-1)+f,_=(r+1)*m+f;o.push(M,p,_),o.push(p,g,_)}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Fl=class i extends st{constructor(e=1,t=.4,n=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:o},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=new R,u=new R,m=new R,f=new R,M=new R,p=new R,g=new R;for(let v=0;v<=n;++v){let y=v/n*s*Math.PI*2;_(y,s,o,e,m),_(y+.01,s,o,e,f),p.subVectors(f,m),g.addVectors(f,m),M.crossVectors(p,g),g.crossVectors(M,p),M.normalize(),g.normalize();for(let E=0;E<=r;++E){let S=E/r*Math.PI*2,N=-t*Math.cos(S),B=t*Math.sin(S);d.x=m.x+(N*g.x+B*M.x),d.y=m.y+(N*g.y+B*M.y),d.z=m.z+(N*g.z+B*M.z),l.push(d.x,d.y,d.z),u.subVectors(d,m).normalize(),c.push(u.x,u.y,u.z),h.push(v/n),h.push(E/r)}}for(let v=1;v<=n;v++)for(let y=1;y<=r;y++){let E=(r+1)*(v-1)+(y-1),S=(r+1)*v+(y-1),N=(r+1)*v+y,B=(r+1)*(v-1)+y;a.push(E,S,B),a.push(S,N,B)}function _(v,y,E,S,N){let B=Math.cos(v),H=Math.sin(v),P=E/y*v,G=Math.cos(P);N.x=S*(2+G)*.5*B,N.y=S*(2+G)*H*.5,N.z=S*Math.sin(P)*.5}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Bl=class i extends st{constructor(e=new Qs(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new ie,h=new R,d=[],u=[],m=[],f=[];function M(p){h=e.getPointAt(p/t,h);let g=o.normals[p],_=o.binormals[p];for(let v=0;v<=r;v++){let y=v/r*Math.PI*2,E=Math.sin(y),S=-Math.cos(y);l.x=S*g.x+E*_.x,l.y=S*g.y+E*_.y,l.z=S*g.z+E*_.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}(function(){for(let p=0;p<t;p++)M(p);M(s===!1?t:0),function(){for(let p=0;p<=t;p++)for(let g=0;g<=r;g++)c.x=p/t,c.y=g/r,m.push(c.x,c.y)}(),function(){for(let p=1;p<=t;p++)for(let g=1;g<=r;g++){let _=(r+1)*(p-1)+(g-1),v=(r+1)*p+(g-1),y=(r+1)*p+g,E=(r+1)*(p-1)+g;f.push(_,v,E),f.push(v,y,E)}}()})(),this.setIndex(f),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},kl=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new R,s=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let m=u,f=u+d.count;m<f;m+=3)for(let M=0;M<3;M++){let p=a.getX(m+M),g=a.getX(m+(M+1)%3);r.fromBufferAttribute(o,p),s.fromBufferAttribute(o,g),Fh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;r.fromBufferAttribute(o,h),s.fromBufferAttribute(o,d),Fh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fh(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var lg=Object.freeze({__proto__:null,BoxGeometry:Qn,CapsuleGeometry:wl,CircleGeometry:Al,ConeGeometry:Or,CylinderGeometry:pt,DodecahedronGeometry:Rl,EdgesGeometry:Cl,ExtrudeGeometry:zr,IcosahedronGeometry:Il,LatheGeometry:tr,OctahedronGeometry:Dl,PlaneGeometry:vi,PolyhedronGeometry:_i,RingGeometry:Ul,ShapeGeometry:Nl,SphereGeometry:yi,TetrahedronGeometry:Ol,TorusGeometry:ei,TorusKnotGeometry:Fl,TubeGeometry:Bl,WireframeGeometry:kl});var Mi=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ts(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break n}if(e>=s)break t;{let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0}}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends ir{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lc:s=e,a=2*t-n;break;case Ic:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:o=e,l=2*n-t;break;case Ic:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,f=(n-t)/(r-t),M=f*f,p=M*f,g=-u*p+2*u*M-u*f,_=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*f+1,v=(-1-m)*p+(1.5+m)*M+.5*f,y=m*p-m*M;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+_*o[c+E]+v*o[l+E]+y*o[d+E];return s}},Hl=class extends ir{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Vl=class extends ir{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Fm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ka,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let f=t[h+m];if(f!==t[d+m]||f!==t[u+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};gn.prototype.TimeBufferType=Float32Array,gn.prototype.ValueBufferType=Float32Array,gn.prototype.DefaultInterpolation=Qo;var mi=class extends gn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool",mi.prototype.ValueBufferType=Array,mi.prototype.DefaultInterpolation=Ls,mi.prototype.InterpolantFactoryMethodLinear=void 0,mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends gn{};Gl.prototype.ValueTypeName="color";var Wl=class extends gn{};Wl.prototype.ValueTypeName="number";var Xl=class extends ir{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)$t.slerpFlat(s,0,o,c-a,o,c,l);return s}},na=class extends gn{InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion",na.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends gn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string",fi.prototype.ValueBufferType=Array,fi.prototype.DefaultInterpolation=Ls,fi.prototype.InterpolantFactoryMethodLinear=void 0,fi.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends gn{};jl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,n){let r=this,s,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,o===!1&&r.onStart!==void 0&&r.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],f=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},Bm=new ql,Yl=class{constructor(e){this.manager=e!==void 0?e:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ra=class extends ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_o=new ze,Bh=new R,kh=new R,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),_o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var cg=new ze,hg=new R,ug=new R;var Zl=class extends $l{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dg=new ze,pg=new ze,mg=new ze;var sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=zh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function zh(){return performance.now()}var fg=new R,gg=new $t,vg=new R,_g=new R;var xg=new R,yg=new $t,Mg=new R,bg=new R;var oc="\\[\\]\\.:\\/",km=new RegExp("["+oc+"]","g"),xo="[^"+oc+"]",zm="[^"+oc.replace("\\.","")+"]",Hm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",xo)+/(WCOD+)?/.source.replace("WCOD",zm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xo)+"$"),Vm=["material","materials","bones","map"],ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(km,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Vm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(i,e,t){let n=t||ot.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sg=new Float32Array(1);var Hh=new ze,aa=class{constructor(e,t,n=0,r=1/0){this.ray=new Bn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(Vh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Jl(e[r],this,n,t);return n.sort(Vh),n}};function Vh(i,e){return i.distance-e.distance}function Jl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Jl(s[o],e,t,!0)}}var Vr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(_t(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eg=new ie;var Tg=new R,wg=new R;var Ag=new R;var Rg=new R,Cg=new ze,Pg=new ze;var Lg=new R,Ig=new De,Dg=new De;var oa=class extends yl{constructor(e=10,t=10,n=4473924,r=8947848){n=new De(n),r=new De(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,u=0,m=-a;d<=t;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let f=d===s?n:r;f.toArray(c,u),u+=3,f.toArray(c,u),u+=3,f.toArray(c,u),u+=3,f.toArray(c,u),u+=3}let h=new st;h.setAttribute("position",new Re(l,3)),h.setAttribute("color",new Re(c,3)),super(h,new qs({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ug=new R,Ng=new R,Og=new R;var Fg=new R,Bg=new Dr;var kg=new Ht;var zg=new R;var la=class extends On{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);var uu={type:"change"},hc={type:"start"},pu={type:"end"},pa=new Bn,du=new mn,Gm=Math.cos(70*eu.DEG2RAD),bt=new R,Vt=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cc=1e-6,ma=class extends la{constructor(e,t=null){super(e,t),this.state=Qe.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:Si.ROTATE,TWO:Si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new $t,this._lastTargetPosition=new R,this._quat=new $t().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vr,this._sphericalDelta=new Vr,this._scale=1,this._panOffset=new R,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new R,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xm.bind(this),this._onPointerDown=Wm.bind(this),this._onPointerUp=jm.bind(this),this._onContextMenu=Qm.bind(this),this._onMouseWheel=$m.bind(this),this._onKeyDown=Zm.bind(this),this._onTouchStart=Jm.bind(this),this._onTouchMove=Km.bind(this),this._onMouseDown=qm.bind(this),this._onMouseMove=Ym.bind(this),this._interceptControlDown=ef.bind(this),this._interceptControlUp=tf.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(uu),this.update(),this.state=Qe.NONE}update(e=null){let t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===Qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Vt:n>Math.PI&&(n-=Vt),r<-Math.PI?r+=Vt:r>Math.PI&&(r-=Vt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pa.origin.copy(this.object.position),pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pa.direction))<Gm?this.object.lookAt(this.target):(du.setFromNormalAndCoplanarPoint(this.object.up,this.target),pa.intersectPlane(du,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>cc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cc||this._lastTargetPosition.distanceToSquared(this.target)>cc?(this.dispatchEvent(uu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vt/60*this.autoRotateSpeed*e:Vt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;bt.copy(r).sub(this.target);let s=bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Xm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function jm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pu),this.state=Qe.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function qm(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Qe.DOLLY;break;case bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}break;case bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(hc)}function Ym(i){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $m(i){this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE||(i.preventDefault(),this.dispatchEvent(hc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pu))}function Zm(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Jm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Si.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Qe.TOUCH_ROTATE;break;case Si.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case Si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Qe.TOUCH_DOLLY_PAN;break;case Si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(hc)}function Km(i){switch(this._trackPointer(i),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Qe.NONE}}function Qm(i){this.enabled!==!1&&i.preventDefault()}function ef(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tf(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var it={carriage:{key:"carriage",name:"\u5927\u624B\u8F2A",part:"\u5F80\u5FA9\u53F0\uFF08\u7E31\u5411 Z\uFF09",color:"#3b82f6",hex:3900150,div:200,perDiv:.1,perRev:20,plus:"\u5F80\u593E\u982D",minus:"\u5F80\u5C3E\u5EA7",sense:-1},cross:{key:"cross",name:"\u4E2D\u624B\u8F2A",part:"\u6A6B\u5411\u9032\u5200\u53F0\uFF08X\uFF09",color:"#22c55e",hex:2278750,div:250,perDiv:.04,perRev:10,diameter:!0,plus:"\u9032\u5200",minus:"\u9000\u5200",sense:1},compound:{key:"compound",name:"\u5C0F\u624B\u8F2A",part:"\u8907\u5F0F\u5200\u5EA7",color:"#f97316",hex:16347926,div:200,perDiv:.02,perRev:4,plus:"\u524D\u9032",minus:"\u5F8C\u9000",sense:1}},Gt={x:100,r:110},fa=[20,30,45,70,105,160,245,375,570,870,1320,2e3],nf={carriage:3,cross:4,compound:3},uc={carriageX:[-40,900],crossR:[-10,240],compoundS:[-62.5,62.5]},wt=(i,e)=>(Math.abs(i)<1e-9?0:i).toFixed(e);var ga=class{constructor(e={}){this.start={x:e.x??130,r:e.r??35},this.ticks={carriage:0,cross:0,compound:0},this.zero={carriage:0,cross:0,compound:0},this.count0={carriage:0,cross:0,compound:0},this.slide={carriage:0,cross:0,compound:0},this.backlash={...nf,...e.backlash||{}},this.backlashOn=e.backlashOn??!0,this.angle=0,this.spindle={on:!1,dir:1,idx:6},this.alarm=null,this.guard=null,this.listeners=[]}on(e){this.listeners.push(e)}emit(e){for(let t of this.listeners)t(e)}carriageX(e=this.slide.carriage){return this.start.x-e*it.carriage.perDiv}crossR(e=this.slide.cross){return this.start.r-e*it.cross.perDiv/2}compoundS(e=this.slide.compound){return e*it.compound.perDiv}B(e){return this.backlashOn?this.backlash[e]:0}toolPoint(e=0,t=0){let n=-this.angle*Math.PI/180,r=-Gt.x-this.compoundS()+e,s=-Gt.r+t,o=this.carriageX()+Gt.x+(r*Math.cos(n)+s*Math.sin(n)),a=this.crossR()+Gt.r+(-r*Math.sin(n)+s*Math.cos(n));return{x:o,r:a}}tip(){let{x:e,r:t}=this.toolPoint(0,0);return{x:e,r:t,dia:2*t}}within(e,t){let[n,r]=e==="carriage"?uc.carriageX:e==="cross"?uc.crossR:uc.compoundS,s=e==="carriage"?this.carriageX(t):e==="cross"?this.crossR(t):this.compoundS(t);return s>=n-1e-9&&s<=r+1e-9}turn(e,t){if(t=Math.trunc(t),!t)return 0;let n=Math.sign(t),r=this.B(e),s=0,o=0,a=0,l=!1,c=null;for(let h=0;h<Math.abs(t);h++){let d=this.ticks[e]+n,u=this.slide[e],m=n>0?Math.max(u,d):Math.min(u,d+r);if(m!==u){if(!this.within(e,m)){l=!0;break}if(this.slide[e]=m,c=this.guard?this.guard(this,{key:e}):null,c){this.slide[e]=u;break}a+=m-u}else o++;this.ticks[e]=d,s+=n}return c&&this.raise(c),this.last={type:"turn",key:e,d:s,idle:o,moved:a,limited:l,crash:c},this.emit(this.last),s}slack(e,t){let n=this.ticks[e],r=this.slide[e],s=this.B(e);return t>0?Math.max(0,r-n):Math.max(0,n+s-r)}setBacklash(e,t){t&&Object.assign(this.backlash,t),this.backlashOn=e;for(let n of Object.keys(this.ticks)){let r=this.ticks[n],s=this.B(n);this.slide[n]=Math.min(Math.max(this.slide[n],r),r+s)}this.emit({type:"backlash"})}get rpm(){return this.spindle.on?fa[this.spindle.idx]:0}spindleStart(e=1){return this.alarm?"\u649E\u5200\u8B66\u5831\u9084\u6C92\u5FA9\u6B78":(this.spindle.on=!0,this.spindle.dir=e,this.emit({type:"spindle"}),null)}spindleStop(){this.spindle.on=!1,this.emit({type:"spindle"})}setSpeed(e){return e=Math.max(0,Math.min(fa.length-1,e)),this.spindle.on&&e!==this.spindle.idx?"\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u6A94\uFF0C\u8ACB\u5148\u505C\u8ECA":(this.spindle.idx=e,this.emit({type:"spindle"}),null)}raise(e){this.alarm=e,this.spindle.on=!1,this.emit({type:"alarm",crash:e})}resetAlarm(){this.alarm=null,this.emit({type:"alarm",crash:null})}home(){for(let e of Object.keys(this.ticks))this.ticks[e]=0,this.zero[e]=0,this.count0[e]=0,this.slide[e]=0;this.angle=0,this.spindle.on=!1,this.alarm=null,this.emit({type:"home"})}resetZero(e){this.zero[e]=this.ticks[e],this.emit({type:"zero",key:e})}resetCount(e){this.count0[e]=this.ticks[e],this.emit({type:"count0",key:e})}setAngle(e){let t=this.angle,n=Math.max(-90,Math.min(90,Math.round(e*2)/2)),r=Math.round(Math.abs(n-t)*2),s=Math.sign(n-t);for(let o=1;o<=r;o++){this.angle=t+s*o/2;let a=this.guard?this.guard(this,{key:"angle",noCut:!0}):null;if(a)return this.angle=t,this.emit({type:"angle",refused:a.msg}),a.msg}return this.angle=n,this.emit({type:"angle"}),null}reading(e){let t=it[e],n=this.ticks[e]-this.count0[e],s=((this.ticks[e]-this.zero[e])%t.div+t.div)%t.div,o=n*t.perDiv;return{since:n,ring:s,value:o,move:t.diameter?o/2:o,revs:n/t.div}}};var va=class{constructor(e=40,t=100,n=40){this.reset(e,t,n)}reset(e,t,n){this.dia0=e,this.stick=t,this.grip=n,this.n=Math.round((t+n)/.01)+1,this.r=new Float64Array(this.n).fill(e/2),this.version=(this.version||0)+1,this.removed=0}x(e){return-this.grip+e*.01}idx(e){return Math.round((e+this.grip)/.01)}range(e){let t=Math.max(0,Math.floor((e+this.grip)/.01+1e-6)+1),n=Math.min(this.n-1,Math.floor((e+12+this.grip)/.01+1e-6));return[t,n]}depth(e,t){let[n,r]=this.range(e),s=0;for(let o=n;o<=r;o++)this.r[o]-t>s&&(s=this.r[o]-t);return s}cut(e,t){let[n,r]=this.range(e),s=Math.max(0,t),o=0;for(let a=n;a<=r;a++)this.r[a]>s+1e-6&&(o+=Math.PI*(this.r[a]*this.r[a]-s*s)*.01,this.r[a]=s);return o>0&&(this.removed+=o,this.version++),o}radiusAt(e){let t=this.idx(e);return t>=0&&t<this.n?this.r[t]:0}diameterAt(e){return 2*this.radiusAt(e)}endX(){for(let e=this.n-1;e>=0;e--)if(this.r[e]>1e-9)return this.x(e);return-this.grip}maxDia(e=0,t=this.stick){let n=0;for(let r=Math.max(0,this.idx(e));r<=Math.min(this.n-1,this.idx(t));r++)n=Math.max(n,this.r[r]);return 2*n}profile(e=.002){let t=[],n=this.n,r=this.r,s=0;for(;s<n;){let o=s;for(;o+1<n&&Math.abs(r[o+1]-r[s])<1e-9;)o++;t.push([this.x(s),r[s]]),o>s&&t.push([this.x(o),r[o]]),s=o+1}return rf(t,e)}};function rf(i,e){if(i.length<3)return i;let t=new Uint8Array(i.length);t[0]=t[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[r,s]=n.pop(),[o,a]=i[r],[l,c]=i[s],h=l-o,d=c-a,u=Math.hypot(h,d)||1,m=-1,f=-1;for(let M=r+1;M<s;M++){let p=Math.abs((i[M][0]-o)*d-(i[M][1]-a)*h)/u;p>m&&(m=p,f=M)}m>e&&(t[f]=1,n.push([r,f],[f,s]))}return i.filter((r,s)=>t[s])}var sf={a0:5,a1:105,b0:50,b1:150},ar={a0:2,a1:27,b1:140,shank:25,edge:12.9,insertT:4.76},af={a0:ar.a0,a1:ar.a1,b0:30,b1:ar.b1},of={a0:1,a1:ar.a1,b0:2,b1:30};function dc(i,e=5){let t=[],{a0:n,a1:r,b0:s,b1:o}=i;for(let a=n;a<=r+1e-9;a+=e)t.push([a,s],[a,o]);for(let a=s;a<=o+1e-9;a+=e)t.push([n,a],[r,a]);return t}var lf=[[0,0],[1.12,12.85],[13.97,13.97],[12.85,1.12]],cf=[...dc(sf),...dc(af),...dc(of,2),...lf];function hf(i,e){return i>0?-1/0:i>-10?e+34:i>-32?e+70:127}function uf(i){return i<810?-1/0:i<850?(i-810)/40*17.5:i<900?17.5:150}var Wr={chuck:"\u5200\u5177\u649E\u5230\u593E\u982D\uFF01",tail:"\u5200\u5177\u649E\u5230\u5C3E\u5EA7\uFF01",nospin:"\u4E3B\u8EF8\u6C92\u6709\u8F49\u5C31\u9032\u5200\uFF0C\u649E\u5200\uFF01",reverse:"\u4E3B\u8EF8\u53CD\u8F49\u6642\u4E0D\u80FD\u7528\u9019\u628A\u8ECA\u5200\u5207\u524A\uFF0C\u5200\u7247\u5D29\u88C2\uFF01",deep:"\u4E00\u6B21\u5403\u5200\u592A\u6DF1\uFF0C\u5200\u5177\u65B7\u88C2\uFF01"};function fu(i,e={}){return function(n,r={}){let s=i.dia0/2;for(let[l,c]of cf){let h=n.toolPoint(l,c);if(h.r<hf(h.x,s))return{kind:"chuck",msg:Wr.chuck,where:h};if(h.r<uf(h.x))return{kind:"tail",msg:Wr.tail,where:h}}let o=n.tip(),a=i.depth(o.x,o.r);if(a>1e-6){if(r.noCut)return{kind:"refuse",msg:"\u6703\u5207\u5230\u5DE5\u4EF6\uFF0C\u8ACB\u5148\u9000\u5200\u518D\u8F49\u89D2\u5EA6"};if(!n.spindle.on)return{kind:"nospin",msg:Wr.nospin,where:o};if(n.spindle.dir<0)return{kind:"reverse",msg:Wr.reverse,where:o};if(a>5+1e-6)return{kind:"deep",msg:`${Wr.deep}\uFF08\u5403\u5200 ${a.toFixed(2)} mm\uFF0C\u4E0A\u9650 ${5} mm\uFF09`,where:o};let l=i.cut(o.x,o.r);l>0&&e.onCut?.(l,o,a)}return null}}var df=235,Ee=-df,_a=-1080,nn=(i,e={})=>new Mi({color:i,metalness:e.m??.15,roughness:e.r??.6,...e.extra||{}}),Me={body:nn(14275523),dark:nn(4871520,{r:.7}),bed:nn(599e4,{r:.55}),way:nn(13226457,{m:.8,r:.25}),steel:nn(12174027,{m:.75,r:.3}),chuck:nn(10134445,{m:.6,r:.35}),jaw:nn(6252658,{m:.5,r:.4}),work:nn(14673386,{m:.85,r:.22}),black:nn(2238254,{r:.5}),red:nn(14039867,{r:.4}),tool:nn(4147799,{m:.7,r:.35}),insert:nn(14201148,{m:.8,r:.25})};function pc(i,e,t,n,r=0,s=0,o=0){let a=new Ne(new Qn(i,e,t),n);return a.position.set(r,s,o),a}function Je(i,e,t,n,r,s,o){return pc(e-i,n-t,s-r,o,(i+e)/2,(t+n)/2,(r+s)/2)}function ti(i,e,t,n,r=0,s=0,o=40){let a=new Ne(new pt(i,i,t-e,o),n);return a.rotation.z=Math.PI/2,a.position.set((e+t)/2,r,s),a}function xa(i,e,{spokes:t=3,handle:n=!0}={}){let r=new tt,s=new tt;r.add(s);let o=new Mi({color:e,metalness:.3,roughness:.35,emissive:e,emissiveIntensity:0}),a=new Ne(new ei(i,i*.09,14,60),o);s.add(a);let l=new Ne(new pt(i*.22,i*.22,i*.35,28),Me.steel);l.rotation.x=Math.PI/2,s.add(l);for(let d=0;d<t;d++){let u=d/t*Math.PI*2,m=new Ne(new pt(i*.045,i*.06,i,10),Me.steel);m.position.set(Math.cos(u)*i/2,Math.sin(u)*i/2,0),m.rotation.z=u-Math.PI/2,s.add(m)}if(n){let d=new Ne(new pt(i*.08,i*.1,i*.6,16),Me.black);d.rotation.x=Math.PI/2,d.position.set(0,i*.95,i*.35),s.add(d)}let c=new Ne(new pt(i*.42,i*.42,i*.22,48),Me.steel);c.rotation.x=Math.PI/2,c.position.z=-i*.3,s.add(c);let h=new tt;for(let d=0;d<40;d++){let u=d/40*Math.PI*2,m=d%5===0?i*.1:i*.05,f=pc(1.2,m,1,Me.black,Math.cos(u)*(i*.42-m/2),Math.sin(u)*(i*.42-m/2),-i*.3+i*.115);f.rotation.z=u-Math.PI/2,h.add(f)}return s.add(h),{group:r,spin:s,rimMat:o}}function gu(i){let e={},t=new tt;i.add(t);let n=new Ne(new vi(6e3,4e3),new Mi({color:3752783,roughness:.95}));n.rotation.x=-Math.PI/2,n.position.y=_a,t.add(n);let r=new oa(6e3,60,5069416,4410971);r.position.y=_a+.5,t.add(r);let s=new tt;s.add(Je(-760,1260,Ee-260,Ee-22,-160,160,Me.bed)),s.add(Je(-760,1260,Ee-22,Ee,-150,-95,Me.way)),s.add(Je(-760,1260,Ee-22,Ee,95,150,Me.way)),t.add(s),e.bed=s;let o=new tt;o.add(Je(-760,-360,_a,Ee-360,-230,230,Me.body)),o.add(Je(1e3,1260,_a,Ee-360,-230,230,Me.body)),o.add(Je(-360,1e3,Ee-400,Ee-360,-300,330,Me.dark)),o.add(Je(-360,1e3,Ee-360,Ee-300,310,330,Me.dark)),o.add(Je(-760,1260,Ee-360,Ee-260,-160,160,Me.bed)),t.add(o),e.legs=o;let a=new tt;a.add(Je(-760,-150,Ee,210,-220,175,Me.body)),a.add(Je(-760,-150,190,215,-225,180,Me.dark));let l=new tt;a.add(l);for(let[ae,ye]of[[-620,60],[-480,60],[-340,60],[-560,-90]]){let xe=new Ne(new pt(26,26,14,24),Me.dark);xe.rotation.x=Math.PI/2,xe.position.set(ae,ye,182);let Ve=new Ne(new pt(6,6,90,12),Me.steel);Ve.rotation.x=Math.PI/2,Ve.position.set(ae,ye,230);let Et=new Ne(new yi(15,16,12),Me.black);Et.position.set(ae,ye,278),l.add(xe,Ve,Et)}a.add(Je(-260,-170,-60,60,175,195,Me.dark));let c=new Ne(new pt(22,22,20,24),Me.red);c.rotation.x=Math.PI/2,c.position.set(-215,20,205),a.add(c),t.add(a),e.headstock=a,e.levers=l,e.estop=c;let h=Je(-760,-420,Ee-250,Ee-30,160,230,Me.body);t.add(h),e.feedbox=h;let d=ti(14,-420,1180,Me.steel,Ee-95,200,20),u=ti(11,-420,1180,Me.steel,Ee-160,200,20);t.add(d,u),e.leadscrew=d,e.feedrod=u,s.add(Je(1180,1240,Ee-200,Ee-60,165,235,Me.body));let m=new tt;t.add(m),e.spindle=m,m.add(ti(95,-150,-125,Me.steel));let f=ti(127,-125,-32,Me.chuck,0,0,64);m.add(f),e.chuck=f;let M=[];for(let ae=0;ae<3;ae++){let ye=new tt;ye.rotation.x=ae*Math.PI*2/3;let xe=new tt;xe.add(Je(-32,-10,0,70,-13,13,Me.jaw)),xe.add(Je(-10,0,0,34,-13,13,Me.jaw)),ye.add(xe),m.add(ye),M.push(xe)}e.jaws=M;let p=new Ne(new st,Me.work);p.rotation.z=-Math.PI/2,m.add(p),e.work=p;for(let ae=0;ae<3;ae++){let ye=(ae+.5)*Math.PI*2/3;m.add(ti(9,-34,-31,Me.black,Math.cos(ye)*104,Math.sin(ye)*104,12))}let g=new tt;g.add(Je(900,1140,Ee,Ee+60,-150,150,Me.body)),g.add(Je(930,1130,Ee+60,70,-110,110,Me.body)),g.add(ti(70,930,1130,Me.body,0,0)),g.add(ti(17.5,850,930,Me.steel));let _=new Ne(new Or(17.5,40,24),Me.steel);_.rotation.z=Math.PI/2,_.position.set(830,0,0),g.add(_);let v=xa(75,9213601);v.group.rotation.y=Math.PI/2,v.group.position.set(1175,0,0),v.group.add((()=>{let ae=ti(14,-45,0,Me.steel);return ae.rotation.set(Math.PI/2,0,0),ae.position.set(0,0,-22),ae})()),g.add(v.group),t.add(g),e.tailstock=g,e.tailWheel=v.group;let y=new tt;t.add(y),e.carriage=y,y.add(Je(-90,210,Ee,Ee+45,-185,185,Me.body)),y.add(Je(-90,210,Ee+45,Ee+95,-185,185,Me.body));let E=Je(-130,250,Ee-300,Ee+10,185,250,Me.body);y.add(E),e.apron=E;let S=new tt,N=new Ne(new pt(6,6,70,12),Me.steel);N.rotation.x=Math.PI/2,N.position.set(170,Ee-200,285),S.add(N);let B=new Ne(new yi(14,16,12),Me.red);B.position.set(170,Ee-200,320),S.add(B),y.add(S),e.feedLever=S;let H=xa(105,it.carriage.hex,{spokes:3});H.group.position.set(-20,Ee-140,290),H.group.add((()=>{let ae=new Ne(new pt(15,15,40,16),Me.steel);return ae.rotation.x=Math.PI/2,ae.position.set(0,0,-25),ae})()),y.add(H.group);let P=new tt;y.add(P),e.cross=P;let G=new tt;G.add(Je(-50,170,Ee+95,Ee+135,-60,270,Me.body)),G.add(Je(0,120,Ee+105,Ee+125,270,330,Me.dark)),P.add(G),e.crossBody=G;let z=xa(70,it.cross.hex,{spokes:3});z.group.position.set(60,Ee+115,380),z.group.add((()=>{let ae=new Ne(new pt(10,10,60,16),Me.steel);return ae.rotation.x=Math.PI/2,ae.position.set(0,0,-35),ae})()),P.add(z.group);let $=new tt;$.position.set(Gt.x,0,Gt.r),P.add($),e.compoundBase=$;let j=new Ne(new pt(80,80,20,48),Me.body);j.position.y=Ee+145,$.add(j),$.add(Je(-100,200,Ee+155,Ee+175,-55,55,Me.body)),$.add(Je(200,235,Ee+150,Ee+185,-25,25,Me.dark));let J=xa(48,it.compound.hex,{spokes:2});J.group.rotation.y=Math.PI/2,J.group.position.set(275,Ee+167,0),J.group.add((()=>{let ae=new Ne(new pt(8,8,40,12),Me.steel);return ae.rotation.x=Math.PI/2,ae.position.set(0,0,-20),ae})()),$.add(J.group);for(let ae=-6;ae<=6;ae++){let ye=ae*Math.PI/12,xe=pc(2,6,ae%3===0?12:6,Me.black,Math.sin(ye)*81,Ee+150,Math.cos(ye)*81);xe.rotation.y=ye,P.add(xe),xe.userData.partHint="compound",xe.position.add(new R(Gt.x,0,Gt.r))}let ee=new tt;$.add(ee),e.compoundSlide=ee,ee.add(Je(-105,150,Ee+175,Ee+205,-50,50,Me.body));let se=new tt;se.add(Je(-100,0,Ee+205,40,-60,40,Me.dark));for(let[ae,ye]of[[-75,-30],[-25,-30],[-75,10],[-25,10]]){let xe=new Ne(new pt(7,7,16,6),Me.steel);xe.position.set(ae,48,ye),se.add(xe)}let re=new Ne(new pt(6,6,120,12),Me.steel);re.rotation.z=Math.PI/2,re.position.set(-50,62,-10),se.add(re),se.position.x=-Gt.x+105,ee.add(se),e.toolpost=se;let de=new tt;de.position.set(-Gt.x,0,-Gt.r);let k=(ae,ye,xe,Ve)=>{let Et=new nr(ae.map(([et,sn])=>new ie(et,sn))),Lt=new zr(Et,{depth:xe-ye,bevelEnabled:!1});return Lt.rotateX(Math.PI/2),Lt.translate(0,xe,0),new Ne(Lt,Ve)},F=ar,Q=Math.PI/180,le=[Math.sin(5*Q),Math.cos(5*Q)],pe=[Math.sin(85*Q),Math.cos(85*Q)],oe=[le[0]*F.edge,le[1]*F.edge],w=[pe[0]*F.edge,pe[1]*F.edge],x=[oe[0]+w[0],oe[1]+w[1]];de.add(k([[0,0],w,x,oe],-F.insertT,0,Me.insert));let C=new Ne(new pt(2.8,2.8,1.2,6),Me.black);C.position.set(x[0]/2,.4,x[1]/2),de.add(C),de.add(k([[.9,1.4],[oe[0]+.6,oe[1]+.2],[2,30],[27,30],[27,9],[w[0]+.4,w[1]+.9]],-F.insertT-F.shank,-F.insertT,Me.tool)),de.add(Je(F.a0,F.a1,-F.insertT-F.shank,-F.insertT,30,F.b1,Me.tool));let I=new Ne(new yi(1.2,10,8),new En({color:16731469}));de.add(I),ee.add(de),e.tool=de;let T=new xt;T.position.set(-Gt.x,0,-Gt.r),ee.add(T),P.add(Je(-51,-49,Ee+100,Ee+130,-50,260,new En({color:it.cross.hex}))),y.add(Je(-91,-89,Ee+5,Ee+40,-175,175,new En({color:it.carriage.hex}))),ee.add(Je(-105,150,Ee+190,Ee+196,50,51,new En({color:it.compound.hex})));let D={carriage:H,cross:z,compound:J};e.wheelCarriage=H.group,e.wheelCross=z.group,e.wheelCompound=J.group;let b=[["bed",s],["legs",o],["headstock",a],["levers",l],["estop",c],["feedbox",h],["leadscrew",d],["feedrod",u],["chuck",m],...M.map(ae=>["jaws",ae]),["work",p],["tailstock",g],["tailWheel",v.group],["carriage",y],["apron",E],["feedLever",S],["wheelCarriage",H.group],["cross",P],["wheelCross",z.group],["compound",$],["wheelCompound",J.group],["toolpost",se],["tool",de]],U={};for(let[ae,ye]of b)ye.traverse(xe=>{xe.isMesh&&(xe.userData.part=xe.userData.partHint||ae)});t.traverse(ae=>{var ye;ae.isMesh&&ae.userData.part&&(U[ye=ae.userData.part]||(U[ye]=[])).push(ae)});let L=-1,V=null;function O(ae){if(ae===V&&ae.version===L)return!1;V=ae,L=ae.version;for(let et of M)et.position.y=ae.dia0/2;let ye=ae.profile(),xe=ye.length-1;for(;xe>0&&ye[xe][1]<1e-6;)xe--;let Ve=ye[xe][0],Et=[[-ae.grip,0],...ye.slice(0,xe+1),[Ve,0]],Lt=[];for(let et=0;et+1<Et.length;et++){let[sn,an]=Et[et],[zt,on]=Et[et+1];Math.abs(zt-sn)<1e-9&&Math.abs(on-an)<1e-9||Lt.push(new tr([new ie(an,sn),new ie(on,zt)],72))}return p.geometry.dispose(),p.geometry=W(Lt),!0}function W(ae){let ye=0,xe=0;for(let zt of ae)ye+=zt.attributes.position.count,xe+=zt.index.count;let Ve=new Float32Array(ye*3),Et=new Float32Array(ye*3),Lt=new Uint32Array(xe),et=0,sn=0;for(let zt of ae){Ve.set(zt.attributes.position.array,et*3),Et.set(zt.attributes.normal.array,et*3);let on=zt.index.array;for(let ii=0;ii<on.length;ii++)Lt[sn+ii]=on[ii]+et;et+=zt.attributes.position.count,sn+=on.length,zt.dispose()}let an=new st;return an.setAttribute("position",new Pt(Ve,3)),an.setAttribute("normal",new Pt(Et,3)),an.setIndex(new Pt(Lt,1)),an.computeBoundingSphere(),an}let q=400,K=Ee-352,he=new js(new ei(4,.8,4,12,Math.PI*1.6),new Mi({color:10466504,metalness:.8,roughness:.3}),q);he.instanceMatrix.setUsage(Qh),he.frustumCulled=!1,t.add(he);let ue=Array.from({length:q},()=>({p:new R(0,-1e5,0),v:new R,rot:new en,spin:0,live:!1})),_e=0,Se=0,Ce=new xt;function Pe(ae,ye){for(Se+=Math.min(ye/15,6);Se>=1;){Se--;let xe=ue[_e];_e=(_e+1)%q,xe.p.set(ae.x+Math.random()*3,-2+Math.random()*2,ae.r+1),xe.v.set((Math.random()-.3)*120,60+Math.random()*140,120+Math.random()*160),xe.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),xe.spin=(Math.random()-.5)*20,xe.live=!0}}function ge(ae){ae=Math.min(ae,.05);let ye=!1;for(let xe=0;xe<q;xe++){let Ve=ue[xe];Ve.live&&(ye=!0,Ve.v.y-=2500*ae,Ve.p.addScaledVector(Ve.v,ae),Ve.rot.x+=Ve.spin*ae,Ve.rot.y+=Ve.spin*.7*ae,Ve.p.y<K&&(Ve.p.y=K,Ve.live=!1,Ve.p.z=Math.min(Ve.p.z,300))),Ce.position.copy(Ve.p),Ce.rotation.copy(Ve.rot),Ce.updateMatrix(),he.setMatrixAt(xe,Ce.matrix)}return he.instanceMatrix.needsUpdate=!0,ye}function Ue(){for(let ae of ue)ae.p.set(0,-1e5,0),ae.live=!1;ge(0)}Ue();let Ze=new En({color:16765286,transparent:!0,opacity:.85,depthTest:!1}),Te=new Ne(new ei(1,.03,8,64),Ze);Te.rotation.y=Math.PI/2,Te.renderOrder=5,Te.visible=!1;let fe=new Ne(new pt(1.5,1.5,1,10),Ze);fe.rotation.z=Math.PI/2,fe.renderOrder=5,fe.visible=!1,t.add(Te,fe);function Le(ae){if(Te.visible=!!ae&&!ae.rod,fe.visible=!!ae&&!!ae.rod,!!ae)if(ae.rod){let ye=V?V.endX():100,xe=Math.max(.5,ye+40-ae.x);fe.scale.set(1,xe,1),fe.position.set(ae.x+xe/2,ae.r,0)}else Te.scale.setScalar(Math.max(1,ae.r+.4)),Te.position.set(ae.x,0,0),Te.geometry.dispose(),Te.geometry=new ei(1,1.2/Math.max(1,ae.r),8,64)}function Ge(ae,ye){let xe=Math.min(ae.rpm,240)/60;m.rotation.x=(m.rotation.x+ae.spindle.dir*xe*2*Math.PI*ye)%(Math.PI*2)}let Rt=new R;function rn(ae){y.position.x=ae.carriageX(),P.position.z=ae.crossR(),$.rotation.y=-ae.angle*Math.PI/180,ee.position.x=-ae.compoundS();for(let ye of Object.keys(D))D[ye].spin.rotation.z=-it[ye].sense*ae.ticks[ye]/it[ye].div*Math.PI*2}function Wt(){return t.updateMatrixWorld(!0),T.getWorldPosition(Rt),{x:Rt.x,y:Rt.y,r:Rt.z}}let Xt=new aa;function Rn(ae,ye){Xt.setFromCamera(ae,ye);for(let xe of Xt.intersectObject(t,!0))if(!(!xe.object.isMesh||!xe.object.visible))return xe.object.userData.part||null;return null}let X=new Map,Zt=new Map;function jr(ae=[]){for(let[ye,xe]of Zt)ye.material=xe;Zt.clear();for(let[ye,xe]of ae)if(ye)for(let Ve of U[ye]||[]){Zt.has(Ve)&&(Ve.material=Zt.get(Ve));let Et=Ve.material,Lt=Et.uuid+xe;if(!X.has(Lt)){let et=Et.clone();et.emissive?(et.emissive.setHex(xe),et.emissiveIntensity=.55):et.color.setHex(xe),X.set(Lt,et)}Zt.has(Ve)||Zt.set(Ve,Et),Ve.material=X.get(Lt)}}let ut=new Ht,ur=new Ht;function qr(ae){t.updateMatrixWorld(!0),ut.makeEmpty();for(let ye of U[ae]||[])ur.setFromObject(ye),ut.union(ur);return ut.clone()}return{root:t,parts:e,wheels:D,update:rn,tipWorld:Wt,syncWork:O,spin:Ge,setMarker:Le,emitChips:Pe,stepChips:ge,clearChips:Ue,spindle:m,pick:Rn,highlight:jr,partBox:qr,partMeshes:U,chipCount:()=>ue.filter(ae=>ae.p.y>-1e4).length}}var vu={carriage:10,cross:25,compound:25},_u=10,xu=0,yu=()=>{let i=performance.now();if(i-xu>40&&navigator.vibrate){xu=i;try{navigator.vibrate(4)}catch{}}},Mu=i=>String(+i.toFixed(2));function bu(i,e,t){let n=Math.min(devicePixelRatio||1,2);i.width=Math.round(e*n),i.height=Math.round(t*n),i.style.width=e+"px",i.style.height=t+"px";let r=i.getContext("2d");return r.setTransform(n,0,0,n,0,0),r}var Su=[],mc=()=>document.querySelector("#prbar.open")?98:52,or=class{constructor(e,t,n,r,s={}){this.m=e,this.key=t,this.w=it[t],this.onActive=r,this.float=!!s.float,this.onToggle=s.onToggle,this.float&&Su.push(this);let o=this.w,a=document.createElement("section");if(a.className="wheelpanel panel"+(this.float?" float":""),a.id="wp-"+t,a.style.setProperty("--c",o.color),a.innerHTML=`
      <div class="wp-head">
        <span class="dot"></span><b>${o.name}</b><span class="part">${o.part}</span>
        <span class="spec">1 \u683C ${o.diameter?"\xD8":""}${o.perDiv}\uFF5C1 \u5708 ${o.diameter?"\xD8":""}${o.perRev} mm</span>
        ${this.float?'<button class="wp-close" title="\u95DC\u9589\u624B\u8F2A\u8996\u7A97">\u2715</button>':""}
      </div>
      <canvas class="strip"></canvas>
      <div class="wp-body">
        <div class="knobbox">
          <canvas class="knob" title="${o.sense>0?"\u9806\u6642\u91DD":"\u9006\u6642\u91DD"}\u62D6\u66F3 = +\uFF1B\u6ED1\u9F20\u6EFE\u8F2A 1 \u683C\u3001\u6309\u4F4F Shift 10 \u683C"></canvas>
          <div class="turnhint">${o.sense>0?"\u21BB \u9806\u6642\u91DD":"\u21BA \u9006\u6642\u91DD"} = ${o.plus}</div>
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
        <button data-d="-10">\u221210</button><button data-d="-1">\u22121 \u683C</button>
        <button data-d="1">+1 \u683C</button><button data-d="10">+10</button>
      </div>
      <div class="wp-zero">
        <button class="zero" title="\u50CF\u5BE6\u6A5F\u4E00\u6A23\u628A\u523B\u5EA6\u74B0\u8F49\u5230 0 \u5C0D\u6E96\u57FA\u6E96\u7DDA\uFF08\u53EA\u6539\u523B\u5EA6\u8B80\u6578\uFF09">\u24EA \u523B\u5EA6\u6B78\u96F6</button>
        <button class="zero-n" title="\u300C\u8F49\u4E86\u5E7E\u683C\u3001\u63DB\u7B97\u5E7E mm\u300D\u5F9E 0 \u91CD\u65B0\u7B97\uFF08\u523B\u5EA6\u74B0\u4E0D\u52D5\uFF09">\u24EA \u6578\u503C\u6B78\u96F6</button>
      </div>
      <div class="msg"></div>`,n.appendChild(a),this.el=a,this.$=p=>a.querySelector(p),this.strip=this.$(".strip"),this.knob=this.$(".knob"),this.resize(),t==="compound"){let p=document.createElement("label");p.className="angle",p.innerHTML='\u89D2\u5EA6 <button data-a="-1">\u2212</button><input type="number" step="0.5" min="-90" max="90" value="0"><button data-a="1">\uFF0B</button> \xB0',this.$(".pos").after(p);let g=p.querySelector("input");g.addEventListener("change",()=>{this.m.setAngle(+g.value||0)}),p.querySelectorAll("button").forEach(_=>_.addEventListener("click",()=>this.m.setAngle(this.m.angle+ +_.dataset.a*.5))),this.angleInput=g}let l=0,c=null,h=p=>{let g=this.knob.getBoundingClientRect();return Math.atan2(p.clientY-g.top-g.height/2,p.clientX-g.left-g.width/2)},d=!1;this.knob.addEventListener("pointerdown",p=>{c=h(p),l=0,d=p.pointerType==="touch",this.knob.setPointerCapture(p.pointerId),p.preventDefault()}),this.knob.addEventListener("pointermove",p=>{if(c===null)return;let g=h(p),_=g-c;_>Math.PI&&(_-=2*Math.PI),_<-Math.PI&&(_+=2*Math.PI),c=g,l+=o.sense*_/(2*Math.PI)*o.div;let v=Math.trunc(l);v&&(l-=v,this.turn(v),d&&yu())});let u=()=>{c=null};this.knob.addEventListener("pointerup",u),this.knob.addEventListener("pointercancel",u);let m=null,f=0;this.strip.style.touchAction="none",this.strip.addEventListener("pointerdown",p=>{m=p.clientX,f=0,d=p.pointerType==="touch",this.strip.setPointerCapture(p.pointerId),p.preventDefault()}),this.strip.addEventListener("pointermove",p=>{if(m===null)return;let g=this.sw/this.strip.getBoundingClientRect().width;f+=o.sense*(p.clientX-m)*g/_u,m=p.clientX;let _=Math.trunc(f+Math.sign(f)*1e-6);_&&(f-=_,this.turn(_),d&&yu())});let M=()=>{m=null};if(this.strip.addEventListener("pointerup",M),this.strip.addEventListener("pointercancel",M),a.addEventListener("wheel",p=>{p.preventDefault(),this.turn((p.deltaY<0?1:-1)*(p.shiftKey?10:1))},{passive:!1}),a.querySelectorAll(".wp-btns button[data-d]").forEach(p=>{let g=null,_=null,v=()=>{clearTimeout(g),clearInterval(_),g=_=null};p.addEventListener("pointerdown",y=>{y.button>0||(v(),this.turn(+p.dataset.d),g=setTimeout(()=>{_=setInterval(()=>{!this.turn(+p.dataset.d)&&this.m.last?.crash&&v()},90)},400))}),["pointerup","pointerleave","pointercancel"].forEach(y=>p.addEventListener(y,v)),p.addEventListener("click",y=>{y.detail===0&&this.turn(+p.dataset.d)})}),!this.float&&document.body.classList.contains("mobile")){let p=this.$(".wp-zero");p.querySelector(".zero").innerHTML="\u523B\u5EA6<br>\u6B78\u96F6",p.querySelector(".zero-n").innerHTML="\u6578\u503C<br>\u6B78\u96F6",this.$(".wp-btns").append(...p.children),p.remove()}if(this.$(".zero").addEventListener("click",()=>{this.m.resetZero(t),this.onActive?.(t)}),this.$(".zero-n").addEventListener("click",()=>{this.m.resetCount(t),this.onActive?.(t)}),this.float){a.addEventListener("pointerdown",()=>this.front(),!0),this.$(".wp-close").addEventListener("click",()=>this.close());let p=this.$(".wp-head"),g=null;p.addEventListener("pointerdown",v=>{if(v.target.closest("button"))return;let y=a.getBoundingClientRect();g={dx:v.clientX-y.left,dy:v.clientY-y.top},p.setPointerCapture(v.pointerId),v.preventDefault()}),p.addEventListener("pointermove",v=>{g&&this.moveTo(v.clientX-g.dx,v.clientY-g.dy)});let _=()=>{g=null};p.addEventListener("pointerup",_),p.addEventListener("pointercancel",_)}this.draw()}get isOpen(){return!this.float||this.el.classList.contains("open")}front(){if(this.float)for(let e of Su)e.el.style.zIndex=e===this?7:6}moveTo(e,t){let n=this.el.getBoundingClientRect();e=Math.max(0,Math.min(innerWidth-Math.min(n.width,120),e)),t=Math.max(46,Math.min(innerHeight-40,t)),this.el.style.left=Math.round(e)+"px",this.el.style.top=Math.round(t)+"px",this.placed=!0}open(e){if(this.float){if(this.el.classList.add("open"),e)this.moveTo(e.x,e.y);else if(!this.placed){let t=this.defaultPos();this.moveTo(t.x,t.y)}this.front(),this.draw(),this.onToggle?.(this.key,!0)}}close(){this.float&&(this.el.classList.remove("open"),this.onToggle?.(this.key,!1))}toggle(){this.isOpen?this.close():this.open()}defaultPos(){let e=this.el.getBoundingClientRect(),t=84,n=mc();return this.key==="carriage"?{x:t,y:n}:this.key==="compound"?{x:t,y:Math.max(n,innerHeight-e.height-10)}:{x:innerWidth-e.width-10,y:n}}turn(e){let t=this.m.turn(this.key,e);this.onActive?.(this.key);let n=this.m.last||{};if(n.crash)this.flash(n.crash.msg);else if(n.limited)this.flash("\u5DF2\u5230\u884C\u7A0B\u6975\u9650");else if(n.idle&&!n.moved){let r=this.m.slack(this.key,Math.sign(e));this.flash(r?`\u80CC\u9699\u7A7A\u8F49\uFF1A\u523B\u5EA6\u8F49\u4E86\uFF0C\u62D6\u677F\u6C92\u52D5\uFF08\u9084\u5DEE ${r} \u683C\uFF09`:"\u80CC\u9699\u7A7A\u8F49\uFF1A\u523B\u5EA6\u8F49\u4E86\uFF0C\u62D6\u677F\u6C92\u52D5\uFF08\u80CC\u9699\u5DF2\u5403\u5B8C\uFF0C\u4E0B\u4E00\u683C\u5C31\u6703\u52D5\uFF09","idle")}else n.idle&&this.flash(`\u5148\u7A7A\u8F49 ${n.idle} \u683C\uFF08\u80CC\u9699\uFF09\uFF0C\u62D6\u677F\u624D\u958B\u59CB\u8D70`,"idle");return t}flash(e,t="limit"){let n=this.$(".msg");n.textContent=e,n.className="msg "+t,this.el.classList.remove("limit","idle"),this.el.classList.add(t),clearTimeout(this._ft),this._ft=setTimeout(()=>{this.el.classList.remove("limit","idle"),n.textContent=""},t==="idle"?1800:1500)}resize(){let e=document.body.classList,t=e.contains("mobile"),n=e.contains("land"),r=t&&!n&&innerHeight<=600,s=!t&&innerHeight<700;this.sw=t?300:this.float?336:280,this.sh=n||r?46:t?52:58,this.kw=n?104:r?86:t?112:this.float?s?170:200:118,this.gs=bu(this.strip,this.sw,this.sh),this.gk=bu(this.knob,this.kw,this.kw)}drawStrip(e){let t=this.gs,n=this.sw,r=this.sh,s=this.w,o=this.key,a=_u,l=n/2,c=vu[o];t.clearRect(0,0,n,r);let h=t.createLinearGradient(0,0,n,0);h.addColorStop(0,"#1b222b"),h.addColorStop(.5,"#cfd6dd"),h.addColorStop(1,"#1b222b"),t.fillStyle=h,t.fillRect(0,0,n,r);let d=Math.ceil(l/a)+1;t.textAlign="center",t.textBaseline="top",t.font="bold 13px Consolas, monospace";for(let u=-d;u<=d;u++){let m=e.ring+u,f=l-s.sense*u*a,M=(m%s.div+s.div)%s.div,p=M%c===0,g=M%5===0,_=Math.round(r*(p?.45:g?.31:.19)),v=1-Math.min(1,Math.abs(f-l)/l)*.75;t.globalAlpha=v,t.fillStyle="#111",t.fillRect(f-(p?1:.5),0,p?2:1,_),p&&t.fillText(Mu(M*s.perDiv),f,Math.round(r*.45)+3)}t.globalAlpha=1,t.fillStyle="#ffd166",t.beginPath(),t.moveTo(l-7,r),t.lineTo(l+7,r),t.lineTo(l,r-12),t.fill(),t.fillRect(l-1,0,2,r-10)}drawKnob(e){let t=this.gk,n=this.kw,r=n/2,s=this.w,o=r-3,a=2*Math.PI/s.div,l=n>=150;t.clearRect(0,0,n,n),t.fillStyle="#28313c",t.beginPath(),t.arc(r,r,o,0,2*Math.PI),t.fill(),t.strokeStyle=s.color,t.lineWidth=5,t.beginPath(),t.arc(r,r,o-3,0,2*Math.PI),t.stroke();let c=s.sense;t.strokeStyle="#dfe6ee";for(let u=0;u<s.div;u++){let m=vu[this.key],f=u%m===0,M=u%5===0;if(!M&&s.div>0&&n<100)continue;let p=-Math.PI/2+c*(e.ring-u)*a,g=(f?11:M?7:3.5)*(l?1.25:1);t.lineWidth=f?l?2:1.6:.8;let _=o-7;if(t.beginPath(),t.moveTo(r+Math.cos(p)*_,r+Math.sin(p)*_),t.lineTo(r+Math.cos(p)*(_-g),r+Math.sin(p)*(_-g)),t.stroke(),l&&f){let v=_-g-10;t.save(),t.fillStyle=u===0?"#ffd166":"#eef3f8",t.font=`bold ${n>=190?13:12}px Consolas, monospace`,t.textAlign="center",t.textBaseline="middle",t.translate(r+Math.cos(p)*v,r+Math.sin(p)*v),t.rotate(p+Math.PI/2),t.fillText(Mu(u*s.perDiv),0,0),t.restore()}}let h=-Math.PI/2+c*this.m.ticks[this.key]*a;t.strokeStyle="#8b97a5",t.lineWidth=5;let d=l?o-46:o-22;for(let u=0;u<3;u++){let m=h+u*2*Math.PI/3;t.beginPath(),t.moveTo(r,r),t.lineTo(r+Math.cos(m)*d,r+Math.sin(m)*d),t.stroke()}t.fillStyle="#a9b4c0",t.beginPath(),t.arc(r,r,l?14:11,0,2*Math.PI),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(r+Math.cos(h)*(d-2),r+Math.sin(h)*(d-2),l?10:8,0,2*Math.PI),t.fill(),t.strokeStyle=s.color,t.lineWidth=2,t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.moveTo(r-6,0),t.lineTo(r+6,0),t.lineTo(r,l?13:10),t.fill()}draw(){let e=this.m.reading(this.key),t=this.w,n=this.key;this.drawStrip(e),this.drawKnob(e),this.$(".ring").innerHTML=`${t.diameter?"\xD8":""}${(e.ring*t.perDiv).toFixed(t.perDiv>=.1?1:2)}<small> mm\u30FB${e.ring} \u683C</small>`,this.$(".since").textContent=`${e.since>0?"+":""}${e.since} \u683C`;let r=this.$(".dir");r.textContent=e.since>0?t.plus:e.since<0?t.minus:"\u2014",r.className="dir"+(e.since?" on":"");let s=Math.abs(e.since),o=s*t.perDiv;t.diameter?(this.$(".calc").innerHTML=`${s} \u683C \xD7 ${t.perDiv} = <b>\xD8 ${wt(o,2)} mm</b>`,this.$(".calc2").textContent=`\u5200\u5BE6\u8D70 ${wt(o/2,2)}`):(this.$(".calc").innerHTML=`${s} \u683C \xD7 ${t.perDiv} = <b>${wt(o,2)} mm</b>`,this.$(".calc2").textContent=e.since?`${wt(Math.abs(e.revs),2)} \u5708`:"");let a=this.m.tip();n==="carriage"&&(this.$(".pos").innerHTML=`\u5200\u5C16 Z <b>${wt(a.x,2)}</b> mm <small>\uFF08\u8DDD\u593E\u722A\u9762\uFF09</small>`),n==="cross"&&(this.$(".pos").innerHTML=`\u5200\u5C16 \xD8 <b>${wt(a.dia,2)}</b> mm`),n==="compound"&&(this.$(".pos").innerHTML=`\u5C0F\u5200\u5EA7 <b>${wt(this.m.compoundS(),2)}</b> mm`,document.activeElement!==this.angleInput&&(this.angleInput.value=this.m.angle))}};var lr=[{key:"bed",name:"\u5E8A\u53F0",short:"\u8ECA\u5E8A\u7684\u9AA8\u67B6\uFF0C\u4E0A\u9762\u6709\u5C0E\u8ECC",desc:"\u6574\u53F0\u8ECA\u5E8A\u7684\u9AA8\u67B6\u3002\u4E0A\u65B9\u5169\u689D\u7CBE\u5BC6\u5C0E\u8ECC\u8B93\u5F80\u5FA9\u53F0\u548C\u5C3E\u5EA7\u6ED1\u52D5\u3002S480 \u5169\u5FC3\u9593\u8DDD 1000 mm\u3001\u5E8A\u5BEC 300 mm\u3002",op:"\u5C0E\u8ECC\u8981\u4FDD\u6301\u4E7E\u6DE8\u3001\u5E38\u4E0A\u6CB9\uFF1B\u4E0D\u53EF\u4EE5\u628A\u5DE5\u5177\u3001\u91CF\u5177\u653E\u5728\u5C0E\u8ECC\u4E0A\u3002",off:[750,140,150],dx:30,dy:60},{key:"legs",name:"\u5E8A\u8173\u3001\u5207\u5C51\u76E4",short:"\u652F\u6490\u5E8A\u53F0\u3001\u63A5\u5207\u5C51",desc:"\u5DE6\u53F3\u5E8A\u8173\u652F\u6490\u5E8A\u53F0\uFF1B\u4E2D\u9593\u7684\u5207\u5C51\u76E4\u63A5\u4F4F\u5207\u5C51\u548C\u5207\u524A\u6DB2\u3002",op:"\u6E05\u5207\u5C51\u8981\u7528\u5207\u5C51\u9264\u6216\u5237\u5B50\uFF0C\u7D55\u5C0D\u4E0D\u53EF\u4EE5\u7528\u624B\u76F4\u63A5\u6293\uFF08\u5207\u5C51\u975E\u5E38\u5229\uFF09\u3002",dx:0,dy:40},{key:"headstock",name:"\u4E3B\u8EF8\u7BB1\uFF08\u982D\u5EA7\uFF09",short:"\u5E36\u52D5\u593E\u982D\u65CB\u8F49\u3001\u8B8A\u63DB\u8F49\u901F",desc:"\u88E1\u9762\u6709\u4E3B\u8EF8\u548C\u8B8A\u901F\u9F52\u8F2A\uFF0C\u99AC\u9054\u7D93\u904E\u9F52\u8F2A\u5E36\u52D5\u4E3B\u8EF8\u548C\u593E\u982D\u65CB\u8F49\u3002S480 \u8F49\u901F 20\uFF5E2000 rpm\uFF0C\u5171 12 \u6BB5\u3002",op:"\u958B\u6A5F\u524D\u78BA\u8A8D\u6F64\u6ED1\u6CB9\u91CF\uFF1B\u4E3B\u8EF8\u8F49\u52D5\u6642\u4E0D\u53EF\u4EE5\u6253\u958B\u9F52\u8F2A\u7BB1\u84CB\u3002",dx:-40,dy:-70},{key:"levers",name:"\u8B8A\u901F\u687F",short:"\u9078\u64C7\u4E3B\u8EF8\u8F49\u901F",desc:"\u7528\u8B8A\u901F\u687F\u7684\u7D44\u5408\u9078\u64C7\u4E3B\u8EF8\u8F49\u901F\uFF0812 \u6BB5\uFF09\u3002\u5DE5\u4EF6\u8D8A\u7C97\u3001\u6750\u6599\u8D8A\u786C\uFF0C\u8F49\u901F\u8981\u8D8A\u4F4E\u3002",op:"\u4E00\u5B9A\u8981\u7B49\u4E3B\u8EF8\u5B8C\u5168\u505C\u6B62\u624D\u80FD\u63DB\u6A94\uFF0C\u5426\u5247\u6703\u6253\u58DE\u9F52\u8F2A\u3002",dx:-60,dy:-50},{key:"estop",name:"\u7DCA\u6025\u505C\u6B62\u958B\u95DC",short:"\u767C\u751F\u5371\u96AA\u7ACB\u523B\u62CD\u4E0B",desc:"\u7D05\u8272\u8548\u72C0\u6309\u9215\u3002\u62CD\u4E0B\u5F8C\u99AC\u9054\u7ACB\u523B\u65B7\u96FB\uFF0C\u4E3B\u8EF8\u505C\u6B62\u3002",op:"\u767C\u751F\u5371\u96AA\uFF08\u8863\u670D\u88AB\u6372\u3001\u649E\u5200\u3001\u5DE5\u4EF6\u9B06\u812B\uFF09\u7ACB\u523B\u62CD\u4E0B\u3002\u6392\u9664\u72C0\u6CC1\u5F8C\u65CB\u8F49\u6309\u9215\u624D\u80FD\u5FA9\u6B78\u3002",dx:30,dy:-70},{key:"chuck",name:"\u4E09\u722A\u593E\u982D",short:"\u593E\u4F4F\u5DE5\u4EF6\u4E00\u8D77\u65CB\u8F49",desc:"10 \u540B\u4E09\u722A\u81EA\u52D5\u5B9A\u5FC3\u593E\u982D\uFF0C\u88DD\u5728\u4E3B\u8EF8\u524D\u7AEF\u3002\u7528\u593E\u982D\u6273\u624B\u8F49\u52D5\uFF0C\u4E09\u500B\u593E\u722A\u540C\u6642\u958B\u5408\uFF0C\u9069\u5408\u593E\u5713\u68D2\u3002",op:"\u593E\u597D\u5DE5\u4EF6\u5F8C\u300C\u6273\u624B\u4E00\u5B9A\u8981\u7ACB\u523B\u62FF\u4E0B\u4F86\u300D\uFF0C\u6273\u624B\u7559\u5728\u593E\u982D\u4E0A\u958B\u6A5F\u6703\u98DB\u51FA\u53BB\u50B7\u4EBA\u3002",dx:-30,dy:-110},{key:"jaws",name:"\u593E\u722A",short:"\u4E09\u722A\u540C\u6642\u79FB\u52D5\u593E\u7DCA\u5DE5\u4EF6",desc:"\u4E09\u500B\u593E\u722A\u540C\u6642\u5F80\u4E2D\u5FC3\u79FB\u52D5\uFF0C\u81EA\u52D5\u628A\u5713\u68D2\u593E\u5728\u4E2D\u5FC3\u3002",op:"\u5DE5\u4EF6\u4F38\u51FA\u593E\u722A\u4E0D\u8981\u592A\u9577\uFF0C\u4E00\u822C\u4E0D\u8D85\u904E\u76F4\u5F91\u7684 3 \u500D\uFF0C\u592A\u9577\u8981\u7528\u5C3E\u5EA7\u9802\u5FC3\u9802\u4F4F\u3002",dx:0,dy:-115},{key:"work",name:"\u5DE5\u4EF6",short:"\u8981\u88AB\u8ECA\u524A\u7684\u6750\u6599",desc:"\u88AB\u593E\u5728\u593E\u982D\u4E0A\u65CB\u8F49\u3001\u8B93\u8ECA\u5200\u5207\u524A\u7684\u6750\u6599\uFF08\u672C\u6A21\u64EC\u5668\u662F\u5713\u68D2\uFF09\u3002",op:"\u593E\u6301\u9577\u5EA6\u8981\u8DB3\u5920\u3001\u78BA\u5BE6\u593E\u7DCA\uFF1B\u8ECA\u524A\u6642\u4E0D\u53EF\u4EE5\u7528\u624B\u6478\u65CB\u8F49\u4E2D\u7684\u5DE5\u4EF6\u3002",dx:45,dy:-100},{key:"tailstock",name:"\u5C3E\u5EA7",short:"\u9802\u4F4F\u9577\u5DE5\u4EF6\u3001\u947D\u5B54",desc:"\u53EF\u4EE5\u5728\u5E8A\u53F0\u4E0A\u5DE6\u53F3\u79FB\u52D5\u4E26\u9396\u7DCA\u3002\u5FC3\u8EF8\u88DD\u9802\u5FC3\u53EF\u4EE5\u9802\u4F4F\u9577\u5DE5\u4EF6\uFF0C\u88DD\u947D\u982D\u53EF\u4EE5\u947D\u4E2D\u5FC3\u5B54\u3002",op:"\u79FB\u52D5\u5230\u4F4D\u7F6E\u5F8C\u8981\u9396\u7DCA\uFF1B\u7528\u9802\u5FC3\u6642\u5FC3\u8EF8\u4F38\u51FA\u4E0D\u8981\u592A\u9577\u3002",dx:20,dy:-90},{key:"tailWheel",name:"\u5C3E\u5EA7\u624B\u8F2A",short:"\u8B93\u5C3E\u5EA7\u5FC3\u8EF8\u524D\u9032\u5F8C\u9000",desc:"\u8F49\u52D5\u5C3E\u5EA7\u624B\u8F2A\uFF0C\u5FC3\u8EF8\uFF08\u9802\u5FC3\u6216\u947D\u982D\uFF09\u524D\u9032\u6216\u5F8C\u9000\u3002",op:"\u947D\u5B54\u6642\u6162\u6162\u9032\u7D66\uFF0C\u5E38\u9000\u51FA\u4F86\u6392\u5C51\u3002",dx:50,dy:-40},{key:"carriage",name:"\u5F80\u5FA9\u53F0\uFF08\u5927\u62D6\u677F\uFF09",short:"\u5E36\u5200\u5177\u6CBF\u5E8A\u53F0\u7E31\u5411\u79FB\u52D5",desc:"\u7531\u5E8A\u978D\u548C\u8B77\u677F\u7D44\u6210\uFF0C\u9A0E\u5728\u5E8A\u53F0\u5C0E\u8ECC\u4E0A\uFF0C\u8F09\u8457\u6A6B\u5411\u9032\u5200\u53F0\u3001\u8907\u5F0F\u5200\u5EA7\u548C\u5200\u5177\uFF0C\u6CBF\u4E3B\u8EF8\u65B9\u5411\uFF08Z \u5411\uFF09\u5DE6\u53F3\u79FB\u52D5\u3002",op:"\u7528\u5927\u624B\u8F2A\u6216\u81EA\u52D5\u9032\u7D66\u79FB\u52D5\uFF1B\u9760\u8FD1\u593E\u982D\u6642\u8981\u7279\u5225\u5C0F\u5FC3\uFF0C\u907F\u514D\u649E\u5230\u593E\u722A\u3002",dx:-120,dy:70},{key:"apron",name:"\u8B77\u677F\uFF08\u6E9C\u677F\u7BB1\uFF09",short:"\u88DD\u5927\u624B\u8F2A\u548C\u81EA\u52D5\u9032\u7D66\u6A5F\u69CB",desc:"\u639B\u5728\u5F80\u5FA9\u53F0\u524D\u9762\uFF08\u53C8\u7A31\u6E9C\u677F\u7BB1\u3001\u5E8A\u5E37\uFF09\uFF0C\u88E1\u9762\u6709\u9F52\u8F2A\uFF0C\u6B63\u9762\u88DD\u5927\u624B\u8F2A\u3001\u81EA\u52D5\u9032\u7D66\u628A\u624B\u548C\u5C0D\u5408\u87BA\u5E3D\u628A\u624B\u3002",op:"\u81EA\u52D5\u9032\u7D66\u548C\u624B\u52D5\u4E0D\u8981\u540C\u6642\u64CD\u4F5C\u3002",dx:95,dy:35},{key:"wheelCarriage",name:"\u5927\u624B\u8F2A\uFF08\u7E31\u5411\u624B\u8F2A\uFF09",short:"\u5F80\u5FA9\u53F0\u7E31\u5411\u79FB\u52D5\uFF08Z\uFF09",wheel:"carriage",desc:"\u8F49\u52D5\u8B93\u5F80\u5FA9\u53F0\u6CBF\u4E3B\u8EF8\u65B9\u5411\u79FB\u52D5\uFF0C\u63A7\u5236\u8ECA\u524A\u300C\u9577\u5EA6\u300D\u30021 \u683C = 0.1 mm\uFF0C1 \u5708 = 20 mm\u3002",op:"\u9006\u6642\u91DD\u5F80\u593E\u982D\uFF08+\uFF0C\u523B\u5EA6\u7531\u5C0F\u8B8A\u5927\uFF09\u3001\u9806\u6642\u91DD\u5F80\u5C3E\u5EA7\uFF0C\u8DDF\u4E00\u822C\u8ECA\u5E8A\u4E00\u6A23\u3002\u5FEB\u5230\u5C3A\u5BF8\u6642\u6539\u6210\u4E00\u683C\u4E00\u683C\u8F49\u3002",dx:-80,dy:50},{key:"cross",name:"\u6A6B\u5411\u9032\u5200\u53F0\uFF08\u4E2D\u62D6\u677F\uFF09",short:"\u5200\u5177\u6A6B\u5411\u9032\u5200\uFF08X\uFF09",desc:"\u5728\u5F80\u5FA9\u53F0\u4E0A\u524D\u5F8C\u79FB\u52D5\uFF0C\u63A7\u5236\u5200\u5B50\u9032\u591A\u6DF1\uFF0C\u4E5F\u5C31\u662F\u8ECA\u51FA\u4F86\u7684\u300C\u76F4\u5F91\u300D\u3002",op:"\u7528\u4E2D\u624B\u8F2A\u64CD\u4F5C\uFF1B\u6BCF\u6B21\u9032\u5200\u524D\u5148\u78BA\u8A8D\u5200\u5B50\u9000\u958B\u5DE5\u4EF6\u3002",dx:140,dy:-5},{key:"wheelCross",name:"\u4E2D\u624B\u8F2A\uFF08\u6A6B\u5411\u624B\u8F2A\uFF09",short:"\u6A6B\u5411\u9032\u5200\u53F0\u9032\u5200\u3001\u63A7\u5236\u76F4\u5F91",wheel:"cross",desc:"\u8F49\u52D5\u8B93\u6A6B\u5411\u9032\u5200\u53F0\u524D\u5F8C\u79FB\u52D5\u3002\u523B\u5EA6\u662F\u300C\u76F4\u5F91\u503C\u300D\uFF1A1 \u683C = \u76F4\u5F91\u5C11 0.04 mm\uFF08\u5200\u5B50\u5BE6\u969B\u8D70 0.02 mm\uFF09\uFF0C1 \u5708 = \u76F4\u5F91 10 mm\u3002",op:"\u9806\u6642\u91DD\u9032\u5200\uFF08\u76F4\u5F91\u8B8A\u5C0F\uFF09\u3001\u9006\u6642\u91DD\u9000\u5200\u3002\u63DB\u65B9\u5411\u6642\u8981\u6CE8\u610F\u80CC\u9699\u3002",dx:80,dy:40},{key:"compound",name:"\u8907\u5F0F\u5200\u5EA7\uFF08\u5C0F\u5200\u5EA7\uFF09",short:"\u53EF\u8F49\u89D2\u5EA6\uFF0C\u8ECA\u9310\u5EA6\u3001\u7CBE\u7D30\u9032\u5200",desc:"\u88DD\u5728\u6A6B\u5411\u9032\u5200\u53F0\u4E0A\uFF0C\u5E95\u5EA7\u53EF\u4EE5\u8F49\u89D2\u5EA6\u3002\u8F49\u5230\u9700\u8981\u7684\u89D2\u5EA6\u5F8C\uFF0C\u7528\u5C0F\u624B\u8F2A\u8ECA\u9310\u5EA6\u6216\u505A\u7CBE\u7D30\u9032\u5200\u3002",op:"\u8F49\u89D2\u5EA6\u5F8C\u4E00\u5B9A\u8981\u628A\u5E95\u5EA7\u87BA\u5E3D\u9396\u7DCA\u3002\u884C\u7A0B\u8F03\u77ED\uFF08\u7D04 125 mm\uFF09\u3002",dx:120,dy:-55},{key:"wheelCompound",name:"\u5C0F\u624B\u8F2A\uFF08\u8907\u5F0F\u5200\u5EA7\u624B\u8F2A\uFF09",short:"\u8907\u5F0F\u5200\u5EA7\u524D\u9032\u5F8C\u9000",wheel:"compound",desc:"\u8F49\u52D5\u8B93\u8907\u5F0F\u5200\u5EA7\u6CBF\u8457\u8A2D\u5B9A\u7684\u89D2\u5EA6\u79FB\u52D5\u30021 \u683C = 0.02 mm\uFF0C1 \u5708 = 4 mm\u3002",op:"\u8ECA\u9310\u5EA6\u6642\u7528\u96D9\u624B\u8F2A\u6D41\u3001\u7B49\u901F\u8F49\u52D5\uFF0C\u8868\u9762\u624D\u6703\u6F02\u4EAE\u3002",dx:70,dy:-50},{key:"toolpost",name:"\u56DB\u65B9\u5200\u5EA7",short:"\u56FA\u5B9A\u8ECA\u5200\u3001\u8F49\u52D5\u63DB\u5200",desc:"\u56DB\u9762\u90FD\u53EF\u4EE5\u88DD\u8ECA\u5200\uFF0C\u9B06\u958B\u628A\u624B\u8F49 90\xB0 \u5C31\u80FD\u63DB\u5200\u3002",op:"\u5200\u5C16\u8981\u5C0D\u6E96\u4E3B\u8EF8\u4E2D\u5FC3\u9AD8\uFF1B\u63DB\u5200\u6642\u8981\u5148\u9000\u5200\uFF0C\u9060\u96E2\u5DE5\u4EF6\u3002",dx:75,dy:-95},{key:"tool",name:"\u8ECA\u5200",short:"\u5207\u524A\u5DE5\u4EF6\u7684\u5200\u5177",desc:"\u593E\u5728\u5200\u5EA7\u4E0A\u5207\u524A\u5DE5\u4EF6\u3002\u672C\u6A21\u64EC\u5668\u662F\u6368\u68C4\u5F0F\u5916\u5F91\u8ECA\u5200\uFF1A\u5200\u687F 25\xD725\uFF0C80\xB0 \u83F1\u5F62\u5200\u7247\uFF08C \u578B\uFF09\u7528\u87BA\u7D72\u58D3\u7DCA\uFF0C\u5200\u5203\u920D\u4E86\u63DB\u4E00\u500B\u89D2\u6216\u63DB\u5200\u7247\u3002",op:"\u5200\u5B50\u4F38\u51FA\u5200\u5EA7\u8D8A\u77ED\u8D8A\u597D\uFF08\u7D04\u5200\u687F\u9AD8\u5EA6 1.5 \u500D\u5167\uFF09\uFF0C\u5200\u5C16\u5C0D\u6E96\u4E2D\u5FC3\u3002",dx:-90,dy:55},{key:"leadscrew",name:"\u5C0E\u87BA\u687F",short:"\u8ECA\u87BA\u7D0B\u6642\u5E36\u52D5\u5F80\u5FA9\u53F0",desc:"\u6709\u7CBE\u5BC6\u87BA\u7D0B\u7684\u9577\u687F\u3002\u8ECA\u87BA\u7D0B\u6642\u5408\u4E0A\u5C0D\u5408\u87BA\u5E3D\uFF0C\u7531\u5C0E\u87BA\u687F\u5E36\u52D5\u5F80\u5FA9\u53F0\u3002",op:"\u5E73\u5E38\u8ECA\u5916\u5F91\u4E0D\u8981\u7528\u5C0E\u87BA\u687F\uFF0C\u4EE5\u4FDD\u6301\u5B83\u7684\u7CBE\u5EA6\u3002",dx:120,dy:25},{key:"feedrod",name:"\u9032\u7D66\u687F",short:"\u81EA\u52D5\u9032\u7D66\u7684\u52D5\u529B",desc:"\u6C92\u6709\u87BA\u7D0B\u3001\u6709\u4E00\u689D\u9577\u9375\u69FD\u7684\u9577\u687F\uFF08\u53C8\u53EB\u9032\u5200\u687F\uFF09\uFF0C\u81EA\u52D5\u9032\u7D66\u6642\u7531\u5B83\u5E36\u52D5\u5F80\u5FA9\u53F0\uFF08\u7E31\u5411\uFF09\u6216\u6A6B\u5411\u9032\u5200\u53F0\uFF08\u6A6B\u5411\uFF09\u3002",op:"\u81EA\u52D5\u9032\u7D66\u63A5\u8FD1\u5C3A\u5BF8\u524D\u8981\u63D0\u65E9\u812B\u958B\uFF0C\u518D\u7528\u624B\u8F2A\u88DC\u8DB3\u3002",dx:160,dy:40},{key:"feedbox",name:"\u9032\u7D66\u7BB1",short:"\u9078\u64C7\u9032\u7D66\u91CF\u3001\u87BA\u8DDD",desc:"\u7528\u628A\u624B\u7D44\u5408\u9078\u64C7\u81EA\u52D5\u9032\u7D66\u91CF\u6216\u87BA\u7D0B\u87BA\u8DDD\u3002S480 \u7E31\u5411 0.05\uFF5E0.82 mm/rev\u3001\u6A6B\u5411 0.02\uFF5E0.4 mm/rev\uFF08\u5A01\u8D6B\u578B\u9304\uFF09\u3002",op:"\u8B8A\u63DB\u9032\u7D66\u91CF\u8981\u5728\u4F4E\u901F\u6216\u505C\u6A5F\u6642\u64CD\u4F5C\u3002",dx:-50,dy:60},{key:"feedLever",name:"\u81EA\u52D5\u9032\u7D66\u628A\u624B",short:"\u63A5\u5408\u3001\u812B\u958B\u81EA\u52D5\u9032\u7D66",desc:"\u5728\u8B77\u677F\u4E0A\uFF0C\u6273\u5230\u63A5\u5408\u4F4D\u7F6E\u5C31\u63A5\u4E0A\u81EA\u52D5\u9032\u7D66\uFF0C\u5F80\u5FA9\u53F0\u6703\u81EA\u5DF1\u79FB\u52D5\uFF08\u6273\u6CD5\u4F9D\u6A5F\u578B\u4E0D\u540C\uFF09\u3002",op:"\u63A5\u5408\u524D\u78BA\u8A8D\u65B9\u5411\u548C\u884C\u7A0B\u4E0D\u6703\u649E\u5230\u593E\u982D\uFF1B\u624B\u8981\u96A8\u6642\u80FD\u6273\u958B\u3002",dx:80,dy:70}],wn=Object.fromEntries(lr.map((i,e)=>[i.key,{...i,no:e+1}])),Eu={chuck:["chuck","jaws"],carriage:["carriage"]},fc=["wheelCarriage","wheelCross","wheelCompound"],Tu=["chuck","tailstock","carriage","cross","compound","toolpost","headstock","estop","apron","tailWheel","levers","leadscrew","feedrod"],wu=8,ya=2;var Ma={hover:5943551,sel:16765286,ok:2278750,bad:15680580},Au="lathe.quizPassed";function gc(){try{return localStorage.getItem(Au)==="1"}catch{return!1}}function Ru({lathe:i,camera:e,controls:t,canvas:n,setView:r}){let s=k=>document.getElementById(k),o=document.body,a={mode:"off",hover:null,sel:null,flash:null,quiz:null},l=document.createElement("div");l.id="parttip",document.body.appendChild(l);let c=document.createElement("div");c.id="labels",c.innerHTML="<svg></svg>",document.body.appendChild(c);let h=c.querySelector("svg"),d={};for(let k of lr){let F=wn[k.key].no,Q=document.createElement("button");Q.className="badge",Q.dataset.part=k.key,Q.textContent=F,Q.title=k.name,k.wheel&&Q.style.setProperty("--c",it[k.wheel].color),Q.addEventListener("click",()=>g(k.key)),c.appendChild(Q);let le=document.createElementNS("http://www.w3.org/2000/svg","line"),pe=document.createElementNS("http://www.w3.org/2000/svg","circle");pe.setAttribute("r",3),h.append(le,pe),d[k.key]={b:Q,line:le,dot:pe}}let u=document.createElement("aside");u.id="learn",u.className="panel",u.innerHTML=`
    <div class="lp-head"><b>\u8A8D\u8B58\u8ECA\u5E8A</b><span class="sub">\u9EDE\u7DE8\u865F\u3001\u6E05\u55AE\u6216 3D \u96F6\u4EF6\u770B\u8AAA\u660E</span></div>
    <div class="lp-card"></div>
    <ol class="lp-list">${lr.map(k=>`<li data-part="${k.key}"><span class="no"${k.wheel?` style="--c:${it[k.wheel].color}"`:""}>${wn[k.key].no}</span>${k.name}</li>`).join("")}</ol>
    <div class="lp-quiz"></div>
    <div class="lp-btns">
      <button class="go-quiz">\u{1F3AF} \u627E\u96F6\u4EF6\u5C0F\u6E2C\u9A57</button>
      <button class="toggle-num">\u96B1\u85CF\u7DE8\u865F</button>
      <button class="close">\u96E2\u958B</button>
    </div>`,document.body.appendChild(u);let m=u.querySelector(".lp-card"),f=u.querySelector(".lp-quiz");u.querySelectorAll(".lp-list li").forEach(k=>k.addEventListener("click",()=>g(k.dataset.part))),u.querySelector(".go-quiz").addEventListener("click",()=>E()),u.querySelector(".close").addEventListener("click",()=>p("off"));let M=u.querySelector(".toggle-num");M.addEventListener("click",()=>{c.classList.toggle("hide"),M.textContent=c.classList.contains("hide")?"\u986F\u793A\u7DE8\u865F":"\u96B1\u85CF\u7DE8\u865F"});function p(k){a.mode=k,o.classList.toggle("learning",k!=="off"),o.classList.toggle("quizzing",k==="quiz"),s("btn-learn")?.classList.toggle("on",k!=="off"),k==="off"&&(a.sel=null,a.quiz=null),k==="learn"&&(a.quiz=null,_()),k!=="off"&&r("learn"),l.style.display="none",a.hover=null,H(),v(),de()}function g(k){a.mode!=="quiz"&&(a.mode==="off"&&p("learn"),a.sel=k,_(),v(),u.querySelectorAll(".lp-list li").forEach(F=>F.classList.toggle("on",F.dataset.part===k)),u.querySelector(`.lp-list li[data-part="${k}"]`)?.scrollIntoView({block:"nearest"}),de())}function _(){let k=a.sel&&wn[a.sel];if(!k){m.innerHTML='<div class="empty">\u{1F446} \u5148\u9EDE\u4E00\u500B\u96F6\u4EF6</div>';return}let F=k.wheel&&it[k.wheel];m.innerHTML=`
      <div class="ct"><span class="no"${F?` style="--c:${F.color}"`:""}>${k.no}</span><b>${k.name}</b></div>
      <div class="cs">${k.short}</div>
      <p>${k.desc}</p>
      ${F?`<div class="spec" style="--c:${F.color}">1 \u683C ${F.diameter?"\xD8":""}${F.perDiv} mm\u3000\uFF5C\u30001 \u5708 ${F.diameter?"\xD8":""}${F.perRev} mm\u3000\uFF5C\u3000${F.div} \u683C\uFF0F\u5708</div>`:""}
      <div class="op"><b>\u26A0 \u64CD\u4F5C\u91CD\u9EDE</b>${k.op}</div>`}function v(){let k=[];a.mode!=="quiz"&&a.hover&&a.hover!==a.sel&&a.mode!=="off"&&k.push([a.hover,Ma.hover]),a.mode==="learn"&&a.sel&&k.push([a.sel,Ma.sel]),a.flash&&k.push([a.flash.key,a.flash.color]),i.highlight(k)}function y(k){for(let F=k.length-1;F>0;F--){let Q=Math.floor(Math.random()*(F+1));[k[F],k[Q]]=[k[Q],k[F]]}return k}function E(){let k=y(Tu.slice()).slice(0,wu-fc.length);a.quiz={qs:y([...fc,...k]),i:0,miss:0,msg:"",tone:"",done:null},a.sel=null,p("quiz")}function S(k){let F=a.quiz;if(!F||F.done||F.busy)return;let Q=F.qs[F.i];if(!k){F.msg="\u6C92\u6709\u9EDE\u5230\u96F6\u4EF6\uFF0C\u518D\u8A66\u4E00\u6B21",F.tone="",H(),de();return}(Eu[Q]||[Q]).includes(k)?(F.msg=`\u2714 \u7B54\u5C0D\u4E86\uFF01\u9019\u662F\u300C${wn[Q].name}\u300D`,F.tone="ok",B(k,Ma.ok),F.busy=!0,setTimeout(()=>{F.busy=!1,F.i++,F.msg="",F.tone="",F.i>=F.qs.length&&N(),H(),de()},650)):(F.miss++,F.msg=`\u2718 \u9019\u662F\u300C${wn[k].name}\u300D\uFF0C\u4E0D\u662F\u300C${wn[Q].name}\u300D\uFF0C\u518D\u627E\u627E\u770B`,F.tone="bad",B(k,Ma.bad)),H(),de()}function N(){let k=a.quiz;if(k.done=k.miss<=ya?"pass":"fail",k.done==="pass")try{localStorage.setItem(Au,"1")}catch{}}function B(k,F){a.flash={key:k,color:F},v(),clearTimeout(B.t),B.t=setTimeout(()=>{a.flash=null,v()},650)}function H(){let k=a.quiz;if(a.mode!=="quiz"||!k){f.innerHTML="";return}if(k.done){let Q=k.done==="pass";f.innerHTML=`
        <div class="qres ${Q?"ok":"bad"}">${Q?"\u{1F389} \u901A\u904E\uFF01":"\u{1F605} \u9084\u5DEE\u4E00\u9EDE"}</div>
        <div class="qline">\u5171 ${k.qs.length} \u984C\uFF0C\u9EDE\u932F <b>${k.miss}</b> \u6B21\uFF08${ya} \u6B21\u4EE5\u5167\u901A\u904E\uFF09</div>
        <div class="qline">${Q?"\u4F60\u5DF2\u7D93\u8A8D\u5F97\u8ECA\u5E8A\u7684\u96F6\u4EF6\u4E86\uFF0C\u53EF\u4EE5\u9032\u5165\u7DF4\u7FD2\u6A21\u5F0F\u3002":"\u5148\u56DE\u300C\u8A8D\u8B58\u8ECA\u5E8A\u300D\u770B\u4E00\u770B\uFF0C\u518D\u6311\u6230\u4E00\u6B21\u3002"}</div>
        <div class="qbtns"><button class="again">\u518D\u6E2C\u4E00\u6B21</button><button class="back">\u56DE\u8A8D\u8B58\u8ECA\u5E8A</button></div>`,f.querySelector(".again").onclick=()=>E(),f.querySelector(".back").onclick=()=>p("learn");return}let F=wn[k.qs[k.i]];f.innerHTML=`
      <div class="qprog">\u7B2C <b>${k.i+1}</b> / ${k.qs.length} \u984C\u3000\uFF5C\u3000\u9EDE\u932F <b class="${k.miss>ya?"red":""}">${k.miss}</b> \u6B21</div>
      <div class="qbar"><i style="width:${k.i/k.qs.length*100}%"></i></div>
      <div class="qq">\u8ACB\u5728 3D \u756B\u9762\u4E0A\u9EDE\u51FA<br><b>\u300C${F.name}\u300D</b></div>
      <div class="qmsg ${k.tone}">${k.msg||"\u53EF\u4EE5\u5148\u65CB\u8F49\u3001\u7E2E\u653E\u756B\u9762\u518D\u9EDE"}</div>
      <div class="qbtns"><button class="back">\u7D50\u675F\u6E2C\u9A57</button></div>`,f.querySelector(".back").onclick=()=>p("learn")}let P=new ie,G=null,z=null,$=(k,F)=>{let Q=n.getBoundingClientRect();return P.set((k-Q.left)/Q.width*2-1,-(F-Q.top)/Q.height*2+1),P};n.addEventListener("pointerdown",k=>{G={x:k.clientX,y:k.clientY,t:performance.now()},l.style.display="none"}),n.addEventListener("pointerup",k=>{if(!G)return;let F=Math.hypot(k.clientX-G.x,k.clientY-G.y),Q=performance.now()-G.t;if(G=null,F>6||Q>600)return;let le=i.pick($(k.clientX,k.clientY),e);a.mode==="quiz"?S(le):a.mode==="learn"&&le&&g(le)}),n.addEventListener("pointermove",k=>{k.pointerType==="mouse"&&!k.buttons&&(z={x:k.clientX,y:k.clientY})}),n.addEventListener("pointerleave",()=>{z=null,j(null)});function j(k,F,Q){if(a.mode==="quiz"&&(k=null),k!==a.hover&&(a.hover=k,v(),de()),!k){l.style.display="none";return}let le=wn[k];l.innerHTML=`<b>${le.no}. ${le.name}</b><span>${le.short}</span>`,l.style.display="block";let pe=l.offsetWidth;l.style.left=Math.min(F+16,innerWidth-pe-6)+"px",l.style.top=Q+18+"px"}let J=new R,ee={};function se(k){i.partBox(k).getCenter(J);let Q=wn[k].off;if(Q&&J.add(new R(...Q)),J.project(e),J.z>1)return null;let le=n.getBoundingClientRect();return{x:(J.x+1)/2*le.width+le.left,y:(1-J.y)/2*le.height+le.top}}function re(){if(z&&(j(i.pick($(z.x,z.y),e),z.x,z.y),z=null),!(a.mode!=="learn"||c.classList.contains("hide")))for(let k of lr){let F=ee[k.key]=se(k.key),{b:Q,line:le,dot:pe}=d[k.key];if(!F){Q.style.display="none";continue}Q.style.display="";let oe=F.x+k.dx,w=F.y+k.dy;Q.style.transform=`translate(${oe-12}px, ${w-12}px)`,Q.classList.toggle("on",a.sel===k.key),le.classList.toggle("on",a.sel===k.key),pe.classList.toggle("on",a.sel===k.key),le.setAttribute("x1",F.x),le.setAttribute("y1",F.y),le.setAttribute("x2",oe),le.setAttribute("y2",w),pe.setAttribute("cx",F.x),pe.setAttribute("cy",F.y)}}function de(){let k=o.dataset;k.learn=a.mode,k.hoverPart=a.hover||"",k.selPart=a.sel||"";let F=a.quiz;k.quizI=F?F.i:"",k.quizN=F?F.qs.length:"",k.quizQ=F&&!F.done?F.qs[F.i]:"",k.quizMiss=F?F.miss:"",k.quizDone=F?.done||"",k.quizMsg=F?.msg||"",k.quizPassed=gc()?1:0}return document.addEventListener("test:anchors",()=>{t.update(),e.updateMatrixWorld();let k=n.getBoundingClientRect(),F={},Q=(s("topbar")?.getBoundingClientRect().bottom||0)+4,le=[...document.querySelectorAll("#learn, .dock .wheelpanel, .wheelpanel.float.open, #wheelbar, #labels .badge")].filter(oe=>oe.offsetParent!==null||getComputedStyle(oe).position==="fixed"&&getComputedStyle(oe).display!=="none").map(oe=>oe.getBoundingClientRect()),pe=(oe,w)=>w>Q&&w<k.bottom-2&&oe>k.left+2&&oe<k.right-2&&!le.some(x=>oe>=x.left&&oe<=x.right&&w>=x.top&&w<=x.bottom);for(let oe of lr){let w=i.partBox(oe.key),x=1/0,C=-1/0,I=1/0,T=-1/0;for(let W=0;W<8;W++){J.set(W&1?w.max.x:w.min.x,W&2?w.max.y:w.min.y,W&4?w.max.z:w.min.z).project(e);let q=(J.x+1)/2*k.width+k.left,K=(1-J.y)/2*k.height+k.top;x=Math.min(x,q),C=Math.max(C,q),I=Math.min(I,K),T=Math.max(T,K)}let D=24,b=[];for(let W=0;W<=D;W++)for(let q=0;q<=D;q++)b.push([Math.round(x+(C-x)*W/D),Math.round(I+(T-I)*q/D)]);let U=(x+C)/2,L=(I+T)/2;b.sort((W,q)=>Math.hypot(W[0]-U,W[1]-L)-Math.hypot(q[0]-U,q[1]-L));let V=(W,q)=>pe(W,q)&&i.pick($(W,q),e)===oe.key,O=b.find(([W,q])=>V(W,q)&&V(W-4,q)&&V(W+4,q)&&V(W,q-4)&&V(W,q+4))||b.find(([W,q])=>V(W,q));O&&(F[oe.key]=O)}o.dataset.anchors=JSON.stringify(F)}),p("off"),{frame:re,setMode:p,select:g,startQuiz:E,get mode(){return a.mode}}}var ba=class{constructor(){this.on=!0,this.ctx=null,this.cutLevel=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.on?.6:0,this.master.connect(t.destination),this.hum=t.createOscillator(),this.hum.type="sawtooth",this.hum.frequency.value=50,this.humF=t.createBiquadFilter(),this.humF.type="lowpass",this.humF.frequency.value=400,this.humG=t.createGain(),this.humG.gain.value=0,this.hum.connect(this.humF).connect(this.humG).connect(this.master),this.hum.start();let n=t.createBuffer(1,t.sampleRate,t.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;this.noise=t.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.cutF=t.createBiquadFilter(),this.cutF.type="bandpass",this.cutF.frequency.value=2400,this.cutF.Q.value=1.4,this.cutG=t.createGain(),this.cutG.gain.value=0,this.noise.connect(this.cutF).connect(this.cutG).connect(this.master),this.noise.start()}setOn(e){this.on=e,this.master&&(this.master.gain.value=e?.6:0)}frame(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime;this.humG.gain.setTargetAtTime(e?.05+Math.min(e,2e3)/2e3*.05:0,r,.15),this.hum.frequency.setTargetAtTime(35+e/14,r,.2),this.cutLevel=t?Math.min(1,this.cutLevel+n*12):Math.max(0,this.cutLevel-n*6),this.cutG.gain.setTargetAtTime(this.cutLevel*.22,r,.03),this.cutF.frequency.setTargetAtTime(1500+Math.min(e,2e3)*1.2,r,.1)}alarm(){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime;for(let r=0;r<3;r++){let s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="square",s.frequency.value=880,o.gain.setValueAtTime(1e-4,e+r*.28),o.gain.exponentialRampToValueAtTime(.25,e+r*.28+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+r*.28+.2),s.connect(o).connect(this.master),s.start(e+r*.28),s.stop(e+r*.28+.22)}let t=this.ctx.createBufferSource();t.buffer=this.noise.buffer;let n=this.ctx.createGain();n.gain.setValueAtTime(.5,e),n.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(n).connect(this.master),t.start(e),t.stop(e+.4)}};var Sa=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild};function Cu({machine:i,work:e,sound:t,lathe:n}){let r=y=>document.getElementById(y),s={crashes:0,msgT:0},o=Sa(`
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
        <button class="sp-work" title="\u63DB\u5DE5\u4EF6\uFF08\u76F4\u5F91\u3001\u4F38\u51FA\u9577\u5EA6\uFF09">\u{1F9F1} \u5DE5\u4EF6</button>
        <span class="sp-msg"></span>
      </div>
    </section>`);document.body.appendChild(o);let a=y=>o.querySelector(y),l=(y,E="warn")=>{let S=a(".sp-msg");S.textContent=y,S.className="sp-msg "+E,clearTimeout(s.msgT),s.msgT=setTimeout(()=>{S.textContent=""},2600)};a(".sp-fwd").onclick=()=>c(1),a(".sp-rev").onclick=()=>c(-1),a(".sp-stop").onclick=()=>{i.spindleStop()},a(".estop").onclick=()=>{i.spindleStop(),l("\u7DCA\u6025\u505C\u6B62\uFF1A\u4E3B\u8EF8\u5DF2\u505C\u6B62","bad")},o.querySelectorAll(".sp-speed button").forEach(y=>y.onclick=()=>{t.init();let E=i.setSpeed(i.spindle.idx+ +y.dataset.s);E&&l(E,"bad")});function c(y){if(t.init(),document.body.classList.contains("measuring")){l("\u91CF\u6E2C\u4E2D\u4E0D\u80FD\u958B\u4E3B\u8EF8\uFF0C\u8ACB\u5148\u6536\u8D77\u5361\u5C3A","bad");return}if(i.spindle.on&&i.spindle.dir!==y){l("\u6B63\u53CD\u8F49\u5207\u63DB\u524D\u8981\u5148\u505C\u8ECA","bad");return}let E=i.spindleStart(y);E?l(E,"bad"):y<0&&l("\u53CD\u8F49\uFF1A\u9019\u628A\u5916\u5F91\u8ECA\u5200\u4E0D\u80FD\u5207\u524A\uFF0C\u53EA\u80FD\u9000\u5200","warn")}function h(){let y=i.spindle,E=fa[y.idx];a(".sp-rpm b").textContent=E,a(".sp-rpm small").textContent=`\u7B2C ${y.idx+1} / 12 \u6BB5`;let S=a(".sp-state");S.textContent=y.on?y.dir>0?"\u6B63\u8F49\u4E2D":"\u53CD\u8F49\u4E2D":"\u505C\u6B62",S.className="sp-state "+(y.on?y.dir>0?"fwd":"rev":""),a(".sp-fwd").classList.toggle("on",y.on&&y.dir>0),a(".sp-rev").classList.toggle("on",y.on&&y.dir<0),o.querySelectorAll(".sp-speed button").forEach(H=>H.disabled=y.on);let N=i.tip(),B=e.diameterAt(N.x)||e.maxDia();a(".sp-v b").textContent=y.on?Math.round(Math.PI*B*E/1e3):0,a(".sp-work").textContent=`\u{1F9F1} \u5DE5\u4EF6 \xD8${wt(e.dia0,0)} \xD7 \u4F38\u51FA ${wt(e.stick,0)}`,r("btn-backlash").textContent=`\u80CC\u9699\uFF1A${i.backlashOn?"\u958B":"\u95DC"}`,r("btn-backlash").classList.toggle("on",i.backlashOn)}let d=Sa(`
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
        <div class="err"></div>
        <div class="btns"><button class="ok">\u63DB\u6599</button><button class="cancel">\u53D6\u6D88</button></div>
      </div>
    </div>`);document.body.appendChild(d);let u=y=>d.querySelector(`input[name=${y}]`);a(".sp-work").onclick=()=>{if(i.spindle.on){l("\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5DE5\u4EF6\uFF0C\u8ACB\u5148\u505C\u8ECA","bad");return}u("dia").value=e.dia0,u("stick").value=e.stick,u("grip").value=e.grip,d.querySelector(".err").textContent="",d.classList.add("open")},d.querySelectorAll(".presets button").forEach(y=>y.onclick=()=>{let[E,S,N]=y.dataset.p.split(",");u("dia").value=E,u("stick").value=S,u("grip").value=N}),d.querySelector(".cancel").onclick=()=>d.classList.remove("open"),d.querySelector(".ok").onclick=()=>{let y=m(+u("dia").value,+u("stick").value,+u("grip").value);y?d.querySelector(".err").textContent=y:d.classList.remove("open")};function m(y,E,S){if(!(y>=10&&y<=150))return"\u76F4\u5F91\u8981\u5728 10\uFF5E150 mm \u4E4B\u9593\uFF0810 \u540B\u4E09\u722A\u593E\u982D\uFF1B\u5361\u5C3A\u91CF\u7A0B 150\uFF09";if(!(E>=10&&E<=300))return"\u4F38\u51FA\u9577\u5EA6\u8981\u5728 10\uFF5E300 mm \u4E4B\u9593";if(!(S>=15&&S<=60))return"\u593E\u6301\u9577\u5EA6\u8981\u5728 15\uFF5E60 mm \u4E4B\u9593";if(i.spindle.on)return"\u4E3B\u8EF8\u8F49\u52D5\u4E2D\u4E0D\u80FD\u63DB\u5DE5\u4EF6";let N=[e.dia0,e.stick,e.grip,e.r,e.n];return e.reset(y,E,S),i.guard?.(i,{key:"work",noCut:!0})?([e.dia0,e.stick,e.grip,e.r,e.n]=N,e.version++,"\u5200\u5B50\u6703\u78B0\u5230\u65B0\u5DE5\u4EF6\u6216\u593E\u982D\uFF0C\u8ACB\u5148\u628A\u5200\u9000\u958B\uFF08\u4E2D\u624B\u8F2A\u9000\u5200\u3001\u5927\u624B\u8F2A\u5F80\u5C3E\u5EA7\uFF09"):(n?.clearChips(),i.emit({type:"work"}),null)}let f=Sa(`
    <div id="settings" class="panel">
      <h3>\u2699 \u80CC\u9699\u8A2D\u5B9A</h3>
      <label class="sw"><input type="checkbox" name="on"> \u6A21\u64EC\u80CC\u9699\uFF08\u63DB\u65B9\u5411\u6642\u523B\u5EA6\u5148\u7A7A\u8F49\uFF09</label>
      <table>
        ${["carriage","cross","compound"].map(y=>`<tr style="--c:${it[y].color}">
          <th><span class="dot"></span>${it[y].name}</th>
          <td><input type="number" name="${y}" min="0" max="20" step="1"> \u683C</td>
          <td class="mm" data-k="${y}"></td></tr>`).join("")}
      </table>
      <label class="sw"><input type="checkbox" name="sound"> \u8072\u97F3</label>
      <div class="hint">\u80CC\u9699 = \u63DB\u65B9\u5411\u6642\uFF0C\u624B\u8F2A\u8981\u5148\u7A7A\u8F49\u7684\u683C\u6578\u3002\u5BE6\u969B\u8ECA\u5E8A\u7D04 2\uFF5E5 \u683C\uFF0C\u8D8A\u820A\u8D8A\u5927\u3002</div>
      <div class="btns"><button class="close">\u95DC\u9589</button></div>
    </div>`);document.body.appendChild(f);let M=y=>f.querySelector(`input[name=${y}]`);function p(){M("on").checked=i.backlashOn,M("sound").checked=t.on;for(let y of["carriage","cross","compound"]){M(y).value=i.backlash[y];let E=it[y],S=i.backlash[y]*E.perDiv;f.querySelector(`.mm[data-k=${y}]`).textContent=E.diameter?`= \xD8${wt(S,2)} mm`:`= ${wt(S,2)} mm`}}function g(){let y={};for(let E of["carriage","cross","compound"])y[E]=Math.max(0,Math.min(20,Math.round(+M(E).value||0)));i.setBacklash(M("on").checked,y),t.setOn(M("sound").checked),p()}f.querySelectorAll("input").forEach(y=>y.addEventListener("change",g)),f.querySelector(".close").onclick=()=>f.classList.remove("open"),r("btn-set").onclick=()=>{p(),f.classList.toggle("open")},r("btn-backlash").onclick=()=>{i.setBacklash(!i.backlashOn),p()};let _=Sa(`
    <div id="alarm" class="modal">
      <div class="panel box">
        <div class="al-icon">\u26A0</div>
        <h2>\u649E\u5200\uFF01\u4E3B\u8EF8\u5DF2\u7DCA\u6025\u505C\u6B62</h2>
        <div class="al-msg"></div>
        <div class="al-tip"></div>
        <div class="btns"><button class="ok">\u6211\u77E5\u9053\u4E86\uFF08\u5FA9\u6B78\uFF09</button></div>
      </div>
    </div>`);document.body.appendChild(_);let v={chuck:"\u5200\u5177\u592A\u9760\u8FD1\u593E\u982D\u3002\u8ECA\u524A\u6642\u5200\u5C16\u8981\u548C\u593E\u722A\u4FDD\u6301\u8DDD\u96E2\uFF0C\u63A5\u8FD1\u593E\u982D\u6642\u6539\u6210\u4E00\u683C\u4E00\u683C\u8F49\u5927\u624B\u8F2A\u3002",tail:"\u5F80\u5FA9\u53F0\u5F80\u5C3E\u5EA7\u8D70\u592A\u9060\uFF0C\u649E\u5230\u5C3E\u5EA7\u3002",nospin:"\u8981\u5148\u6309\u300C\u25B6 \u6B63\u8F49\u300D\u8B93\u4E3B\u8EF8\u8F49\u8D77\u4F86\uFF0C\u5200\u5B50\u624D\u80FD\u78B0\u5DE5\u4EF6\u3002",reverse:"\u5916\u5F91\u8ECA\u5200\u8981\u7528\u6B63\u8F49\u5207\u524A\u3002\u53CD\u8F49\u53EA\u80FD\u7528\u5728\u7279\u6B8A\u5200\u5177\u3002",deep:"\u6BCF\u4E00\u5200\u4E0D\u8981\u5403\u592A\u6DF1\uFF1A\u5148\u628A\u5200\u5C16\u8F15\u78B0\u5DE5\u4EF6\u5916\u5F91\uFF0C\u518D\u7528\u4E2D\u624B\u8F2A\u4E00\u9EDE\u4E00\u9EDE\u9032\u5200\u3002"};return _.querySelector(".ok").onclick=()=>{i.resetAlarm()},i.on(y=>{y.type==="alarm"&&(y.crash?(s.crashes++,_.querySelector(".al-msg").textContent=y.crash.msg,_.querySelector(".al-tip").textContent=v[y.crash.kind]||"",_.classList.add("open"),t.alarm()):_.classList.remove("open")),y.type==="angle"&&y.refused&&l(y.refused,"bad"),h()}),h(),{draw:h,msg:l,changeWork:m,get crashes(){return s.crashes}}}var ht={range:150,vDiv:50,vPitch:.98,least:.02,jawW:8};function Ea(i){let e=0,t=1/0;for(let n=0;n<=ht.vDiv;n++){let r=i+n*ht.vPitch,s=Math.abs(r-Math.round(r));s<t-1e-12&&(t=s,e=n)}return e===ht.vDiv?0:e}function Ta(i){let e=Math.floor(i+1e-9),t=Ea(i),n=e;t===0&&i-e>.5&&(n=e+1);let r=n+t*ht.least;return{main:n,line:t,frac:+(t*ht.least).toFixed(2),value:+r.toFixed(2),text:`\u4E3B\u5C3A\u8B80\u526F\u5C3A 0 \u523B\u5EA6\u5DE6\u908A\uFF1A${n} mm\uFF1B\u526F\u5C3A\u7B2C ${t} \u683C\u5C0D\u9F4A \u2192 ${t} \xD7 0.02 = ${(t*ht.least).toFixed(2)} mm\uFF1B\u5408\u8A08 ${r.toFixed(2)} mm`}}function Pu(i){return Ta(i).value}function Lu(i,e){let t=ht.jawW/2;return i.maxDia(Math.max(.01,e-t),e+t)}function vc(i,e){let t=i.endX(),n=i.idx(t),r=i.idx(0);if(e<=0)return{err:"\u6DF1\u5EA6\u687F\u8981\u5728\u5DE5\u4EF6\u4E2D\u5FC3\u7DDA\u4EE5\u4E0A"};if(i.r[n]>=e)return{err:"\u6DF1\u5EA6\u687F\u78B0\u5230\u7AEF\u9762\u4E86\uFF0C\u8ACB\u628A\u6DF1\u5EA6\u687F\u79FB\u9AD8\u4E00\u9EDE\uFF08\u5728\u80A9\u90E8\u7684\u9AD8\u5EA6\uFF09"};for(let s=n-1;s>r;s--)if(i.r[s]>=e)return{len:+(t-i.x(s)).toFixed(6),at:i.x(s),what:"\u80A9\u90E8"};return e<i.dia0/2+70?{len:+t.toFixed(6),at:0,what:"\u593E\u722A\u9762"}:{err:"\u6DF1\u5EA6\u687F\u9AD8\u904E\u593E\u722A\u4E86\uFF0C\u91CF\u4E0D\u5230\u6771\u897F"}}var Iu=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild};function wa(i,e,t){let n=Math.min(devicePixelRatio||1,2);i.width=Math.round(e*n),i.height=Math.round(t*n),i.style.width=e+"px",i.style.height=t+"px";let r=i.getContext("2d");return r.setTransform(n,0,0,n,0,0),r}function Du(i,e,t,n,r,s,o={}){let a=m=>(m-s)*r,l=Math.round(t*.52)+.5;i.clearRect(0,0,e,t);let c=i.createLinearGradient(0,0,0,l);c.addColorStop(0,"#eef1f4"),c.addColorStop(1,"#cdd3d9"),i.fillStyle=c,i.fillRect(0,0,e,l),c=i.createLinearGradient(0,l,0,t),c.addColorStop(0,"#dfe4e9"),c.addColorStop(1,"#aeb6be"),i.fillStyle="#7d8790",i.fillRect(0,l,e,t-l),i.fillStyle=c,i.fillRect(a(n-4),l,57*r,t-l),i.strokeStyle="#4b545d",i.lineWidth=1,i.strokeRect(a(n-4)+.5,l,57*r,t-l-.5);let h=r>30?1.6:1;i.fillStyle="#111",i.textAlign="center";let d=Math.floor(s)-1,u=Math.ceil(s+e/r)+1;for(let m=Math.max(0,d);m<=Math.min(ht.range+10,u);m++){let f=a(m),M=m%10===0?t*.3:m%5===0?t*.21:t*.13;i.fillRect(Math.round(f-h/2),l-M,h,M),m%10===0&&(i.font=`bold ${Math.round(Math.min(t*.17,16))}px Consolas, monospace`,i.textBaseline="bottom",i.fillText(String(m/10),f,l-M-2))}r>=8&&(i.font=`${Math.round(Math.min(t*.11,11))}px Consolas, monospace`,i.textAlign="left",i.textBaseline="top",i.fillStyle="#566",i.fillText("mm",4,3),i.fillStyle="#111",i.textAlign="center");for(let m=0;m<=ht.vDiv;m++){let f=a(n+m*ht.vPitch);if(f<-20||f>e+20)continue;let M=m%5===0?t*.24:t*.14;i.fillStyle=o.hiLine===m?"#e11d48":"#111",i.fillRect(Math.round(f-h/2),l,o.hiLine===m?h+1:h,M),m%5===0&&(i.font=`bold ${Math.round(Math.min(t*.15,14))}px Consolas, monospace`,i.textBaseline="top",i.fillText(String(m/5),f,l+M+1))}i.fillStyle="#111",o.box&&(i.strokeStyle="#e11d48",i.lineWidth=2,i.strokeRect(a(o.box[0]),1,(o.box[1]-o.box[0])*r,t-2)),i.fillStyle="#555",i.fillRect(0,l,e,.6)}function Uu({machine:i,work:e,lathe:t,setView:n,onOpen:r}){let s={open:!1,mode:"od",x:60,rod:25,jaw:60,rodLen:0,magC:0,tries:0,result:"",log:[],showHow:!1},o=Iu(`
    <section id="caliper" class="panel">
      <div class="cl-head">
        <b>\u{1F4CF} \u6E38\u6A19\u5361\u5C3A</b><span class="sub">\u6700\u5C0F\u8B80\u6578 0.02 mm\uFF5C\u91CF\u7A0B 0\uFF5E150 mm</span>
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
          <canvas class="cl-look" title="\u6E38\u6A19\u5361\u5C3A\u5404\u90E8\u540D\u7A31\uFF1A\u4EAE\u9EC3\u8272 = \u9019\u6B21\u7528\u5230\u7684\u90E8\u4F4D"></canvas>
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
    </section>`);document.body.appendChild(o);let a=x=>o.querySelector(x),l=a(".cl-work"),c=a(".cl-scale"),h=a(".cl-mag"),d=a(".cl-look"),u,m,f,M,p={};function g(){let x=document.body.classList,C=x.contains("mobile")&&x.contains("land"),I=x.contains("mobile")&&!C,T=o.clientWidth-24,D=I?T:Math.min(360,Math.round(T*(C?.34:.36))),b=I?T:T-D-(C?10:14);p=C?{lw:D,lh:100,rw:b,sh:60,mh:76,bh:0}:{lw:D,lh:I?120:190,rw:b,sh:I?74:92,mh:I?92:112,bh:I?78:104},u=wa(l,p.lw,p.lh),m=wa(c,p.rw,p.sh),f=wa(h,p.rw,p.mh),d.style.display=p.bh?"":"none",p.bh&&(M=wa(d,p.rw,p.bh))}function _(){if(!p.bh)return;let x=M,C=p.rw,I=p.bh,T=Math.max(0,Math.min(ht.range,S())),D=232,b=(C-8)/D,U=4+16*b,L=Te=>U+Te*b,V=I/104,O=34*V,W=52*V,q=182,K=s.mode==="od",he="#ffd166",ue="#c9d1d9",_e="#56606b";x.clearRect(0,0,C,I),x.fillStyle="#18202a",x.fillRect(0,0,C,I);let Se=(Te,fe,Le)=>{x.beginPath(),Te.forEach(([Ge,Rt],rn)=>rn?x.lineTo(Ge,Rt):x.moveTo(Ge,Rt)),x.closePath(),x.fillStyle=fe,x.fill(),x.lineWidth=Le?2:1,x.strokeStyle=Le?he:_e,x.stroke()},Ce=(O+W)/2;x.fillStyle=K?"#9aa4ae":he,x.fillRect(L(q),Ce-1.6*V,Math.min(T,D)*b,3.2*V),Se([[L(-4),O],[L(q),O],[L(q),W],[L(-4),W]],ue),x.fillStyle="#333";for(let Te=0;Te<=150;Te++){let fe=(Te%10===0?7:Te%5===0?5:3)*V;b<1.6&&Te%5||x.fillRect(L(Te)-.4,O,.8,fe)}Se([[L(-14),W],[L(0),W],[L(0),W+44*V],[L(-3),W+50*V],[L(-14),W+30*V]],ue,K),Se([[L(-7),O],[L(0),O],[L(0),O-20*V],[L(-2),O-26*V],[L(-7),O-12*V]],ue);let Pe=T-4,ge=T+53;Se([[L(Pe),O-5*V],[L(ge),O-5*V],[L(ge),W+9*V],[L(Pe),W+9*V]],"#aeb7c0"),Se([[L(T),W+9*V],[L(T+14),W+9*V],[L(T+14),W+30*V],[L(T+3),W+50*V],[L(T),W+44*V]],ue,K),Se([[L(T),O-5*V],[L(T+7),O-5*V],[L(T+7),O-12*V],[L(T+2),O-26*V],[L(T),O-20*V]],ue),x.fillStyle="#222";for(let Te=0;Te<=50;Te+=5)x.fillRect(L(T+Te*ht.vPitch)-.4,W-5*V,.8,5*V);x.fillStyle="#6b7580",x.fillRect(L(T+30)-3*V,O-13*V,6*V,8*V),x.beginPath(),x.arc(L(T+30),O-15*V,5*V,0,7),x.fill(),x.beginPath(),x.arc(L(T+20),W+14*V,5.5*V,0,7),x.fill(),x.font=`${Math.round(Math.max(10,12*V))}px "Microsoft JhengHei", sans-serif`,x.textBaseline="middle";let Ue=(Te,fe,Le,Ge,Rt,rn)=>{x.strokeStyle=rn?he:"#7c8a99",x.lineWidth=1,x.beginPath(),x.moveTo(fe,Le),x.lineTo(Ge,Rt),x.stroke(),x.fillStyle=rn?he:"#c4d0dc",x.textAlign=Ge<fe?"right":"left",x.fillText(Te,Ge+(Ge<fe?-3:3),Rt)},Ze=L(ge)+60<C;Ue("\u4E3B\u5C3A",L(Math.min(q-10,ge+18)),O+3*V,L(Math.min(q-10,ge+18))+14,10*V),Ue("\u6E38\u6A19\u5C3A\uFF08\u526F\u5C3A\uFF09",L(ge-6),W+6*V,Ze?L(ge)+22:L(Pe)-18,W+26*V),Ue("\u5916\u91CF\u722A",L(-6),W+36*V,L(-6)+40+T*b*.5,I-7*V,K),Ue("\u5167\u91CF\u722A",L(-3),O-16*V,L(-3)+30,8*V),Ue("\u56FA\u5B9A\u87BA\u7D72",L(T+30)+5*V,O-15*V,L(T+30)+38,8*V),L(q)+70<C?Ue("\u6DF1\u5EA6\u687F",L(q+Math.min(T,40)*.6),Ce,L(q)+20,I-7*V,!K):Ue("\u6DF1\u5EA6\u687F",L(q)-4,Ce,L(q)-36,I-7*V,!K)}let v=10,y=()=>s.mode==="od"&&s.x-ht.jawW/2>=e.endX()-1e-9,E=()=>{if(s.mode==="od")return y()?0:Lu(e,s.x);let x=vc(e,s.rod);return x.err?null:x.len},S=()=>s.mode==="od"?s.jaw:s.rodLen,N=()=>{let x=E();return x!==null&&Math.abs(S()-x)<.005};function B(x){s.mode=x,s.result="",s.tries=0,s.showHow=!1,o.querySelectorAll(".cl-tabs button").forEach(C=>C.classList.toggle("on",C.dataset.m===x)),P()}function H(){s.mode==="od"&&!y()&&(s.x=e.endX()+v);let x=S(),C=performance.now();s.zeroed=!0,s.result="",s.showHow=!1;let I=()=>{let T=Math.min(1,(performance.now()-C)/300),D=x*Math.pow(1-T,3);s.mode==="od"?s.jaw=D:s.rodLen=D,s.magC=Math.max(-1,D-1),ee(),T<1?requestAnimationFrame(I):z(`\u25CE ${s.mode==="od"?"\u5361\u5C3A\u96E2\u958B\u5DE5\u4EF6\u3001":""}\u91CF\u722A\u9589\u5408\uFF1A<b>\u4E3B\u5C3A 0 \u548C\u526F\u5C3A 0 \u5C0D\u9F4A</b>\uFF08\u526F\u5C3A\u7B2C 50 \u683C\u525B\u597D\u5C0D\u4E3B\u5C3A 49 mm\uFF09\u2192 \u5361\u5C3A\u6B78\u96F6\u6B63\u5E38\u3002<br><small>\u91CF\u722A\u8981\u5148\u64E6\u4E7E\u6DE8\uFF1B\u6C92\u6709\u5C0D\u9F4A\u8868\u793A\u5361\u5C3A\u6709\u8AA4\u5DEE\uFF0C\u8981\u9001\u6821\u6B63\u3002${s.mode==="od"?"\u63A5\u8457\u6309 \u25C0 \u628A\u5361\u5C3A\u79FB\u56DE\u5DE5\u4EF6\u4E0A\uFF0C\u518D\u6309\u300C\u21E5 \u593E\u7DCA\u300D":"\u63A5\u8457\u6309\u300C\u21E5 \u593E\u7DCA\u300D\u91CF\u5DE5\u4EF6"}</small>`,"how")};I()}function P(){let x=E();s.mode==="od"?s.jaw=Math.min(ht.range,(x??e.dia0)+6):s.rodLen=Math.max(0,(x??10)-8),s.magC=S()+.98*25-4,s.result="",s.showHow=!1,ee()}function G(){let x=E();if(x===null){s.result="err",z(vc(e,s.rod).err,"bad"),ee();return}if(x>ht.range){z(`\u8D85\u904E\u5361\u5C3A\u91CF\u7A0B ${ht.range} mm`,"bad");return}let C=y(),I=S(),T=performance.now(),D=()=>{let b=Math.min(1,(performance.now()-T)/250),U=I+(x-I)*(1-Math.pow(1-b,3));s.mode==="od"?s.jaw=b>=1?x:U:s.rodLen=b>=1?x:U,ee(),b<1?requestAnimationFrame(D):(s.magC=C?-1:Math.max(s.magC,S()),ee())};D(),s.result="",z(C?"\u25CE \u5361\u5C3A\u5728\u5DE5\u4EF6\u5916\u9762\uFF0C\u91CF\u722A\u5B8C\u5168\u9589\u5408\uFF1A\u770B\u770B<b>\u4E3B\u5C3A 0 \u548C\u526F\u5C3A 0 \u6709\u6C92\u6709\u5C0D\u9F4A</b>\uFF08\u6B78\u96F6\uFF09\u3002\u91CF\u5DE5\u4EF6\u8981\u6309 \u25C0 \u79FB\u56DE\u5DE5\u4EF6\u4E0A":"",C?"how":"")}function z(x,C=""){let I=a(".cl-msg");I.innerHTML=x,I.className="cl-msg "+C}function $(){let x=a(".cl-ans input"),C=parseFloat(x.value);if(!N()){s.result="notclamped",z("\u5361\u5C3A\u9084\u6C92\u78B0\u5230\u5DE5\u4EF6\uFF1A\u5148\u6309\u300C\u21E5 \u593E\u7DCA\u300D","bad"),w();return}if(!(C>=0)){z("\u8ACB\u8F38\u5165\u8B80\u6578\uFF08\u4F8B\u5982 39.60\uFF09","bad");return}let I=Ta(S()),T=I.value;if(y()){z(Math.abs(C)<.005?"\u2714 \u5C0D\uFF01\u91CF\u722A\u9589\u5408\u8B80\u6578 <b>0.00 mm</b>\uFF0C\u5361\u5C3A\u6B78\u96F6\u6B63\u5E38":"\u2718 \u91CF\u722A\u9589\u5408\u6642\u4E3B\u5C3A 0 \u5C0D\u526F\u5C3A 0\uFF0C\u8B80\u6578\u61C9\u8A72\u662F <b>0.00 mm</b>",Math.abs(C)<.005?"ok":"bad"),s.result=Math.abs(C)<.005?"zero-ok":"zero-bad",w();return}s.tries++;let D=Math.abs(C-T)<.005;s.result=D?"ok":"bad";let b=s.mode==="od"?`\u5916\u5F91\uFF08Z${wt(s.x,1)}\uFF09`:"\u9577\u5EA6";s.log.unshift({what:b,mode:s.mode,at:s.mode==="od"?s.x:s.rod,input:C,truth:T,ok:D}),D?z(`\u2714 \u8B80\u5C0D\u4E86\uFF01${b} = <b>${T.toFixed(2)} mm</b>`,"ok"):Math.floor(C+1e-9)!==I.main?z("\u2718 \u4E3B\u5C3A\u8B80\u932F\u4E86\uFF1A\u770B<b>\u526F\u5C3A 0 \u523B\u5EA6\u7DDA\u5DE6\u908A</b>\u662F\u4E3B\u5C3A\u7684\u7B2C\u5E7E mm","bad"):z(`\u2718 \u4E3B\u5C3A ${I.main} mm \u5C0D\u4E86\uFF0C\u518D\u627E\u526F\u5C3A<b>\u54EA\u4E00\u689D\u7DDA\u8DDF\u4E3B\u5C3A\u5C0D\u9F4A</b>\uFF08\u6BCF\u683C 0.02\uFF09`,"bad"),!D&&s.tries>=2&&a(".cl-how").classList.add("blink"),se(),w()}function j(){if(!N()){z("\u5148\u6309\u300C\u21E5 \u593E\u7DCA\u300D\u518D\u770B\u8B80\u6CD5","bad");return}let x=Ta(S());s.showHow=!0,s.magC=S()+x.line*ht.vPitch-p.rw/70/2,z(`\u{1F4D6} ${x.text}<br><small>\u653E\u5927\u93E1\u88E1\u7D05\u8272\u90A3\u4E00\u689D\u5C31\u662F\u5C0D\u9F4A\u7684\u7DDA\uFF08\u7B2C ${x.line} \u683C = \u526F\u5C3A\u6578\u5B57 ${(x.line/5).toFixed(1)} \u7684\u4F4D\u7F6E\uFF09\u3002\u6700\u5C0F\u8B80\u6578 = 1 mm \xF7 \u526F\u5C3A 50 \u683C = 0.02 mm\uFF1B\u526F\u5C3A\u6578\u5B57 1 = 0.1 mm</small>`,"how"),a(".cl-how").classList.remove("blink"),ee(),w()}function J(){let x=u,C=p.lw,I=p.lh,T=e.endX(),D=e.dia0/2,b=-18,U=Math.max(T+30,60),L=Math.min((C-10)/(U-b),(I-28)/(2*D+30)),V=K=>5+(K-b)*L,O=I/2+6,W=K=>O-K*L;x.clearRect(0,0,C,I),x.fillStyle="#18202a",x.fillRect(0,0,C,I),x.strokeStyle="#3c4a5c",x.setLineDash([6,4]),x.beginPath(),x.moveTo(0,O),x.lineTo(C,O),x.stroke(),x.setLineDash([]),x.fillStyle="#5f6872",x.fillRect(V(-18),W(D+34),18*L,34*L),x.fillRect(V(-18),O+D*L,18*L,34*L);let q=[[0,e.radiusAt(0)],...e.profile(.01).filter(([K])=>K>0&&K<=T)];x.fillStyle="#c9d3dc",x.beginPath(),x.moveTo(V(0),O);for(let[K,he]of q)x.lineTo(V(K),W(he));x.lineTo(V(T),O);for(let K=q.length-1;K>=0;K--){let[he,ue]=q[K];x.lineTo(V(he),O+ue*L)}if(x.closePath(),x.fill(),x.strokeStyle="#8b98a6",x.stroke(),x.fillStyle="#8fa1b5",x.font='11px "Microsoft JhengHei", sans-serif',x.textAlign="left",x.textBaseline="top",x.fillText("\u593E\u982D",4,4),x.textAlign="right",x.fillText("\u5C3E\u5EA7\u5074 \u2192",C-4,4),x.fillStyle="rgba(255, 209, 102, .9)",x.strokeStyle="#ffd166",s.mode==="od"){let K=ht.jawW*L,he=s.jaw/2;x.fillRect(V(s.x)-K/2,W(he)-16,K,16),x.fillRect(V(s.x)-K/2,O+he*L,K,16),x.globalAlpha=.35,x.fillRect(V(s.x)-K/2,W(he),K,he*2*L),x.globalAlpha=1,y()&&(x.fillStyle="#ffd166",x.font='11px "Microsoft JhengHei", sans-serif',x.textAlign="center",x.textBaseline="bottom",x.fillText("\u96E2\u958B\u5DE5\u4EF6",V(s.x),W(he)-18))}else{let K=W(s.rod);x.fillRect(V(T),K-9,C-V(T),9),x.fillRect(V(T-s.rodLen),K-1.5,s.rodLen*L,3),x.beginPath(),x.arc(V(T-s.rodLen),K,3,0,7),x.fill()}}function ee(){if(!s.open)return;let x=E();J(),_(),a(".cl-pos").innerHTML=s.mode==="od"?`\u91CF\u6E2C\u4F4D\u7F6E Z <b>${wt(s.x,1)}</b> mm <small>${y()?`\uFF08\u96E2\u958B\u5DE5\u4EF6 ${wt(s.x-e.endX(),1)} mm\uFF0C\u53EF\u4EE5\u770B\u6B78\u96F6\uFF09`:"\uFF08\u62D6\u66F3\u5DE5\u4EF6\u5716\u6216\u6309 \u25C0 \u25B6\uFF1B\u5F80\u53F3\u53EF\u4EE5\u79FB\u51FA\u5DE5\u4EF6 10 mm \u770B\u6B78\u96F6\uFF09"}</small>`:`\u6DF1\u5EA6\u687F\u9AD8\u5EA6 r <b>${wt(s.rod,1)}</b> mm <small>\uFF08\u62D6\u66F3\u5DE5\u4EF6\u5716\u6216\u6309 \u25B2 \u25BC\uFF09</small>`;let C=S(),I=p.rw/70,T=Math.max(-2,C-6),D=p.rw/62;Du(m,p.rw,p.sh,C,D,T,{box:[s.magC,s.magC+I]}),Du(f,p.rw,p.mh,C,70,s.magC,{hiLine:s.showHow?Ea(C):void 0});let b=N(),U=a(".cl-state");U.textContent=x===null?"\u26A0 \u91CF\u4E0D\u5230":b?"\u2714 \u5DF2\u593E\u7DCA\uFF08\u78B0\u5230\u5DE5\u4EF6\uFF09":s.mode==="od"?"\u5F35\u958B\u4E2D":"\u6DF1\u5EA6\u687F\u6C92\u78B0\u5230",U.className="cl-state "+(b?"ok":""),t?.setMarker(s.open&&S()>.5?s.mode==="od"?{x:s.x,r:s.jaw/2}:{x:e.endX()-s.rodLen,r:s.rod,rod:!0}:null),w()}function se(){a(".cl-move").innerHTML=s.log.length?"<b>\u91CF\u6E2C\u7D00\u9304</b>"+s.log.slice(0,4).map(x=>`<div class="${x.ok?"ok":"bad"}">${x.ok?"\u2714":"\u2718"} ${x.what}\uFF1A\u4F60\u8B80 ${x.input.toFixed(2)}${x.ok?"":`\uFF08\u6B63\u78BA ${x.truth.toFixed(2)}\uFF09`}</div>`).join(""):""}o.querySelectorAll(".cl-tabs button").forEach(x=>x.onclick=()=>B(x.dataset.m)),a(".cl-close").onclick=()=>oe(),a(".cl-clamp").onclick=()=>G(),a(".cl-zero").onclick=()=>H(),a(".cl-loose").onclick=()=>P(),a(".cl-check").onclick=()=>$(),a(".cl-ans input").addEventListener("keydown",x=>{x.key==="Enter"&&$(),x.stopPropagation()}),a(".cl-how").onclick=()=>j();function re(x){s.mode==="od"?s.x=Math.max(ht.jawW/2,Math.min(e.endX()+v,x)):s.rod=Math.max(.5,Math.min(e.dia0/2+60,x)),P()}let de=x=>{let C=l.getBoundingClientRect(),I=e.endX(),T=e.dia0/2,D=-18,b=Math.max(I+30,60),U=Math.min((p.lw-10)/(b-D),(p.lh-28)/(2*T+30)),L=x.clientX-C.left,V=x.clientY-C.top;return s.mode==="od"?D+(L-5)/U:Math.abs(p.lh/2+6-V)/U},k=!1;l.addEventListener("pointerdown",x=>{k=!0,l.setPointerCapture(x.pointerId),re(de(x))}),l.addEventListener("pointermove",x=>{k&&re(de(x))}),l.addEventListener("pointerup",()=>{k=!1});let F=null;c.addEventListener("pointerdown",x=>{F={x:x.clientX,v:S(),moved:!1},c.setPointerCapture(x.pointerId)}),c.addEventListener("pointermove",x=>{if(!F)return;let C=(x.clientX-F.x)/(p.rw/62);if(Math.abs(x.clientX-F.x)>4&&(F.moved=!0),!F.moved)return;let I=E(),T=Math.max(I??0,Math.min(ht.range,F.v+C));s.mode==="od"?s.jaw=T:s.rodLen=Math.min(T,I??T),s.result="",ee()}),c.addEventListener("pointerup",x=>{if(F&&!F.moved){let C=c.getBoundingClientRect(),I=S(),T=Math.max(-2,I-6);s.magC=T+(x.clientX-C.left)/(p.rw/62)-p.rw/70/2,ee()}F=null});let Q=null;h.addEventListener("pointerdown",x=>{Q={x:x.clientX,c:s.magC},h.setPointerCapture(x.pointerId)}),h.addEventListener("pointermove",x=>{Q&&(s.magC=Q.c-(x.clientX-Q.x)/70,ee())}),h.addEventListener("pointerup",()=>{Q=null});let le=Iu('<div class="cl-nudge"><button data-d="-5">\u25C0\u25C0</button><button data-d="-1">\u25C0</button><button data-d="1">\u25B6</button><button data-d="5">\u25B6\u25B6</button></div>');a(".cl-pos").after(le),le.querySelectorAll("button").forEach(x=>x.onclick=()=>{let C=+x.dataset.d;re(s.mode==="od"?s.x+C:s.rod+C*.5)});function pe(){return i.spindle.on?"\u91CF\u6E2C\u524D\u4E3B\u8EF8\u4E00\u5B9A\u8981\u5B8C\u5168\u505C\u6B62\uFF08\u5B89\u5168\u898F\u5B9A\uFF09":i.alarm?"\u5148\u628A\u649E\u5200\u8B66\u5831\u5FA9\u6B78":(s.open=!0,document.body.classList.add("measuring"),o.classList.add("open"),g(),s.x=Math.max(ht.jawW/2,Math.min(e.endX()-ht.jawW/2-1,e.endX()*.6)),s.rod=Math.min(e.dia0/2+8,e.dia0/2+60),B(s.mode),n("measure"),r?.(!0),null)}function oe(){s.open=!1,document.body.classList.remove("measuring"),o.classList.remove("open"),t?.setMarker(null),r?.(!1),w()}addEventListener("resize",()=>{s.open&&(g(),ee())});function w(){let x=document.body.dataset,C=E();x.calOpen=s.open,x.calMode=s.mode,x.calX=s.x.toFixed(2),x.calRod=s.rod.toFixed(2),x.calValue=S().toFixed(4),x.calContact=C===null?"":C.toFixed(4),x.calClamped=N(),x.calTruth=N()?Pu(S()).toFixed(2):"",x.calLine=Ea(S()),x.calMag=s.magC.toFixed(2),x.calResult=s.result,x.calOff=y(),x.calLog=s.log.length}return document.addEventListener("test:calset",()=>{let x=+document.body.dataset.calSet;re(x)}),w(),{open:pe,close:oe,get isOpen(){return s.open},get log(){return s.log},draw:ee}}var _c=[{id:1,title:"\u7AEF\u9762\u8ECA\u524A",focus:"\u5927\u624B\u8F2A\u3001\u4E2D\u624B\u8F2A\u7684\u57FA\u672C\u64CD\u4F5C",stock:{dia:40,stick:100,grip:40},target:[{dia:40,len:98}],feats:[{type:"len",key:"L",name:"\u4F38\u51FA\u9577\u5EA6 L",nominal:98,tol:.1},{type:"flat",key:"F",name:"\u7AEF\u9762\u8ECA\u5230\u4E2D\u5FC3"}],steps:["\u4E3B\u8EF8\u6B63\u8F49\uFF08\u25B6 \u6B63\u8F49\uFF09","\u4E2D\u624B\u8F2A\u9000\u5230\u5DE5\u4EF6\u5916\u5F91\u4EE5\u4E0A\uFF0C\u5927\u624B\u8F2A\u8B93\u5200\u5C16\u8F15\u78B0\u7AEF\u9762\uFF0C\u5927\u624B\u8F2A\u523B\u5EA6\u6B78\u96F6\u3001\u6578\u503C\u6B78\u96F6","\u4E2D\u624B\u8F2A\u9000\u5200\u96E2\u958B\u5DE5\u4EF6\uFF0C\u5927\u624B\u8F2A\u5F80\u593E\u982D\u9032 20 \u683C\uFF082.0 mm\uFF09","\u4E2D\u624B\u8F2A\u4E00\u683C\u4E00\u683C\u5F80\u4E2D\u5FC3\u9032\u5200\uFF0C\u8ECA\u904E\u4E2D\u5FC3\uFF08\xD8 \u8B8A\u6210 0 \u4EE5\u4E0B\uFF09\u624D\u7B97\u8ECA\u5B8C","\u505C\u8ECA\uFF0C\u7528\u5361\u5C3A\u6DF1\u5EA6\u687F\u91CF\u4F38\u51FA\u9577\u5EA6\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]},{id:2,title:"\u55AE\u4E00\u5916\u5F91",focus:"\u4E2D\u624B\u8F2A\u7684\u76F4\u5F91\u523B\u5EA6\u3001\u80CC\u9699",stock:{dia:40,stick:100,grip:40},target:[{dia:36,len:60},{dia:40,len:100}],feats:[{type:"dia",key:"D",name:"\u5916\u5F91 \xD8D",nominal:36,tol:.05,from:5,to:55},{type:"step",key:"L",name:"\u9577\u5EA6 L",nominal:60,tol:.1,small:36,big:40}],steps:["\u4E3B\u8EF8\u6B63\u8F49\uFF1B\u5200\u5C16\u8F15\u78B0\u5916\u5F91\uFF08\xD840\uFF09\uFF0C\u4E2D\u624B\u8F2A\u523B\u5EA6\u6B78\u96F6\u3001\u6578\u503C\u6B78\u96F6\uFF0C\u5927\u624B\u8F2A\u9000\u5230\u7AEF\u9762\u5916","\u5200\u5C16\u8F15\u78B0\u7AEF\u9762\uFF0C\u5927\u624B\u8F2A\u523B\u5EA6\u6B78\u96F6\u3001\u6578\u503C\u6B78\u96F6\uFF08\u9577\u5EA6\u5F9E\u9019\u88E1\u7B97\uFF09","\u4E2D\u624B\u8F2A\u9032 50 \u683C\uFF08\xD82.00\uFF09\uFF0C\u5927\u624B\u8F2A\u8ECA\u5230 600 \u683C\uFF0860 mm\uFF09\u505C\uFF0C\u9000\u51FA\u4F86","\u518D\u9032 50 \u683C\u8ECA\u7B2C\u4E8C\u5200\uFF0C\u5230 \xD836.00\u3002\u6CE8\u610F\uFF1A\u4E2D\u624B\u8F2A\u63DB\u65B9\u5411\u8981\u5148\u8F49\u904E\u80CC\u9699","\u505C\u8ECA\uFF0C\u7528\u5361\u5C3A\u91CF\u5916\u5F91\u548C\u9577\u5EA6\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]},{id:3,title:"\u968E\u68AF\u8EF8",focus:"\u5927\u624B\u8F2A\u63A7\u5236\u9577\u5EA6",stock:{dia:40,stick:100,grip:40},target:[{dia:30,len:30},{dia:36,len:60},{dia:40,len:100}],feats:[{type:"dia",key:"D1",name:"\u5916\u5F91 \xD8D1",nominal:30,tol:.05,from:3,to:27},{type:"step",key:"L1",name:"\u9577\u5EA6 L1",nominal:30,tol:.1,small:30,big:36},{type:"dia",key:"D2",name:"\u5916\u5F91 \xD8D2",nominal:36,tol:.05,from:33,to:57},{type:"step",key:"L2",name:"\u9577\u5EA6 L2",nominal:60,tol:.1,small:36,big:40}],steps:["\u5148\u8ECA\u5927\u7684\uFF1A\xD836 \u9577 60\uFF08\u540C\u7B49\u7D1A 2\uFF09","\u518D\u8ECA\u5C0F\u7684\uFF1A\xD830 \u9577 30\u3002\u6BCF\u5200\u5403 \xD82.00\uFF0850 \u683C\uFF09\u4EE5\u5167","\u9577\u5EA6\u7528\u5927\u624B\u8F2A\u523B\u5EA6\u63A7\u5236\uFF1A\u78B0\u7AEF\u9762\u6B78\u96F6\u5F8C\uFF0C30 mm = 300 \u683C","\u505C\u8ECA\uFF0C\u91CF \xD8D1\u3001L1\u3001\xD8D2\u3001L2\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]},{id:4,title:"\u9310\u5EA6",focus:"\u8907\u5F0F\u5200\u5EA7\u7684\u89D2\u5EA6\u548C\u5C0F\u624B\u8F2A",stock:{dia:40,stick:100,grip:40},target:[{taper:[33,40],len:40},{dia:40,len:100}],feats:[{type:"diaAt",key:"d",name:"\u5C0F\u5F91 \xD8d\uFF08\u7AEF\u9762\uFF09",nominal:33,tol:.1,at:0},{type:"taperLen",key:"L",name:"\u9310\u9577 L",nominal:40,tol:.3,big:40},{type:"angle",key:"A",name:"\u9310\u5EA6\u534A\u89D2 \u03B1",nominal:5,tol:.25,from:5,to:30,unit:"\xB0"}],steps:["\u5C0F\u5200\u5EA7\u89D2\u5EA6\u8A2D \u22125\xB0\uFF08\u524D\u9032\u6642\u5200\u5C16\u5F80\u5916\u8D70 \u2192 \u8D8A\u9760\u593E\u982D\u8D8A\u7C97\uFF09","\u4E3B\u8EF8\u6B63\u8F49\uFF1B\u5927\u624B\u8F2A\u3001\u4E2D\u624B\u8F2A\u628A\u5200\u5C16\u653E\u5230\u7AEF\u9762\u3001\xD833 \u7684\u4F4D\u7F6E\uFF08\u5C0F\u5F91\uFF09","\u53EA\u8F49\u5C0F\u624B\u8F2A\u5F80\u524D\uFF08+\uFF09\u9032\u7D66\uFF0C\u5200\u5C16\u6703\u6CBF 5\xB0 \u659C\u7DDA\u5F80\u593E\u982D\u3001\u5F80\u5916\u8D70","\u5403\u5200\u592A\u6DF1\u6703\u65B7\u5200\uFF1A\u53EF\u4EE5\u5148\u5728 \xD835 \u8ECA\u4E00\u5200\uFF0C\u518D\u56DE\u5230 \xD833 \u8ECA\u7B2C\u4E8C\u5200","\u505C\u8ECA\uFF0C\u91CF\u5C0F\u5F91\u3001\u9310\u9577\uFF0C\u518D\u4EA4\u4EF6\u8A55\u5206"]}],Aa=(i,e)=>i.radiusAt(e);function Nu(i,e){let t=i.endX();for(let n=i.idx(t);n>i.idx(0);n--)if(i.r[n]>=e-1e-9)return n===i.idx(t)?null:i.x(n);return 0}function pf(i,e){let t=i.endX();switch(e.type){case"len":{let n=t;return{actual:n,err:n-e.nominal,ok:Math.abs(n-e.nominal)<=e.tol+1e-9}}case"flat":{let n=Aa(i,t),r=i.maxDia(t-3,t)/2,s=n>=r*.95,o=0;if(!s)for(let a=i.idx(t);a>0&&i.r[a]<r*.95;a--)o=t-i.x(a-1);return{actual:s?"\u5E73\u6574":`\u4E2D\u5FC3\u51F8\u9EDE \xD8${(2*n).toFixed(2)}\u3001\u9577 ${o.toFixed(2)}`,ok:s,text:s?"\u6709\u8ECA\u5230\u4E2D\u5FC3":"\u6C92\u6709\u8ECA\u904E\u4E2D\u5FC3"}}case"dia":{let n=t-e.to,r=t-e.from,s=1/0,o=-1/0;for(let l=Math.max(0,i.idx(n));l<=Math.min(i.n-1,i.idx(r));l++)s=Math.min(s,2*i.r[l]),o=Math.max(o,2*i.r[l]);if(!isFinite(s))return{actual:null,ok:!1,text:"\u91CF\u4E0D\u5230\uFF08\u5DE5\u4EF6\u592A\u77ED\uFF09"};let a=Math.abs(o-e.nominal)>Math.abs(s-e.nominal)?o:s;return{actual:a,min:s,max:o,err:a-e.nominal,ok:Math.abs(o-e.nominal)<=e.tol+1e-9&&Math.abs(s-e.nominal)<=e.tol+1e-9}}case"diaAt":{let n=2*Aa(i,t-e.at);return{actual:n,err:n-e.nominal,ok:Math.abs(n-e.nominal)<=e.tol+1e-9}}case"step":{let n=(e.small+e.big)/4,r=Nu(i,n);if(r===null)return{actual:null,ok:!1,text:"\u627E\u4E0D\u5230\u80A9\u90E8\uFF08\u7AEF\u9762\u5C31\u662F\u5927\u5F91\uFF09"};let s=t-r;return{actual:s,err:s-e.nominal,ok:Math.abs(s-e.nominal)<=e.tol+1e-9}}case"taperLen":{let n=Nu(i,e.big/2-.002);if(n===null)return{actual:null,ok:!1,text:"\u7AEF\u9762\u5C31\u662F\u5927\u5F91\uFF0C\u6C92\u6709\u9310\u5EA6"};let r=t-n;return{actual:r,err:r-e.nominal,ok:Math.abs(r-e.nominal)<=e.tol+1e-9}}case"angle":{let n=2*Aa(i,t-e.from),r=2*Aa(i,t-e.to),s=Math.atan((r-n)/2/(e.to-e.from))*180/Math.PI;return{actual:s,err:s-e.nominal,ok:Math.abs(s-e.nominal)<=e.tol+1e-9}}}return{actual:null,ok:!1}}function Ou(i,e){let t=e.feats.map(n=>({...n,...pf(i,n)}));return{items:t,pass:t.every(n=>n.ok)}}function Fu(i){return i.actual===null||i.actual===void 0?"\u2014":typeof i.actual=="string"?i.actual:i.unit==="\xB0"?i.actual.toFixed(2)+"\xB0":i.actual.toFixed(2)}function Ti(i){if(i.type==="flat")return"\u8ECA\u5230\u4E2D\u5FC3";let e=i.unit||"";return`${i.type==="dia"||i.type==="diaAt"?"\xD8":""}${i.nominal.toFixed(i.unit?1:2)}${e} \xB1${i.tol}${e}`}var Bu=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild},zu="lathe.practice",ku=()=>{try{return JSON.parse(localStorage.getItem(zu)||"{}")}catch{return{}}},mf=i=>{try{localStorage.setItem(zu,JSON.stringify(i))}catch{}};function ff(i,e=560,t=230){let n=[],r=0;for(let P of i.target){let[G,z]=P.taper?P.taper:[P.dia,P.dia];n.push({x0:r,x1:P.len,d0:G,d1:z}),r=P.len}let s=r,o=Math.max(...n.map(P=>Math.max(P.d0,P.d1))),a=Math.max(1,i.feats.filter(P=>P.type==="step"||P.type==="taperLen"||P.type==="len").length),l=i.feats.filter(P=>P.type==="dia"||P.type==="diaAt"||P.type==="angle").length,c=i.feats.some(P=>P.type==="flat"),h=34+26*a+(c?18:0),d=22+16*l,u=Math.min((e-120)/s,(t-h-d)/o),m=e-40,f=t-d-o*u/2,M=P=>m-P*u,p=P=>f-P*u,g="",_=Math.min(10*u,12);g+=`<rect x="${M(s)-26}" y="${p(o/2)-_}" width="26" height="${o*u+2*_}" fill="#5f6872" opacity=".55"/>`,g+=`<text x="${M(s)-13}" y="${p(o/2)-_-4}" class="t s" text-anchor="middle">\u593E\u722A</text>`;let v=`M${M(s)},${p(0)} `,y=[];for(let P=n.length-1;P>=0;P--){let G=n[P];y.push([G.x1,G.d1/2],[G.x0,G.d0/2])}for(let[P,G]of y)v+=`L${M(P)},${p(G)} `;v+=`L${M(0)},${p(0)} `;for(let P=y.length-1;P>=0;P--)v+=`L${M(y[P][0])},${p(-y[P][1])} `;v+="Z",g+=`<path d="${v}" fill="#dfe6ee" stroke="#e6edf3" stroke-width="1.5"/>`;for(let P of n)P.x1<s&&(g+=`<line x1="${M(P.x1)}" y1="${p(P.d1/2)}" x2="${M(P.x1)}" y2="${p(-P.d1/2)}" stroke="#9aa6b2"/>`);g+=`<line x1="${M(s)-30}" y1="${f}" x2="${m+20}" y2="${f}" stroke="#ffd166" stroke-dasharray="10 3 2 3" stroke-width=".8"/>`;let E=(P,G,z,$,j="")=>{let J=Math.min(P,G),ee=Math.max(P,G);return`<line x1="${J}" y1="${z}" x2="${ee}" y2="${z}" class="dim"/><path d="M${J},${z} l7,-3 v6 Z M${ee},${z} l-7,-3 v6 Z" class="arw"/><text x="${(J+ee)/2}" y="${z-5}" class="t ${j}" text-anchor="middle">${$}</text>`},S=0,N=()=>p(-o/2)+17+16*S++,B=(P,G,z,$)=>{let j=`<line x1="${P}" y1="${G}" x2="${P}" y2="${z}" class="dim"/><path d="M${P},${G} l-3,7 h6 Z M${P},${z} l-3,-7 h6 Z" class="arw"/>`;if($){let J=N();j+=`<line x1="${P}" y1="${z}" x2="${P}" y2="${J-11}" class="ext"/><text x="${P}" y="${J}" class="t" text-anchor="middle">${$}</text>`}return j},H=0;for(let P of i.feats)if(P.type==="len"){let G=p(o/2)-26;g+=`<line x1="${M(s)}" y1="${p(o/2)-4}" x2="${M(s)}" y2="${G-6}" class="ext"/><line x1="${m}" y1="${p(o/2)-4}" x2="${m}" y2="${G-6}" class="ext"/>`,g+=E(M(s),m,G,`${P.key} = ${Ti(P)}`)}else if(P.type==="step"||P.type==="taperLen"){let G=p(o/2)-22-H*26;H++,g+=`<line x1="${M(P.nominal)}" y1="${p(o/2)-2}" x2="${M(P.nominal)}" y2="${G-6}" class="ext"/><line x1="${m}" y1="${p(0)-2}" x2="${m}" y2="${G-6}" class="ext"/>`,g+=E(M(P.nominal),m,G,`${P.key} = ${Ti(P)}`)}else if(P.type==="dia"){let G=M((P.from+P.to)/2);g+=B(G,p(P.nominal/2),p(-P.nominal/2),`${P.key} ${Ti(P)}`)}else P.type==="diaAt"?(g+=B(m+12,p(P.nominal/2),p(-P.nominal/2),""),g+=`<text x="${m+16}" y="${N()}" class="t" text-anchor="end">${P.key} = ${Ti(P)}\uFF08\u7AEF\u9762\u8655\uFF09</text>`):P.type==="angle"?g+=`<text x="${m+16}" y="${N()}" class="t a" text-anchor="end">${P.key} = ${Ti(P)}\uFF08\u5C0F\u5200\u5EA7 \u2212${P.nominal}\xB0\uFF09</text>`:P.type==="flat"&&(g+=`<text x="${m+4}" y="${p(o/2)-50}" class="t a" text-anchor="end">\u7AEF\u9762\u8ECA\u5230\u4E2D\u5FC3\uFF08\u4E0D\u7559\u51F8\u9EDE\uFF09</text>`);return`<svg viewBox="0 0 ${e} ${t}" class="drawing" xmlns="http://www.w3.org/2000/svg">${g}</svg>`}function Hu({machine:i,work:e,panelUI:t,caliper:n,learn:r,setView:s,getCrashes:o}){let a={view:"off",level:null,t0:0,crash0:0,log0:0,result:null},l=Bu('<div id="practice" class="modal"><div class="panel box"></div></div>');document.body.appendChild(l);let c=l.querySelector(".box"),h=Bu(`
    <div id="prbar" class="panel">
      <span class="pr-title"></span>
      <span class="pr-stat"></span>
      <button class="pr-draw">\u{1F4C4} \u5716\u9762</button>
      <button class="pr-submit">\u2705 \u4EA4\u4EF6\u8A55\u5206</button>
      <button class="pr-quit">\u2716 \u7D50\u675F</button>
    </div>`);document.body.appendChild(h),h.querySelector(".pr-draw").onclick=()=>d("brief"),h.querySelector(".pr-submit").onclick=()=>p(),h.querySelector(".pr-quit").onclick=()=>{a.level=null,h.classList.remove("open"),document.body.classList.remove("practicing"),_()};function d(v){if(a.view=v,l.classList.toggle("open",v!=="off"&&v!=="run"),v==="gate"&&(c.innerHTML=`
        <h3>\u{1F3AF} \u7DF4\u7FD2\u6A21\u5F0F</h3>
        <p class="pr-p">\u8981\u5148\u901A\u904E\u300C\u627E\u96F6\u4EF6\u5C0F\u6E2C\u9A57\u300D\uFF0C\u8A8D\u5F97\u8ECA\u5E8A\u7684\u96F6\u4EF6\uFF0C\u624D\u80FD\u9032\u5165\u7DF4\u7FD2\u6A21\u5F0F\u3002</p>
        <div class="btns"><button class="ok go">\u53BB\u505A\u5C0F\u6E2C\u9A57</button><button class="cancel">\u53D6\u6D88</button></div>`,c.querySelector(".go").onclick=()=>{d("off"),n.isOpen&&n.close(),r.startQuiz()},c.querySelector(".cancel").onclick=()=>d("off")),v==="list"){let y=ku();c.innerHTML=`
        <h3>\u{1F3AF} \u7DF4\u7FD2\u6A21\u5F0F\uFF1A\u9078\u984C\u76EE</h3>
        <div class="pr-list">${_c.map(E=>{let S=y[E.id],N=S?S.pass?'<span class="pr-badge ok">\u2714 \u5408\u683C</span>':`<span class="pr-badge bad">\u7DF4\u7FD2\u904E ${S.tries} \u6B21</span>`:"";return`<button class="pr-card" data-id="${E.id}"><span class="lv">\u7B49\u7D1A ${E.id}</span><b>${E.title}</b>${N}<small>${E.focus}</small></button>`}).join("")}</div>
        <div class="btns"><button class="cancel">\u95DC\u9589</button></div>`,c.querySelectorAll(".pr-card").forEach(E=>E.onclick=()=>{a.level=_c.find(S=>S.id===+E.dataset.id),d("brief")}),c.querySelector(".cancel").onclick=()=>d(a.level&&document.body.classList.contains("practicing")?"run":"off")}if(v==="brief"){let y=a.level,E=document.body.classList.contains("practicing");c.innerHTML=`
        <h3>\u7B49\u7D1A ${y.id}\uFF1A${y.title} <small>\u7DF4\u7FD2\u91CD\u9EDE\uFF1A${y.focus}</small></h3>
        ${ff(y)}
        <div class="pr-stock">\u6750\u6599\uFF1A\xD8${y.stock.dia} \u5713\u68D2\uFF0C\u4F38\u51FA\u593E\u722A ${y.stock.stick} mm\uFF5C\u55AE\u4F4D mm</div>
        <ol class="pr-steps">${y.steps.map(S=>`<li>${S}</li>`).join("")}</ol>
        <div class="btns">${E?'<button class="ok back">\u56DE\u53BB\u8ECA\u524A</button>':'<button class="ok start">\u958B\u59CB\u7DF4\u7FD2\uFF08\u63DB\u65B0\u6599\uFF09</button><button class="cancel">\u63DB\u4E00\u984C</button>'}</div>`,c.querySelector(".start")?.addEventListener("click",m),c.querySelector(".cancel")?.addEventListener("click",()=>d("list")),c.querySelector(".back")?.addEventListener("click",()=>d("run"))}v==="result"&&g(),_()}function u(){if(!gc()){d("gate");return}if(document.body.classList.contains("practicing")&&a.level){d("brief");return}d("list")}function m(){let v=a.level;n.isOpen&&n.close(),r.mode!=="off"&&r.setMode("off"),i.home();let y=t.changeWork(v.stock.dia,v.stock.stick,v.stock.grip);if(y){t.msg(y,"bad");return}a.t0=performance.now(),a.crash0=o(),a.log0=n.log.length,document.body.classList.add("practicing"),h.classList.add("open"),h.querySelector(".pr-title").textContent=`\u{1F3AF} \u7B49\u7D1A ${v.id}\uFF1A${v.title}`,s("all"),d("run"),M()}function f(){let v=o()-a.crash0,y=n.log.slice(0,n.log.length-a.log0);return{crashes:v,meas:y.length,measOk:y.filter(E=>E.ok).length,sec:Math.round((performance.now()-a.t0)/1e3)}}function M(){if(!document.body.classList.contains("practicing"))return;let v=f();h.querySelector(".pr-stat").innerHTML=`\u649E\u5200 <b class="${v.crashes?"red":""}">${v.crashes}</b>\uFF5C\u91CF\u6E2C <b>${v.meas}</b>\uFF5C${Math.floor(v.sec/60)}:${String(v.sec%60).padStart(2,"0")}`,clearTimeout(M.t),M.t=setTimeout(M,500)}function p(){if(i.spindle.on){t.msg("\u4EA4\u4EF6\u524D\u5148\u505C\u8ECA\uFF08\u25A0 \u505C\u6B62\uFF09","bad");return}n.isOpen&&n.close();let v=a.level,y=Ou(e,v),E=f();M(),a.result={...y,...E};let S=ku(),N=S[v.id]||{tries:0,pass:!1};N.tries++,N.pass=N.pass||y.pass;let B=new Date;N.last=`${B.getFullYear()}-${String(B.getMonth()+1).padStart(2,"0")}-${String(B.getDate()).padStart(2,"0")}`,S[v.id]=N,mf(S),d("result")}function g(){let v=a.level,y=a.result;c.innerHTML=`
      <h3>\u{1F4CB} \u8A55\u5206\u7D50\u679C\uFF1A\u7B49\u7D1A ${v.id} ${v.title}</h3>
      <div class="pr-verdict ${y.pass?"ok":"bad"}">${y.pass?"\u{1F389} \u5408\u683C":"\u2718 \u4E0D\u5408\u683C"}</div>
      <table class="pr-table">
        <tr><th>\u9805\u76EE</th><th>\u5716\u9762\u5C3A\u5BF8</th><th>\u5BE6\u969B</th><th>\u8AA4\u5DEE</th><th>\u5224\u5B9A</th></tr>
        ${y.items.map(E=>`<tr class="${E.ok?"ok":"bad"}">
          <td>${E.name}</td><td>${Ti(E)}</td><td>${Fu(E)}${E.min!==void 0&&Math.abs(E.max-E.min)>.005?`<small>\uFF08${E.min.toFixed(2)}\uFF5E${E.max.toFixed(2)}\uFF09</small>`:""}</td>
          <td>${typeof E.err=="number"?(E.err>=0?"+":"")+E.err.toFixed((E.unit,2))+(E.unit||""):E.text||""}</td>
          <td>${E.ok?"\u2714":"\u2718"}</td></tr>`).join("")}
      </table>
      <div class="pr-meta">
        \u649E\u5200 <b class="${y.crashes?"red":""}">${y.crashes}</b> \u6B21${y.crashes?"\uFF08\u5BE6\u969B\u4E0A\u6703\u640D\u58DE\u5200\u5177\uFF0C\u8981\u7279\u5225\u5C0F\u5FC3\uFF09":""}\uFF5C
        \u5361\u5C3A\u91CF\u6E2C <b>${y.meas}</b> \u6B21\uFF08\u8B80\u5C0D ${y.measOk} \u6B21\uFF09\uFF5C\u7528\u6642 ${Math.floor(y.sec/60)} \u5206 ${y.sec%60} \u79D2
      </div>
      ${y.meas===0?'<div class="pr-tip">\u{1F4A1} \u4EA4\u4EF6\u524D\u5148\u7528 \u{1F4CF} \u5361\u5C3A\u91CF\u904E\uFF0C\u78BA\u8A8D\u5C3A\u5BF8\u518D\u4EA4\uFF0C\u9019\u662F\u597D\u7FD2\u6163\u3002</div>':""}
      <div class="btns"><button class="ok again">\u540C\u4E00\u984C\u518D\u7DF4\u4E00\u6B21</button><button class="cont">\u7E7C\u7E8C\u8ECA\u9019\u4E00\u4EF6</button><button class="cancel">\u56DE\u984C\u76EE\u5217\u8868</button></div>`,c.querySelector(".again").onclick=()=>m(),c.querySelector(".cont").onclick=()=>d("run"),c.querySelector(".cancel").onclick=()=>{a.level=null,h.classList.remove("open"),document.body.classList.remove("practicing"),d("list")}}function _(){let v=document.body.dataset;v.prView=a.view,v.prLevel=a.level?.id||"",v.prPass=a.result?a.result.pass:"",v.prItems=a.result?JSON.stringify(a.result.items.map(y=>({k:y.key,a:typeof y.actual=="number"?+y.actual.toFixed(3):y.actual,ok:y.ok}))):"",v.prCrashes=a.result?a.result.crashes:"",v.prMeas=a.result?a.result.meas:""}return _(),{open:u,show:d,get running(){return document.body.classList.contains("practicing")}}}var Xe=i=>document.getElementById(i),zn={ready:!1,gl:!1,info:null,frames:0},Vu=new URLSearchParams(location.search).get("mobile"),At=Vu!==null?Vu==="1":/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&Math.min(innerWidth,innerHeight)<820;At&&document.body.classList.add("mobile");Xe("dev").textContent=At?"\u624B\u6A5F\uFF0F\u5E73\u677F":navigator.maxTouchPoints>1?"\u5E73\u677F\uFF08\u96FB\u8166\u7248\u9762\uFF09":"\u96FB\u8166";var $e=new ga,kt=new va(40,100,40),Xu=new ba,cr={last:-1,count:0,vol:0};$e.guard=fu(kt,{onCut:(i,e)=>{cr.last=performance.now(),cr.count++,cr.vol+=i,St?.emitChips(e,i)}});window.__lathe={machine:$e,work:kt,status:zn};var gf=Xe("view"),_n,St,Ut,kn,An;try{_n=new Vs({antialias:!0}),zn.gl=!0,Xe("gl").textContent="WebGL \u6B63\u5E38"}catch{Xe("gl").textContent="\u4E0D\u652F\u63F4 WebGL"}var ni={carriage:0,cross:0,compound:0},ju={all:()=>At&&innerHeight>innerWidth?{pos:[330,900,3300],target:[230,-320,0]}:{pos:[420,650,2150],target:[230,-280,0]},measure:()=>{let i=kt.endX();return At?{pos:[i*.5,160,520],target:[i*.5,-60,0]}:{pos:[i*.45,120,360],target:[i*.45,-55,0]}},learn:()=>At&&innerWidth>innerHeight?{pos:[-330,700,2800],target:[-330,-560,0]}:At?{pos:[250,750,3800],target:[250,-1250,0]}:{pos:[-60,640,2500],target:[-60,-360,0]},tool:()=>{let i=$e.tip();return{pos:[i.x-75,120,i.r+165],target:[i.x+8,-4,i.r*.55]}},top:()=>{let i=$e.tip(),e=-140,t=Math.max(i.x+160,kt.endX()+80),n=innerHeight>innerWidth,r=Math.max(900,(t-e)*(n?4.2:2.1)),s=(e+t)/2,o=Math.max(40,i.r*.5);return{pos:[s,r,o+.5],target:[s,0,o]}}},xn=null;function Xr(i){let e=ju[i]();Ut&&(xn={t:0,p0:Ut.position.clone(),t0:kn.target.clone(),p1:new R(...e.pos),t1:new R(...e.target)},document.querySelectorAll("[data-view]").forEach(t=>t.classList.toggle("on",t.dataset.view===i)))}if(_n){_n.setPixelRatio(Math.min(devicePixelRatio,2)),_n.setSize(innerWidth,innerHeight),gf.appendChild(_n.domElement);let i=new Ws;i.background=new De(2765890),i.fog=new Gs(2765890,3500,7e3),Ut=new Bt(At?50:38,innerWidth/innerHeight,5,9e3),kn=new ma(Ut,_n.domElement),kn.enableDamping=!0,kn.maxDistance=4e3,kn.minDistance=150;let e=ju.all();Ut.position.set(...e.pos),kn.target.set(...e.target),i.add(new ra(16777215,4213334,1.4));let t=new Hr(16777215,1.6);t.position.set(500,1200,900),i.add(t);let n=new Hr(12571903,.5);n.position.set(-800,300,-600),i.add(n),St=gu(i),St.syncWork(kt),St.update($e),An=Ru({lathe:St,camera:Ut,controls:kn,canvas:_n.domElement,setView:Xr});let r=_n.domElement,s={wheelCarriage:"carriage",wheelCross:"cross",wheelCompound:"compound"},o=null;r.addEventListener("pointerdown",h=>{o={x:h.clientX,y:h.clientY}}),r.addEventListener("pointerup",h=>{if(!o||Math.hypot(h.clientX-o.x,h.clientY-o.y)>6){o=null;return}if(o=null,An.mode!=="off"||document.body.classList.contains("measuring"))return;let d=r.getBoundingClientRect(),u=s[St.pick({x:(h.clientX-d.left)/d.width*2-1,y:-(h.clientY-d.top)/d.height*2+1},Ut)];u&&(ni[u]=1,At?(Pa(u,!0),document.body.classList.remove("wpmin")):gt[u].open())});let a=new sa,l=0,c=0;_n.setAnimationLoop(()=>{let h=a.getDelta();St.spin($e,h),St.syncWork(kt),St.stepChips(h),Xu.frame($e.rpm,performance.now()-cr.last<150,h);for(let d in ni)ni[d]=Math.max(0,ni[d]-h*1.6),St.wheels[d].rimMat.emissiveIntensity=ni[d]*.9;if(xn){xn.t=Math.min(1,xn.t+h*1.8);let d=1-Math.pow(1-xn.t,3);Ut.position.lerpVectors(xn.p0,xn.p1,d),kn.target.lerpVectors(xn.t0,xn.t1,d),xn.t>=1&&(xn=null)}kn.update(),An.frame(),_n.render(i,Ut),zn.frames++,l+=h,c++,l>=1&&(Xe("fps").textContent=Math.round(c/l),l=0,c=0)}),addEventListener("resize",()=>{Ut.aspect=innerWidth/innerHeight,Ut.updateProjectionMatrix(),_n.setSize(innerWidth,innerHeight),yc=""})}var gt={},Mc=i=>{ni[i]=1,Pa(i,!1)},qu=Xe("wheelbar"),vf=(i,e)=>{qu.querySelector(`[data-wheel="${i}"]`)?.classList.toggle("on",e),La()},bc={float:!At,onToggle:vf};gt.carriage=new or($e,"carriage",At?Xe("dock-left"):document.body,Mc,bc);gt.compound=new or($e,"compound",At?Xe("dock-left"):document.body,Mc,bc);gt.cross=new or($e,"cross",At?Xe("dock-right"):document.body,Mc,bc);var _f=i=>`<svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="16" fill="none" stroke="${i}" stroke-width="4"/>`+[0,120,240].map(e=>`<line x1="20" y1="20" x2="${20+14*Math.cos(e*Math.PI/180-Math.PI/2)}" y2="${20+14*Math.sin(e*Math.PI/180-Math.PI/2)}" stroke="#a9b4c0" stroke-width="3"/>`).join("")+`<circle cx="20" cy="20" r="4.5" fill="#a9b4c0"/><circle cx="20" cy="6" r="3.2" fill="#111" stroke="${i}" stroke-width="1.5"/></svg>`;for(let i of["carriage","cross","compound"]){let e=it[i],t=document.createElement("button");t.dataset.wheel=i,t.style.setProperty("--c",e.color),t.title=`${e.name}\uFF08${e.part}\uFF09\uFF1A\u9EDE\u4E00\u4E0B\u6253\u958B\uFF0F\u95DC\u9589\u624B\u8F2A\u8996\u7A97`,t.innerHTML=_f(e.color)+`<span>${e.name}</span>`,t.addEventListener("click",()=>gt[i].toggle()),qu.appendChild(t)}function Yu(){if(At)return;let i=gt.carriage.el.offsetWidth||360,e=mc();gt.carriage.open({x:84,y:e}),gt.compound.open({x:84+i+10,y:e}),gt.cross.open({x:innerWidth-i-10,y:e})}window.__lathe.openWheels=Yu;document.addEventListener("test:openwheels",Yu);var Ra=Cu({machine:$e,work:kt,sound:Xu,lathe:St}),hr=Uu({machine:$e,work:kt,lathe:St,setView:Xr}),xf=Hu({machine:$e,work:kt,panelUI:Ra,caliper:hr,learn:An||{mode:"off",setMode(){},startQuiz(){}},setView:Xr,getCrashes:()=>Ra.crashes});Xe("btn-practice").addEventListener("click",()=>xf.open());Xe("btn-cal").addEventListener("click",()=>{if(hr.isOpen){hr.close(),Xr("all");return}An&&An.mode!=="off"&&An.setMode("off");let i=hr.open();i&&Ra.msg(i,"bad")});$e.on(()=>{St?.update($e);for(let i in gt)gt[i].draw();La()});var Gu="cross";function Pa(i,e=!0){if(!(!document.body.classList.contains("mobile")||!e)){i===Gu&&e==="tap"?document.body.classList.toggle("wpmin"):e==="tap"&&document.body.classList.remove("wpmin"),Gu=i;for(let t in gt)gt[t].el.classList.toggle("show",t===i);document.querySelectorAll("#tabs button").forEach(t=>t.classList.toggle("on",t.dataset.key===i)),yf()}}document.querySelectorAll("#tabs button").forEach(i=>{i.style.setProperty("--c",it[i.dataset.key].color),i.addEventListener("click",()=>Pa(i.dataset.key,"tap"))});Pa("cross");if(At){Xe("topbar").querySelector(".title").firstChild.textContent="\u8ECA\u5E8A\u6A21\u64EC\u5668 ",Xe("btn-learn").textContent="\u{1F50D} \u8A8D\u8B58";let i=Xe("more");for(let e of["#viewsel","#btn-backlash","#btn-set","#btn-help","#btn-conn","#conn"]){let t=document.querySelector(e);t&&i.appendChild(t)}Xe("btn-more").addEventListener("click",e=>{e.stopPropagation(),i.classList.toggle("open"),Xe("btn-more").classList.toggle("on",i.classList.contains("open"))}),i.addEventListener("click",e=>{e.target.closest("button")&&(i.classList.remove("open"),Xe("btn-more").classList.remove("on"))}),addEventListener("pointerdown",e=>{i.classList.contains("open")&&!e.target.closest("#more, #btn-more")&&(i.classList.remove("open"),Xe("btn-more").classList.remove("on"))})}function Ca(){let i=At&&innerWidth>innerHeight,e=document.body.classList.contains("land");document.body.classList.toggle("land",i);let t=`${i}:${innerHeight<=600}`;if(e!==i||t!==Ca.sz)for(let n in gt)gt[n].resize(),gt[n].draw();Ca.sz=t,Sc()}var xc=i=>i&&getComputedStyle(i).display!=="none"&&i.getBoundingClientRect().height>0,yc="";function Sc(){let i=innerWidth,e=innerHeight,t=0,n=e,r=0,s=i,o=document.body.classList.contains("learning")||document.body.classList.contains("measuring");if(At&&!o){let d=document.body.classList.contains("land"),u=Xe("topbar").getBoundingClientRect().bottom,m=xc(Xe("spindle"))?Xe("spindle").getBoundingClientRect():null,f=xc(Xe("prbar"))?Xe("prbar").getBoundingClientRect():null,M=[...document.querySelectorAll(".wheelpanel.show")].map(p=>p.getBoundingClientRect());xc(Xe("tabs"))&&M.push(Xe("tabs").getBoundingClientRect()),document.body.style.setProperty("--spb",Math.round(m?m.bottom+4:u+4)+"px"),d?(t=Math.max(u,m?m.bottom:0,f?f.bottom:0),M.length&&(s=Math.min(...M.map(p=>p.left))-4)):(t=Math.max(u,m?m.bottom:0,f?f.bottom:0),M.length&&(n=Math.min(...M.map(p=>p.top))))}let a=Math.round(i/2-(r+s)/2),l=Math.round(e/2-(t+n)/2),c=!At||o?1:document.body.classList.contains("land")?Math.min(1,1.3*Math.min((s-r)/i,(n-t)/e)):.85,h=`${i}x${e}:${a},${l}:${c.toFixed(3)}`;h===yc||!Ut||(yc=h,Ut.zoom=c,a||l?Ut.setViewOffset(i,e,a,l,i,e):Ut.clearViewOffset(),Ut.updateProjectionMatrix(),document.body.dataset.viewOff=`${a},${l}`,document.body.dataset.freeArea=`${Math.round(r)},${Math.round(t)},${Math.round(s)},${Math.round(n)}`)}var Wu=0;function yf(){clearTimeout(Wu),Wu=setTimeout(Sc,30)}addEventListener("resize",Ca);setInterval(Sc,400);Ca();addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||document.body.classList.contains("measuring"))return;let e=i.shiftKey?10:1,n={ArrowLeft:["carriage",e],ArrowRight:["carriage",-e],ArrowUp:["cross",e],ArrowDown:["cross",-e],KeyZ:["compound",e],KeyX:["compound",-e]}[i.code];n&&(i.preventDefault(),gt[n[0]].turn(n[1]))});document.querySelectorAll("[data-view]").forEach(i=>i.addEventListener("click",()=>Xr(i.dataset.view)));document.querySelector('[data-view="all"]').classList.add("on");Xe("btn-conn").addEventListener("click",()=>Xe("info").classList.toggle("open"));Xe("btn-help").addEventListener("click",()=>Xe("help").classList.toggle("open"));Xe("btn-learn").addEventListener("click",()=>{An&&(hr.isOpen&&hr.close(),An.setMode(An.mode==="off"?"learn":"off"))});Xe("help").addEventListener("click",()=>Xe("help").classList.remove("open"));function La(){let i=document.body.dataset;i.ready=zn.ready,i.gl=zn.gl,i.frames=zn.frames,i.info=zn.info?1:0;for(let t of["carriage","cross","compound"]){let n=$e.reading(t);i[t+"Ticks"]=$e.ticks[t],i[t+"Since"]=n.since,i[t+"Ring"]=n.ring,i[t+"Zero"]=$e.zero[t],i[t+"Count0"]=$e.count0[t]}let e=$e.tip();i.tipX=e.x.toFixed(4),i.tipDia=e.dia.toFixed(4),i.carriageX=$e.carriageX().toFixed(4),i.crossR=$e.crossR().toFixed(4),i.compoundS=$e.compoundS().toFixed(4),i.angle=$e.angle;for(let t of["carriage","cross","compound"])i[t+"Slide"]=$e.slide[t];if(i.backlashOn=$e.backlashOn,i.backlash=JSON.stringify($e.backlash),i.spindleOn=$e.spindle.on,i.spindleDir=$e.spindle.dir,i.rpm=$e.rpm,i.speedIdx=$e.spindle.idx,i.alarm=$e.alarm?.kind||"",i.crashes=Ra.crashes,i.workDia0=kt.dia0,i.workStick=kt.stick,i.workGrip=kt.grip,i.workEnd=kt.endX().toFixed(3),i.workVer=kt.version,i.cuts=cr.count,i.cutVol=cr.vol.toFixed(1),i.qx!==void 0&&i.qx!==""&&(i.qdia=kt.diameterAt(+i.qx).toFixed(4)),St){let t=St.tipWorld();i.tip3dX=t.x.toFixed(4),i.tip3dDia=(2*t.r).toFixed(4),i.tip3dY=t.y.toFixed(4),i.carriage3d=St.parts.carriage.position.x.toFixed(4);for(let n of["carriage","cross","compound"])i[n+"Rot"]=St.wheels[n].spin.rotation.z.toFixed(6);i.glow=Object.keys(ni).filter(n=>ni[n]>0).join(","),i.wheelOpen=Object.keys(gt).filter(n=>gt[n].isOpen&&(At?gt[n].el.classList.contains("show"):!0)).join(","),i.chips=St.chipCount(),i.spinRot=St.spindle.rotation.x.toFixed(4)}}setInterval(La,200);async function $u(){try{let e=await(await fetch("api/info",{cache:"no-store"})).json();zn.info=e,Xe("ver").textContent=e.version,Xe("cip").textContent=e.client_ip,Xe("url").textContent=e.urls[0]||"(\u6C92\u6709\u7DB2\u8DEF)";let t=Xe("conn");t.textContent="\u5DF2\u9023\u7DDA",t.className="pill ok"}catch{let e=Xe("conn");e.textContent="\u9023\u7DDA\u4E2D\u65B7",e.className="pill bad"}}$u();setInterval($u,5e3);zn.ready=!0;La();
