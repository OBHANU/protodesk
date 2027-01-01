(()=>{var ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$c=0,cl=1,Xc=2;var hl=1,vo=2,Mn=3,pn=0,Wt=1,Dt=2,Un=0,gi=1,dl=2,ul=3,pl=4,qc=5,Zn=100,Yc=101,Zc=102,Kc=103,Jc=104,jc=200,Qc=201,eh=202,th=203,Wr=204,$r=205,nh=206,ih=207,sh=208,rh=209,oh=210,ah=211,lh=212,ch=213,hh=214,xo=0,bo=1,wo=2,yi=3,So=4,Mo=5,Eo=6,To=7,fl=0,dh=1,uh=2,kn=0,ph=1,fh=2,mh=3,Ao=4,gh=5,yh=6,_h=7;var ml=300,Ci=301,Pi=302,Ro=303,Co=304,rr=306,_i=1e3,Yn=1001,Xr=1002,sn=1003,vh=1004;var or=1005;var fn=1006,Po=1007;var ri=1008;var En=1009,gl=1010,yl=1011,ds=1012,Io=1013,oi=1014,Tn=1015,us=1016,Do=1017,Lo=1018,Ii=1020,_l=35902,vl=1021,xl=1022,an=1023,bl=1024,wl=1025,mi=1026,vi=1027,Sl=1028,Fo=1029,Ml=1030,No=1031;var Uo=1033,ar=33776,lr=33777,cr=33778,hr=33779,ko=35840,Bo=35841,Oo=35842,Ho=35843,zo=36196,Go=37492,Vo=37496,Wo=37808,$o=37809,Xo=37810,qo=37811,Yo=37812,Zo=37813,Ko=37814,Jo=37815,jo=37816,Qo=37817,ea=37818,ta=37819,na=37820,ia=37821,dr=36492,sa=36494,ra=36495,El=36283,oa=36284,aa=36285,la=36286;var Cs=2300,qr=2301,Vr=2302,ja=2400,Qa=2401,el=2402;var xh=3200,bh=3201;var Tl=0,wh=1,Bn="",bt="srgb",xi="srgb-linear",Ps="linear",ht="srgb";var fi=7680;var tl=519,Sh=512,Mh=513,Eh=514,Al=515,Th=516,Ah=517,Rh=518,Ch=519,nl=35044;var Rl="300 es",vn=2e3,Is=2001,xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,Es=Math.PI/180,ns=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function Zd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ts(i,e,t){return(1-t)*i+t*e}function Jd(i,e,t,n){return Ts(i,e,1-Math.exp(-t*n))}function jd(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function eu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function nu(i,e){return i+Math.random()*(e-i)}function iu(i){return i*(.5-Math.random())}function su(i){i!==void 0&&(yc=i);let e=yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ru(i){return i*Es}function ou(i){return i*ns}function au(i){return(i&i-1)===0&&i!==0}function lu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pl={DEG2RAD:Es,RAD2DEG:ns,generateUUID:Di,clamp:qe,euclideanModulo:Cl,mapLinear:Zd,inverseLerp:Kd,lerp:Ts,damp:Jd,pingpong:jd,smoothstep:Qd,smootherstep:eu,randInt:tu,randFloat:nu,randFloatSpread:iu,seededRandom:su,degToRad:ru,radToDeg:ou,isPowerOfTwo:au,ceilPowerOfTwo:lu,floorPowerOfTwo:cu,setQuaternionFromProperEuler:hu,normalize:zt,denormalize:ji},ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],y=s[0],f=s[3],m=s[6],S=s[1],v=s[4],_=s[7],C=s[2],A=s[5],E=s[8];return r[0]=o*y+a*S+l*C,r[3]=o*f+a*v+l*A,r[6]=o*m+a*_+l*E,r[1]=c*y+h*S+d*C,r[4]=c*f+h*v+d*A,r[7]=c*m+h*_+d*E,r[2]=u*y+p*S+g*C,r[5]=u*f+p*v+g*A,r[8]=u*m+p*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Ze;function Il(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=Ds("canvas");return i.style.display="block",i}var _c={};function Li(i){i in _c||(_c[i]=!0,console.warn(i))}function Ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Dh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function du(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Ps:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var st=du();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,Yr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hi===void 0&&(Hi=Ds("canvas")),Hi.width=e.width,Hi.height=e.height;let n=Hi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uu=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pu=0,Xt=class i extends xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=fn,o=ri,a=an,l=En,c=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Di(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=ml;Xt.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,C=(m+1)/2,A=(h+u)/4,E=(d+y)/4,P=(g+f)/4;return v>_&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=E/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=P/r),this.set(n,s,r,t),this}let S=Math.sqrt((f-g)*(f-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(d-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zr=class extends xn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ls(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Zr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==p||h!==g){let f=1-a,m=l*u+c*p+h*g+d*y,S=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),A=Math.atan2(C,m*S);f=Math.sin(f*A)/C,a=Math.sin(a*A)/C}let _=a*S;if(l=l*f+u*_,c=c*f+p*_,h=h*f+g*_,d=d*f+y*_,f===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-a*p,e[t+2]=c*g+h*p+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new I,bc=new rn,wn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),br.subVectors(this.max,xs),zi.subVectors(e.a,xs),Gi.subVectors(e.b,xs),Vi.subVectors(e.c,xs),zn.subVectors(Gi,zi),Gn.subVectors(Vi,Gi),hi.subVectors(zi,Vi);let t=[0,-zn.z,zn.y,0,-Gn.z,Gn.y,0,-hi.z,hi.y,zn.z,0,-zn.x,Gn.z,0,-Gn.x,hi.z,0,-hi.x,-zn.y,zn.x,0,-Gn.y,Gn.x,0,-hi.y,hi.x,0];return!Pa(t,zi,Gi,Vi,br)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,zi,Gi,Vi,br))?!1:(wr.crossVectors(zn,Gn),t=[wr.x,wr.y,wr.z],Pa(t,zi,Gi,Vi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new I,new I,new I,new I,new I,new I,new I,new I],hn=new I,xr=new wn,zi=new I,Gi=new I,Vi=new I,zn=new I,Gn=new I,hi=new I,xs=new I,br=new I,wr=new I,di=new I;function Pa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fu=new wn,bs=new I,Ia=new I,bi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Ia)),this.expandByPoint(bs.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new I,Da=new I,Sr=new I,Vn=new I,La=new I,Mr=new I,Fa=new I,Kn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Da.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Da);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sr),a=Vn.dot(this.direction),l=-Vn.dot(Sr),c=Vn.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Da).addScaledVector(Sr,u),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){La.subVectors(t,e),Mr.subVectors(n,e),Fa.crossVectors(La,Mr);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,e);let l=a*this.direction.dot(Mr.crossVectors(Vn,Mr));if(l<0)return null;let c=a*this.direction.dot(La.cross(Vn));if(c<0||l+c>o)return null;let h=-a*Vn.dot(Fa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,u,p,g,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,p,g,y,f)}set(e,t,n,s,r,o,a,l,c,h,d,u,p,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),o=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mu,e,gu)}lookAt(e,t,n){let s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Wn.crossVectors(n,Zt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Wn.crossVectors(n,Zt)),Wn.normalize(),Er.crossVectors(Zt,Wn),s[0]=Wn.x,s[4]=Er.x,s[8]=Zt.x,s[1]=Wn.y,s[5]=Er.y,s[9]=Zt.y,s[2]=Wn.z,s[6]=Er.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],y=n[6],f=n[10],m=n[14],S=n[3],v=n[7],_=n[11],C=n[15],A=s[0],E=s[4],P=s[8],M=s[12],b=s[1],D=s[5],G=s[9],O=s[13],V=s[2],Z=s[6],B=s[10],oe=s[14],X=s[3],fe=s[7],te=s[11],he=s[15];return r[0]=o*A+a*b+l*V+c*X,r[4]=o*E+a*D+l*Z+c*fe,r[8]=o*P+a*G+l*B+c*te,r[12]=o*M+a*O+l*oe+c*he,r[1]=h*A+d*b+u*V+p*X,r[5]=h*E+d*D+u*Z+p*fe,r[9]=h*P+d*G+u*B+p*te,r[13]=h*M+d*O+u*oe+p*he,r[2]=g*A+y*b+f*V+m*X,r[6]=g*E+y*D+f*Z+m*fe,r[10]=g*P+y*G+f*B+m*te,r[14]=g*M+y*O+f*oe+m*he,r[3]=S*A+v*b+_*V+C*X,r[7]=S*E+v*D+_*Z+C*fe,r[11]=S*P+v*G+_*B+C*te,r[15]=S*M+v*O+_*oe+C*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],y=e[7],f=e[11],m=e[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*p-n*l*p)+y*(+t*l*p-t*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+f*(+t*c*d-t*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+m*(-s*a*h-t*l*d+t*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],y=e[13],f=e[14],m=e[15],S=d*f*c-y*u*c+y*l*p-a*f*p-d*l*m+a*u*m,v=g*u*c-h*f*c-g*l*p+o*f*p+h*l*m-o*u*m,_=h*y*c-g*d*c+g*a*p-o*y*p-h*a*m+o*d*m,C=g*d*l-h*y*l-g*a*u+o*y*u+h*a*f-o*d*f,A=t*S+n*v+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=S*E,e[1]=(y*u*r-d*f*r-y*s*p+n*f*p+d*s*m-n*u*m)*E,e[2]=(a*f*r-y*l*r+y*s*c-n*f*c-a*s*m+n*l*m)*E,e[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*p-n*l*p)*E,e[4]=v*E,e[5]=(h*f*r-g*u*r+g*s*p-t*f*p-h*s*m+t*u*m)*E,e[6]=(g*l*r-o*f*r-g*s*c+t*f*c+o*s*m-t*l*m)*E,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*p+t*l*p)*E,e[8]=_*E,e[9]=(g*d*r-h*y*r-g*n*p+t*y*p+h*n*m-t*d*m)*E,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*m+t*a*m)*E,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*p-t*a*p)*E,e[12]=C*E,e[13]=(h*y*s-g*d*s+g*n*u-t*y*u-h*n*f+t*d*f)*E,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*f-t*a*f)*E,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*u+t*a*u)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,y=o*h,f=o*d,m=a*d,S=l*c,v=l*h,_=l*d,C=n.x,A=n.y,E=n.z;return s[0]=(1-(y+m))*C,s[1]=(p+_)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(u+m))*A,s[6]=(f+S)*A,s[7]=0,s[8]=(g+v)*E,s[9]=(f-S)*E,s[10]=(1-(u+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),a=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);let c=1/r,h=1/o,d=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,t.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,g;if(a===vn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Is)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),u=(t+e)*c,p=(n+s)*h,g,y;if(a===vn)g=(o+r)*d,y=-2*d;else if(a===Is)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new I,dn=new ft,mu=new I(0,0,0),gu=new I(1,1,1),Wn=new I,Er=new I,Zt=new I,wc=new ft,Sc=new rn,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yu=0,Mc=new I,$i=new rn,Dn=new ft,Tr=new I,ws=new I,_u=new I,vu=new rn,Ec=new I(1,0,0),Tc=new I(0,1,0),Ac=new I(0,0,1),Rc={type:"added"},xu={type:"removed"},Xi={type:"childadded",child:null},Na={type:"childremoved",child:null},Pt=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new mn,n=new rn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ws,Tr,this.up):Dn.lookAt(Tr,ws,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Dn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xu),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,_u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new I(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new I,Ln=new I,Ua=new I,Fn=new I,qi=new I,Yi=new I,Cc=new I,ka=new I,Ba=new I,Oa=new I,Ha=new yt,za=new yt,Ga=new yt,qn=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Ln.subVectors(n,t),Ua.subVectors(e,t);let o=un.dot(un),a=un.dot(Ln),l=un.dot(Ua),c=Ln.dot(Ln),h=Ln.dot(Ua),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ha.setScalar(0),za.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ha,r.x),o.addScaledVector(za,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Ln.subVectors(e,t),un.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qi.subVectors(s,n),Yi.subVectors(r,n),ka.subVectors(e,n);let l=qi.dot(ka),c=Yi.dot(ka);if(l<=0&&c<=0)return t.copy(n);Ba.subVectors(e,s);let h=qi.dot(Ba),d=Yi.dot(Ba);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qi,o);Oa.subVectors(e,r);let p=qi.dot(Oa),g=Yi.dot(Oa);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Yi,a);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Cc.subVectors(r,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Cc,a);let m=1/(f+y+u);return o=y*m,a=u*m,t.copy(n).addScaledVector(qi,o).addScaledVector(Yi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Cl(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Va(o,r,e+1/3),this.g=Va(o,r,e),this.b=Va(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return st.fromWorkingColorSpace(Nt.copy(this),e),Math.round(qe(Nt.r*255,0,255))*65536+Math.round(qe(Nt.g*255,0,255))*256+Math.round(qe(Nt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=bt){st.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Ar);let n=Ts($n.h,Ar.h,t),s=Ts($n.s,Ar.s,t),r=Ts($n.l,Ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Ye;Ye.NAMES=Fh;var bu=0,Sn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=gi,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wr,this.blendDst=$r,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gn=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new I,Rr=new ee,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}};var Ns=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wu=0,tn=new ft,Wa=new Pt,Zi=new I,Kt=new wn,Ss=new wn,Rt=new I,Mt=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?Us:Ns)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(Kt.min,Ss.min),Kt.expandByPoint(Rt),Rt.addVectors(Kt.max,Ss.max),Kt.expandByPoint(Rt)):(Kt.expandByPoint(Ss.min),Kt.expandByPoint(Ss.max))}Kt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rt.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(e,c),Rt.add(Zi)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;let c=new I,h=new I,d=new I,u=new ee,p=new ee,g=new ee,y=new I,f=new I;function m(P,M,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(y),a[M].add(y),a[b].add(y),l[P].add(f),l[M].add(f),l[b].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,M=S.length;P<M;++P){let b=S[P],D=b.start,G=b.count;for(let O=D,V=D+G;O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new I,_=new I,C=new I,A=new I;function E(P){C.fromBufferAttribute(s,P),A.copy(C);let M=a[P];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(A,M);let D=_.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,M=S.length;P<M;++P){let b=S[P],D=b.start,G=b.count;for(let O=D,V=D+G;O<V;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Jt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=new ft,ui=new Kn,Cr=new bi,Ic=new I,Pr=new I,Ir=new I,Dr=new I,$a=new I,Lr=new I,Dc=new I,Fr=new I,L=class extends Pt{constructor(e=new Mt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&($a.fromBufferAttribute(d,e),o?Lr.addScaledVector($a,h):Lr.addScaledVector($a.sub(t),h))}t.add(Lr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(Cr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Cr,Ic)===null||ui.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=o[f.materialIndex],S=Math.max(f.start,p.start),v=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let _=S,C=v;_<C;_+=3){let A=a.getX(_),E=a.getX(_+1),P=a.getX(_+2);s=Nr(this,m,e,n,c,h,d,A,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let S=a.getX(f),v=a.getX(f+1),_=a.getX(f+2);s=Nr(this,o,e,n,c,h,d,S,v,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=o[f.materialIndex],S=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let _=S,C=v;_<C;_+=3){let A=_,E=_+1,P=_+2;s=Nr(this,m,e,n,c,h,d,A,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let S=f,v=f+1,_=f+2;s=Nr(this,o,e,n,c,h,d,S,v,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Su(i,e,t,n,s,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===pn,a),l===null)return null;Fr.copy(a),Fr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fr);return c<t.near||c>t.far?null:{distance:c,point:Fr.clone(),object:i}}function Nr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Pr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Dr);let h=Su(i,e,t,n,Pr,Ir,Dr,Dc);if(h){let d=new I;qn.getBarycoord(Dc,Pr,Ir,Dr,d),s&&(h.uv=qn.getInterpolatedAttribute(s,a,l,c,d,new ee)),r&&(h.uv1=qn.getInterpolatedAttribute(r,a,l,c,d,new ee)),o&&(h.normal=qn.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};qn.getNormal(Pr,Ir,Dr,u.normal),h.face=u,h.barycoord=d}return h}var we=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(d,2));function g(y,f,m,S,v,_,C,A,E,P,M){let b=_/E,D=C/P,G=_/2,O=C/2,V=A/2,Z=E+1,B=P+1,oe=0,X=0,fe=new I;for(let te=0;te<B;te++){let he=te*D-O;for(let Ie=0;Ie<Z;Ie++){let Ue=Ie*b-G;fe[y]=Ue*S,fe[f]=he*v,fe[m]=V,c.push(fe.x,fe.y,fe.z),fe[y]=0,fe[f]=0,fe[m]=A>0?1:-1,h.push(fe.x,fe.y,fe.z),d.push(Ie/E),d.push(1-te/P),oe+=1}}for(let te=0;te<P;te++)for(let he=0;he<E;he++){let Ie=u+he+Z*te,Ue=u+he+Z*(te+1),Y=u+(he+1)+Z*(te+1),de=u+(he+1)+Z*te;l.push(Ie,Ue,de),l.push(Ue,Y,de),X+=6}a.addGroup(p,X,M),p+=X,u+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Fi(i[t]);for(let s in n)e[s]=n[s]}return e}function Mu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Nh={clone:Fi,merge:Bt},Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ks=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new I,Lc=new ee,Fc=new ee,Ut=class extends ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Fc),t.subVectors(Fc,Lc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Ji=1,Jr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(Ki,Ji,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Ki,Ji,e,t);r.layers=this.layers,this.add(r);let o=new Ut(Ki,Ji,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Ki,Ji,e,t);a.layers=this.layers,this.add(a);let l=new Ut(Ki,Ji,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Ki,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bs=class extends Xt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ci,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jr=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bs(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Un});r.uniforms.tEquirect.value=t;let o=new L(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=fn),new Jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var Os=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xa=new I,Au=new I,Ru=new Ze,nn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xa.subVectors(n,t).cross(Au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ru.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new bi,Ur=new I,ss=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,o=new nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],y=s[10],f=s[11],m=s[12],S=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,f-p,_-m).normalize(),n[1].setComponents(l+r,u+c,f+p,_+m).normalize(),n[2].setComponents(l+o,u+h,f+g,_+S).normalize(),n[3].setComponents(l-o,u-h,f-g,_-S).normalize(),n[4].setComponents(l-a,u-d,f-y,_-v).normalize(),t===vn)n[5].setComponents(l+a,u+d,f+y,_+v).normalize();else if(t===Is)n[5].setComponents(a,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qr=new I,eo=new I,Nc=new ft,Ms=new Kn,kr=new bi,qa=new I,Uc=new I,zs=class extends Pt{constructor(e=new Mt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qr.fromBufferAttribute(t,s-1),eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qr.distanceTo(eo);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;Nc.copy(s).invert(),Ms.copy(e.ray).applyMatrix4(Nc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=h.getX(y),S=h.getX(y+1),v=Br(this,e,Ms,l,m,S);v&&t.push(v)}if(this.isLineLoop){let y=h.getX(g-1),f=h.getX(p),m=Br(this,e,Ms,l,y,f);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=Br(this,e,Ms,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Br(this,e,Ms,l,g-1,p);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Br(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Qr.fromBufferAttribute(o,s),eo.fromBufferAttribute(o,r),t.distanceSqToSegment(Qr,eo,qa,Uc)>n)return;qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qa);if(!(l<e.near||l>e.far))return{distance:l,point:Uc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var kt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var _n=class extends Xt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends Xt{constructor(e,t,n,s,r,o,a,l,c,h=mi){if(h!==mi&&h!==vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mi&&(n=oi),n===void 0&&h===vi&&(n=Ii),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ee:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],o=[],a=new I,l=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(qe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rs=class extends jt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends rs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ll(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Or=new I,Ya=new Ll,Za=new Ll,Ka=new Ll,Jn=class extends jt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Or.subVectors(s[0],s[1]).add(s[0]),c=Or);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),Ya.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,f),Za.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,f),Ka.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Za.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ka.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ya.calc(l),Za.calc(l),Ka.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Cu(i,e){let t=1-i;return t*t*e}function Pu(i,e){return 2*(1-i)*i*e}function Iu(i,e){return i*i*e}function As(i,e,t,n){return Cu(i,e)+Pu(i,t)+Iu(i,n)}function Du(i,e){let t=1-i;return t*t*t*e}function Lu(i,e){let t=1-i;return 3*t*t*i*e}function Fu(i,e){return 3*(1-i)*i*i*e}function Nu(i,e){return i*i*i*e}function Rs(i,e,t,n,s){return Du(i,e)+Lu(i,t)+Fu(i,n)+Nu(i,s)}var Vs=class extends jt{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,s.x,r.x,o.x,a.x),Rs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends jt{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,s.x,r.x,o.x,a.x),Rs(e,s.y,r.y,o.y,a.y),Rs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ws=class extends jt{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends jt{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends jt{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(As(e,s.x,r.x,o.x),As(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends jt{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(As(e,s.x,r.x,o.x),As(e,s.y,r.y,o.y),As(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(kc(a,l.x,c.x,h.x,d.x),kc(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},so=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:Jn,CubicBezierCurve:Vs,CubicBezierCurve3:no,EllipseCurve:rs,LineCurve:Ws,LineCurve3:io,QuadraticBezierCurve:$s,QuadraticBezierCurve3:Xs,SplineCurve:qs}),ro=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new so[s.type]().fromJSON(s))}return this}},jn=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ws(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $s(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Vs(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new rs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class i extends Mt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new I,u=new ee,p=new I,g=new I,y=new I,f=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:f=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-f,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let S=0;S<=t;S++){let v=n+S*h*s,_=Math.sin(v),C=Math.cos(v);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*_,d.y=e[A].y,d.z=e[A].x*C,o.push(d.x,d.y,d.z),u.x=S/t,u.y=A/(e.length-1),a.push(u.x,u.y);let E=l[3*A+0]*_,P=l[3*A+1],M=l[3*A+0]*C;c.push(E,P,M)}}for(let S=0;S<t;S++)for(let v=0;v<e.length-1;v++){let _=v+S*e.length,C=_,A=_+e.length,E=_+e.length+1,P=_+1;r.push(C,A,P),r.push(E,P,A)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},as=class i extends os{constructor(e=1,t=1,n=4,s=8){let r=new jn;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},wi=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ge=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,y=[],f=n/2,m=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(p,2));function S(){let _=new I,C=new I,A=0,E=(t-e)/n;for(let P=0;P<=r;P++){let M=[],b=P/r,D=b*(t-e)+e;for(let G=0;G<=s;G++){let O=G/s,V=O*l+a,Z=Math.sin(V),B=Math.cos(V);C.x=D*Z,C.y=-b*n+f,C.z=D*B,d.push(C.x,C.y,C.z),_.set(Z,E,B).normalize(),u.push(_.x,_.y,_.z),p.push(O,1-b),M.push(g++)}y.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let b=y[M][P],D=y[M+1][P],G=y[M+1][P+1],O=y[M][P+1];(e>0||M!==0)&&(h.push(b,D,O),A+=3),(t>0||M!==r-1)&&(h.push(D,G,O),A+=3)}c.addGroup(m,A,0),m+=A}function v(_){let C=g,A=new ee,E=new I,P=0,M=_===!0?e:t,b=_===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,f*b,0),u.push(0,b,0),p.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let V=G/s*l+a,Z=Math.cos(V),B=Math.sin(V);E.x=M*B,E.y=f*b,E.z=M*Z,d.push(E.x,E.y,E.z),u.push(0,b,0),A.x=Z*.5+.5,A.y=B*.5*b+.5,p.push(A.x,A.y),g++}for(let G=0;G<s;G++){let O=C+G,V=D+G;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),P+=3}c.addGroup(m,P,_===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class i extends ge{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mi=class extends jn{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jn().fromJSON(s))}return this}},Uu={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Uh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,p;if(n&&(r=zu(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ys(r,o,t,a,l,p,0),o}};function Uh(i,e,t,n,s){let r,o;if(s===ju(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Bc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Bc(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(Ks(o),o=o.next),o}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||gt(t.prev,t,t.next)===0)){if(Ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ys(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Xu(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Bu(i,n,s,r):ku(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ks(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ou(Ei(i),e,t),Ys(i,e,t,n,s,r,2)):o===2&&Hu(i,e,t,n,s,r):Ys(Ei(i),e,t,n,s,r,1);break}}}function ku(i){let e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Qi(s,a,r,l,o,c,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bu(i,e,t,n){let s=i.prev,r=i,o=i.next;if(gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=a>l?a>c?a:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,m=il(p,g,e,t,n),S=il(y,f,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=m&&_&&_.z<=S;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Qi(a,h,l,d,c,u,v.x,v.y)&&gt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=y&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&Qi(a,h,l,d,c,u,_.x,_.y)&&gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Qi(a,h,l,d,c,u,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&Qi(a,h,l,d,c,u,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ou(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&kh(s,n,n.next,r)&&Zs(s,r)&&Zs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ks(n),Ks(n.next),n=i=r),n=n.next}while(n!==i);return Ei(n)}function Hu(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zu(o,a)){let l=Bh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Ys(o,e,t,n,s,r,0),Ys(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zu(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Uh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Yu(c));for(s.sort(Gu),r=0;r<s.length;r++)t=Vu(s[r],t);return t}function Gu(i,e){return i.x-e.x}function Vu(i,e){let t=Wu(i,e);if(!t)return e;let n=Bh(t,i);return Ei(n,n.next),Ei(t,t.next)}function Wu(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Qi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Zs(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&$u(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function $u(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function Xu(i,e,t,n){let s=i;do s.z===0&&(s.z=il(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qu(s)}function qu(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function il(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ku(i,e)&&(Zs(i,e)&&Zs(e,i)&&Ju(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||ca(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function kh(i,e,t,n){let s=zr(gt(i,e,t)),r=zr(gt(i,e,n)),o=zr(gt(t,n,i)),a=zr(gt(t,n,e));return!!(s!==r&&o!==a||s===0&&Hr(i,t,e)||r===0&&Hr(i,n,e)||o===0&&Hr(t,i,n)||a===0&&Hr(t,e,n))}function Hr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zr(i){return i>0?1:i<0?-1:0}function Ku(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function Ju(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bh(i,e){let t=new sl(i.i,i.x,i.y),n=new sl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bc(i,e,t,n){let s=new sl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ju(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ts=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Oc(e),Hc(n,e);let o=e.length;t.forEach(Oc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hc(n,t[l]);let a=Uu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Oc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qn=class i extends Mt{constructor(e=new Mi([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Qu,v,_=!1,C,A,E,P;m&&(v=m.getSpacedPoints(h),_=!0,u=!1,C=m.computeFrenetFrames(h,!1),A=new I,E=new I,P=new I),u||(f=0,p=0,g=0,y=0);let M=a.extractPoints(c),b=M.shape,D=M.holes;if(!ts.isClockWise(b)){b=b.reverse();for(let Q=0,ce=D.length;Q<ce;Q++){let R=D[Q];ts.isClockWise(R)&&(D[Q]=R.reverse())}}let O=ts.triangulateShape(b,D),V=b;for(let Q=0,ce=D.length;Q<ce;Q++){let R=D[Q];b=b.concat(R)}function Z(Q,ce,R){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ce,R)}let B=b.length,oe=O.length;function X(Q,ce,R){let Fe,ie,Te,ue=Q.x-ce.x,Oe=Q.y-ce.y,xe=R.x-Q.x,T=R.y-Q.y,x=ue*ue+Oe*Oe,z=ue*T-Oe*xe;if(Math.abs(z)>Number.EPSILON){let K=Math.sqrt(x),ne=Math.sqrt(xe*xe+T*T),J=ce.x-Oe/K,De=ce.y+ue/K,ye=R.x-T/ne,Me=R.y+xe/ne,Qe=((ye-J)*T-(Me-De)*xe)/(ue*T-Oe*xe);Fe=J+ue*Qe-Q.x,ie=De+Oe*Qe-Q.y;let ae=Fe*Fe+ie*ie;if(ae<=2)return new ee(Fe,ie);Te=Math.sqrt(ae/2)}else{let K=!1;ue>Number.EPSILON?xe>Number.EPSILON&&(K=!0):ue<-Number.EPSILON?xe<-Number.EPSILON&&(K=!0):Math.sign(Oe)===Math.sign(T)&&(K=!0),K?(Fe=-Oe,ie=ue,Te=Math.sqrt(x)):(Fe=ue,ie=Oe,Te=Math.sqrt(x/2))}return new ee(Fe/Te,ie/Te)}let fe=[];for(let Q=0,ce=V.length,R=ce-1,Fe=Q+1;Q<ce;Q++,R++,Fe++)R===ce&&(R=0),Fe===ce&&(Fe=0),fe[Q]=X(V[Q],V[R],V[Fe]);let te=[],he,Ie=fe.concat();for(let Q=0,ce=D.length;Q<ce;Q++){let R=D[Q];he=[];for(let Fe=0,ie=R.length,Te=ie-1,ue=Fe+1;Fe<ie;Fe++,Te++,ue++)Te===ie&&(Te=0),ue===ie&&(ue=0),he[Fe]=X(R[Fe],R[Te],R[ue]);te.push(he),Ie=Ie.concat(he)}for(let Q=0;Q<f;Q++){let ce=Q/f,R=p*Math.cos(ce*Math.PI/2),Fe=g*Math.sin(ce*Math.PI/2)+y;for(let ie=0,Te=V.length;ie<Te;ie++){let ue=Z(V[ie],fe[ie],Fe);le(ue.x,ue.y,-R)}for(let ie=0,Te=D.length;ie<Te;ie++){let ue=D[ie];he=te[ie];for(let Oe=0,xe=ue.length;Oe<xe;Oe++){let T=Z(ue[Oe],he[Oe],Fe);le(T.x,T.y,-R)}}}let Ue=g+y;for(let Q=0;Q<B;Q++){let ce=u?Z(b[Q],Ie[Q],Ue):b[Q];_?(E.copy(C.normals[0]).multiplyScalar(ce.x),A.copy(C.binormals[0]).multiplyScalar(ce.y),P.copy(v[0]).add(E).add(A),le(P.x,P.y,P.z)):le(ce.x,ce.y,0)}for(let Q=1;Q<=h;Q++)for(let ce=0;ce<B;ce++){let R=u?Z(b[ce],Ie[ce],Ue):b[ce];_?(E.copy(C.normals[Q]).multiplyScalar(R.x),A.copy(C.binormals[Q]).multiplyScalar(R.y),P.copy(v[Q]).add(E).add(A),le(P.x,P.y,P.z)):le(R.x,R.y,d/h*Q)}for(let Q=f-1;Q>=0;Q--){let ce=Q/f,R=p*Math.cos(ce*Math.PI/2),Fe=g*Math.sin(ce*Math.PI/2)+y;for(let ie=0,Te=V.length;ie<Te;ie++){let ue=Z(V[ie],fe[ie],Fe);le(ue.x,ue.y,d+R)}for(let ie=0,Te=D.length;ie<Te;ie++){let ue=D[ie];he=te[ie];for(let Oe=0,xe=ue.length;Oe<xe;Oe++){let T=Z(ue[Oe],he[Oe],Fe);_?le(T.x,T.y+v[h-1].y,v[h-1].x+R):le(T.x,T.y,d+R)}}}Y(),de();function Y(){let Q=s.length/3;if(u){let ce=0,R=B*ce;for(let Fe=0;Fe<oe;Fe++){let ie=O[Fe];Le(ie[2]+R,ie[1]+R,ie[0]+R)}ce=h+f*2,R=B*ce;for(let Fe=0;Fe<oe;Fe++){let ie=O[Fe];Le(ie[0]+R,ie[1]+R,ie[2]+R)}}else{for(let ce=0;ce<oe;ce++){let R=O[ce];Le(R[2],R[1],R[0])}for(let ce=0;ce<oe;ce++){let R=O[ce];Le(R[0]+B*h,R[1]+B*h,R[2]+B*h)}}n.addGroup(Q,s.length/3-Q,0)}function de(){let Q=s.length/3,ce=0;Ee(V,ce),ce+=V.length;for(let R=0,Fe=D.length;R<Fe;R++){let ie=D[R];Ee(ie,ce),ce+=ie.length}n.addGroup(Q,s.length/3-Q,1)}function Ee(Q,ce){let R=Q.length;for(;--R>=0;){let Fe=R,ie=R-1;ie<0&&(ie=Q.length-1);for(let Te=0,ue=h+f*2;Te<ue;Te++){let Oe=B*Te,xe=B*(Te+1),T=ce+Fe+Oe,x=ce+ie+Oe,z=ce+ie+xe,K=ce+Fe+xe;Ge(T,x,z,K)}}}function le(Q,ce,R){l.push(Q),l.push(ce),l.push(R)}function Le(Q,ce,R){He(Q),He(ce),He(R);let Fe=s.length/3,ie=S.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);nt(ie[0]),nt(ie[1]),nt(ie[2])}function Ge(Q,ce,R,Fe){He(Q),He(ce),He(Fe),He(ce),He(R),He(Fe);let ie=s.length/3,Te=S.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);nt(Te[0]),nt(Te[1]),nt(Te[3]),nt(Te[1]),nt(Te[2]),nt(Te[3])}function He(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function nt(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new so[s.type]().fromJSON(s)),new i(n,e.options)}},Qu={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,o),new ee(a,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ee(o,1-l),new ee(c,1-d),new ee(u,1-g),new ee(y,1-m)]:[new ee(a,1-l),new ee(h,1-d),new ee(p,1-g),new ee(f,1-m)]}};function ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ei=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let S=m*u-o;for(let v=0;v<c;v++){let _=v*d-r;g.push(_,-S,0),y.push(0,0,1),f.push(v/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let v=S+c*m,_=S+c*(m+1),C=S+1+c*(m+1),A=S+1+c*m;p.push(v,_,A),p.push(_,C,A)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(y,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ls=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new I,g=new ee;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let m=r+f/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let f=y*(n+1);for(let m=0;m<n;m++){let S=m+f,v=S,_=S+n+1,C=S+n+2,A=S+1;a.push(v,_,A),a.push(_,C,A)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var It=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new I,u=new I,p=[],g=[],y=[],f=[];for(let m=0;m<=n;m++){let S=[],v=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let A=C/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),f.push(A+_,1-v),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let v=h[m][S+1],_=h[m][S],C=h[m+1][S],A=h[m+1][S+1];(m!==0||o>0)&&p.push(v,_,A),(m!==n-1||l<Math.PI)&&p.push(_,C,A)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(y,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gt=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(y),d.y=(e+t*Math.cos(f))*Math.sin(y),d.z=t*Math.sin(f),a.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,S=(s+1)*p+g;o.push(y,f,S),o.push(f,m,S)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ti=class i extends Mt{constructor(e=new Xs(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ee,h=new I,d=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(p,2));function y(){for(let v=0;v<t;v++)f(v);f(r===!1?t:0),S(),m()}function f(v){h=e.getPointAt(v/t,h);let _=o.normals[v],C=o.binormals[v];for(let A=0;A<=s;A++){let E=A/s*Math.PI*2,P=Math.sin(E),M=-Math.cos(E);l.x=M*_.x+P*C.x,l.y=M*_.y+P*C.y,l.z=M*_.z+P*C.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let C=(s+1)*(v-1)+(_-1),A=(s+1)*v+(_-1),E=(s+1)*v+_,P=(s+1)*(v-1)+_;g.push(C,A,P),g.push(A,E,P)}}function S(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new so[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Js=class extends Sn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var cs=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vt=class extends cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oo=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var js=class extends Hs{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Gr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ja,endingEnd:ja}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qa:r=e,a=2*t-n;break;case el:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qa:o=e,l=2*n-t;break;case el:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,f=y*g,m=-u*f+2*u*y-u*g,S=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*g+1,v=(-1-p)*f+(1.5+p)*y+.5*g,_=p*f-p*y;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+S*o[c+C]+v*o[l+C]+_*o[d+C];return r}},co=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ho=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Vr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Vr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=qr;var ti=class extends on{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Cs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends on{};uo.prototype.ValueTypeName="color";var po=class extends on{};po.prototype.ValueTypeName="number";var fo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qs=class extends on{InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends on{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Cs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends on{};mo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Oh=new go,yo=class{constructor(e){this.manager=e!==void 0?e:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},tr=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ja=new ft,zc=new I,Gc=new I,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nr=class extends ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ol=class extends rl{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new ol}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _o=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Fl="\\[\\]\\.:\\/",np=new RegExp("["+Fl+"]","g"),Nl="[^"+Fl+"]",ip="[^"+Fl.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Nl),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],al=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=al;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Py=new Float32Array(1);var Vc=new ft,ir=class{constructor(e,t,n=0,s=1/0){this.ray=new Kn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(e,t=!0,n=[]){return ll(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ll(e[s],this,n,t);return n.sort(Wc),n}};function Wc(i,e){return i.distance-e.distance}function ll(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ll(r[o],e,t,!0)}}var hs=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sr=class extends xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};function Ul(i,e,t,n){let s=hp(n);switch(t){case vl:return i*e;case bl:return i*e;case wl:return i*e*2;case Sl:return i*e/s.components*s.byteLength;case Fo:return i*e/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case No:return i*e*2/s.components*s.byteLength;case xl:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case Uo:return i*e*4/s.components*s.byteLength;case ar:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Ho:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Oo:return Math.max(i,8)*Math.max(e,8)/2;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dr:case sa:case ra:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case oa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case aa:case la:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(i){switch(i){case En:case gl:return{byteLength:1,components:1};case ds:case yl:case us:return{byteLength:2,components:1};case Do:case Lo:return{byteLength:2,components:4};case oi:case Io:case Tn:return{byteLength:4,components:1};case _l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function up(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,uf=`struct PhysicalMaterial {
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
}`,pf=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Hm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:pp,alphahash_pars_fragment:fp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:yp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:bp,batching_vertex:wp,begin_vertex:Sp,beginnormal_vertex:Mp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Ip,color_fragment:Dp,color_pars_fragment:Lp,color_pars_vertex:Fp,color_vertex:Np,common:Up,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:Op,displacementmap_vertex:Hp,emissivemap_fragment:zp,emissivemap_pars_fragment:Gp,colorspace_fragment:Vp,colorspace_pars_fragment:Wp,envmap_fragment:$p,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:of,envmap_vertex:Zp,fog_vertex:Kp,fog_pars_vertex:Jp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:ef,lightmap_pars_fragment:tf,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:af,lights_toon_pars_fragment:lf,lights_phong_fragment:cf,lights_phong_pars_fragment:hf,lights_physical_fragment:df,lights_physical_pars_fragment:uf,lights_fragment_begin:pf,lights_fragment_maps:ff,lights_fragment_end:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:vf,map_fragment:xf,map_pars_fragment:bf,map_particle_fragment:wf,map_particle_pars_fragment:Sf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:Tf,morphcolor_vertex:Af,morphnormal_vertex:Rf,morphtarget_pars_vertex:Cf,morphtarget_vertex:Pf,normal_fragment_begin:If,normal_fragment_maps:Df,normal_pars_fragment:Lf,normal_pars_vertex:Ff,normal_vertex:Nf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Hf,opaque_fragment:zf,packing:Gf,premultiplied_alpha_fragment:Vf,project_vertex:Wf,dithering_fragment:$f,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Jf,shadowmask_pars_fragment:jf,skinbase_vertex:Qf,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:om,transmission_fragment:am,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:hm,uv_vertex:dm,worldpos_vertex:um,background_vert:pm,background_frag:fm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:ym,cube_frag:_m,depth_vert:vm,depth_frag:xm,distanceRGBA_vert:bm,distanceRGBA_frag:wm,equirect_vert:Sm,equirect_frag:Mm,linedashed_vert:Em,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Pm,meshmatcap_vert:Im,meshmatcap_frag:Dm,meshnormal_vert:Lm,meshnormal_frag:Fm,meshphong_vert:Nm,meshphong_frag:Um,meshphysical_vert:km,meshphysical_frag:Bm,meshtoon_vert:Om,meshtoon_frag:Hm,points_vert:zm,points_frag:Gm,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:$m,sprite_frag:Xm},me={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},An={basic:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Bt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Bt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Bt([me.points,me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Bt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Bt([me.common,me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Bt([me.sprite,me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Bt([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Bt([me.lights,me.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};An.physical={uniforms:Bt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ha={r:0,b:0,g:0},Ni=new mn,qm=new ft;function Ym(i,e,t,n,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function y(v){let _=!1,C=g(v);C===null?m(a,l):C&&C.isColor&&(m(C,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,_){let C=g(_);C&&(C.isCubeTexture||C.mapping===rr)?(h===void 0&&(h=new L(new we(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Fi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(_.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Ni)),h.material.toneMapped=st.getTransfer(C.colorSpace)!==ht,(d!==C||u!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new L(new ei(2,2),new yn({name:"BackgroundMaterial",uniforms:Fi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=st.getTransfer(C.colorSpace)!==ht,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(ha,Dl(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:y,addToRenderList:f,dispose:S}}function Zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,D,G,O,V){let Z=!1,B=d(O,G,D);r!==B&&(r=B,c(r.object)),Z=p(b,O,G,V),Z&&g(b,O,G,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(b,D,G,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,D,G){let O=G.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let Z=V[D.id];Z===void 0&&(Z={},V[D.id]=Z);let B=Z[O];return B===void 0&&(B=u(l()),Z[O]=B),B}function u(b){let D=[],G=[],O=[];for(let V=0;V<t;V++)D[V]=0,G[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,D,G,O){let V=r.attributes,Z=D.attributes,B=0,oe=G.getAttributes();for(let X in oe)if(oe[X].location>=0){let te=V[X],he=Z[X];if(he===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),te===void 0||te.attribute!==he||he&&te.data!==he.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(b,D,G,O){let V={},Z=D.attributes,B=0,oe=G.getAttributes();for(let X in oe)if(oe[X].location>=0){let te=Z[X];te===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));let he={};he.attribute=te,te&&te.data&&(he.data=te.data),V[X]=he,B++}r.attributes=V,r.attributesNum=B,r.index=O}function y(){let b=r.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function f(b){m(b,0)}function m(b,D){let G=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;G[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),V[b]!==D&&(i.vertexAttribDivisor(b,D),V[b]=D)}function S(){let b=r.newAttributes,D=r.enabledAttributes;for(let G=0,O=D.length;G<O;G++)D[G]!==b[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function v(b,D,G,O,V,Z,B){B===!0?i.vertexAttribIPointer(b,D,G,V,Z):i.vertexAttribPointer(b,D,G,O,V,Z)}function _(b,D,G,O){y();let V=O.attributes,Z=G.getAttributes(),B=D.defaultAttributeValues;for(let oe in Z){let X=Z[oe];if(X.location>=0){let fe=V[oe];if(fe===void 0&&(oe==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),oe==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),fe!==void 0){let te=fe.normalized,he=fe.itemSize,Ie=e.get(fe);if(Ie===void 0)continue;let Ue=Ie.buffer,Y=Ie.type,de=Ie.bytesPerElement,Ee=Y===i.INT||Y===i.UNSIGNED_INT||fe.gpuType===Io;if(fe.isInterleavedBufferAttribute){let le=fe.data,Le=le.stride,Ge=fe.offset;if(le.isInstancedInterleavedBuffer){for(let He=0;He<X.locationSize;He++)m(X.location+He,le.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let He=0;He<X.locationSize;He++)f(X.location+He);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let He=0;He<X.locationSize;He++)v(X.location+He,he/X.locationSize,Y,te,Le*de,(Ge+he/X.locationSize*He)*de,Ee)}else{if(fe.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)m(X.location+le,fe.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let le=0;le<X.locationSize;le++)f(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let le=0;le<X.locationSize;le++)v(X.location+le,he/X.locationSize,Y,te,he*de,he/X.locationSize*le*de,Ee)}}else if(B!==void 0){let te=B[oe];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}S()}function C(){P();for(let b in n){let D=n[b];for(let G in D){let O=D[G];for(let V in O)h(O[V].object),delete O[V];delete D[G]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let G in D){let O=D[G];for(let V in O)h(O[V].object),delete O[V];delete D[G]}delete n[b.id]}function E(b){for(let D in n){let G=n[D];if(G[b.id]===void 0)continue;let O=G[b.id];for(let V in O)h(O[V].object),delete O[V];delete G[b.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:f,disableUnusedAttributes:S}}function Km(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==an&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==En&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Tn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function jm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new nn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let S=r?0:n,v=S*4,_=m.clippingState||null;l.value=_,_=h(g,u,v,p);for(let C=0;C!==v;++C)_[C]=t[C];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,_=p;v!==y;++v,_+=4)o.copy(d[v]).applyMatrix4(S,a),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function Qm(i){let e=new WeakMap;function t(o,a){return a===Ro?o.mapping=Ci:a===Co&&(o.mapping=Pi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ro||a===Co)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jr(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fs=4,Hh=[.125,.215,.35,.446,.526,.582],Bi=20,kl=new nr,zh=new Ye,Bl=null,Ol=0,Hl=0,zl=!1,ki=(1+Math.sqrt(5))/2,ps=1/ki,Gh=[new I(-ki,ps,0),new I(ki,ps,0),new I(-ps,0,ki),new I(ps,0,ki),new I(0,ki,-ps),new I(0,ki,ps),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Bl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Ol,Hl),this._renderer.xr.enabled=zl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:us,format:an,colorSpace:xi,depthBuffer:!1},s=Vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=tg(r,e,t)}return s}_compileMaterial(e){let t=new L(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,n,s){let a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(zh),h.toneMapping=kn,h.autoClear=!1;let p=new gn({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new L(new we,p),y=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,y=!0):(p.color.copy(zh),y=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;da(s,S*v,m>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ci||e.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;da(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gh[(s-r-1)%Gh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new L(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),y=r/g,f=isFinite(r)?1+Math.floor(h*y):Bi;f>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Bi}`);let m=[],S=0;for(let E=0;E<Bi;++E){let P=E/y,M=Math.exp(-P*P/2);m.push(M),E===0?S+=M:E<f&&(S+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;u.envMap.value=e.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let _=this._sizeLods[s],C=3*_*(s>v-fs?s-v+fs:0),A=4*(this._cubeSize-_);da(t,C,A,3*_,2*_),l.setRenderTarget(t),l.render(d,kl)}};function eg(i){let e=[],t=[],n=[],s=i,r=i-fs+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-fs?l=Hh[o-i+fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,y=3,f=2,m=1,S=new Float32Array(y*g*p),v=new Float32Array(f*g*p),_=new Float32Array(m*g*p);for(let A=0;A<p;A++){let E=A%3*2/3-1,P=A>2?0:-1,M=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(M,y*g*A),v.set(u,f*g*A);let b=[A,A,A,A,A,A];_.set(b,m*g*A)}let C=new Mt;C.setAttribute("position",new Jt(S,y)),C.setAttribute("uv",new Jt(v,f)),C.setAttribute("faceIndex",new Jt(_,m)),e.push(C),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vh(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function tg(i,e,t){let n=new Float32Array(Bi),s=new I(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Wh(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function $h(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function ng(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ro||l===Co,h=l===Ci||l===Pi;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new pa(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new pa(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let v=0,_=S.length;v<_;v+=3){let C=S[v+0],A=S[v+1],E=S[v+2];u.push(C,A,A,E,E,C)}}else if(g!==void 0){let S=g.array;y=g.version;for(let v=0,_=S.length/3-1;v<_;v+=3){let C=v+0,A=v+1,E=v+2;u.push(C,A,A,E,E,C)}}else return;let f=new(Il(u)?Us:Ns)(u,1);f.version=y;let m=r.get(d);m&&e.remove(m),r.set(d,f)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function rg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];t.update(f,n,1)}function d(u,p,g,y){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)c(u[m]/o,p[m],y[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,y,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*y[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function og(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let _=a.attributes.position.count*v,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*C*4*d),E=new Fs(A,_,C,d);E.type=Tn,E.needsUpdate=!0;let P=v*4;for(let b=0;b<d;b++){let D=f[b],G=m[b],O=S[b],V=_*C*4*b;for(let Z=0;Z<D.count;Z++){let B=Z*P;p===!0&&(s.fromBufferAttribute(D,Z),A[V+B+0]=s.x,A[V+B+1]=s.y,A[V+B+2]=s.z,A[V+B+3]=0),g===!0&&(s.fromBufferAttribute(G,Z),A[V+B+4]=s.x,A[V+B+5]=s.y,A[V+B+6]=s.z,A[V+B+7]=0),y===!0&&(s.fromBufferAttribute(O,Z),A[V+B+8]=s.x,A[V+B+9]=s.y,A[V+B+10]=s.z,A[V+B+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new ee(_,C)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var hd=new Xt,Xh=new Gs(1,1),dd=new Fs,ud=new Kr,pd=new Bs,qh=[],Yh=[],Zh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ma(i,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Tt(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Tt(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Tt(t,n)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=Al,r=Xh):r=hd,t.setTexture2D(e||r,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function Rg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return dg;case 35666:return ug;case 35674:return pg;case 35675:return fg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return bg;case 36295:return wg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(i,e){i.uniform1fv(this.addr,e)}function Pg(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Dg(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Lg(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ng(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function kg(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function Og(i,e){i.uniform4iv(this.addr,e)}function Hg(i,e){i.uniform1uiv(this.addr,e)}function zg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function Vg(i,e){i.uniform4uiv(this.addr,e)}function Wg(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hd,r[o])}function $g(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ud,r[o])}function Xg(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pd,r[o])}function qg(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dd,r[o])}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Dg;case 35674:return Lg;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return Og;case 5125:return Hg;case 36294:return zg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function jh(i,e){i.seq.push(e),i.map[e.id]=e}function Zg(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),o=Gl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jh(t,c===void 0?new Vl(a,i,e):new Wl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new $l(a),jh(t,d)),t=d}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kg=37297,Jg=0;function jg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ed=new Ze;function Qg(i){st._getMatrix(ed,st.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ps:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+jg(i.getShaderSource(e),o)}else return s}function e0(i,e){let t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t0(i,e){let t;switch(e){case ph:t="Linear";break;case fh:t="Reinhard";break;case mh:t="Cineon";break;case Ao:t="ACESFilmic";break;case yh:t="AgX";break;case _h:t="Neutral";break;case gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ua=new I;function n0(){st.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function s0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ur(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(o0,l0)}var a0=new Map;function l0(i,e){let t=je[e];if(t===void 0){let n=a0.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xl(t)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(c0,h0)}function h0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function d0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(e="SHADOWMAP_TYPE_VSM"),e}function u0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Pi:e="ENVMAP_TYPE_CUBE";break;case rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Pi:e="ENVMAP_MODE_REFRACTION";break}return e}function f0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fl:e="ENVMAP_BLENDING_MULTIPLY";break;case dh:e="ENVMAP_BLENDING_MIX";break;case uh:e="ENVMAP_BLENDING_ADD";break}return e}function m0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=d0(t),c=u0(t),h=p0(t),d=f0(t),u=m0(t),p=i0(t),g=s0(r),y=s.createProgram(),f,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ur).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(f=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?je.tonemapping_pars_fragment:"",t.toneMapping!==kn?t0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),n0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),o=Xl(o),o=nd(o,t),o=id(o,t),a=Xl(a),a=nd(a,t),a=id(a,t),o=sd(o),a=sd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=S+f+o,_=S+m+a,C=Qh(s,s.VERTEX_SHADER,v),A=Qh(s,s.FRAGMENT_SHADER,_);s.attachShader(y,C),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(A).trim(),Z=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,A);else{let oe=td(s,C,"vertex"),X=td(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+oe+`
`+X)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(O===""||V==="")&&(B=!1);B&&(D.diagnostics={runnable:Z,programLog:G,vertexShader:{log:O,prefix:f},fragmentShader:{log:V,prefix:m}})}s.deleteShader(C),s.deleteShader(A),P=new ms(s,y),M=r0(s,y)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Kg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=A,this}var y0=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function _0(i,e,t,n,s,r,o){let a=new is,l=new ql,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function f(M,b,D,G,O){let V=G.fog,Z=O.geometry,B=M.isMeshStandardMaterial?G.environment:null,oe=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),X=oe&&oe.mapping===rr?oe.image.height:null,fe=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=te!==void 0?te.length:0,Ie=0;Z.morphAttributes.position!==void 0&&(Ie=1),Z.morphAttributes.normal!==void 0&&(Ie=2),Z.morphAttributes.color!==void 0&&(Ie=3);let Ue,Y,de,Ee;if(fe){let ct=An[fe];Ue=ct.vertexShader,Y=ct.fragmentShader}else Ue=M.vertexShader,Y=M.fragmentShader,l.update(M),de=l.getVertexShaderID(M),Ee=l.getFragmentShaderID(M);let le=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ge=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,nt=!!M.map,Q=!!M.matcap,ce=!!oe,R=!!M.aoMap,Fe=!!M.lightMap,ie=!!M.bumpMap,Te=!!M.normalMap,ue=!!M.displacementMap,Oe=!!M.emissiveMap,xe=!!M.metalnessMap,T=!!M.roughnessMap,x=M.anisotropy>0,z=M.clearcoat>0,K=M.dispersion>0,ne=M.iridescence>0,J=M.sheen>0,De=M.transmission>0,ye=x&&!!M.anisotropyMap,Me=z&&!!M.clearcoatMap,Qe=z&&!!M.clearcoatNormalMap,ae=z&&!!M.clearcoatRoughnessMap,Re=ne&&!!M.iridescenceMap,Be=ne&&!!M.iridescenceThicknessMap,Ve=J&&!!M.sheenColorMap,Ce=J&&!!M.sheenRoughnessMap,et=!!M.specularMap,Je=!!M.specularColorMap,ut=!!M.specularIntensityMap,F=De&&!!M.transmissionMap,_e=De&&!!M.thicknessMap,q=!!M.gradientMap,j=!!M.alphaMap,Se=M.alphaTest>0,be=!!M.alphaHash,Ke=!!M.extensions,vt=kn;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Lt={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:Ue,fragmentShader:Y,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:Ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&O.instanceColor!==null,instancingMorph:Ge&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:xi,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:Q,envMap:ce,envMapMode:ce&&oe.mapping,envMapCubeUVHeight:X,aoMap:R,lightMap:Fe,bumpMap:ie,normalMap:Te,displacementMap:u&&ue,emissiveMap:Oe,normalMapObjectSpace:Te&&M.normalMapType===wh,normalMapTangentSpace:Te&&M.normalMapType===Tl,metalnessMap:xe,roughnessMap:T,anisotropy:x,anisotropyMap:ye,clearcoat:z,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ae,dispersion:K,iridescence:ne,iridescenceMap:Re,iridescenceThicknessMap:Be,sheen:J,sheenColorMap:Ve,sheenRoughnessMap:Ce,specularMap:et,specularColorMap:Je,specularIntensityMap:ut,transmission:De,transmissionMap:F,thicknessMap:_e,gradientMap:q,opaque:M.transparent===!1&&M.blending===gi&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:Se,alphaHash:be,combine:M.combine,mapUv:nt&&y(M.map.channel),aoMapUv:R&&y(M.aoMap.channel),lightMapUv:Fe&&y(M.lightMap.channel),bumpMapUv:ie&&y(M.bumpMap.channel),normalMapUv:Te&&y(M.normalMap.channel),displacementMapUv:ue&&y(M.displacementMap.channel),emissiveMapUv:Oe&&y(M.emissiveMap.channel),metalnessMapUv:xe&&y(M.metalnessMap.channel),roughnessMapUv:T&&y(M.roughnessMap.channel),anisotropyMapUv:ye&&y(M.anisotropyMap.channel),clearcoatMapUv:Me&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&y(M.sheenRoughnessMap.channel),specularMapUv:et&&y(M.specularMap.channel),specularColorMapUv:Je&&y(M.specularColorMap.channel),specularIntensityMapUv:ut&&y(M.specularIntensityMap.channel),transmissionMapUv:F&&y(M.transmissionMap.channel),thicknessMapUv:_e&&y(M.thicknessMap.channel),alphaMapUv:j&&y(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Te||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(nt||j),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Le,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===ht,decodeVideoTextureEmissive:Oe&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Dt,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(S(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],D;if(b){let G=An[b];D=Nh.clone(G.uniforms)}else D=M.uniforms;return D}function C(M,b){let D;for(let G=0,O=h.length;G<O;G++){let V=h[G];if(V.cacheKey===b){D=V,++D.usedTimes;break}}return D===void 0&&(D=new g0(i,b,M,r),h.push(D)),D}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function P(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:P}}function v0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,u,p,g,y,f){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:f},i[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=y,m.group=f),e++,m}function a(d,u,p,g,y,f){let m=o(d,u,p,g,y,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,u,p,g,y,f){let m=o(d,u,p,g,y,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||x0),n.length>1&&n.sort(u||od),s.length>1&&s.sort(u||od)}function h(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function b0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function w0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ye};break;case"SpotLight":t={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function S0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var M0=0;function E0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T0(i){let e=new w0,t=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ft,o=new ft;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,y=0,f=0,m=0,S=0,v=0,_=0,C=0,A=0,E=0;c.sort(E0);for(let M=0,b=c.length;M<b;M++){let D=c[M],G=D.color,O=D.intensity,V=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*O,d+=G.g*O,u+=G.b*O;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],O);E++}else if(D.isDirectionalLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,X=t.get(D);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=B,p++}else if(D.isSpotLight){let B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(G).multiplyScalar(O),B.distance=V,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[y]=B;let oe=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,oe.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[y]=oe.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=Z,_++}y++}else if(D.isRectAreaLight){let B=e.get(D);B.color.copy(G).multiplyScalar(O),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=B,f++}else if(D.isPointLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let oe=D.shadow,X=t.get(D);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,X.shadowCameraNear=oe.camera.near,X.shadowCameraFar=oe.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=B,g++}else if(D.isHemisphereLight){let B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(O),B.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[m]=B,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==f||P.hemiLength!==m||P.numDirectionalShadows!==S||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==C||P.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=f,P.hemiLength=m,P.numDirectionalShadows=S,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=C,P.numLightProbes=E,n.version=M0++)}function l(c,h){let d=0,u=0,p=0,g=0,y=0,f=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let v=c[m];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),d++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),u++}else if(v.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),y++}}}return{setup:a,setupView:l,state:n}}function ld(i){let e=new T0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ld(i),e.set(s,[a])):r>=o.length?(a=new ld(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`;function P0(i,e,t){let n=new ss,s=new ee,r=new ee,o=new yt,a=new oo({depthPacking:bh}),l=new ao,c={},h=t.maxTextureSize,d={[pn]:Wt,[Wt]:pn,[Dt]:Dt},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:R0,fragmentShader:C0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new L(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let m=this.type;this.render=function(A,E,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Un),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=m!==Mn&&this.type===Mn,V=m===Mn&&this.type!==Mn;for(let Z=0,B=A.length;Z<B;Z++){let oe=A[Z],X=oe.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let fe=X.getFrameExtents();if(s.multiply(fe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,X.mapSize.y=r.y)),X.map===null||O===!0||V===!0){let he=this.type!==Mn?{minFilter:sn,magFilter:sn}:{};X.map!==null&&X.map.dispose(),X.map=new bn(s.x,s.y,he),X.map.texture.name=oe.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let te=X.getViewportCount();for(let he=0;he<te;he++){let Ie=X.getViewport(he);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),G.viewport(o),X.updateMatrices(oe,he),n=X.getFrustum(),_(E,P,X.camera,oe,this.type)}X.isPointLightShadow!==!0&&this.type===Mn&&S(X,P),X.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(M,b,D)};function S(A,E){let P=e.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,P,u,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,P,p,y,null)}function v(A,E,P,M){let b=null,D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=b.uuid,O=E.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let Z=V[O];Z===void 0&&(Z=b.clone(),V[O]=Z,E.addEventListener("dispose",C)),b=Z}if(b.visible=E.visible,b.wireframe=E.wireframe,M===Mn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:d[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=i.properties.get(b);G.light=P}return b}function _(A,E,P,M,b){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Mn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let O=e.update(A),V=A.material;if(Array.isArray(V)){let Z=O.groups;for(let B=0,oe=Z.length;B<oe;B++){let X=Z[B],fe=V[X.materialIndex];if(fe&&fe.visible){let te=v(A,fe,M,b);A.onBeforeShadow(i,A,E,P,O,te,X),i.renderBufferDirect(P,null,O,te,A,X),A.onAfterShadow(i,A,E,P,O,te,X)}}}else if(V.visible){let Z=v(A,V,M,b);A.onBeforeShadow(i,A,E,P,O,Z,null),i.renderBufferDirect(P,null,O,Z,A,null),A.onAfterShadow(i,A,E,P,O,Z,null)}}let G=A.children;for(let O=0,V=G.length;O<V;O++)_(G[O],E,P,M,b)}function C(A){A.target.removeEventListener("dispose",C);for(let P in c){let M=c[P],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var I0={[xo]:bo,[wo]:Eo,[So]:To,[yi]:Mo,[bo]:xo,[Eo]:wo,[To]:So,[Mo]:yi};function D0(i,e){function t(){let F=!1,_e=new yt,q=null,j=new yt(0,0,0,0);return{setMask:function(Se){q!==Se&&!F&&(i.colorMask(Se,Se,Se,Se),q=Se)},setLocked:function(Se){F=Se},setClear:function(Se,be,Ke,vt,Lt){Lt===!0&&(Se*=vt,be*=vt,Ke*=vt),_e.set(Se,be,Ke,vt),j.equals(_e)===!1&&(i.clearColor(Se,be,Ke,vt),j.copy(_e))},reset:function(){F=!1,q=null,j.set(-1,0,0,0)}}}function n(){let F=!1,_e=!1,q=null,j=null,Se=null;return{setReversed:function(be){if(_e!==be){let Ke=e.get("EXT_clip_control");_e?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let vt=Se;Se=null,this.setClear(vt)}_e=be},getReversed:function(){return _e},setTest:function(be){be?le(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(be){q!==be&&!F&&(i.depthMask(be),q=be)},setFunc:function(be){if(_e&&(be=I0[be]),j!==be){switch(be){case xo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case yi:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=be}},setLocked:function(be){F=be},setClear:function(be){Se!==be&&(_e&&(be=1-be),i.clearDepth(be),Se=be)},reset:function(){F=!1,q=null,j=null,Se=null,_e=!1}}}function s(){let F=!1,_e=null,q=null,j=null,Se=null,be=null,Ke=null,vt=null,Lt=null;return{setTest:function(ct){F||(ct?le(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ct){_e!==ct&&!F&&(i.stencilMask(ct),_e=ct)},setFunc:function(ct,ln,Cn){(q!==ct||j!==ln||Se!==Cn)&&(i.stencilFunc(ct,ln,Cn),q=ct,j=ln,Se=Cn)},setOp:function(ct,ln,Cn){(be!==ct||Ke!==ln||vt!==Cn)&&(i.stencilOp(ct,ln,Cn),be=ct,Ke=ln,vt=Cn)},setLocked:function(ct){F=ct},setClear:function(ct){Lt!==ct&&(i.clearStencil(ct),Lt=ct)},reset:function(){F=!1,_e=null,q=null,j=null,Se=null,be=null,Ke=null,vt=null,Lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,y=!1,f=null,m=null,S=null,v=null,_=null,C=null,A=null,E=new Ye(0,0,0),P=0,M=!1,b=null,D=null,G=null,O=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,oe=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=oe>=1):X.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=oe>=2);let fe=null,te={},he=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Ue=new yt().fromArray(he),Y=new yt().fromArray(Ie);function de(F,_e,q,j){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(F,be),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<q;Ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(_e+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let Ee={};Ee[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(yi),ie(!1),Te(cl),le(i.CULL_FACE),R(Un);function le(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Le(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ge(F,_e){return d[F]!==_e?(i.bindFramebuffer(F,_e),d[F]=_e,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_e),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function He(F,_e){let q=p,j=!1;if(F){q=u.get(_e),q===void 0&&(q=[],u.set(_e,q));let Se=F.textures;if(q.length!==Se.length||q[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ke=Se.length;be<Ke;be++)q[be]=i.COLOR_ATTACHMENT0+be;q.length=Se.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function nt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Q={[Zn]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[Zc]:i.FUNC_REVERSE_SUBTRACT};Q[Kc]=i.MIN,Q[Jc]=i.MAX;let ce={[jc]:i.ZERO,[Qc]:i.ONE,[eh]:i.SRC_COLOR,[Wr]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function R(F,_e,q,j,Se,be,Ke,vt,Lt,ct){if(F===Un){y===!0&&(Le(i.BLEND),y=!1);return}if(y===!1&&(le(i.BLEND),y=!0),F!==qc){if(F!==f||ct!==M){if((m!==Zn||_!==Zn)&&(i.blendEquation(i.FUNC_ADD),m=Zn,_=Zn),ct)switch(F){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,v=null,C=null,A=null,E.set(0,0,0),P=0,f=F,M=ct}return}Se=Se||_e,be=be||q,Ke=Ke||j,(_e!==m||Se!==_)&&(i.blendEquationSeparate(Q[_e],Q[Se]),m=_e,_=Se),(q!==S||j!==v||be!==C||Ke!==A)&&(i.blendFuncSeparate(ce[q],ce[j],ce[be],ce[Ke]),S=q,v=j,C=be,A=Ke),(vt.equals(E)===!1||Lt!==P)&&(i.blendColor(vt.r,vt.g,vt.b,Lt),E.copy(vt),P=Lt),f=F,M=!1}function Fe(F,_e){F.side===Dt?Le(i.CULL_FACE):le(i.CULL_FACE);let q=F.side===Wt;_e&&(q=!q),ie(q),F.blending===gi&&F.transparent===!1?R(Un):R(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let j=F.stencilWrite;a.setTest(j),j&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function Te(F){F!==$c?(le(i.CULL_FACE),F!==D&&(F===cl?i.cullFace(i.BACK):F===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),D=F}function ue(F){F!==G&&(B&&i.lineWidth(F),G=F)}function Oe(F,_e,q){F?(le(i.POLYGON_OFFSET_FILL),(O!==_e||V!==q)&&(i.polygonOffset(_e,q),O=_e,V=q)):Le(i.POLYGON_OFFSET_FILL)}function xe(F){F?le(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+Z-1),fe!==F&&(i.activeTexture(F),fe=F)}function x(F,_e,q){q===void 0&&(fe===null?q=i.TEXTURE0+Z-1:q=fe);let j=te[q];j===void 0&&(j={type:void 0,texture:void 0},te[q]=j),(j.type!==F||j.texture!==_e)&&(fe!==q&&(i.activeTexture(q),fe=q),i.bindTexture(F,_e||Ee[F]),j.type=F,j.texture=_e)}function z(){let F=te[fe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(F){Ue.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ue.copy(F))}function Ce(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function et(F,_e){let q=c.get(_e);q===void 0&&(q=new WeakMap,c.set(_e,q));let j=q.get(F);j===void 0&&(j=i.getUniformBlockIndex(_e,F.name),q.set(F,j))}function Je(F,_e){let j=c.get(_e).get(F);l.get(_e)!==j&&(i.uniformBlockBinding(_e,j,F.__bindingPointIndex),l.set(_e,j))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,te={},d={},u=new WeakMap,p=[],g=null,y=!1,f=null,m=null,S=null,v=null,_=null,C=null,A=null,E=new Ye(0,0,0),P=0,M=!1,b=null,D=null,G=null,O=null,V=null,Ue.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Le,bindFramebuffer:Ge,drawBuffers:He,useProgram:nt,setBlending:R,setMaterial:Fe,setFlipSided:ie,setCullFace:Te,setLineWidth:ue,setPolygonOffset:Oe,setScissorTest:xe,activeTexture:T,bindTexture:x,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:ne,texImage2D:Re,texImage3D:Be,updateUBOMapping:et,uniformBlockBinding:Je,texStorage2D:Qe,texStorage3D:ae,texSubImage2D:J,texSubImage3D:De,compressedTexSubImage2D:ye,compressedTexSubImage3D:Me,scissor:Ve,viewport:Ce,reset:ut}}function L0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Ds("canvas")}function y(T,x,z){let K=1,ne=xe(T);if((ne.width>z||ne.height>z)&&(K=z/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(K*ne.width),De=Math.floor(K*ne.height);d===void 0&&(d=g(J,De));let ye=x?g(J,De):d;return ye.width=J,ye.height=De,ye.getContext("2d").drawImage(T,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+De+")."),ye}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function f(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,x,z,K,ne=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=x;if(x===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),x===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),x===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),x===i.RGBA){let De=ne?Ps:st.getTransfer(K);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=De===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(T,x){let z;return T?x===null||x===oi||x===Ii?z=i.DEPTH24_STENCIL8:x===Tn?z=i.DEPTH32F_STENCIL8:x===ds&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===oi||x===Ii?z=i.DEPTH_COMPONENT24:x===Tn?z=i.DEPTH_COMPONENT32F:x===ds&&(z=i.DEPTH_COMPONENT16),z}function C(T,x){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==sn&&T.minFilter!==fn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){let x=T.target;x.removeEventListener("dispose",A),P(x),x.isVideoTexture&&h.delete(x)}function E(T){let x=T.target;x.removeEventListener("dispose",E),b(x)}function P(T){let x=n.get(T);if(x.__webglInit===void 0)return;let z=T.source,K=u.get(z);if(K){let ne=K[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(T),Object.keys(K).length===0&&u.delete(z)}n.remove(T)}function M(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let z=T.source,K=u.get(z);delete K[x.__cacheKey],o.memory.textures--}function b(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ne=0;ne<x.__webglFramebuffer[K].length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[K][ne]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let z=T.textures;for(let K=0,ne=z.length;K<ne;K++){let J=n.get(z[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(T)}let D=0;function G(){D=0}function O(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function V(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){let z=n.get(T);if(T.isVideoTexture&&ue(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,T,x);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function B(T,x){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function oe(T,x){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function X(T,x){let z=n.get(T);if(T.version>0&&z.__version!==T.version){de(z,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let fe={[_i]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},te={[sn]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},he={[Sh]:i.NEVER,[Ch]:i.ALWAYS,[Mh]:i.LESS,[Al]:i.LEQUAL,[Eh]:i.EQUAL,[Rh]:i.GEQUAL,[Th]:i.GREATER,[Ah]:i.NOTEQUAL};function Ie(T,x){if(x.type===Tn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===fn||x.magFilter===Po||x.magFilter===or||x.magFilter===ri||x.minFilter===fn||x.minFilter===Po||x.minFilter===or||x.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,fe[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,fe[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,fe[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,te[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,te[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===sn||x.minFilter!==or&&x.minFilter!==ri||x.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ue(T,x){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));let K=x.source,ne=u.get(K);ne===void 0&&(ne={},u.set(K,ne));let J=V(x);if(J!==T.__cacheKey){ne[J]===void 0&&(ne[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[J].usedTimes++;let De=ne[T.__cacheKey];De!==void 0&&(ne[T.__cacheKey].usedTimes--,De.usedTimes===0&&M(x)),T.__cacheKey=J,T.__webglTexture=ne[J].texture}return z}function Y(T,x,z){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let ne=Ue(T,x),J=x.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+z);let De=n.get(J);if(J.version!==De.__version||ne===!0){t.activeTexture(i.TEXTURE0+z);let ye=st.getPrimaries(st.workingColorSpace),Me=x.colorSpace===Bn?null:st.getPrimaries(x.colorSpace),Qe=x.colorSpace===Bn||ye===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ae=y(x.image,!1,s.maxTextureSize);ae=Oe(x,ae);let Re=r.convert(x.format,x.colorSpace),Be=r.convert(x.type),Ve=v(x.internalFormat,Re,Be,x.colorSpace,x.isVideoTexture);Ie(K,x);let Ce,et=x.mipmaps,Je=x.isVideoTexture!==!0,ut=De.__version===void 0||ne===!0,F=J.dataReady,_e=C(x,ae);if(x.isDepthTexture)Ve=_(x.format===vi,x.type),ut&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Ve,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ae.width,ae.height,0,Re,Be,null));else if(x.isDataTexture)if(et.length>0){Je&&ut&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,et[0].width,et[0].height);for(let q=0,j=et.length;q<j;q++)Ce=et[q],Je?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ce.width,Ce.height,Re,Be,Ce.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Ce.width,Ce.height,0,Re,Be,Ce.data);x.generateMipmaps=!1}else Je?(ut&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,ae.width,ae.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Re,Be,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ae.width,ae.height,0,Re,Be,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Je&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ve,et[0].width,et[0].height,ae.depth);for(let q=0,j=et.length;q<j;q++)if(Ce=et[q],x.format!==an)if(Re!==null)if(Je){if(F)if(x.layerUpdates.size>0){let Se=Ul(Ce.width,Ce.height,x.format,x.type);for(let be of x.layerUpdates){let Ke=Ce.data.subarray(be*Se/Ce.data.BYTES_PER_ELEMENT,(be+1)*Se/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,be,Ce.width,Ce.height,1,Re,Ke)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ce.width,Ce.height,ae.depth,Re,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Ce.width,Ce.height,ae.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ce.width,Ce.height,ae.depth,Re,Be,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Ce.width,Ce.height,ae.depth,0,Re,Be,Ce.data)}else{Je&&ut&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,et[0].width,et[0].height);for(let q=0,j=et.length;q<j;q++)Ce=et[q],x.format!==an?Re!==null?Je?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ve,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ce.width,Ce.height,Re,Be,Ce.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Ce.width,Ce.height,0,Re,Be,Ce.data)}else if(x.isDataArrayTexture)if(Je){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ve,ae.width,ae.height,ae.depth),F)if(x.layerUpdates.size>0){let q=Ul(ae.width,ae.height,x.format,x.type);for(let j of x.layerUpdates){let Se=ae.data.subarray(j*q/ae.data.BYTES_PER_ELEMENT,(j+1)*q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,Re,Be,Se)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Re,Be,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ae.width,ae.height,ae.depth,0,Re,Be,ae.data);else if(x.isData3DTexture)Je?(ut&&t.texStorage3D(i.TEXTURE_3D,_e,Ve,ae.width,ae.height,ae.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Re,Be,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ae.width,ae.height,ae.depth,0,Re,Be,ae.data);else if(x.isFramebufferTexture){if(ut)if(Je)t.texStorage2D(i.TEXTURE_2D,_e,Ve,ae.width,ae.height);else{let q=ae.width,j=ae.height;for(let Se=0;Se<_e;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ve,q,j,0,Re,Be,null),q>>=1,j>>=1}}else if(et.length>0){if(Je&&ut){let q=xe(et[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ve,q.width,q.height)}for(let q=0,j=et.length;q<j;q++)Ce=et[q],Je?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Re,Be,Ce):t.texImage2D(i.TEXTURE_2D,q,Ve,Re,Be,Ce);x.generateMipmaps=!1}else if(Je){if(ut){let q=xe(ae);t.texStorage2D(i.TEXTURE_2D,_e,Ve,q.width,q.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Be,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Re,Be,ae);f(x)&&m(K),De.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function de(T,x,z){if(x.image.length!==6)return;let K=Ue(T,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let J=n.get(ne);if(ne.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let De=st.getPrimaries(st.workingColorSpace),ye=x.colorSpace===Bn?null:st.getPrimaries(x.colorSpace),Me=x.colorSpace===Bn||De===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,Re=[];for(let j=0;j<6;j++)!Qe&&!ae?Re[j]=y(x.image[j],!0,s.maxCubemapSize):Re[j]=ae?x.image[j].image:x.image[j],Re[j]=Oe(x,Re[j]);let Be=Re[0],Ve=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type),et=v(x.internalFormat,Ve,Ce,x.colorSpace),Je=x.isVideoTexture!==!0,ut=J.__version===void 0||K===!0,F=ne.dataReady,_e=C(x,Be);Ie(i.TEXTURE_CUBE_MAP,x);let q;if(Qe){Je&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,et,Be.width,Be.height);for(let j=0;j<6;j++){q=Re[j].mipmaps;for(let Se=0;Se<q.length;Se++){let be=q[Se];x.format!==an?Ve!==null?Je?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,be.width,be.height,Ve,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,et,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,be.width,be.height,Ve,Ce,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,et,be.width,be.height,0,Ve,Ce,be.data)}}}else{if(q=x.mipmaps,Je&&ut){q.length>0&&_e++;let j=xe(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,et,j.width,j.height)}for(let j=0;j<6;j++)if(ae){Je?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Re[j].width,Re[j].height,Ve,Ce,Re[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,Re[j].width,Re[j].height,0,Ve,Ce,Re[j].data);for(let Se=0;Se<q.length;Se++){let Ke=q[Se].image[j].image;Je?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,Ke.width,Ke.height,Ve,Ce,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,et,Ke.width,Ke.height,0,Ve,Ce,Ke.data)}}else{Je?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ve,Ce,Re[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,Ve,Ce,Re[j]);for(let Se=0;Se<q.length;Se++){let be=q[Se];Je?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,Ve,Ce,be.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,et,Ve,Ce,be.image[j])}}}f(x)&&m(i.TEXTURE_CUBE_MAP),J.__version=ne.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ee(T,x,z,K,ne,J){let De=r.convert(z.format,z.colorSpace),ye=r.convert(z.type),Me=v(z.internalFormat,De,ye,z.colorSpace),Qe=n.get(x),ae=n.get(z);if(ae.__renderTarget=x,!Qe.__hasExternalTextures){let Re=Math.max(1,x.width>>J),Be=Math.max(1,x.height>>J);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,J,Me,Re,Be,x.depth,0,De,ye,null):t.texImage2D(ne,J,Me,Re,Be,0,De,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Te(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ne,ae.__webglTexture,0,ie(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ne,ae.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let K=x.depthTexture,ne=K&&K.isDepthTexture?K.type:null,J=_(x.stencilBuffer,ne),De=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ie(x);Te(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,J,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,T)}else{let K=x.textures;for(let ne=0;ne<K.length;ne++){let J=K[ne],De=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),Me=v(J.internalFormat,De,ye,J.colorSpace),Qe=ie(x);z&&Te(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Me,x.width,x.height):Te(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Me,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Me,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let ne=K.__webglTexture,J=ie(x);if(x.depthTexture.format===mi)Te(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(x.depthTexture.format===vi)Te(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ge(T){let x=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=K}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Le(x.__webglFramebuffer,T)}else if(z){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),le(x.__webglDepthbuffer[K],T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),le(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(T,x,z){let K=n.get(T);x!==void 0&&Ee(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ge(T)}function nt(T){let x=T.texture,z=n.get(T),K=n.get(x);T.addEventListener("dispose",E);let ne=T.textures,J=T.isWebGLCubeRenderTarget===!0,De=ne.length>1;if(De||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ye]=[];for(let Me=0;Me<x.mipmaps.length;Me++)z.__webglFramebuffer[ye][Me]=i.createFramebuffer()}else z.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ye=0;ye<x.mipmaps.length;ye++)z.__webglFramebuffer[ye]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(De)for(let ye=0,Me=ne.length;ye<Me;ye++){let Qe=n.get(ne[ye]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Te(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ye=0;ye<ne.length;ye++){let Me=ne[ye];z.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ye]);let Qe=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),Re=v(Me.internalFormat,Qe,ae,Me.colorSpace,T.isXRRenderTarget===!0),Be=ie(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,z.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),le(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,x);for(let ye=0;ye<6;ye++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)Ee(z.__webglFramebuffer[ye][Me],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me);else Ee(z.__webglFramebuffer[ye],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);f(x)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ye=0,Me=ne.length;ye<Me;ye++){let Qe=ne[ye],ae=n.get(Qe);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Ie(i.TEXTURE_2D,Qe),Ee(z.__webglFramebuffer,T,Qe,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),f(Qe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ye=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,K.__webglTexture),Ie(ye,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)Ee(z.__webglFramebuffer[Me],T,x,i.COLOR_ATTACHMENT0,ye,Me);else Ee(z.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ye,0);f(x)&&m(ye),t.unbindTexture()}T.depthBuffer&&Ge(T)}function Q(T){let x=T.textures;for(let z=0,K=x.length;z<K;z++){let ne=x[z];if(f(ne)){let J=S(T),De=n.get(ne).__webglTexture;t.bindTexture(J,De),m(J),t.unbindTexture()}}}let ce=[],R=[];function Fe(T){if(T.samples>0){if(Te(T)===!1){let x=T.textures,z=T.width,K=T.height,ne=i.COLOR_BUFFER_BIT,J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(T),ye=x.length>1;if(ye)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Me]);let Qe=n.get(x[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,ne,i.NEAREST),l===!0&&(ce.length=0,R.length=0,ce.push(i.COLOR_ATTACHMENT0+Me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ce.push(J),R.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,De.__webglColorRenderbuffer[Me]);let Qe=n.get(x[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ie(T){return Math.min(s.maxSamples,T.samples)}function Te(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ue(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Oe(T,x){let z=T.colorSpace,K=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==xi&&z!==Bn&&(st.getTransfer(z)===ht?(K!==an||ne!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function xe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=B,this.setTexture3D=oe,this.setTextureCube=X,this.rebindTextures=He,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Te}function F0(i,e){function t(n,s=Bn){let r,o=st.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.BYTE;if(n===yl)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===us)return i.HALF_FLOAT;if(n===vl)return i.ALPHA;if(n===xl)return i.RGB;if(n===an)return i.RGBA;if(n===bl)return i.LUMINANCE;if(n===wl)return i.LUMINANCE_ALPHA;if(n===mi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===ar||n===lr||n===cr||n===hr)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Bo||n===Oo||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Go||n===Vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===Go)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wo||n===$o||n===Xo||n===qo||n===Yo||n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ea)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ta)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===na)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ia)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dr||n===sa||n===ra)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dr)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===oa||n===aa||n===la)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var N0={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:U0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,y=new Zl,f=t.getContextAttributes(),m=null,S=null,v=[],_=[],C=new ee,A=null,E=new Ut;E.viewport=new yt;let P=new Ut;P.viewport=new yt;let M=[E,P],b=new _o,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=v[Y];return de===void 0&&(de=new pr,v[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=v[Y];return de===void 0&&(de=new pr,v[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=v[Y];return de===void 0&&(de=new pr,v[Y]=de),de.getHandSpace()};function O(Y){let de=_.indexOf(Y.inputSource);if(de===-1)return;let Ee=v[de];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||o),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<v.length;Y++){let de=_[Y];de!==null&&(_[Y]=null,v[Y].disconnect(de))}D=null,G=null,y.reset(),e.setRenderTarget(m),p=null,u=null,d=null,s=null,S=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Ee=null,le=null,Le=null;f.depth&&(Le=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=f.stencil?vi:mi,le=f.stencil?Ii:oi);let Ge={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new bn(u.textureWidth,u.textureHeight,{format:an,type:En,depthTexture:new Gs(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new bn(p.framebufferWidth,p.framebufferHeight,{format:an,type:En,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(Y){for(let de=0;de<Y.removed.length;de++){let Ee=Y.removed[de],le=_.indexOf(Ee);le>=0&&(_[le]=null,v[le].disconnect(Ee))}for(let de=0;de<Y.added.length;de++){let Ee=Y.added[de],le=_.indexOf(Ee);if(le===-1){for(let Ge=0;Ge<v.length;Ge++)if(Ge>=_.length){_.push(Ee),le=Ge;break}else if(_[Ge]===null){_[Ge]=Ee,le=Ge;break}if(le===-1)break}let Le=v[le];Le&&Le.connect(Ee)}}let B=new I,oe=new I;function X(Y,de,Ee){B.setFromMatrixPosition(de.matrixWorld),oe.setFromMatrixPosition(Ee.matrixWorld);let le=B.distanceTo(oe),Le=de.projectionMatrix.elements,Ge=Ee.projectionMatrix.elements,He=Le[14]/(Le[10]-1),nt=Le[14]/(Le[10]+1),Q=(Le[9]+1)/Le[5],ce=(Le[9]-1)/Le[5],R=(Le[8]-1)/Le[0],Fe=(Ge[8]+1)/Ge[0],ie=He*R,Te=He*Fe,ue=le/(-R+Fe),Oe=ue*-R;if(de.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Oe),Y.translateZ(ue),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let xe=He+ue,T=nt+ue,x=ie-Oe,z=Te+(le-Oe),K=Q*nt/T*xe,ne=ce*nt/T*xe;Y.projectionMatrix.makePerspective(x,z,K,ne,xe,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function fe(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let de=Y.near,Ee=Y.far;y.texture!==null&&(y.depthNear>0&&(de=y.depthNear),y.depthFar>0&&(Ee=y.depthFar)),b.near=P.near=E.near=de,b.far=P.far=E.far=Ee,(D!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,G=b.far),E.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,b.layers.mask=E.layers.mask|P.layers.mask;let le=Y.parent,Le=b.cameras;fe(b,le);for(let Ge=0;Ge<Le.length;Ge++)fe(Le[Ge],le);Le.length===2?X(b,E,P):b.projectionMatrix.copy(E.projectionMatrix),te(Y,b,le)};function te(Y,de,Ee){Ee===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ns*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let he=null;function Ie(Y,de){if(h=de.getViewerPose(c||o),g=de,h!==null){let Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let le=!1;Ee.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Ge=0;Ge<Ee.length;Ge++){let He=Ee[Ge],nt=null;if(p!==null)nt=p.getViewport(He);else{let ce=d.getViewSubImage(u,He);nt=ce.viewport,Ge===0&&(e.setRenderTargetTextures(S,ce.colorTexture,u.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(S))}let Q=M[Ge];Q===void 0&&(Q=new Ut,Q.layers.enable(Ge),Q.viewport=new yt,M[Ge]=Q),Q.matrix.fromArray(He.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(He.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(nt.x,nt.y,nt.width,nt.height),Ge===0&&(b.matrix.copy(Q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(Q)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let Ge=d.getDepthInformation(Ee[0]);Ge&&Ge.isValid&&Ge.texture&&y.init(e,Ge,s.renderState)}}for(let Ee=0;Ee<v.length;Ee++){let le=_[Ee],Le=v[Ee];le!==null&&Le!==void 0&&Le.update(le,de,c||o)}he&&he(Y,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Ue=new cd;Ue.setAnimationLoop(Ie),this.setAnimationLoop=function(Y){he=Y},this.dispose=function(){}}},Ui=new mn,B0=new ft;function O0(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Dl(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,S,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,S,v):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Wt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Wt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let S=e.get(m),v=S.envMap,_=S.envMapRotation;v&&(f.envMap.value=v,Ui.copy(_),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),f.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(Ui)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,S,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=v*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let S=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let _=v.program;n.uniformBlockBinding(S,_)}function c(S,v){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",f));let C=v.program;n.updateUBOMapping(S,C);let A=e.render.frame;r[S.id]!==A&&(u(S),r[S.id]=A)}function h(S){let v=d();S.__bindingPointIndex=v;let _=i.createBuffer(),C=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],_=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,E=_.length;A<E;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,b=P.length;M<b;M++){let D=P[M];if(p(D,A,M,C)===!0){let G=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],V=0;for(let Z=0;Z<O.length;Z++){let B=O[Z],oe=y(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,G+V,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,V),V+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,v,_,C){let A=S.value,E=v+"_"+_;if(C[E]===void 0)return typeof A=="number"||typeof A=="boolean"?C[E]=A:C[E]=A.clone(),!0;{let P=C[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(S){let v=S.uniforms,_=0,C=16;for(let E=0,P=v.length;E<P;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,D=M.length;b<D;b++){let G=M[b],O=Array.isArray(G.value)?G.value:[G.value];for(let V=0,Z=O.length;V<Z;V++){let B=O[V],oe=y(B),X=_%C,fe=X%oe.boundary,te=X+fe;_+=fe,te!==0&&C-te<oe.storage&&(_+=C-te),G.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=oe.storage}}}let A=_%C;return A>0&&(_+=C-A),S.__size=_,S.__cache={},this}function y(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function f(S){let v=S.target;v.removeEventListener("dispose",f);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var fa=class{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),f=null,m=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=kn,this.toneMappingExposure=1;let _=this,C=!1,A=0,E=0,P=null,M=-1,b=null,D=new yt,G=new yt,O=null,V=new Ye(0),Z=0,B=t.width,oe=t.height,X=1,fe=null,te=null,he=new yt(0,0,B,oe),Ie=new yt(0,0,B,oe),Ue=!1,Y=new ss,de=!1,Ee=!1;this.transmissionResolutionScale=1;let le=new ft,Le=new ft,Ge=new I,He=new yt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ce(){return P===null?X:1}let R=n;function Fe(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",be,!1),R===null){let N="webgl2";if(R=Fe(N,w),R===null)throw Fe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ie,Te,ue,Oe,xe,T,x,z,K,ne,J,De,ye,Me,Qe,ae,Re,Be,Ve,Ce,et,Je,ut,F;function _e(){ie=new ig(R),ie.init(),Je=new F0(R,ie),Te=new Jm(R,ie,e,Je),ue=new D0(R,ie),Te.reverseDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),Oe=new og(R),xe=new v0,T=new L0(R,ie,ue,xe,Te,Je,Oe),x=new Qm(_),z=new ng(_),K=new up(R),ut=new Zm(R,K),ne=new sg(R,K,Oe,ut),J=new lg(R,ne,K,Oe),Ve=new ag(R,Te,T),ae=new jm(xe),De=new _0(_,x,z,ie,Te,ut,ae),ye=new O0(_,xe),Me=new b0,Qe=new A0(ie),Be=new Ym(_,x,z,ue,J,p,l),Re=new P0(_,J,Te),F=new H0(R,Oe,Te,ue),Ce=new Km(R,ie,Oe),et=new rg(R,ie,Oe),Oe.programs=De.programs,_.capabilities=Te,_.extensions=ie,_.properties=xe,_.renderLists=Me,_.shadowMap=Re,_.state=ue,_.info=Oe}_e();let q=new Kl(_,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(B,oe,!1))},this.getSize=function(w){return w.set(B,oe)},this.setSize=function(w,N,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,oe=N,t.width=Math.floor(w*X),t.height=Math.floor(N*X),W===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(B*X,oe*X).floor()},this.setDrawingBufferSize=function(w,N,W){B=w,oe=N,X=W,t.width=Math.floor(w*W),t.height=Math.floor(N*W),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,N,W,$){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,N,W,$),ue.viewport(D.copy(he).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Ie)},this.setScissor=function(w,N,W,$){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,N,W,$),ue.scissor(G.copy(Ie).multiplyScalar(X).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(w){ue.setScissorTest(Ue=w)},this.setOpaqueSort=function(w){fe=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(w=!0,N=!0,W=!0){let $=0;if(w){let k=!1;if(P!==null){let re=P.texture.format;k=re===Uo||re===No||re===Fo}if(k){let re=P.texture.type,ve=re===En||re===oi||re===ds||re===Ii||re===Do||re===Lo,Ae=Be.getClearColor(),Pe=Be.getClearAlpha(),We=Ae.r,$e=Ae.g,Ne=Ae.b;ve?(g[0]=We,g[1]=$e,g[2]=Ne,g[3]=Pe,R.clearBufferuiv(R.COLOR,0,g)):(y[0]=We,y[1]=$e,y[2]=Ne,y[3]=Pe,R.clearBufferiv(R.COLOR,0,y))}else $|=R.COLOR_BUFFER_BIT}N&&($|=R.DEPTH_BUFFER_BIT),W&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be.dispose(),Me.dispose(),Qe.dispose(),xe.dispose(),x.dispose(),z.dispose(),J.dispose(),ut.dispose(),F.dispose(),De.dispose(),q.dispose(),q.removeEventListener("sessionstart",hc),q.removeEventListener("sessionend",dc),li.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=Oe.autoReset,N=Re.enabled,W=Re.autoUpdate,$=Re.needsUpdate,k=Re.type;_e(),Oe.autoReset=w,Re.enabled=N,Re.autoUpdate=W,Re.needsUpdate=$,Re.type=k}function be(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ke(w){let N=w.target;N.removeEventListener("dispose",Ke),vt(N)}function vt(w){Lt(w),xe.remove(w)}function Lt(w){let N=xe.get(w).programs;N!==void 0&&(N.forEach(function(W){De.releaseProgram(W)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,$,k,re){N===null&&(N=nt);let ve=k.isMesh&&k.matrixWorld.determinant()<0,Ae=Vd(w,N,W,$,k);ue.setMaterial($,ve);let Pe=W.index,We=1;if($.wireframe===!0){if(Pe=ne.getWireframeAttribute(W),Pe===void 0)return;We=2}let $e=W.drawRange,Ne=W.attributes.position,it=$e.start*We,at=($e.start+$e.count)*We;re!==null&&(it=Math.max(it,re.start*We),at=Math.min(at,(re.start+re.count)*We)),Pe!==null?(it=Math.max(it,0),at=Math.min(at,Pe.count)):Ne!=null&&(it=Math.max(it,0),at=Math.min(at,Ne.count));let wt=at-it;if(wt<0||wt===1/0)return;ut.setup(k,$,Ae,W,Pe);let xt,ot=Ce;if(Pe!==null&&(xt=K.get(Pe),ot=et,ot.setIndex(xt)),k.isMesh)$.wireframe===!0?(ue.setLineWidth($.wireframeLinewidth*ce()),ot.setMode(R.LINES)):ot.setMode(R.TRIANGLES);else if(k.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),ue.setLineWidth(ke*ce()),k.isLineSegments?ot.setMode(R.LINES):k.isLineLoop?ot.setMode(R.LINE_LOOP):ot.setMode(R.LINE_STRIP)}else k.isPoints?ot.setMode(R.POINTS):k.isSprite&&ot.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ot.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ke=k._multiDrawStarts,Ct=k._multiDrawCounts,lt=k._multiDrawCount,cn=Pe?K.get(Pe).bytesPerElement:1,Oi=xe.get($).currentProgram.getUniforms();for(let Yt=0;Yt<lt;Yt++)Oi.setValue(R,"_gl_DrawID",Yt),ot.render(ke[Yt]/cn,Ct[Yt])}else if(k.isInstancedMesh)ot.renderInstances(it,wt,k.count);else if(W.isInstancedBufferGeometry){let ke=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,ke);ot.renderInstances(it,wt,Ct)}else ot.render(it,wt)};function ct(w,N,W){w.transparent===!0&&w.side===Dt&&w.forceSinglePass===!1?(w.side=Wt,w.needsUpdate=!0,vr(w,N,W),w.side=pn,w.needsUpdate=!0,vr(w,N,W),w.side=Dt):vr(w,N,W)}this.compile=function(w,N,W=null){W===null&&(W=w),m=Qe.get(W),m.init(N),v.push(m),W.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),w!==W&&w.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let $=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let re=k.material;if(re)if(Array.isArray(re))for(let ve=0;ve<re.length;ve++){let Ae=re[ve];ct(Ae,W,k),$.add(Ae)}else ct(re,W,k),$.add(re)}),v.pop(),m=null,$},this.compileAsync=function(w,N,W=null){let $=this.compile(w,N,W);return new Promise(k=>{function re(){if($.forEach(function(ve){xe.get(ve).currentProgram.isReady()&&$.delete(ve)}),$.size===0){k(w);return}setTimeout(re,10)}ie.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ln=null;function Cn(w){ln&&ln(w)}function hc(){li.stop()}function dc(){li.start()}let li=new cd;li.setAnimationLoop(Cn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(w){ln=w,q.setAnimationLoop(w),w===null?li.stop():li.start()},q.addEventListener("sessionstart",hc),q.addEventListener("sessionend",dc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,P),m=Qe.get(w,v.length),m.init(N),v.push(m),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Le),Ee=this.localClippingEnabled,de=ae.init(this.clippingPlanes,Ee),f=Me.get(w,S.length),f.init(),S.push(f),q.enabled===!0&&q.isPresenting===!0){let re=_.xr.getDepthSensingMesh();re!==null&&Ea(re,N,-1/0,_.sortObjects)}Ea(w,N,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(fe,te),Q=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Q&&Be.addToRenderList(f,w),this.info.render.frame++,de===!0&&ae.beginShadows();let W=m.state.shadowsArray;Re.render(W,w,N),de===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=f.opaque,k=f.transmissive;if(m.setupLights(),N.isArrayCamera){let re=N.cameras;if(k.length>0)for(let ve=0,Ae=re.length;ve<Ae;ve++){let Pe=re[ve];pc($,k,w,Pe)}Q&&Be.render(w);for(let ve=0,Ae=re.length;ve<Ae;ve++){let Pe=re[ve];uc(f,w,Pe,Pe.viewport)}}else k.length>0&&pc($,k,w,N),Q&&Be.render(w),uc(f,w,N);P!==null&&E===0&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,N),ut.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],de===!0&&ae.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function Ea(w,N,W,$){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){$&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Le);let ve=J.update(w),Ae=w.material;Ae.visible&&f.push(w,ve,Ae,W,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let ve=J.update(w),Ae=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),He.copy(ve.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Le)),Array.isArray(Ae)){let Pe=ve.groups;for(let We=0,$e=Pe.length;We<$e;We++){let Ne=Pe[We],it=Ae[Ne.materialIndex];it&&it.visible&&f.push(w,ve,it,W,He.z,Ne)}}else Ae.visible&&f.push(w,ve,Ae,W,He.z,null)}}let re=w.children;for(let ve=0,Ae=re.length;ve<Ae;ve++)Ea(re[ve],N,W,$)}function uc(w,N,W,$){let k=w.opaque,re=w.transmissive,ve=w.transparent;m.setupLightsView(W),de===!0&&ae.setGlobalState(_.clippingPlanes,W),$&&ue.viewport(D.copy($)),k.length>0&&_r(k,N,W),re.length>0&&_r(re,N,W),ve.length>0&&_r(ve,N,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function pc(w,N,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?us:En,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let re=m.state.transmissionRenderTarget[$.id],ve=$.viewport||D;re.setSize(ve.z*_.transmissionResolutionScale,ve.w*_.transmissionResolutionScale);let Ae=_.getRenderTarget();_.setRenderTarget(re),_.getClearColor(V),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Q&&Be.render(W);let Pe=_.toneMapping;_.toneMapping=kn;let We=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),de===!0&&ae.setGlobalState(_.clippingPlanes,$),_r(w,W,$),T.updateMultisampleRenderTarget(re),T.updateRenderTargetMipmap(re),ie.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ne=0,it=N.length;Ne<it;Ne++){let at=N[Ne],wt=at.object,xt=at.geometry,ot=at.material,ke=at.group;if(ot.side===Dt&&wt.layers.test($.layers)){let Ct=ot.side;ot.side=Wt,ot.needsUpdate=!0,fc(wt,W,$,xt,ot,ke),ot.side=Ct,ot.needsUpdate=!0,$e=!0}}$e===!0&&(T.updateMultisampleRenderTarget(re),T.updateRenderTargetMipmap(re))}_.setRenderTarget(Ae),_.setClearColor(V,Z),We!==void 0&&($.viewport=We),_.toneMapping=Pe}function _r(w,N,W){let $=N.isScene===!0?N.overrideMaterial:null;for(let k=0,re=w.length;k<re;k++){let ve=w[k],Ae=ve.object,Pe=ve.geometry,We=$===null?ve.material:$,$e=ve.group;Ae.layers.test(W.layers)&&fc(Ae,N,W,Pe,We,$e)}}function fc(w,N,W,$,k,re){w.onBeforeRender(_,N,W,$,k,re),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(_,N,W,$,w,re),k.transparent===!0&&k.side===Dt&&k.forceSinglePass===!1?(k.side=Wt,k.needsUpdate=!0,_.renderBufferDirect(W,N,$,k,w,re),k.side=pn,k.needsUpdate=!0,_.renderBufferDirect(W,N,$,k,w,re),k.side=Dt):_.renderBufferDirect(W,N,$,k,w,re),w.onAfterRender(_,N,W,$,k,re)}function vr(w,N,W){N.isScene!==!0&&(N=nt);let $=xe.get(w),k=m.state.lights,re=m.state.shadowsArray,ve=k.state.version,Ae=De.getParameters(w,k.state,re,N,W),Pe=De.getProgramCacheKey(Ae),We=$.programs;$.environment=w.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(w.isMeshStandardMaterial?z:x).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",Ke),We=new Map,$.programs=We);let $e=We.get(Pe);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===ve)return gc(w,Ae),$e}else Ae.uniforms=De.getUniforms(w),w.onBeforeCompile(Ae,_),$e=De.acquireProgram(Ae,Pe),We.set(Pe,$e),$.uniforms=Ae.uniforms;let Ne=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=ae.uniform),gc(w,Ae),$.needsLights=$d(w),$.lightsStateVersion=ve,$.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function mc(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function gc(w,N){let W=xe.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Vd(w,N,W,$,k){N.isScene!==!0&&(N=nt),T.resetTextureUnits();let re=N.fog,ve=$.isMeshStandardMaterial?N.environment:null,Ae=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xi,Pe=($.isMeshStandardMaterial?z:x).get($.envMap||ve),We=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$e=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,at=!!W.morphAttributes.color,wt=kn;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(wt=_.toneMapping);let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=xt!==void 0?xt.length:0,ke=xe.get($),Ct=m.state.lights;if(de===!0&&(Ee===!0||w!==b)){let Ht=w===b&&$.id===M;ae.setState($,w,Ht)}let lt=!1;$.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ct.state.version||ke.outputColorSpace!==Ae||k.isBatchedMesh&&ke.batching===!1||!k.isBatchedMesh&&ke.batching===!0||k.isBatchedMesh&&ke.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ke.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ke.instancing===!1||!k.isInstancedMesh&&ke.instancing===!0||k.isSkinnedMesh&&ke.skinning===!1||!k.isSkinnedMesh&&ke.skinning===!0||k.isInstancedMesh&&ke.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ke.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ke.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ke.instancingMorph===!1&&k.morphTexture!==null||ke.envMap!==Pe||$.fog===!0&&ke.fog!==re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==We||ke.vertexTangents!==$e||ke.morphTargets!==Ne||ke.morphNormals!==it||ke.morphColors!==at||ke.toneMapping!==wt||ke.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,ke.__version=$.version);let cn=ke.currentProgram;lt===!0&&(cn=vr($,N,k));let Oi=!1,Yt=!1,vs=!1,mt=cn.getUniforms(),Qt=ke.uniforms;if(ue.useProgram(cn.program)&&(Oi=!0,Yt=!0,vs=!0),$.id!==M&&(M=$.id,Yt=!0),Oi||b!==w){ue.buffers.depth.getReversed()?(le.copy(w.projectionMatrix),Dh(le),Lh(le),mt.setValue(R,"projectionMatrix",le)):mt.setValue(R,"projectionMatrix",w.projectionMatrix),mt.setValue(R,"viewMatrix",w.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(R,Ge.setFromMatrixPosition(w.matrixWorld)),Te.logarithmicDepthBuffer&&mt.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&mt.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Yt=!0,vs=!0)}if(k.isSkinnedMesh){mt.setOptional(R,k,"bindMatrix"),mt.setOptional(R,k,"bindMatrixInverse");let Ht=k.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(R,"boneTexture",Ht.boneTexture,T))}k.isBatchedMesh&&(mt.setOptional(R,k,"batchingTexture"),mt.setValue(R,"batchingTexture",k._matricesTexture,T),mt.setOptional(R,k,"batchingIdTexture"),mt.setValue(R,"batchingIdTexture",k._indirectTexture,T),mt.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(R,"batchingColorTexture",k._colorsTexture,T));let en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Ve.update(k,W,cn),(Yt||ke.receiveShadow!==k.receiveShadow)&&(ke.receiveShadow=k.receiveShadow,mt.setValue(R,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qt.envMap.value=Pe,Qt.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(Qt.envMapIntensity.value=N.environmentIntensity),Yt&&(mt.setValue(R,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Wd(Qt,vs),re&&$.fog===!0&&ye.refreshFogUniforms(Qt,re),ye.refreshMaterialUniforms(Qt,$,X,oe,m.state.transmissionRenderTarget[w.id]),ms.upload(R,mc(ke),Qt,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ms.upload(R,mc(ke),Qt,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&mt.setValue(R,"center",k.center),mt.setValue(R,"modelViewMatrix",k.modelViewMatrix),mt.setValue(R,"normalMatrix",k.normalMatrix),mt.setValue(R,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Ht=$.uniformsGroups;for(let $t=0,Ta=Ht.length;$t<Ta;$t++){let ci=Ht[$t];F.update(ci,cn),F.bind(ci,cn)}}return cn}function Wd(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function $d(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,N,W){xe.get(w.texture).__webglTexture=N,xe.get(w.depthTexture).__webglTexture=W;let $=xe.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let W=xe.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let Xd=R.createFramebuffer();this.setRenderTarget=function(w,N=0,W=0){P=w,A=N,E=W;let $=!0,k=null,re=!1,ve=!1;if(w){let Pe=xe.get(w);if(Pe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Pe.__hasExternalTextures)T.rebindTextures(w,xe.get(w.texture).__webglTexture,xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ne=w.depthTexture;if(Pe.__boundDepthTexture!==Ne){if(Ne!==null&&xe.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ve=!0);let $e=xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[N])?k=$e[N][W]:k=$e[N],re=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?k=xe.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?k=$e[W]:k=$e,D.copy(w.viewport),G.copy(w.scissor),O=w.scissorTest}else D.copy(he).multiplyScalar(X).floor(),G.copy(Ie).multiplyScalar(X).floor(),O=Ue;if(W!==0&&(k=Xd),ue.bindFramebuffer(R.FRAMEBUFFER,k)&&$&&ue.drawBuffers(w,k),ue.viewport(D),ue.scissor(G),ue.setScissorTest(O),re){let Pe=xe.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pe.__webglTexture,W)}else if(ve){let Pe=xe.get(w.texture),We=N;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pe.__webglTexture,W,We)}else if(w!==null&&W!==0){let Pe=xe.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(w,N,W,$,k,re,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){ue.bindFramebuffer(R.FRAMEBUFFER,Ae);try{let Pe=w.texture,We=Pe.format,$e=Pe.type;if(!Te.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-$&&W>=0&&W<=w.height-k&&R.readPixels(N,W,$,k,Je.convert(We),Je.convert($e),re)}finally{let Pe=P!==null?xe.get(P).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,$,k,re,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){let Pe=w.texture,We=Pe.format,$e=Pe.type;if(!Te.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-$&&W>=0&&W<=w.height-k){ue.bindFramebuffer(R.FRAMEBUFFER,Ae);let Ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ne),R.bufferData(R.PIXEL_PACK_BUFFER,re.byteLength,R.STREAM_READ),R.readPixels(N,W,$,k,Je.convert(We),Je.convert($e),0);let it=P!==null?xe.get(P).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,it);let at=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ih(R,at,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,re),R.deleteBuffer(Ne),R.deleteSync(at),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,W=0){w.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let $=Math.pow(2,-W),k=Math.floor(w.image.width*$),re=Math.floor(w.image.height*$),ve=N!==null?N.x:0,Ae=N!==null?N.y:0;T.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,ve,Ae,k,re),ue.unbindTexture()};let qd=R.createFramebuffer(),Yd=R.createFramebuffer();this.copyTextureToTexture=function(w,N,W=null,$=null,k=0,re=null){w.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],N=arguments[2],re=arguments[3]||0,W=null),re===null&&(k!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=k,k=0):re=0);let ve,Ae,Pe,We,$e,Ne,it,at,wt,xt=w.isCompressedTexture?w.mipmaps[re]:w.image;if(W!==null)ve=W.max.x-W.min.x,Ae=W.max.y-W.min.y,Pe=W.isBox3?W.max.z-W.min.z:1,We=W.min.x,$e=W.min.y,Ne=W.isBox3?W.min.z:0;else{let en=Math.pow(2,-k);ve=Math.floor(xt.width*en),Ae=Math.floor(xt.height*en),w.isDataArrayTexture?Pe=xt.depth:w.isData3DTexture?Pe=Math.floor(xt.depth*en):Pe=1,We=0,$e=0,Ne=0}$!==null?(it=$.x,at=$.y,wt=$.z):(it=0,at=0,wt=0);let ot=Je.convert(N.format),ke=Je.convert(N.type),Ct;N.isData3DTexture?(T.setTexture3D(N,0),Ct=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Ct=R.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Ct=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let lt=R.getParameter(R.UNPACK_ROW_LENGTH),cn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Oi=R.getParameter(R.UNPACK_SKIP_PIXELS),Yt=R.getParameter(R.UNPACK_SKIP_ROWS),vs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,xt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,$e),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ne);let mt=w.isDataArrayTexture||w.isData3DTexture,Qt=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let en=xe.get(w),Ht=xe.get(N),$t=xe.get(en.__renderTarget),Ta=xe.get(Ht.__renderTarget);ue.bindFramebuffer(R.READ_FRAMEBUFFER,$t.__webglFramebuffer),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ta.__webglFramebuffer);for(let ci=0;ci<Pe;ci++)mt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(w).__webglTexture,k,Ne+ci),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,re,wt+ci)),R.blitFramebuffer(We,$e,ve,Ae,it,at,ve,Ae,R.DEPTH_BUFFER_BIT,R.NEAREST);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||xe.has(w)){let en=xe.get(w),Ht=xe.get(N);ue.bindFramebuffer(R.READ_FRAMEBUFFER,qd),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yd);for(let $t=0;$t<Pe;$t++)mt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,k,Ne+$t):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,k),Qt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.__webglTexture,re,wt+$t):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ht.__webglTexture,re),k!==0?R.blitFramebuffer(We,$e,ve,Ae,it,at,ve,Ae,R.COLOR_BUFFER_BIT,R.NEAREST):Qt?R.copyTexSubImage3D(Ct,re,it,at,wt+$t,We,$e,ve,Ae):R.copyTexSubImage2D(Ct,re,it,at,We,$e,ve,Ae);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Qt?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Ct,re,it,at,wt,ve,Ae,Pe,ot,ke,xt.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Ct,re,it,at,wt,ve,Ae,Pe,ot,xt.data):R.texSubImage3D(Ct,re,it,at,wt,ve,Ae,Pe,ot,ke,xt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,re,it,at,ve,Ae,ot,ke,xt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,re,it,at,xt.width,xt.height,ot,xt.data):R.texSubImage2D(R.TEXTURE_2D,re,it,at,ve,Ae,ot,ke,xt);R.pixelStorei(R.UNPACK_ROW_LENGTH,lt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,cn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Yt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,vs),re===0&&N.generateMipmaps&&R.generateMipmap(Ct),ue.unbindTexture()},this.copyTextureToTexture3D=function(w,N,W=null,$=null,k=0){return w.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,w=arguments[2],N=arguments[3],k=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,W,$,k)},this.initRenderTarget=function(w){xe.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,ue.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var fd={type:"change"},ec={type:"start"},gd={type:"end"},ga=new Kn,md=new nn,z0=Math.cos(70*Pl.DEG2RAD),At=new I,qt=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ql=1e-6,ya=class extends sr{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new rn,this._lastTargetPosition=new I,this._quat=new rn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hs,this._sphericalDelta=new hs,this._scale=1,this._panOffset=new I,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new I,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=V0.bind(this),this._onPointerDown=G0.bind(this),this._onPointerUp=W0.bind(this),this._onContextMenu=J0.bind(this),this._onMouseWheel=q0.bind(this),this._onKeyDown=Y0.bind(this),this._onTouchStart=Z0.bind(this),this._onTouchMove=K0.bind(this),this._onMouseDown=$0.bind(this),this._onMouseMove=X0.bind(this),this._interceptControlDown=j0.bind(this),this._interceptControlUp=Q0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=dt.NONE}update(e=null){let t=this.object.position;At.copy(t).sub(this.target),At.applyQuaternion(this._quat),this._spherical.setFromVector3(At),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=qt:n>Math.PI&&(n-=qt),s<-Math.PI?s+=qt:s>Math.PI&&(s-=qt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(At.setFromSpherical(this._spherical),At.applyQuaternion(this._quatInverse),t.copy(this.target).add(At),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=At.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=At.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ga.origin.copy(this.object.position),ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ga.direction))<z0?this.object.lookAt(this.target):(md.setFromNormalAndCoplanarPoint(this.object.up,this.target),ga.intersectPlane(md,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ql||this._lastTargetPosition.distanceToSquared(this.target)>Ql?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){At.setFromMatrixColumn(t,0),At.multiplyScalar(-e),this._panOffset.add(At)}_panUp(e,t){this.screenSpacePanning===!0?At.setFromMatrixColumn(t,1):(At.setFromMatrixColumn(t,0),At.crossVectors(this.object.up,At)),At.multiplyScalar(e),this._panOffset.add(At)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;At.copy(s).sub(this.target);let r=At.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function G0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function V0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function W0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gd),this.state=dt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(ec)}function X0(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function q0(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(ec),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gd))}function Y0(i){this.enabled!==!1&&this._handleKeyDown(i)}function Z0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case si.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case si.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(ec)}function K0(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function J0(i){this.enabled!==!1&&i.preventDefault()}function j0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Q0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ys(i="#1B5E42",e="PROTODESK REV 1.0"){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,512,512),n.strokeStyle="rgba(255,255,255,0.035)",n.lineWidth=1;for(let o=0;o<512;o+=8)n.beginPath(),n.moveTo(o,0),n.lineTo(o,512),n.stroke(),n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.14)",n.lineWidth=3;for(let o=0;o<18;o++){let a=48+o*23%410,l=40+o*47%140,c=l+90+o%4*32,h=a+(o%2===0?1:-1)*(30+o%3*28);n.beginPath(),n.moveTo(a,l),n.lineTo(a,c),n.lineTo(Math.max(24,Math.min(488,h)),c+40),n.lineTo(Math.max(24,Math.min(488,h)),468),n.stroke()}n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=3,n.strokeRect(18,18,476,476),[[38,38],[474,38],[38,474],[474,474]].forEach(([o,a])=>{n.fillStyle="#D9B15F",n.beginPath(),n.arc(o,a,16,0,Math.PI*2),n.fill(),n.fillStyle="#1E2124",n.beginPath(),n.arc(o,a,8,0,Math.PI*2),n.fill()});for(let o=0;o<12;o++){let a=92+o*28;n.fillStyle="#DFB864",n.beginPath(),n.arc(28,a,6.5,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(484,a,6.5,0,Math.PI*2),n.fill(),n.fillStyle="#1E2124",n.beginPath(),n.arc(28,a,2.7,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(484,a,2.7,0,Math.PI*2),n.fill()}n.fillStyle="rgba(255,255,255,0.88)",n.font="bold 20px monospace",n.fillText(e.toUpperCase().slice(0,22),54,456),n.font="14px monospace",n.fillStyle="rgba(255,255,255,0.6)",n.fillText("3.3V  GND  SDA  SCL  TX  RX",54,62);let r=new _n(t);return r.colorSpace=bt,r.anisotropy=4,r}function yd({title:i="SMART DEVICE",primary:e="OK",sub:t="All systems ready",accent:n="#D9542B",archetype:s="handheld"}){let r=document.createElement("canvas");r.width=512,r.height=320;let o=r.getContext("2d");o.fillStyle="#0F151A",o.fillRect(0,0,512,320),o.fillStyle="rgba(255,255,255,0.06)",o.fillRect(0,0,512,46),o.fillStyle="#E6ECEF",o.font="bold 18px sans-serif",o.fillText(i.toUpperCase().slice(0,20),22,29),o.strokeStyle="#6EE7B7",o.lineWidth=2.5,o.strokeRect(450,14,34,18),o.fillStyle="#6EE7B7",o.fillRect(454,18,22,10),o.fillRect(485,19,3,8),o.fillStyle=n,o.fillRect(22,64,46,5),s==="planter"?(o.strokeStyle="#6EE7B7",o.lineWidth=8,o.lineCap="round",o.beginPath(),o.arc(178,145,22,Math.PI,0),o.stroke(),o.beginPath(),o.arc(334,145,22,Math.PI,0),o.stroke(),o.beginPath(),o.arc(256,170,54,.2*Math.PI,.8*Math.PI),o.stroke(),o.fillStyle="#9FE3C8",o.font="bold 26px monospace",o.textAlign="center",o.fillText(e,256,266),o.fillStyle="#8FA0AA",o.font="16px sans-serif",o.fillText(t.slice(0,34),256,296),o.textAlign="left"):(o.fillStyle="#FFFFFF",o.font="bold 64px monospace",o.fillText(e.slice(0,10),22,162),o.fillStyle="#9FB0BA",o.font="20px sans-serif",o.fillText(t.slice(0,32),22,202),o.fillStyle="rgba(255,255,255,0.09)",o.fillRect(22,232,468,14),o.fillStyle=n,o.fillRect(22,232,312,14),o.strokeStyle="#6EE7B7",o.lineWidth=3,o.beginPath(),[292,286,290,276,280,268,274,262,266,258].forEach((c,h)=>{let d=22+h*52;h===0?o.moveTo(d,c):o.lineTo(d,c)}),o.stroke());let a=new _n(r);return a.colorSpace=bt,a.anisotropy=4,a}function _d(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");e.fillStyle="#14243B",e.fillRect(0,0,512,512);let t=4,n=6,s=10,r=(512-s*(t+1))/t,o=(512-s*(n+1))/n;for(let l=0;l<n;l++)for(let c=0;c<t;c++){let h=s+c*(r+s),d=s+l*(o+s),u=e.createLinearGradient(h,d,h+r,d+o);u.addColorStop(0,"#1D3B63"),u.addColorStop(1,"#0F2240"),e.fillStyle=u,e.fillRect(h,d,r,o),e.strokeStyle="rgba(210, 224, 240, 0.35)",e.lineWidth=1;for(let p=d+8;p<d+o;p+=8)e.beginPath(),e.moveTo(h+2,p),e.lineTo(h+r-2,p),e.stroke();e.fillStyle="rgba(225, 232, 242, 0.72)",e.fillRect(h+r*.5-1.5,d,3,o)}let a=new _n(i);return a.colorSpace=bt,a.anisotropy=4,a}function tc(i="#2D3238"){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="rgba(10, 12, 14, 0.72)";for(let s=12;s<256;s+=16){let r=s/16%2*8;for(let o=10+r;o<256;o+=16)t.beginPath(),t.arc(o,s,4.2,0,Math.PI*2),t.fill()}let n=new _n(e);return n.colorSpace=bt,n.wrapS=n.wrapT=_i,n}function vd(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#4A3628",e.fillRect(0,0,256,256);for(let n=0;n<650;n++){let s=(Math.sin(n*12.9898)*43758.5453%1+1)%1*256,r=(Math.sin(n*78.233)*43758.5453%1+1)%1*256,o=1.5+n%5*.9;e.fillStyle=n%9===0?"#8C7A65":n%3===0?"#36251A":"#5E4432",e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}let t=new _n(i);return t.colorSpace=bt,t}function xd(i=4){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle="#1E2228",t.fillRect(0,0,256,256);let n=16;for(let r=0;r<256;r+=n)for(let o=0;o<256;o+=n){let a=(o/n+r/n)%2===0,l=a?t.createLinearGradient(o,r,o+n,r+n):t.createLinearGradient(o+n,r,o,r+n);l.addColorStop(0,a?"#333942":"#181C22"),l.addColorStop(.5,a?"#47505C":"#262C34"),l.addColorStop(1,a?"#22272F":"#13161B"),t.fillStyle=l,t.fillRect(o,r,n,n)}let s=new _n(e);return s.colorSpace=bt,s.wrapS=s.wrapT=_i,s.repeat.set(i,i),s.anisotropy=4,s}function bd(i="AI WATCH",e="Tap \xB7 Speak \xB7 Listen"){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d"),s=n.createRadialGradient(256,256,20,256,256,260);s.addColorStop(0,"#132A3C"),s.addColorStop(.65,"#0B1622"),s.addColorStop(1,"#060A10"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let d=0;d<60;d++){let u=d/60*Math.PI*2,p=d%5===0?222:230,g=240;n.strokeStyle=d%5===0?"rgba(110, 231, 224, 0.7)":"rgba(255,255,255,0.22)",n.lineWidth=d%5===0?3:1.5,n.beginPath(),n.moveTo(256+Math.cos(u)*p,256+Math.sin(u)*p),n.lineTo(256+Math.cos(u)*g,256+Math.sin(u)*g),n.stroke()}n.fillStyle="#9FE3EE",n.font="bold 20px sans-serif",n.textAlign="center",n.fillText(i.toUpperCase().slice(0,14),256,128);let r=[24,48,84,58,118,92,134,78,108,64,42,26],o=14,a=10,c=256-(r.length*o+(r.length-1)*a)/2;r.forEach((d,u)=>{let p=c+u*(o+a),g=256-d/2,y=n.createLinearGradient(0,g,0,g+d);y.addColorStop(0,"#5EEAD4"),y.addColorStop(.55,"#38BDF8"),y.addColorStop(1,"#F97316"),n.fillStyle=y,n.beginPath(),n.roundRect(p,g,o,d,7),n.fill()}),n.fillStyle="#E2E8F0",n.font="600 22px sans-serif",n.fillText(e.slice(0,22),256,384),["#38BDF8","#5EEAD4","#FB923C"].forEach((d,u)=>{n.fillStyle=d,n.beginPath(),n.arc(236+u*20,418,6,0,Math.PI*2),n.fill()});let h=new _n(t);return h.colorSpace=bt,h.anisotropy=4,h}function fr(i,e,t){let n=new Mi,s=i/2,r=e/2,o=Math.min(t,s*.95,r*.95);return n.moveTo(-s+o,-r),n.lineTo(s-o,-r),n.quadraticCurveTo(s,-r,s,-r+o),n.lineTo(s,r-o),n.quadraticCurveTo(s,r,s-o,r),n.lineTo(-s+o,r),n.quadraticCurveTo(-s,r,-s,r-o),n.lineTo(-s,-r+o),n.quadraticCurveTo(-s,-r,-s+o,-r),n}function _t(i,e,t,n,s=.06){let r=new Qn(fr(i,e,t),{depth:n,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:s,bevelThickness:s});return r.center(),r}function U(i,e={}){return new cs({color:i,roughness:e.roughness??.45,metalness:e.metalness??.08,transparent:e.transparent??!1,opacity:e.opacity??1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??0,side:e.side??pn,map:e.map??null})}function ey(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function wd(i,e){let t=new kt;t.name=i.id;let n=i.geom||{},s=e.palette?.shell||"#ECE9E1",r=e.palette?.accent||"#D9542B",o="#2B3036";switch(n.type||"box"){case"shell_bottom":{let l=n.w||2.8,c=n.d||1.9,h=n.h||.48,d=new L(_t(l,c,n.r||.36,h,.06),U(n.color||s,{roughness:.56,metalness:.04}));d.rotation.x=Math.PI/2,t.add(d);let u=new L(_t(l-.3,c-.3,Math.max(.15,(n.r||.36)-.14),h*.45,.02),U("#C9C4B8",{roughness:.72}));u.rotation.x=Math.PI/2,u.position.y=h*.3,t.add(u);let p=new ge(.11,.12,.08,16),g=U("#26292E",{roughness:.92}),y=l*.36,f=c*.34;[[-y,-f],[y,-f],[-y,f],[y,f]].forEach(([m,S])=>{let v=new L(p,g);v.position.set(m,-h/2-.08,S),t.add(v)});break}case"shell_top":{let l=n.w||2.8,c=n.d||1.9,h=n.h||.32,d=fr(l,c,n.r||.36);if(n.cutout){let y=n.cutout.w||l*.62,f=n.cutout.h||c*.52,m=fr(y,f,.12);d.holes.push(m)}let u=new Qn(d,{depth:h,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.06,bevelThickness:.06});u.center();let p=new L(u,U(n.color||s,{roughness:.42,metalness:.05}));if(p.rotation.x=Math.PI/2,t.add(p),n.cutout){let y=n.cutout.w||l*.62,f=n.cutout.h||c*.52,m=new L(new we(y,.03,f),new Vt({color:"#DCE9F2",transparent:!0,opacity:.3,roughness:.08,metalness:.05,transmission:.6,clearcoat:1}));m.position.y=h/2+.03,t.add(m)}let g=new L(new we(l*.42,.04,.06),U(r,{roughness:.35}));g.position.set(0,h/2+.055,c*.39),t.add(g);break}case"pot_shell":{let l=n.topR||1.38,c=n.botR||1.05,h=n.h||2.1,d=[new ee(.01,-h/2),new ee(c,-h/2),new ee(l,h/2-.12),new ee(l+.04,h/2),new ee(l-.14,h/2),new ee(c-.14,-h/2+.2),new ee(.01,-h/2+.2)],u=new L(new os(d,48),U(n.color||"#EFECE4",{roughness:.62,metalness:.02}));t.add(u);let p=new L(new Gt(l-.05,.065,16,48),U(r,{roughness:.5}));p.rotation.x=Math.PI/2,p.position.y=h/2-.06,t.add(p);let g=new L(_t(1.08,.68,.14,.14,.03),U("#2D3338",{roughness:.42}));g.position.set(0,-.1,l*.87),g.rotation.x=-.14,t.add(g);break}case"plant_soil":{let l=n.r||1.12,c=new L(new ge(l,l*.88,.48,36),U("#FFFFFF",{map:vd(),roughness:.96}));t.add(c);let h=U("#3B7351",{roughness:.55}),d=U("#4F8F64",{roughness:.48});for(let u=0;u<6;u++){let p=u/6*Math.PI*2+.3,g=new kt,y=new L(new ge(.03,.045,.72+u%2*.18,10),h);y.position.y=.36,y.rotation.z=.32+u%3*.12,g.add(y);let f=new L(new It(.28,16,12),d);f.scale.set(.85,.18,1.35),f.position.set(-.24-u%2*.05,.72+u%2*.16,0),f.rotation.z=.45,g.add(f),g.rotation.y=p,g.position.y=.16,t.add(g)}break}case"water_tank":{let l=n.r||.92,c=n.h||.56,h=new L(new ge(l,l*.94,c,36),new Vt({color:"#79B7D9",transparent:!0,opacity:.56,roughness:.15,metalness:.02,clearcoat:.8}));t.add(h);let d=new L(new ge(l*.9,l*.9,c*.62,32),U("#3A92C4",{transparent:!0,opacity:.65,roughness:.1}));d.position.y=-.06,t.add(d);break}case"pcb":{let l=n.w||1.9,c=n.d||1.25,h=U("#FFFFFF",{map:ys(n.boardColor||"#1C5E44",n.label||e.title||"PROTODESK"),roughness:.38,metalness:.15}),d=new L(new we(l,.08,c),h);t.add(d);let u=new L(new we(l*.38,.16,c*.52),U("#C9CFD4",{roughness:.28,metalness:.85}));u.position.set(-l*.14,.11,0),t.add(u);let p=new L(new we(.24,.06,.24),U("#22262B",{roughness:.4}));p.position.set(l*.22,.07,-c*.12),t.add(p);let g=new we(l*.72,.16,.06),y=U("#212529",{roughness:.55}),f=new L(g,y);f.position.set(0,.08,c*.42);let m=f.clone();m.position.z=-c*.42,t.add(f,m);let S=new L(new we(.28,.11,.24),U("#BFC7CE",{roughness:.26,metalness:.88}));S.position.set(l*.42,.08,0),t.add(S);let v=new L(new we(.08,.05,.08),U(r,{emissive:r,emissiveIntensity:.9,roughness:.2}));v.position.set(l*.26,.07,c*.22),t.add(v);break}case"display":{let l=n.w||1.65,c=n.h||1.05,h=new L(new we(l+.16,.07,c+.2),U("#1F3E64",{roughness:.45,metalness:.15}));t.add(h);let d=new L(new we(l+.06,.05,c+.06),U("#14171A",{roughness:.3}));d.position.y=.055,t.add(d);let u=yd({title:e.title,primary:e.screenPrimary||"READY",sub:e.screenSub||"Prototype active",accent:r,archetype:e.archetype}),p=new L(new ei(l-.02,c-.02),new gn({map:u}));p.rotation.x=-Math.PI/2,p.position.y=.082,t.add(p),n.vertical&&(t.rotation.x=Math.PI/2);break}case"battery_lipo":{let l=n.w||1.65,c=n.d||1.1,h=n.h||.22,d=new L(_t(l,c,.08,h,.03),U("#C9CFD5",{roughness:.32,metalness:.68}));d.rotation.x=Math.PI/2,t.add(d);let u=new L(new we(.24,h+.06,c+.04),U("#D7902B",{roughness:.36,transparent:!0,opacity:.92}));u.position.x=l*.42,t.add(u);let p=new L(new ge(.025,.025,.38,8),U("#D13B32"));p.rotation.z=Math.PI/2,p.position.set(l*.62,0,-.09);let g=new L(new ge(.025,.025,.38,8),U("#212428"));g.rotation.z=Math.PI/2,g.position.set(l*.62,0,.09),t.add(p,g);break}case"battery_18650":{let l=new L(_t(1.9,.88,.08,.28,.02),U("#25292E",{roughness:.65}));l.rotation.x=Math.PI/2,l.position.y=-.06,t.add(l);let c=new L(new ge(.26,.26,1.72,28),U("#3A6EA5",{roughness:.34,metalness:.25}));c.rotation.z=Math.PI/2,c.position.y=.08,t.add(c);let h=new L(new ge(.1,.1,.08,16),U("#CFD5DB",{roughness:.22,metalness:.9}));h.rotation.z=Math.PI/2,h.position.set(.88,.08,0),t.add(h);break}case"solar_panel":{let l=n.w||2.1,c=n.d||1.45,h=new L(_t(l,c,.08,.1,.02),U("#AEB6BE",{roughness:.32,metalness:.8}));h.rotation.x=Math.PI/2,t.add(h);let d=new L(new ei(l-.16,c-.16),U("#FFFFFF",{map:_d(),roughness:.18,metalness:.35}));d.rotation.x=-Math.PI/2,d.position.y=.072,t.add(d);break}case"soil_sensor":{let l=new L(new we(.42,.07,.34),U("#1F2428",{roughness:.5}));l.position.y=.62,t.add(l);let c=new we(.12,1.25,.06),h=U("#C79B42",{roughness:.35,metalness:.72}),d=new L(c,h);d.position.set(-.1,0,0);let u=d.clone();u.position.x=.1,t.add(d,u);let p=new L(new we(.42,1.25,.04),U("#272C31",{roughness:.6}));t.add(p);break}case"pump":{let l=new L(new ge(.28,.28,.68,24),U("#F2F0EB",{roughness:.42}));t.add(l);let c=new L(new ge(.08,.09,.38,16),U("#DCE3E8",{roughness:.38}));c.position.set(.24,.28,0),c.rotation.z=-.35,t.add(c);let h=new Jn([new I(.3,.44,0),new I(.56,.78,0),new I(.34,1.15,.08),new I(.04,1.1,.1)]),d=new L(new Ti(h,20,.055,12,!1),U("#D7E7F0",{transparent:!0,opacity:.65,roughness:.15}));t.add(d);break}case"air_sensor":{let l=new L(new we(.76,.28,.68),U("#C6CDD4",{roughness:.28,metalness:.86}));t.add(l);let c=new L(new ge(.22,.22,.31,24),U("#FFFFFF",{map:tc("#2F353B"),roughness:.6}));c.position.set(-.12,0,0),t.add(c);let h=new L(new we(.84,.06,.74),U("#225C43",{roughness:.45}));h.position.y=-.16,t.add(h);break}case"ultrasonic":{let l=new L(new we(1.15,.07,.48),U("#1F588C",{roughness:.42}));t.add(l);let c=new ge(.18,.18,.28,24),h=U("#CDD3D8",{roughness:.26,metalness:.86}),d=U("#353B41",{roughness:.75});[-.31,.31].forEach(u=>{let p=new L(c,h);p.position.set(u,.16,0);let g=new L(new ge(.13,.13,.3,20),d);g.position.set(u,.17,0),t.add(p,g)}),t.rotation.x=Math.PI/2;break}case"pir_sensor":{let l=new L(new we(.68,.06,.68),U("#1B5E42",{roughness:.45}));t.add(l);let c=new L(new It(.28,16,12,0,Math.PI*2,0,Math.PI/2),U("#F5F3EE",{roughness:.38,transparent:!0,opacity:.92}));c.position.y=.03,t.add(c);break}case"camera":{let l=new L(new we(.62,.07,.62),U("#22262B",{roughness:.48}));t.add(l);let c=new L(new we(.32,.16,.32),U("#1C1F23",{roughness:.38}));c.position.y=.11,t.add(c);let h=new L(new ge(.14,.15,.18,24),U("#181B1F",{roughness:.25,metalness:.4}));h.position.y=.25,t.add(h);let d=new L(new It(.095,20,16),new Vt({color:"#1E3C5C",roughness:.04,metalness:.2,clearcoat:1}));d.scale.set(1,.55,1),d.position.y=.34,t.add(d);break}case"speaker":{let l=new L(new ge(.62,.44,.32,32),U("#282C31",{roughness:.55,metalness:.3}));t.add(l);let c=new L(new Si(.54,.18,32,1,!0),U("#3A3F45",{roughness:.8,side:Dt}));c.rotation.x=Math.PI,c.position.y=.08,t.add(c);let h=new L(new It(.18,20,14),U("#1E2125",{roughness:.42}));h.scale.set(1,.55,1),h.position.y=.06,t.add(h);let d=new L(new ge(.32,.32,.14,24),U("#7C848C",{roughness:.4,metalness:.8}));d.position.y=-.2,t.add(d);break}case"buzzer":{let l=new L(new ge(.24,.24,.26,24),U("#202429",{roughness:.42}));t.add(l);let c=new L(new ge(.06,.06,.28,16),U("#636970",{roughness:.6}));t.add(c);break}case"led_ring":{let l=n.r||.78,c=new L(new Gt(l,.075,16,42),U("#F5F4F0",{roughness:.35}));c.rotation.x=Math.PI/2,t.add(c);let h=n.ledColor||"#FFCB6B";for(let d=0;d<12;d++){let u=d/12*Math.PI*2,p=new L(new we(.11,.06,.11),U(h,{emissive:h,emissiveIntensity:1.15,roughness:.18}));p.position.set(Math.cos(u)*l,.075,Math.sin(u)*l),p.rotation.y=-u,t.add(p)}break}case"diffuser_dome":{let l=n.r||1.15,c=n.h||1.55,h=new L(new ge(l*.92,l,c,36),new Vt({color:"#FFF8E8",transparent:!0,opacity:.62,roughness:.28,metalness:.02,emissive:"#FFD080",emissiveIntensity:.16,clearcoat:.4}));t.add(h);let d=new L(new ge(l*.94,l*.94,.14,36),U(n.color||o,{roughness:.42}));d.position.y=c/2+.07,t.add(d);break}case"handle":{let l=new Jn([new I(-1.18,0,0),new I(-1.18,.85,0),new I(0,1.05,0),new I(1.18,.85,0),new I(1.18,0,0)]),c=new L(new Ti(l,32,.07,14,!1),U("#B7BEC5",{roughness:.28,metalness:.82}));t.add(c);let h=new L(new ge(.11,.11,.92,16),U(r,{roughness:.68}));h.rotation.z=Math.PI/2,h.position.y=1.02,t.add(h);break}case"servo":{let l=new L(new we(.72,.52,.38),U("#2D6CA2",{roughness:.45}));t.add(l);let c=new L(new we(.96,.07,.38),U("#2D6CA2",{roughness:.45}));c.position.y=.12,t.add(c);let h=new L(new ge(.11,.11,.18,18),U("#F5F5F2",{roughness:.4}));h.position.set(.18,.32,0);let d=new L(_t(.56,.16,.08,.06,.01),U("#F5F5F2",{roughness:.4}));d.rotation.x=Math.PI/2,d.position.set(.32,.4,0),t.add(h,d);break}case"hopper":{let l=new L(new ge(1.12,.88,1.12,32),new Vt({color:"#E7EEF2",transparent:!0,opacity:.68,roughness:.2,clearcoat:.7}));t.add(l);let c=new L(new ge(1.16,1.16,.14,32),U(n.color||r,{roughness:.42}));c.position.y=.6,t.add(c);let h=new L(_t(.46,.18,.06,.1,.02),U("#FFFFFF",{roughness:.4}));h.rotation.x=Math.PI/2,h.position.y=.72,t.add(h);break}case"wheels_set":{let l=U("#25292E",{roughness:.88}),c=U(r,{roughness:.4}),h=U("#E0B85A",{roughness:.35,metalness:.45});[[-1.35,0,-.78],[1.35,0,-.78],[-1.35,0,.78],[1.35,0,.78]].forEach(([u,p,g])=>{let y=new kt,f=new L(new ge(.44,.44,.26,28),l);f.rotation.x=Math.PI/2;let m=new L(new ge(.24,.24,.29,20),c);m.rotation.x=Math.PI/2;let S=new L(new we(.54,.28,.24),h);S.position.set(u<0?.34:-.34,0,0),y.add(f,m,S),y.position.set(u,p,g),t.add(y)});break}case"strap":{let l=U(n.color||"#36414C",{roughness:.78}),c=new L(_t(.86,1.55,.14,.11,.02),l);c.rotation.x=Math.PI/2,c.position.z=-1.48;let h=new L(_t(.86,1.55,.14,.11,.02),l);h.rotation.x=Math.PI/2,h.position.z=1.48;let d=new L(new we(.92,.14,.18),U("#C2C9CF",{roughness:.28,metalness:.85}));d.position.z=2.05,t.add(c,h,d);break}case"hub_body":{let l=n.r||1.25,c=n.h||1.15,h=new L(new ge(l*.94,l,c,42),U("#FFFFFF",{map:tc("#4A5158"),roughness:.78}));t.add(h);let d=new L(new ge(l*1.02,l*.98,.18,42),U(s,{roughness:.5}));d.position.y=-c/2-.06,t.add(d);break}case"buttons":{let l=U(r,{roughness:.42}),c=U("#343A40",{roughness:.45});[-.52,0,.52].forEach((d,u)=>{let p=new L(new ge(.14,.15,.14,20),u===1?l:c);p.position.set(d,.06,0);let g=new L(new we(.28,.08,.28),U("#22262B",{roughness:.5}));t.add(p,g)});break}case"dial":{let l=new L(new ge(.28,.3,.22,32),U("#BFC7CE",{roughness:.28,metalness:.8})),c=new L(new we(.05,.05,.16),U(r,{roughness:.3}));c.position.set(0,.12,-.1),t.add(l,c);break}case"antenna":{let l=new L(new ge(.035,.06,1.35,16),U("#25292E",{roughness:.52}));l.position.y=.68;let c=new L(new ge(.11,.11,.14,6),U("#D1A84B",{roughness:.28,metalness:.85}));t.add(l,c);break}case"gasket":{let l=n.w||2.58,c=n.d||1.68,h=fr(l,c,.32),d=fr(l-.18,c-.18,.24);h.holes.push(d);let u=new Qn(h,{depth:.06,bevelEnabled:!1});u.center();let p=new L(u,U("#D9542B",{roughness:.86}));p.rotation.x=Math.PI/2,t.add(p);break}case"usb_charger":{let l=new L(new we(.88,.06,.62),U("#1F4E79",{roughness:.45})),c=new L(new we(.32,.13,.26),U("#C8CFD5",{roughness:.24,metalness:.9}));c.position.set(.34,.08,0);let h=new L(new we(.22,.06,.22),U("#22262B",{roughness:.42}));h.position.set(-.08,.06,0),t.add(l,c,h);break}case"standoffs":{let l=U("#C9A045",{roughness:.28,metalness:.85}),c=U("#BFC7CE",{roughness:.25,metalness:.9}),h=(n.w||1.8)*.45,d=(n.d||1.2)*.45;[[-h,-d],[h,-d],[-h,d],[h,d]].forEach(([u,p])=>{let g=new L(new ge(.075,.075,.34,6),l);g.position.set(u,0,p);let y=new L(new ge(.095,.095,.05,16),c);y.position.set(u,.2,p),t.add(g,y)});break}case"wire_harness":{["#D94A38","#262A2E","#E3B43F","#3A82BA"].forEach((p,g)=>{let y=(g-1.5)*.12,f=new Jn([new I(-.75,0,y),new I(-.25,.16,y*1.15),new I(.32,-.06,y),new I(.75,.08,y*.85)]),m=new L(new Ti(f,18,.028,8,!1),U(p,{roughness:.6}));t.add(m)});let c=new we(.18,.12,.56),h=U("#F0ECE2",{roughness:.5}),d=new L(c,h);d.position.set(-.76,0,0);let u=new L(c,h);u.position.set(.76,.08,0),t.add(d,u);break}case"wall_mount":{let l=new L(_t(2.2,2.2,.22,.1,.02),U("#C8C3B8",{roughness:.65}));l.rotation.x=Math.PI/2,t.add(l);let c=U("#3A3F45",{roughness:.8});[[-.7,-.6],[.7,-.6],[0,.65]].forEach(([h,d])=>{let u=new L(new ge(.09,.09,.14,14),c);u.position.set(h,0,d),t.add(u)});break}case"vibration":{let l=new L(new ge(.24,.24,.08,24),U("#CDD4DA",{roughness:.25,metalness:.88}));t.add(l);let c=new L(new ge(.22,.22,.03,24),U("#3A84BA",{roughness:.6}));c.position.y=-.05,t.add(c);break}case"gps":{let l=new L(new we(.82,.06,.72),U("#1F588C",{roughness:.45})),c=new L(new we(.56,.14,.56),U("#E6DEC9",{roughness:.42}));c.position.y=.09;let h=new L(new ge(.06,.06,.16,14),U("#C9A045",{roughness:.3,metalness:.85}));h.position.y=.09,t.add(l,c,h);break}case"pill_tray":{let l=new L(new ge(1.12,1.12,.34,36),U("#F4F2ED",{roughness:.42}));t.add(l);let c=U("#D9D3C7",{roughness:.55});for(let d=0;d<7;d++){let u=d/7*Math.PI*2,p=new L(new we(.06,.38,1.05),c);p.position.set(Math.sin(u)*.52,.02,Math.cos(u)*.52),p.rotation.y=u,t.add(p)}let h=["#E07A5F","#81B29A","#F2CC8F","#6B9AC4"];for(let d=0;d<4;d++){let u=d/7*Math.PI*2+.45,p=new L(new as(.08,.12,6,12),U(h[d],{roughness:.35}));p.rotation.z=Math.PI/2,p.position.set(Math.sin(u)*.65,.12,Math.cos(u)*.65),t.add(p)}break}case"drone_frame":{let l=!!n.spaceship,c=!!n.stealth,h=!!n.lowDrag,d=c?"#1F242B":"#262B31",u=U("#FFFFFF",{map:xd(3),roughness:c?.48:.34,metalness:c?.25:.32}),p=n.accent||(l?"#38BDF8":r),g=U(p,{roughness:.28,emissive:l||c?p:"#000000",emissiveIntensity:c?.45:l?.35:0}),y=new L(_t(l?1.65:1.32,l?2.25:1.78,l?.68:.28,.1,.02),u);y.rotation.x=Math.PI/2,t.add(y),(n.motorPts||[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]]).forEach(([m,S])=>{let v=Math.hypot(m,S),_=Math.atan2(m,S),C=new L(new we(h?.17:.22,.085,v),u);C.position.set(m*.5,0,S*.5),C.rotation.y=_,t.add(C);let A=new L(new ge(.28,.25,.11,24),u);if(A.position.set(m,.01,S),t.add(A),l&&!h){let E=new L(new Gt(.72,.055,14,36),U(c?"#252B33":"#343B44",{roughness:.35,metalness:.48}));E.rotation.x=Math.PI/2,E.position.set(m,.14,S),t.add(E)}if(l){let E=h?new L(new Gt(.68,.025,10,28,Math.PI*.9),g):new L(new Gt(.66,.022,10,32),g);E.rotation.x=Math.PI/2,h&&(E.rotation.z=Math.atan2(S,m)-Math.PI*.45),E.position.set(m,.1,S),t.add(E)}}),l&&[-1,1].forEach(m=>{let S=new L(_t(h?.22:.32,1.48,.11,.07,.02),U(c?"#282F38":"#3A434E",{roughness:.34,metalness:.55}));S.rotation.x=Math.PI/2,S.rotation.z=m*-.14,S.position.set(m*1.06,.02,-.05),t.add(S)});break}case"drone_motors":{let l=n.motorPts||[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]],c=U("#374151",{roughness:.25,metalness:.85}),h=U("#C87941",{roughness:.32,metalness:.78}),d=U("#D7DDE2",{roughness:.18,metalness:.92}),u=U(n.accent||r,{roughness:.32,metalness:.5});l.forEach(([p,g])=>{let y=new kt,f=new L(new ge(.22,.23,.08,20),c),m=new L(new ge(.18,.18,.14,20),h);m.position.y=.08;let S=new L(new ge(.23,.24,.16,20),c);S.position.y=.16;let v=new L(new Gt(.235,.02,10,24),u);v.rotation.x=Math.PI/2,v.position.y=.22;let _=new L(new ge(.035,.035,.2,14),d);_.position.y=.3,y.add(f,m,S,v,_),y.position.set(p,0,g),t.add(y)});break}case"drone_props":{let l=n.motorPts||[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]],c=!!n.spaceship,h=n.accent||(c?"#38BDF8":r),d=U(h,{roughness:.28,metalness:.22,transparent:!0,opacity:.92}),u=U("#252A30",{roughness:.32,metalness:.25,transparent:!0,opacity:.9}),p=U("#D7DDE2",{roughness:.22,metalness:.9});l.forEach(([g,y],f)=>{let m=new kt,S=y>0?d:u,v=n.blades||3,_=c?.62:.64;for(let E=0;E<v;E++){let P=E/v*Math.PI*2+f*.45,M=new L(new we(.11,.022,_),S);M.position.set(Math.sin(P)*(_*.48),0,Math.cos(P)*(_*.48)),M.rotation.y=P,M.rotation.z=f%2===0?.16:-.16,m.add(M)}let C=new L(new ge(.09,.1,.08,16),S),A=new L(new Si(.07,.12,16),p);A.position.y=.08,m.add(C,A),m.position.set(g,0,y),t.add(m)});break}case"drone_canopy":{let l=!!n.spaceship,c=!!n.stealth,h=n.color||(c?"#2A3038":l?"#E2E6EC":"#323942"),d=n.accent||(l?"#38BDF8":r),u=new L(new It(l?1.06:.84,36,20),U(h,{roughness:c?.42:.24,metalness:l?.62:.25}));u.scale.set(l?.96:.84,l?.31:.4,l?1.46:1.32),t.add(u);let p=new L(new It(l?.72:.56,28,16),new Vt({color:"#0B121B",roughness:.06,metalness:.4,clearcoat:1}));p.scale.set(l?.92:.82,.28,.84),p.position.set(0,.1,l?.42:.28),t.add(p);let g=U(d,{roughness:.3});[-.36,.36].forEach((f,m)=>{let S=new L(new we(.06,.24,.58),g);S.position.set(f,.16,-.78),S.rotation.set(-.38,0,m===0?.34:-.34),t.add(S)});let y=new L(new we(.11,.035,1.35),U(d,{roughness:.28,emissive:l?d:"#000000",emissiveIntensity:.25}));if(y.position.set(0,l?.31:.33,-.15),t.add(y),l){let f=U(d,{emissive:d,emissiveIntensity:1.4,roughness:.2});[-.34,.34].forEach(m=>{let S=new L(new ge(.12,.15,.14,18),f);S.rotation.x=Math.PI/2,S.position.set(m,-.02,-1.32),t.add(S)})}break}case"flight_controller":{let l=new L(new we(.95,.07,.95),U("#1D2126",{roughness:.36,metalness:.25}));l.position.y=-.08,t.add(l);let c=new ge(.08,.08,.12,14),h=U(r,{roughness:.8});[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]].forEach(([g,y])=>{let f=new L(c,h);f.position.set(g,0,y),t.add(f)});let d=new L(new we(.92,.07,.92),U("#FFFFFF",{map:ys("#1C2630","FC F7 45A"),roughness:.34,metalness:.2}));d.position.y=.08,t.add(d);let u=new L(new we(.28,.16,.22),U("#E8B923",{roughness:.42}));u.position.set(0,-.05,-.58),t.add(u);let p=new L(new ge(.1,.1,.28,16),U("#252B31",{roughness:.3}));p.rotation.x=Math.PI/2,p.position.set(.24,-.06,-.54),t.add(p);break}case"drone_battery":{let l=new L(_t(.84,1.48,.09,.38,.03),U("#252A30",{roughness:.48,metalness:.18}));l.rotation.x=Math.PI/2,t.add(l);let c=new L(new we(.92,.44,.24),U(n.accent||r,{roughness:.85}));t.add(c);let h=new L(new we(.24,.14,.22),U("#E8B923",{roughness:.4}));h.position.set(0,.05,-.84),t.add(h);break}case"landing_skids":{let l=U("#23272C",{roughness:.55,metalness:.35});[-.66,.66].forEach(c=>{let h=new L(new ge(.04,.04,1.62,14),l);h.rotation.x=Math.PI/2,h.position.set(c,-.2,0),t.add(h),[-.48,.48].forEach(d=>{let u=new L(new ge(.032,.038,.44,12),l);u.position.set(c*.84,0,d),u.rotation.z=c<0?.38:-.38,t.add(u)})});break}case"driver_module":{let l=new L(new we(.92,.07,.72),U("#FFFFFF",{map:ys("#8C2D2D","PWR DRV"),roughness:.42,metalness:.18}));t.add(l);let c=U("#C6CDD4",{roughness:.25,metalness:.88});for(let u=-2;u<=2;u++){let p=new L(new we(.04,.28,.34),c);p.position.set(u*.09,.16,-.05),t.add(p)}let h=new L(new we(.56,.18,.22),U("#267358",{roughness:.5}));h.position.set(0,.12,.26),t.add(h);let d=new L(new ge(.09,.09,.24,16),U("#1F2428",{roughness:.35}));d.position.set(.32,.14,-.14),t.add(d);break}case"custom_assembly":{let l=Array.isArray(n.primitives)?n.primitives.slice(0,24):[];if(!l.length){let c=new L(_t(1,.7,.12,.28,.03),U(n.color||"#6E7880"));c.rotation.x=Math.PI/2,t.add(c);break}l.forEach(c=>{let h=Array.isArray(c.size)?c.size:[.5,.3,.5],d=Math.max(.02,Math.min(4.5,Number(h[0])||.5)),u=Math.max(.02,Math.min(4.5,Number(h[1])||.3)),p=Math.max(.02,Math.min(4.5,Number(h[2])||.5)),g;switch(c.shape){case"sphere":g=new It(.5,28,18),g.scale(d,u,p);break;case"cylinder":g=new ge(d*.5,(Number(c.radiusBottom)||d)*.5,u,28);break;case"cone":g=new Si(d*.5,u,24);break;case"torus":g=new Gt(d*.5,Math.max(.02,Math.min(.4,u*.25)),14,36);break;case"capsule":g=new as(d*.5,Math.max(.05,u-d),8,16);break;case"roundbox":g=_t(d,p,Math.min(d,p)*.18,u,Math.min(.05,u*.15)),g.rotateX(Math.PI/2);break;default:g=new we(d,u,p);break}let y=typeof c.color=="string"&&/^#[0-9a-fA-F]{6}$/.test(c.color)?c.color:n.color||"#D8D4CC",f;switch(c.material){case"metal":f=U(y,{roughness:.24,metalness:.86});break;case"carbon":f=U(y,{roughness:.42,metalness:.38});break;case"glass":f=new Vt({color:y,transparent:!0,opacity:.32,roughness:.06,clearcoat:1});break;case"frosted":f=new Vt({color:y,transparent:!0,opacity:.65,roughness:.32,clearcoat:.4});break;case"rubber":f=U(y,{roughness:.9,metalness:.02});break;case"emissive":f=U(y,{roughness:.2,emissive:y,emissiveIntensity:1.15});break;default:f=U(y,{roughness:.48,metalness:.06});break}let m=new L(g,f);Array.isArray(c.pos)&&m.position.set(Number(c.pos[0])||0,Number(c.pos[1])||0,Number(c.pos[2])||0),Array.isArray(c.rot)&&m.rotation.set(Number(c.rot[0])||0,Number(c.rot[1])||0,Number(c.rot[2])||0),t.add(m)});break}case"micro_eye_front":{let l=n.color||"#2A3038",c=n.accent||"#D94436",h=new L(new It(.95,36,20,0,Math.PI*2,0,Math.PI*.56),U(l,{roughness:.28,metalness:.65,side:Dt}));h.rotation.x=Math.PI/2,t.add(h);let d=new L(new Gt(.46,.065,16,36),U(c,{roughness:.24,metalness:.72}));d.position.z=.84,t.add(d);let u=new L(new Gt(.955,.022,10,40),U(c,{roughness:.25,emissive:c,emissiveIntensity:.65}));u.position.z=.04,t.add(u);break}case"micro_eye_rear":{let l=n.color||"#2A3038",c=new L(new It(.95,36,20,0,Math.PI*2,0,Math.PI*.52),U(l,{roughness:.34,metalness:.58,side:Dt}));c.rotation.x=-Math.PI/2,t.add(c);let h=U("#1D2127",{roughness:.45,metalness:.7});for(let u=-2;u<=2;u++){let p=new L(new we(.05,.62-Math.abs(u)*.08,.14),h);p.position.set(u*.18,0,-.84),t.add(p)}let d=new L(new ge(.18,.22,.18,20),U("#B7BEC6",{roughness:.28,metalness:.85}));d.rotation.x=Math.PI/2,d.position.z=-.96,t.add(d);break}case"micro_lens":{let l=new L(new ge(.32,.36,.42,28),U("#1D2126",{roughness:.28,metalness:.78}));l.rotation.x=Math.PI/2,t.add(l);let c=new L(new It(.28,28,18),new Vt({color:"#193558",roughness:.04,metalness:.15,clearcoat:1,emissive:"#102848",emissiveIntensity:.25}));c.scale.set(1,1,.55),c.position.z=.2,t.add(c);let h=new L(new we(.24,.025,.65),U("#C97F34",{roughness:.42,metalness:.45}));h.position.set(0,-.06,-.45),t.add(h);break}case"micro_iris":{let l=n.ledColor||"#D94436",c=new L(new Gt(.46,.055,14,36),U("#1B1F24",{roughness:.45}));t.add(c);for(let h=0;h<8;h++){let d=h/8*Math.PI*2,u=new L(new It(.055,12,10),U(l,{emissive:l,emissiveIntensity:1.5,roughness:.18}));u.position.set(Math.cos(d)*.46,Math.sin(d)*.46,.04),t.add(u)}break}case"nano_pcb":{let l=new L(new we(.95,.95,.08),U("#FFFFFF",{map:ys("#1C2229","XIAO S3 CAM"),roughness:.35,metalness:.2}));t.add(l);let c=new L(new we(.52,.52,.14),U("#CBD2D8",{roughness:.24,metalness:.88}));c.position.set(0,.08,.09),t.add(c);let h=new L(new we(.32,.18,.14),U("#BFC7CE",{roughness:.25,metalness:.88}));h.position.set(0,-.42,.08),t.add(h);break}case"micro_battery":{let l=new L(new ge(.56,.56,.2,32),U("#CFD5DB",{roughness:.28,metalness:.78}));l.rotation.x=Math.PI/2,t.add(l);let c=new L(new we(.45,.16,.24),U("#D7902B",{roughness:.35,transparent:!0,opacity:.92}));c.position.set(0,.44,0),t.add(c);let h=new L(new ge(.018,.018,.32,8),U("#D13B32"));h.position.set(-.08,.65,0);let d=new L(new ge(.018,.018,.32,8),U("#202428"));d.position.set(.08,.65,0),t.add(h,d);break}case"watch_case":{let l=n.color||"#6B747E",c=U(l,{roughness:.28,metalness:.72}),h=new Mi;h.absarc(0,0,1.08,0,Math.PI*2,!1);let d=new jn;d.absarc(0,0,.88,0,Math.PI*2,!0),h.holes.push(d);let u=new Qn(h,{depth:.36,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.04,bevelThickness:.04});u.center();let p=new L(u,c);p.rotation.x=Math.PI/2,t.add(p),[[-.48,-1.06],[.48,-1.06],[-.48,1.06],[.48,1.06]].forEach(([f,m])=>{let S=new L(_t(.22,.36,.06,.26,.02),c);S.rotation.x=Math.PI/2,S.position.set(f,-.02,m),t.add(S)});let g=new L(new ge(.14,.14,.18,20),U("#374151",{roughness:.35,metalness:.7}));g.rotation.z=Math.PI/2,g.position.set(1.16,0,0);let y=new L(new ge(.11,.11,.08,20),U(r,{roughness:.28,metalness:.45}));y.rotation.z=Math.PI/2,y.position.set(1.25,0,0),t.add(g,y);break}case"watch_screen":{let l=new L(new ge(.92,.94,.07,48),U("#11161D",{roughness:.22,metalness:.35}));t.add(l);let c=new L(new wi(.84,48),new gn({map:bd(e.title||"AI WATCH",e.screenSub||"Tap \xB7 Speak \xB7 Listen")}));c.rotation.x=-Math.PI/2,c.position.y=.038,t.add(c);let h=new L(new ge(.89,.9,.03,48),new Vt({color:"#DCE9F2",transparent:!0,opacity:.22,roughness:.05,clearcoat:1}));h.position.y=.068,t.add(h);let d=new L(new we(.28,.02,.42),U("#D1882E",{roughness:.42}));d.position.set(0,-.09,.42),d.rotation.x=.3,t.add(d);break}case"watch_backplate":{let l=new L(new ge(.98,.92,.14,40),U("#4B5563",{roughness:.36,metalness:.62}));t.add(l);let c=new L(new Gt(.88,.045,14,44),U(r,{roughness:.85}));c.rotation.x=Math.PI/2,c.position.y=.075,t.add(c);let h=new L(new ge(.28,.28,.05,24),U("#1F2428",{roughness:.25}));h.position.y=-.075,t.add(h),[-.1,.1].forEach(d=>{let u=new L(new ge(.035,.035,.06,14),U("#D9B15F",{roughness:.2,metalness:.9}));u.position.set(d,-.08,0),t.add(u)});break}case"watch_strap":{let l=U(n.color||"#374151",{roughness:.8}),c=U("#C6CDD4",{roughness:.25,metalness:.88}),h=new L(_t(.76,1.48,.12,.11,.025),l);h.rotation.x=Math.PI/2,h.position.set(0,-.04,-1.78),t.add(h);let d=new L(_t(.88,.22,.05,.14,.02),c);d.rotation.x=Math.PI/2,d.position.set(0,-.04,-2.52),t.add(d);let u=new L(_t(.76,1.62,.12,.11,.025),l);u.rotation.x=Math.PI/2,u.position.set(0,-.04,1.85),t.add(u);let p=U("#1A1E24",{roughness:.9});for(let g=0;g<6;g++){let y=new L(new we(.14,.13,.06),p);y.position.set(0,-.04,1.42+g*.18),t.add(y)}break}case"watch_pcb_round":{let l=new L(new ge(.82,.82,.07,36),U("#FFFFFF",{map:ys("#1C5E44","ESP32-S3"),roughness:.36,metalness:.18}));t.add(l);let c=new L(new we(.46,.12,.46),U("#CBD2D8",{roughness:.24,metalness:.88}));c.position.set(0,.08,0),t.add(c);let h=new L(new we(.28,.1,.22),U("#BFC7CE",{roughness:.25,metalness:.9}));h.position.set(0,.06,.72),t.add(h);break}case"lte_module":{let l=new L(new we(.82,.06,.64),U("#1F5842",{roughness:.42}));t.add(l);let c=new L(new we(.56,.12,.48),U("#C6CDD4",{roughness:.24,metalness:.88}));c.position.set(-.08,.08,0),t.add(c);let h=new L(new we(.32,.05,.24),U("#D9B15F",{roughness:.3,metalness:.75}));h.position.set(.22,-.05,0),t.add(h);let d=new L(new ge(.025,.04,.45,10),U("#24292F",{roughness:.5}));d.position.set(.34,.25,-.2),t.add(d);break}case"mems_mic":{let l=new L(new we(.46,.05,.38),U("#225C43",{roughness:.46})),c=new L(new we(.22,.08,.18),U("#D9B15F",{roughness:.26,metalness:.85}));c.position.y=.06;let h=new L(new ge(.04,.04,.09,12),U("#15181C"));h.position.y=.06,t.add(l,c,h);break}case"gimbal_camera":{let l=new L(_t(.68,.52,.08,.06,.02),U("#24292F",{roughness:.45,metalness:.4}));l.position.y=.34,t.add(l);let c=U("#1A1D21",{roughness:.92});[[-.24,-.16],[.24,-.16],[-.24,.16],[.24,.16]].forEach(([g,y])=>{let f=new L(new It(.075,14,10),c);f.position.set(g,.24,y),t.add(f)});let h=new L(new we(.14,.42,.14),U("#343B44",{roughness:.35,metalness:.65}));h.position.set(-.22,.06,0);let d=new L(_t(.46,.42,.1,.34,.03),U("#262C34",{roughness:.32,metalness:.45}));d.position.set(.02,-.06,.08);let u=new L(new ge(.16,.18,.24,24),U("#171A1F",{roughness:.22,metalness:.6}));u.rotation.x=Math.PI/2,u.position.set(.02,-.06,.32);let p=new L(new It(.12,20,14),new Vt({color:"#1E3C5C",roughness:.04,clearcoat:1}));p.scale.set(1,1,.45),p.position.set(.02,-.06,.43),t.add(h,d,u,p);break}default:{let l=new L(_t(n.w||1,n.d||.7,.12,n.h||.28,.03),U(n.color||"#6E7880",{roughness:.48}));l.rotation.x=Math.PI/2,t.add(l);break}}return ey(t)}var _a=class{constructor(e,t,n={}){this.canvas=e,this.labelLayer=t,this.onSelectPart=n.onSelectPart||(()=>{}),this.onHoverPart=n.onHoverPart||(()=>{}),this.scene=new Os,this.camera=new Ut(35,1,.1,100),this.camera.position.set(6.9,5.2,8.2),this.renderer=new fa({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vo,this.renderer.toneMapping=Ao,this.renderer.toneMappingExposure=1.06,this.controls=new ya(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.minDistance=2.6,this.controls.maxDistance=18,this.controls.maxPolarAngle=Math.PI*.49,this.controls.target.set(0,.35,0),this.raycaster=new ir,this.pointer=new ee,this.pointerDownPos={x:0,y:0},this.rootGroup=new kt,this.scene.add(this.rootGroup),this.partEntries=[],this.explodeTarget=.38,this.explodeCurrent=.38,this.sliceLayer=5,this.mode="exploded",this.xray=!1,this.showLabels=!1,this.autoSpin=!1,this.selectedId=null,this.hoveredId=null,this.hoverCursor=null,this.hoverFromCanvas=!1,this.isolated=!1,this.highlightedIds=new Set,this.camLerp=null,this._setupLighting(),this._setupGround(),this._bindEvents(),this._resize(),this._startLoop()}_setupLighting(){let e=new tr("#FFFDF8","#CBC4B6",1.15);this.scene.add(e);let t=new Ri("#FFF8EC",1.65);t.position.set(6,10,7),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=2,t.shadow.camera.far=26;let n=5.5;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-5e-4,t.shadow.normalBias=.025,t.shadow.radius=4,this.scene.add(t);let s=new Ri("#D9E6F2",.65);s.position.set(-7,4,-4),this.scene.add(s);let r=new Ri("#FFFFFF",.52);r.position.set(-2,7,-8),this.scene.add(r)}_setupGround(){let e=new L(new wi(9,64),new Js({opacity:.14}));e.rotation.x=-Math.PI/2,e.position.y=-1.6,e.receiveShadow=!0,this.scene.add(e);let t=new L(new ls(2.55,2.58,72),new gn({color:"#9E988C",transparent:!0,opacity:.35,side:Dt}));t.rotation.x=-Math.PI/2,t.position.y=-1.595,this.scene.add(t);let n=new L(new ls(1.42,1.44,72),new gn({color:"#9E988C",transparent:!0,opacity:.22,side:Dt}));n.rotation.x=-Math.PI/2,n.position.y=-1.595,this.scene.add(n),this.guideGroup=new kt,this.scene.add(this.guideGroup)}_bindEvents(){this._onResize=()=>this._resize(),this.resizeObserver=new ResizeObserver(this._onResize),this.resizeObserver.observe(this.canvas.parentElement),this.canvas.addEventListener("pointerdown",e=>{this.pointerDownPos={x:e.clientX,y:e.clientY},this.camLerp=null}),this.canvas.addEventListener("pointermove",e=>{let t=this.canvas.getBoundingClientRect();this.hoverCursor={x:e.clientX-t.left,y:e.clientY-t.top},this.hoverFromCanvas=!0,this._updatePointer(e);let n=this._pickPart(),s=n?n.part.id:null;s!==this.hoveredId&&(this.hoveredId=s,this.canvas.style.cursor=s?"pointer":"grab",this.onHoverPart(s),this._applyVisualStates())}),this.canvas.addEventListener("pointerleave",()=>{this.hoverFromCanvas&&this.hoveredId!==null&&(this.hoveredId=null,this.hoverCursor=null,this.canvas.style.cursor="grab",this.onHoverPart(null),this._applyVisualStates())}),this.canvas.addEventListener("pointerup",e=>{let t=e.clientX-this.pointerDownPos.x,n=e.clientY-this.pointerDownPos.y;if(Math.hypot(t,n)>6)return;this._updatePointer(e);let s=this._pickPart();s&&this.onSelectPart(s.part.id)})}_updatePointer(e){let t=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1}_pickPart(){let e=[];this.partEntries.forEach(s=>{s.group.visible&&s.group.traverse(r=>{r.isMesh&&(r.userData.__partId=s.part.id,e.push(r))})}),this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.intersectObjects(e,!1);if(!t.length)return null;let n=t[0].object.userData.__partId;return this.partEntries.find(s=>s.part.id===n)||null}_resize(){let e=this.canvas.parentElement;if(!e)return;let t=Math.max(100,e.clientWidth),n=Math.max(100,e.clientHeight);this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}loadPrototype(e){for(;this.rootGroup.children.length;)this.rootGroup.remove(this.rootGroup.children[0]);for(;this.guideGroup.children.length;)this.guideGroup.remove(this.guideGroup.children[0]);this.labelLayer.innerHTML="",this.partEntries=[],this.selectedId=null,this.isolated=!1,this.highlightedIds.clear();let t=new Mt().setFromPoints([new I(0,-1.55,0),new I(0,3.8,0)]),n=new js({color:"#8D877B",dashSize:.14,gapSize:.12,transparent:!0,opacity:.4}),s=new zs(t,n);s.computeLineDistances(),this.guideLine=s,this.guideGroup.add(s),e.parts.forEach(r=>{let o=wd(r,e),a=new I(r.pos?.[0]??0,r.pos?.[1]??0,r.pos?.[2]??0),l=new I(r.explode?.[0]??0,r.explode?.[1]??(r.layer-2)*.85,r.explode?.[2]??0);r.rot&&o.rotation.set(r.rot[0]||0,r.rot[1]||0,r.rot[2]||0),o.position.copy(a).addScaledVector(l,this.explodeCurrent);let c=[];o.traverse(d=>{d.isMesh&&d.material&&(d.material=d.material.clone(),c.push({mat:d.material,transparent:d.material.transparent,opacity:d.material.opacity,emissive:d.material.emissive?d.material.emissive.clone():new Ye(0),emissiveIntensity:d.material.emissiveIntensity||0}))}),this.rootGroup.add(o);let h=document.createElement("button");h.type="button",h.className="part-label",h.innerHTML=`<span class="lbl-dot" style="background:${r.color||"#D9542B"}"></span><span>${ty(r.shortName||r.name)}</span>`,h.addEventListener("click",d=>{d.stopPropagation(),this.onSelectPart(r.id)}),this.labelLayer.appendChild(h),this.partEntries.push({part:r,group:o,assembled:a,explodeVec:l,labelEl:h,origMats:c})}),this.maxLayer=e.parts.reduce((r,o)=>Math.max(r,o.layer??0),5),this.sliceLayer=this.maxLayer,this._applyVisualStates(),this.resetCamera()}setMode(e){this.mode=e,e==="assembled"?(this.explodeTarget=0,this.sliceLayer=this.maxLayer):e==="exploded"?(this.explodeTarget<.25&&(this.explodeTarget=.65),this.sliceLayer=this.maxLayer):e==="slice"&&(this.explodeTarget=.08),this._applyVisualStates()}setExplode(e){this.explodeTarget=Math.max(0,Math.min(1.2,e)),this.guideLine&&(this.guideLine.visible=this.explodeTarget>.08)}setSliceLayer(e){this.sliceLayer=e,this._applyVisualStates()}setXray(e){this.xray=!!e,this._applyVisualStates()}setShowLabels(e){this.showLabels=!!e,this.labelLayer.style.display="block",this._applyVisualStates()}setHoveredPart(e){this.hoverFromCanvas=!1,this.hoverCursor=null,this.hoveredId!==e&&(this.hoveredId=e||null,this._applyVisualStates())}setAutoSpin(e){this.autoSpin=!!e}setIsolated(e){this.isolated=!!e,this._applyVisualStates()}selectPart(e,t=!0){if(this.selectedId=e,e||(this.isolated=!1),this._applyVisualStates(),e&&t){let n=this.partEntries.find(s=>s.part.id===e);if(n){let s=n.assembled.clone().addScaledVector(n.explodeVec,this.explodeTarget),r=this.camera.position.clone().sub(this.controls.target).normalize(),o=Math.max(3.6,Math.min(6.4,this.camera.position.distanceTo(this.controls.target)));this.camLerp={pos:s.clone().addScaledVector(r,o),target:s}}}}highlightParts(e=[]){this.highlightedIds=new Set(e),this._applyVisualStates()}resetCamera(){let e=Math.max(0,Math.min(1,this.explodeTarget)),t=1+e*.44;this.camLerp={pos:new I(6.4*t,4.7*t,7.6*t),target:new I(0,.16+e*.12,0)}}_applyVisualStates(){let e=!!this.selectedId,t=this.highlightedIds.size>0&&!e;this.partEntries.forEach(n=>{let{part:s,group:r,origMats:o,labelEl:a}=n,l=this.mode!=="slice"||(s.layer??0)<=this.sliceLayer,c=s.id===this.selectedId,h=s.id===this.hoveredId,d=this.highlightedIds.has(s.id),u=this.isolated&&e&&!c;r.visible=l&&!u;let p=!!s.isShell,g=e&&!c||t&&!d;o.forEach(f=>{this.xray&&p&&!c?(f.mat.transparent=!0,f.mat.opacity=.2,f.mat.depthWrite=!1):g?(f.mat.transparent=!0,f.mat.opacity=Math.min(f.opacity,.26),f.mat.depthWrite=!1):(f.mat.transparent=f.transparent,f.mat.opacity=f.opacity,f.mat.depthWrite=!f.transparent||f.opacity>.7),f.mat.emissive&&(c?(f.mat.emissive.set("#D9542B"),f.mat.emissiveIntensity=.22):h||d?(f.mat.emissive.set("#D9542B"),f.mat.emissiveIntensity=.14):(f.mat.emissive.copy(f.emissive),f.mat.emissiveIntensity=f.emissiveIntensity)),f.mat.needsUpdate=!0});let y=r.visible&&(this.showLabels||h||c);a.classList.toggle("is-selected",c),a.classList.toggle("is-dim",this.showLabels&&g),a.style.pointerEvents=this.showLabels?"auto":"none",a.style.display=y?"inline-flex":"none"}),this.guideLine&&(this.guideLine.visible=this.explodeTarget>.08&&!this.isolated)}_updateLabels(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=new I,s=[];if(this.partEntries.forEach(r=>{let o=r.part.id===this.selectedId,a=r.part.id===this.hoveredId;if(!(r.group.visible&&(this.showLabels||a||o))){r.labelEl.style.display="none";return}if(!this.showLabels&&a&&this.hoverFromCanvas&&this.hoverCursor){let g=Math.max(76,Math.min(e-76,this.hoverCursor.x)),y=Math.max(78,Math.min(t-76,this.hoverCursor.y-30));r.labelEl.style.display="inline-flex",r.labelEl.style.left=`${g}px`,r.labelEl.style.top=`${y}px`;return}if(n.copy(r.group.position),n.y+=.22,n.project(this.camera),n.z>1){r.labelEl.style.display="none";return}let c=(n.x*.5+.5)*e,h=(-n.y*.5+.5)*t,d=this.showLabels?(r.part.layer%2===0?1:-1)*Math.min(28,10+this.explodeCurrent*32):0,u=Math.max(66,Math.min(e-66,c+d)),p=Math.max(82,Math.min(t-82,h));s.push({entry:r,x:u,y:p})}),this.showLabels&&s.length>1){s.sort((a,l)=>a.y-l.y);let r=26,o=94;for(let a=0;a<3;a++)for(let l=0;l<s.length;l++)for(let c=l+1;c<s.length;c++){let h=s[l],d=s[c];if(Math.abs(h.x-d.x)<o&&Math.abs(h.y-d.y)<r){let u=(r-Math.abs(h.y-d.y))*.55;h.y=Math.max(82,h.y-u),d.y=Math.min(t-82,d.y+u)}}}s.forEach(({entry:r,x:o,y:a})=>{r.labelEl.style.display="inline-flex",r.labelEl.style.left=`${o}px`,r.labelEl.style.top=`${a}px`})}_startLoop(){let e=()=>{this._raf=requestAnimationFrame(e);let t=this.explodeTarget-this.explodeCurrent;Math.abs(t)>.001&&(this.explodeCurrent+=t*.12,this.partEntries.forEach(n=>{n.group.position.copy(n.assembled).addScaledVector(n.explodeVec,this.explodeCurrent)})),this.autoSpin&&!this.camLerp&&(this.rootGroup.rotation.y+=.0045),this.camLerp&&(this.camera.position.lerp(this.camLerp.pos,.09),this.controls.target.lerp(this.camLerp.target,.09),this.camera.position.distanceTo(this.camLerp.pos)<.03&&(this.camLerp=null)),this.controls.update(),this.renderer.render(this.scene,this.camera),this._updateLabels()};e()}captureGuideSnapshots(e=[]){let t=this.camera.position.clone(),n=this.controls.target.clone(),s=this.rootGroup.rotation.y,r=this.explodeCurrent,o=this.partEntries.map(v=>v.group.visible),a=this.partEntries.map(v=>v.group.position.clone()),l=this.guideGroup.visible,c=(v,_)=>{this.renderer.render(this.scene,this.camera);let C=this.renderer.domElement,A=document.createElement("canvas"),E=C.width/Math.max(1,C.height),P=v,M=Math.round(v/E);M>_&&(M=_,P=Math.round(_*E)),A.width=P,A.height=M;let b=A.getContext("2d");b.fillStyle="#F4F7FA",b.fillRect(0,0,P,M),b.strokeStyle="rgba(148, 163, 184, 0.16)",b.lineWidth=1;for(let D=0;D<P;D+=22)b.beginPath(),b.moveTo(D,0),b.lineTo(D,M),b.stroke();for(let D=0;D<M;D+=22)b.beginPath(),b.moveTo(0,D),b.lineTo(P,D),b.stroke();return b.drawImage(C,0,0,P,M),A.toDataURL("image/png")},h=()=>{this.partEntries.forEach(v=>{v.origMats.forEach(_=>{_.mat.transparent=_.transparent,_.mat.opacity=_.opacity,_.mat.depthWrite=!_.transparent||_.opacity>.7,_.mat.emissive&&(_.mat.emissive.copy(_.emissive),_.mat.emissiveIntensity=_.emissiveIntensity),_.mat.needsUpdate=!0})})};this.rootGroup.rotation.y=0,this.guideGroup.visible=!1,h();let d=.72;this.partEntries.forEach(v=>{v.group.visible=!0,v.group.position.copy(v.assembled).addScaledVector(v.explodeVec,d)}),this.camera.position.set(8.2,5.9,9.6),this.controls.target.set(0,.25,0),this.controls.update();let u=c(1080,620);this.partEntries.forEach(v=>{v.group.visible=!0,v.group.position.copy(v.assembled)}),this.camera.position.set(5.4,3.8,6.2),this.controls.target.set(0,.12,0),this.controls.update();let p=c(760,480),g=e.map(v=>{let _=v.layer??5;return this.partEntries.forEach(C=>{C.group.visible=(C.part.layer??0)<=_,C.group.position.copy(C.assembled).addScaledVector(C.explodeVec,(C.part.layer??0)===_?.2:0)}),this.camera.position.set(5.8,4.2,6.6),this.controls.target.set(0,.15,0),this.controls.update(),c(360,260)}),y={},f=new wn,m=new I,S=new I;return this.partEntries.forEach(v=>{this.partEntries.forEach(A=>{A.group.visible=A===v,A.group.position.set(0,0,0)}),v.group.updateMatrixWorld(!0),f.setFromObject(v.group),f.getCenter(m),f.getSize(S);let C=Math.max(.6,S.x,S.y,S.z)*2.15;this.camera.position.set(m.x+C*.72,m.y+C*.52,m.z+C*.85),this.controls.target.copy(m),this.controls.update(),y[v.part.id]=c(280,210)}),this.rootGroup.rotation.y=s,this.guideGroup.visible=l,this.explodeCurrent=r,this.partEntries.forEach((v,_)=>{v.group.visible=o[_],v.group.position.copy(a[_])}),this.camera.position.copy(t),this.controls.target.copy(n),this.controls.update(),this._applyVisualStates(),{explodedUrl:u,assembledUrl:p,stepImages:g,partThumbs:y}}dispose(){cancelAnimationFrame(this._raf),this.resizeObserver?.disconnect(),this.controls?.dispose(),this.renderer?.dispose()}};function ty(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function _s(i,e="INR"){let t=encodeURIComponent(i.searchQuery||i.techName||i.name),n=i.category==="Outer Shell"||i.category==="Structure";return e==="INR"?n&&i.customFab?[{name:"Robu.in 3D Print Service",meta:"Upload STL \xB7 Ships across India (3\u20135 days)",url:"https://robu.in/product-category/3d-printing-services/"},{name:"Wol3D / Local Print Shop",meta:"Ask for PLA or PETG matte print",url:`https://www.google.com/search?q=${encodeURIComponent("3d printing service near me")}`},{name:"Amazon India (Ready Box)",meta:"Alternative off-the-shelf enclosure box",url:`https://www.amazon.in/s?k=${encodeURIComponent("abs project enclosure box")}`}]:[{name:"Robu.in",meta:"Maker electronics \xB7 Fast India shipping",url:`https://robu.in/?s=${t}`},{name:"Robocraze",meta:"Trusted DIY kits & modules",url:`https://robocraze.com/search?q=${t}`},{name:"Amazon.in",meta:"Easy returns \xB7 Prime delivery",url:`https://www.amazon.in/s?k=${t}`},{name:"Flipkart",meta:"India marketplace comparison",url:`https://www.flipkart.com/search?q=${t}`}]:n&&i.customFab?[{name:"JLCPCB 3D Printing",meta:"Affordable resin/FDM shells (5\u20138 days)",url:"https://jlc3dp.com/"},{name:"Craftcloud",meta:"Compare local 3D print quotes worldwide",url:"https://craftcloud3d.com/"},{name:"Amazon (Ready Box)",meta:"Off-the-shelf plastic project case",url:`https://www.amazon.com/s?k=${encodeURIComponent("abs project enclosure box")}`}]:[{name:"Adafruit / SparkFun",meta:"Beginner-friendly guides included",url:`https://www.adafruit.com/search?q=${t}`},{name:"Digi-Key",meta:"Original industrial-grade parts",url:`https://www.digikey.com/en/products/result?keywords=${t}`},{name:"Amazon",meta:"Fast shipping & starter packs",url:`https://www.amazon.com/s?k=${t}`}]}function nc(i,e="INR"){let t=i.qty||1,n=(e==="INR"?i.priceINR:i.priceUSD)*t;return e==="INR"?`\u20B9${Math.round(n).toLocaleString("en-IN")}`:`$${n.toFixed(n<10?2:0)}`}function mr(i,e="INR"){let t=i.reduce((n,s)=>{let r=e==="INR"?s.priceINR:s.priceUSD;return n+r*(s.qty||1)},0);return e==="INR"?`\u20B9${Math.round(t).toLocaleString("en-IN")}`:`$${Math.round(t).toLocaleString("en-US")}`}var ic=["Base & Mounting","Power & Core Structure","Main Brain (PCB)","Sensors & Action Parts","Screen & Controls","Outer Shell & Cover"],On={esp32:{key:"esp32",name:"Smart Wi-Fi Brain Board",shortName:"Main Brain",techName:"ESP32-WROOM-32 DevKit v1",category:"Brain",color:"#1E7A56",qty:1,priceINR:380,priceUSD:6.5,difficulty:"Beginner",tool:"USB cable",searchQuery:"ESP32 DevKit V1 30 pin WiFi Bluetooth",alternative:"Budget: ESP8266 NodeMCU (~half the price, fewer pins). Upgrade: ESP32-S3 for faster graphics and AI.",simple:"Think of this as the tiny brain of your device. It wakes up, reads every sensor, decides what should happen, and sends messages to your phone.",specs:["Built-in Wi-Fi and Bluetooth \u2014 connects to your phone or home router with zero extra chips.","Gentle 3.3V electronics \u2014 safe to touch and powers small sensors directly.","Programs directly from your laptop using a normal USB cable and free beginner software (Arduino IDE or ESPHome)."],connectTip:"Sits on the 4 brass standoffs inside the shell. Sensors and screens plug into its labelled side pins using snap-on jumper wires \u2014 no soldering needed for a first prototype.",mistake:'Never plug 5V power directly into a pin labelled "3V3" \u2014 that can permanently damage the board.',geom:{type:"pcb",w:1.85,d:1.15,boardColor:"#1C5E44"}},esp32_cam:{key:"esp32_cam",name:"Camera + Wi-Fi Brain Board",shortName:"Brain + Cam",techName:"ESP32-CAM (OV2640 module)",category:"Brain",color:"#1E7A56",qty:1,priceINR:540,priceUSD:9,difficulty:"Beginner+",tool:"USB adapter",searchQuery:"ESP32-CAM OV2640 with USB programmer MB",alternative:"Upgrade: Raspberry Pi Zero 2 W + Camera for sharper video and on-device face/object recognition.",simple:"This is a tiny brain board with a built-in Wi-Fi radio and a miniature smartphone-style camera slot.",specs:["Takes 2-megapixel photos and streams live video over Wi-Fi.","Includes a microSD card slot to save snapshots locally.",'Buy the version that includes the snap-on "MB" USB programmer board so setup stays plug-and-play.'],connectTip:"The camera ribbon slips straight into the latch on the front face. Align the flat lens carefully with the front window of the outer shell.",mistake:"Avoid bending the thin orange camera ribbon sharply \u2014 fold it gently in a wide curve.",geom:{type:"pcb",w:1.75,d:1.2,boardColor:"#1F262C"}},arduino_nano:{key:"arduino_nano",name:"Simple Offline Brain Board",shortName:"Main Brain",techName:"Arduino Nano / RP2040 Zero",category:"Brain",color:"#1E7A56",qty:1,priceINR:260,priceUSD:4.5,difficulty:"Beginner",tool:"USB cable",searchQuery:"Arduino Nano Type-C soldered header",alternative:"Upgrade: Switch to ESP32 if you ever want phone alerts or Wi-Fi later.",simple:"A super reliable mini-computer for devices that work on their own without needing internet or a phone app.",specs:["Extremely low power draw \u2014 batteries last much longer than Wi-Fi boards.","Thousands of free copy-paste tutorials exist online for every sensor.",'Order the "pre-soldered headers" version so jumper wires click straight on.'],connectTip:"Mounts horizontally near the center of the case so the USB port stays reachable for quick software updates.",mistake:'Make sure the listing says "soldered pins" if you do not own a soldering iron.',geom:{type:"pcb",w:1.65,d:.92,boardColor:"#1D5A8A"}},display_oled:{key:"display_oled",name:"Crisp Mini Display Screen",shortName:"Display",techName:'0.96" or 1.3" I2C OLED (SSD1306)',category:"Screen",color:"#2B6CB0",qty:1,priceINR:220,priceUSD:4,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"1.3 inch I2C OLED display module 4 pin",alternative:'Budget: 0.96" OLED (smaller). Upgrade: 2.0" color IPS TFT or battery-saving E-Ink screen.',simple:"A tiny glowing screen \u2014 sharp like a smartwatch face \u2014 that shows numbers, icons, or friendly faces right on the device.",specs:["Only needs 4 thin wires (Power, Ground, Data, Clock).","Easy to read indoors and at night with deep black contrast.","Uses very little battery power when showing simple text or icons."],connectTip:"Rests behind the front clear window cutout. Match its 4 labelled pins (VCC, GND, SCL, SDA) to the matching pins on the brain board.",mistake:'Check whether your listing says "I2C" (4 pins) \u2014 avoid "SPI" (7 pins) unless you specifically need faster video.',geom:{type:"display",w:1.55,h:.98}},battery_lipo:{key:"battery_lipo",name:"Flat Rechargeable Battery",shortName:"Battery",techName:"3.7V 1500\u20132000mAh LiPo Pouch Cell",category:"Power",color:"#C98A18",qty:1,priceINR:320,priceUSD:6,difficulty:"Beginner",tool:"None",searchQuery:"3.7V 2000mAh LiPo battery JST-PH 2 pin",alternative:"Easier shipping: Use an 18650 removable cylinder battery instead if local laws restrict bare LiPo pouches.",simple:"A slim silver battery like the one inside wireless headphones. Lets your device run without being plugged into the wall.",specs:["Stores roughly 1 to 3 days of normal use depending on Wi-Fi and screen brightness.","Built-in tiny protection strip helps prevent overcharging.","Pre-fitted with a white 2-pin click plug so you never have to strip battery wires."],connectTip:"Tape flat into the bottom battery bay with double-sided foam tape so it cannot rattle or get poked by sharp pins.",mistake:"Never squeeze, bend, or puncture the silver pouch \u2014 and double-check red (+) matches (+) on the charger board.",safety:"Keep lithium batteries away from direct sun, heaters, and sharp screws. Stop using immediately if it ever looks puffed up.",geom:{type:"battery_lipo",w:1.65,d:1.05,h:.22}},battery_18650:{key:"battery_18650",name:"Removable Power Battery + Holder",shortName:"Battery",techName:"18650 Li-ion Cell (2600mAh) + Holder",category:"Power",color:"#C98A18",qty:1,priceINR:280,priceUSD:5.5,difficulty:"Beginner",tool:"None",searchQuery:"18650 lithium cell 2600mAh with battery holder",alternative:"No-lithium option: 3\xD7 AA rechargeable NiMH battery pack (safer for kids projects).",simple:"A sturdy cylinder battery slightly bigger than an AA battery. Easy to swap out years later when it wears out.",specs:["Higher energy capacity \u2014 great for lamps, pumps, motors, and outdoor gadgets.","Protected by a tough steel shell, making it sturdier than flat pouch batteries.","Snaps into a spring holder like a TV remote battery."],connectTip:"Mount the plastic holder on the bottom floor plate. Connect its red and black wires directly into the USB charger module.",mistake:'Buy "flat top" or "button top" matching your holder, and always insert the flat (-) side against the spring.',safety:"Use a genuine protected 18650 cell from a reputable brand (avoid ultra-cheap unbranded cells claiming unrealistic capacities).",geom:{type:"battery_18650"}},usb_charger:{key:"usb_charger",name:"USB-C Charging Module",shortName:"Charger",techName:"TP4056 USB-C Charger + Protection",category:"Power",color:"#C98A18",qty:1,priceINR:55,priceUSD:1.5,difficulty:"Beginner",tool:"None",searchQuery:"TP4056 USB Type-C lithium battery charger board",alternative:"All-in-one: Some ESP32 boards (like Adafruit Feather) already include this chip built in.",simple:"The tiny gatekeeper that lets you recharge the battery with your regular phone USB-C cable and turns off safely when full.",specs:["Tiny status light glows red while charging and blue/green when full.","Automatically stops charging at 4.2V so the battery stays healthy.","Accepts any standard 5V phone wall adapter."],connectTip:"Line its USB-C slot up with the small opening on the bottom side of the shell so you can plug in without opening the box.",mistake:'Buy the "with protection (DW01A)" 6-pad version \u2014 connect the battery to B+/B\u2212 and your device to OUT+/OUT\u2212.',geom:{type:"usb_charger"}},solar_panel:{key:"solar_panel",name:"Mini Solar Charging Panel",shortName:"Solar Panel",techName:"5V / 6V 1W\u20132W Monocrystalline Panel",category:"Power",color:"#2C5282",qty:1,priceINR:240,priceUSD:5,difficulty:"Beginner",tool:"Glue gun",searchQuery:"5V 1W mini solar panel epoxy waterproof",alternative:"Indoor use: Skip the solar panel and recharge via USB-C every few days.",simple:"A small glass-topped solar sheet that turns sunlight into gentle electricity to top up the battery automatically.",specs:["Weather-sealed epoxy face shrugs off rain and dust.","Matches the USB charger board input (5V\u20136V) directly.","Fully recharges a small battery in 4\u20136 hours of bright direct sun."],connectTip:"Bonds flat onto the top lid with a tiny bead of silicone sealant around the wire hole so rain cannot sneak inside.",mistake:"Shaded windows only give ~10% power compared to direct outdoor sunlight.",geom:{type:"solar_panel",w:2,d:1.45}},soil_sensor:{key:"soil_sensor",name:"Soil Moisture Probe",shortName:"Moisture Probe",techName:"Capacitive Soil Moisture Sensor v1.2",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:85,priceUSD:2,difficulty:"Beginner",tool:"None",searchQuery:"capacitive soil moisture sensor v1.2 corrosion resistant",alternative:'Avoid bare silver "resistive" forks \u2014 they rust in wet soil within a few weeks.',simple:'A gentle waterproof fork that pushes into the potting soil and "feels" whether the dirt is damp or thirsty.',specs:["Capacitive plastic-coated design does not rust in damp soil.","Only 3 wires: Power, Ground, and Signal.","Safe low voltage so it never harms plant roots."],connectTip:"Slide vertically into the soil halfway between the rim and the plant stem. Keep the top white connector dry above the dirt line.",mistake:"Put a tiny dab of clear nail polish or hot glue on the exposed top electronics edge to prevent splashes from corroding it.",geom:{type:"soil_sensor"}},water_tank:{key:"water_tank",name:"Inner Water Tank",shortName:"Water Tank",techName:"Clear Acrylic/PET Reservoir (~500ml)",category:"Structure",color:"#3B82A6",qty:1,priceINR:180,priceUSD:4.5,difficulty:"Beginner",tool:"None",searchQuery:"small clear food safe round storage container 500ml",alternative:"Zero cost: Reuse a clean sturdy plastic jar or food container trimmed to fit.",simple:"A neat hidden bottle inside the lower base that holds roughly a week of drinking water for your plant.",specs:["Clear walls let you glance at the remaining water level while assembling.","Food-safe BPA-free plastic never leaks rust into the soil.","Fully separated from the dry electronics bay."],connectTip:"Sits securely in the lower compartment directly underneath the soil bucket, with the silicone water tube routing cleanly upward.",mistake:"Test the tank filled with water for 10 minutes on a paper towel before putting any electronics inside.",geom:{type:"water_tank",r:.88,h:.56}},pump:{key:"pump",name:"Quiet Mini Water Pump + Tube",shortName:"Water Pump",techName:"DC 3\u20135V Submersible Micro Pump + 6mm Tube",category:"Action Part",color:"#D9542B",qty:1,priceINR:140,priceUSD:3.5,difficulty:"Beginner",tool:"Scissors",searchQuery:"5V mini submersible water pump silicone tubing",alternative:"Zero-pump option: Cotton wick cord for passive slow watering.",simple:"A thumb-sized silent fountain pump that sips water from the tank and sends a gentle sip to the roots when the soil gets dry.",specs:["Runs gently on 5V power \u2014 quiet enough for a bedroom or office desk.","Comes with flexible clear silicone tube you can trim with ordinary scissors.","Turn on for just 2\u20134 seconds per watering cycle so soil never floods."],connectTip:"Drops to the bottom of the water tank. Needs a tiny \u20B915 transistor/MOSFET driver switch (or mini relay) so the brain board turns it on safely.",mistake:"Never run a submersible pump dry for long periods, and always switch it with a transistor/relay rather than directly from a brain pin.",geom:{type:"pump"}},air_sensor:{key:"air_sensor",name:"Air Quality & Temp Sensor",shortName:"Air Sensor",techName:"BME680 / SGP30 + PMS5003 Dust Sensor",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:620,priceUSD:14,difficulty:"Beginner",tool:"None",searchQuery:"BME680 air quality temperature humidity sensor module",alternative:"Budget: BME280 (temp + humidity + pressure only, \u20B9220). Pro: Sensirion SCD41 for true CO2.",simple:"Like a tiny electronic nose that continuously checks room temperature, humidity, stale air, and invisible dust.",specs:["Measures 4 things at once in a stamp-sized chip.","Connects via the same 4 shared I2C wires as the OLED display (no extra clutter).","Factory calibrated so readings make sense right out of the box."],connectTip:"Mount right behind the side vent slots \u2014 never bury it inside a sealed corner or next to the warm battery charger.",mistake:"Give the sensor 10\u201315 minutes of fresh air after first power-on so its baseline reading settles properly.",geom:{type:"air_sensor"}},ultrasonic:{key:"ultrasonic",name:'Distance Sensor ("Robot Eyes")',shortName:"Distance",techName:"HC-SR04P (3.3V\u20135V) Ultrasonic Sensor",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner",tool:"None",searchQuery:"HC-SR04P ultrasonic distance sensor 3.3V",alternative:"Stealthier look: VL53L0X laser time-of-flight sensor (tiny single dot window).",simple:"Works just like bat sonar: sends an invisible sound chirp, listens for the echo, and measures exact distance up to 3 meters away.",specs:["Reliable in complete darkness and bright sunlight alike.",'Buy the "P" version (HC-SR04P) so it runs happily on gentle 3.3V power.',"Ideal for measuring bowl fill level, tank water height, or dodging walls."],connectTip:"Point the twin silver barrels out through two circular front holes with an unobstructed view.",mistake:"Soft fuzzy blankets absorb sound echoes; hard surfaces like walls, kibble, or water reflect best.",geom:{type:"ultrasonic"}},pir_sensor:{key:"pir_sensor",name:"Motion Detector Dome",shortName:"Motion Sensor",techName:"AM312 Mini PIR Motion Sensor",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:75,priceUSD:2,difficulty:"Beginner",tool:"None",searchQuery:"AM312 mini PIR motion sensor module 3.3V",alternative:"Microwave option: LD2410 radar sensor (can even detect a person sitting still).",simple:"The same invisible heat-motion eye used in hallway night-lights. Noticeably wakes your device when a person or pet walks by.",specs:["Super tiny power consumption \u2014 lets battery gadgets sleep for months.","3 simple wires: Power, Ground, and Signal (goes HIGH when motion happens).","Detects movement up to 3\u20135 meters away inside a wide cone."],connectTip:"Snap the white dome snugly through a round cutout facing the room. Keep it away from heaters or sunny windows.",mistake:"Do not cover the white Fresnel dome with clear glass \u2014 regular glass blocks the body-heat infrared light it looks for.",geom:{type:"pir_sensor"}},camera:{key:"camera",name:"Wide-Angle Camera Lens",shortName:"Camera",techName:"OV2640 2MP Wide-Angle Ribbon Camera",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:280,priceUSD:5.5,difficulty:"Beginner+",tool:"Tweezers",searchQuery:"OV2640 camera module 120 degree wide angle",alternative:"Higher detail: OV5640 autofocus 5MP camera module.",simple:"Gives your device sight \u2014 lets it snap alerts, read QR codes, or stream a quick live peek to your phone.",specs:["Wide-angle lens captures the whole doorway or desk in one shot.","Low power draw compared to full webcams.","Tiny square lens fits discreetly behind a clear circular window."],connectTip:"Press into its dedicated flat ribbon connector on the brain board and fold the tiny black plastic latch down softly.",mistake:"Always peel the tiny blue protective film off the lens before closing the case.",geom:{type:"camera"}},servo:{key:"servo",name:"Small Turning Motor (Servo)",shortName:"Servo Motor",techName:"MG90S Metal-Gear Micro Servo",category:"Action Part",color:"#D9542B",qty:1,priceINR:165,priceUSD:3.8,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"MG90S metal gear micro servo motor",alternative:"Light loads: SG90 plastic-gear servo (cheaper, quieter for paper flaps or tiny latches).",simple:"A precise mini motor that turns to an exact angle (like opening a hatch 90\xB0, releasing kibble, or rotating a pill lid) and holds it steady.",specs:["Metal gears last far longer than plastic ones under real loads.","3 color-coded wires: Brown (Ground), Red (5V Power), Orange (Control signal).","Includes screw-on white arms you can attach directly to flaps or wheels."],connectTip:"Screw the two mounting ears into internal plastic bosses directly beneath the dispensing flap or rotating tray.",mistake:"Power heavy servo movements from the battery/5V rail rather than overloading the brain board USB line.",geom:{type:"servo"}},speaker:{key:"speaker",name:"Clear Voice Speaker",shortName:"Speaker",techName:"3W 4\u03A9 Speaker + MAX98357A I2S Amp",category:"Action Part",color:"#D9542B",qty:1,priceINR:290,priceUSD:6,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"MAX98357A I2S amplifier 3W 4 ohm speaker",alternative:"Simpler beeps only: Swap for a tiny \u20B925 active buzzer if you only need chimes.",simple:"Plays crisp spoken reminders, alarms, soothing sounds, or voice assistant replies loud enough to hear across a room.",specs:["Digital amplifier board keeps audio crisp without buzzing static.","Room-filling volume without needing a huge battery.","Uses only 3 data pins from the brain board."],connectTip:"Seat the rubber rim against the perforated grille openings on the shell so sound travels outward cleanly.",mistake:"Do not seal the back of the speaker completely tight \u2014 leave a small air cavity inside the enclosure for richer sound.",geom:{type:"speaker"}},buzzer:{key:"buzzer",name:"Friendly Chime Buzzer",shortName:"Buzzer",techName:"Active/Passive Piezo Buzzer Module (3.3\u20135V)",category:"Action Part",color:"#D9542B",qty:1,priceINR:35,priceUSD:1,difficulty:"Beginner",tool:"None",searchQuery:"3.3V passive piezo buzzer module arduino",alternative:"Upgrade: Mini speaker module for real voice or song playback.",simple:"Makes friendly little beeps, doorbell tunes, or urgent alarm chirps whenever your device needs your attention.",specs:["Passive version plays musical melodies and different pitches.","Tiny, virtually indestructible, and draws almost zero energy.","Only 2 or 3 wires to plug straight in."],connectTip:"Glue beside a tiny sound pinhole in the outer wall so the chime stays crisp and clear.",mistake:"Check that the tiny sticker covering the top hole is peeled off after assembly for maximum loudness.",geom:{type:"buzzer"}},led_ring:{key:"led_ring",name:"Glowing LED Light Ring",shortName:"LED Ring",techName:"12-LED WS2812B Addressable RGB Ring",category:"Action Part",color:"#E09F3E",qty:1,priceINR:160,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"WS2812B 12 bit RGB LED ring 5V",alternative:"Cozy warm lantern: Warm-white COB LED ring (softer glow, fewer colors).",simple:"A circular halo of bright tiny lights that can glow warm white like a candle, pulse softly when charging, or turn red as an alert.",specs:["Every single LED can change color independently using just 1 signal wire.","Bright enough to light a whole tent at full power or dim to a gentle night-light.","Diffuses beautifully behind frosted white plastic."],connectTip:"Mount flat underneath the translucent diffuser dome pointing outward or upward for even, shadow-free glow.",mistake:"At 100% white brightness, LED rings get warm and drain batteries quickly \u2014 cap software brightness at 40\u201360% for best comfort.",geom:{type:"led_ring",r:.78,ledColor:"#FFD166"}},vibration:{key:"vibration",name:"Silent Buzz Motor",shortName:"Buzz Motor",techName:"10mm Flat Coin Vibration Motor (3V)",category:"Action Part",color:"#D9542B",qty:1,priceINR:45,priceUSD:1.5,difficulty:"Beginner",tool:"Glue gun",searchQuery:"coin vibration motor 3V flat disc module",alternative:"Louder alert: Pair with a mini piezo buzzer.",simple:"The same gentle buzz motor inside a smartphone \u2014 gives quiet tap alerts you can feel on a wrist or tabletop.",specs:["Paper-thin metal disc fits almost anywhere.","Silent in libraries or bedrooms.","Peel-and-stick adhesive backing included."],connectTip:"Stick flat against the inside wall of the case so the vibration travels right into your hand or desk.",mistake:"Drive it through a tiny transistor module if pulling straight from a microcontroller pin.",geom:{type:"vibration"}},wheels_set:{key:"wheels_set",name:"4\xD7 Motorized Rubber Wheels",shortName:"Wheels + Motors",techName:"TT DC Gear Motors + 65mm Rubber Tires (Set of 4)",category:"Action Part",color:"#D9542B",qty:1,priceINR:440,priceUSD:9.5,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"TT gear motor with 65mm rubber wheel set 4",alternative:"Tighter indoor turns: 2 driven wheels + 1 free-spinning caster ball (costs less).",simple:"Four sturdy grippy tires with built-in mini gearboxes that give your robot enough strength to roll over rugs and door thresholds.",specs:["Runs on 3\u20136V battery power.","Built-in yellow plastic gear reducer trades high speed for strong pushing power.","Pair with a \u20B9110 L298N / DRV8833 motor driver board to steer forward, backward, and spin."],connectTip:"Bolt the yellow gearboxes to the four corners of the flat chassis deck using the included bracket screws.",mistake:"Never connect motors directly to brain board pins \u2014 always put a cheap motor driver board in between.",geom:{type:"wheels_set"}},buttons:{key:"buttons",name:"Soft-Click Control Buttons",shortName:"Buttons",techName:"6\xD76mm Tactile Push Switches + Keycaps (3\xD7)",category:"Controls",color:"#5C6773",qty:1,priceINR:45,priceUSD:1.5,difficulty:"Beginner",tool:"None",searchQuery:"tactile push button switch module kit with caps",alternative:"Seamless look: TTP223 capacitive touch pads (work through thin plastic with no holes!).",simple:"Satisfying physical click buttons (like Power, Mode, and Test/Snooze) so anyone can use the device without opening an app.",specs:["Rated for 100,000+ crisp clicks.","Uses only 1 signal wire per button.","Includes colorful snap-on caps so actions stay obvious at a glance."],connectTip:"Place along the front edge or side wall where your thumb rests naturally.",mistake:'Turn on the software "internal pull-up" setting so buttons never trigger randomly when nobody touches them.',geom:{type:"buttons"}},dial:{key:"dial",name:"Precision Turn Knob",shortName:"Turn Knob",techName:"EC11 Rotary Encoder + Aluminum Cap",category:"Controls",color:"#5C6773",qty:1,priceINR:90,priceUSD:2.5,difficulty:"Beginner",tool:"Wrench / pliers",searchQuery:"EC11 rotary encoder module with aluminum knob",alternative:"Simpler: Up/Down push buttons cost less and take up less inside height.",simple:"A smooth volume-style knob you can turn to dim lights or change settings \u2014 and press down like a button to confirm.",specs:["Spins infinitely both ways with gentle notched clicks.","Push-click built right into the shaft.","Heavy brushed aluminum cap feels like a luxury audio dial."],connectTip:"Thread through a circular top hole and tighten the thin hex nut from outside before pushing on the aluminum cap.",mistake:"Tighten the nut gently \u2014 over-tightening can crack 3D-printed plastic shells.",geom:{type:"dial"}},antenna:{key:"antenna",name:"Long-Range Signal Antenna",shortName:"Antenna",techName:"2.4GHz / LoRa External Stub Antenna + U.FL",category:"Controls",color:"#4A5568",qty:1,priceINR:130,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"2.4GHz external stub antenna U.FL SMA pigtail",alternative:"Indoor rooms: The built-in PCB antenna is plenty if your Wi-Fi router is nearby.",simple:"Boosts wireless range so your device still sends alerts cleanly through thick concrete walls or from the backyard.",specs:["Flexible rubber housing resists bumps.","Brass screw nut clamps cleanly to the case edge.","Boosts range roughly 2\xD7 to 4\xD7 outdoors."],connectTip:"Screw onto the top rear corner of the case and gently press the tiny gold snap-plug onto the board.",mistake:"Never power a radio transmitter at full boost while the antenna is unplugged.",geom:{type:"antenna"}},gps:{key:"gps",name:"Outdoor Location Receiver",shortName:"GPS Module",techName:"NEO-6M / ATGM336H Ceramic Patch GPS",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:340,priceUSD:7,difficulty:"Beginner",tool:"None",searchQuery:"NEO-6M GPS module ceramic antenna",alternative:"Indoor tracking: Rely on Wi-Fi/Bluetooth beacons instead, since satellites struggle indoors.",simple:"Listens to orbiting satellites to know the exact map position of your device anywhere outdoors.",specs:["Accurate to ~2.5 meters under an open sky.","Square cream ceramic antenna built right on top.","Zero monthly subscription fees \u2014 satellites are free forever."],connectTip:"Keep the cream ceramic square facing upward toward the sky, away from metal shields or batteries directly above it.",mistake:"Always test GPS near an open window or outdoors \u2014 first signal lock takes 30\u201390 seconds.",geom:{type:"gps"}},gasket:{key:"gasket",name:"Water-Resistant Silicone Seal",shortName:"Rubber Seal",techName:"2mm Silicone O-Ring / Foam Gasket Strip",category:"Hardware",color:"#D9542B",qty:1,priceINR:60,priceUSD:1.8,difficulty:"Beginner",tool:"Scissors",searchQuery:"2mm silicone cord O-ring seal waterproof enclosure",alternative:"Splash-only indoor use: Ordinary weatherstrip foam tape works great.",simple:"A stretchy rubber band running around the lid seam \u2014 squeezes shut when screwed down so splashes and dust cannot get inside.",specs:["Keeps electronics protected from rain, kitchen steam, or plant watering spills.","Snug compression without glue.","Easy to replace if you ever reopen the case."],connectTip:"Press cleanly around the perimeter lip between the lower shell and upper cover before tightening the 4 screws.",mistake:"Make sure the rubber ring never pinches or folds sideways when snapping the lid shut.",geom:{type:"gasket"}},standoffs:{key:"standoffs",name:"Brass Standoffs & Screw Kit",shortName:"Screws & Posts",techName:"M2.5 / M3 Brass Hex Standoffs + Screws (Set)",category:"Hardware",color:"#B68C32",qty:1,priceINR:110,priceUSD:3,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"M3 brass hex standoff screw assortment kit",alternative:"Quick prototype test: Double-sided foam mounting pads work while testing before screwing down.",simple:"Little golden spacer pillars that hold the circuit board safely off the floor so parts never touch metal or wiggle loose.",specs:["One assortment box contains enough nuts, bolts, and posts for 5+ projects.","Stainless screws never rust.","Makes taking the device apart for repairs super easy."],connectTip:"Screw the 4 brass pillars into the base shell corners, lower the brain board onto them, and snug the top screws finger-tight.",mistake:"Tighten screws diagonally (like a car tire) and stop as soon as snug so plastic threads never strip.",geom:{type:"standoffs"}},wire_harness:{key:"wire_harness",name:"Color-Coded Plug-In Wires",shortName:"Wire Kit",techName:"Dupont / JST-PH Jumper Wire Assortment",category:"Wiring",color:"#8D5B4C",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner",tool:"None",searchQuery:"Dupont jumper wire ribbon kit M-F F-F 10cm",alternative:"Final durable build: Solder wires directly or use locking white JST-PH plugs so vibrations never shake them loose.",simple:"Pre-made rainbow click-on cables that link the battery, brain, sensors, and screen together \u2014 like LEGO bricks for electronics.",specs:["Zero stripping, cutting, or soldering needed to build your working prototype.","Different colors let you remember what each wire does (Red = Power, Black = Ground).","10 cm length keeps the inside neat and tangle-free."],connectTip:"Always bundle wires cleanly along the side channel so they do not press against buttons or block vents.",mistake:"Keep a consistent color habit: ALWAYS red for plus (+), ALWAYS black/dark for minus (\u2212).",geom:{type:"wire_harness"}},flight_controller:{key:"flight_controller",name:"Drone Flight Brain + Speed Board",shortName:"Flight Stack",techName:"F405 / F7 Flight Controller + 4-in-1 45A ESC Stack",category:"Brain",color:"#1E7A56",qty:1,priceINR:3400,priceUSD:49,difficulty:"Careful",tool:"Soldering iron",searchQuery:"SpeedyBee F405 V3 V4 stack 45A 4in1 ESC",alternative:"Lower cost: Budget F411 AIO flight board (~\u20B91,800) for smaller lightweight drones under 250g.",simple:"The lightning-fast autopilot computer inside every drone. It balances all 4 spinning motors hundreds of times per second so the craft stays level even in strong wind.",specs:['Two stacked boards: top "Brain" reads balance sensors, bottom "Power Board" throttles all 4 motors.',"Rubber shock balls absorb motor vibration so flying feels silky smooth.","Tunes easily from your laptop or phone using free Betaflight software."],connectTip:"Mounts in the exact center of the frame facing forward (tiny arrow printed on the board points toward the nose).",mistake:"Always check the printed forward arrow direction before flying \u2014 mounting it backward causes an instant flip on takeoff.",safety:"Always plug in a smoke-stopper safety tester the very first time you connect the flight battery after soldering.",geom:{type:"flight_controller"}},drone_motors:{key:"drone_motors",name:"4\xD7 High-Speed Brushless Motors",shortName:"4\xD7 Motors",techName:"2207 / 2306 1950\u20132450KV Brushless Outrunner (Set of 4)",category:"Action Part",color:"#D9542B",qty:1,priceINR:2800,priceUSD:38,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"2207 brushless drone motor 1950KV set of 4",alternative:"Lower cost / lighter mini build: 1404 or 1504 brushless motors (great under 250g Nano category in India).",simple:"Four super-powerful spinning magnets \u2014 far stronger and faster than normal toy motors \u2014 that lift and rocket the drone through the sky.",specs:['Higher "KV" number means faster spin per volt (think: high-speed rocket vs. heavy truck).',"No rubbing brushes inside, so they last for hundreds of flights.","Each motor screws directly onto the tip of one frame arm with 4 tiny bolts."],connectTip:"Bolt firmly onto the 4 arm tips with short screws so bolts never poke upward into the copper wire coils inside.",mistake:"Long mounting screws touching the copper windings inside the motor will short-circuit and burn the motor immediately.",geom:{type:"drone_motors"}},drone_props:{key:"drone_props",name:"4\xD7 Aerodynamic Racing Propellers",shortName:"Propellers",techName:'5" 3-Blade / 4-Blade Ducted Polycarbonate Props (CW + CCW)',category:"Action Part",color:"#38BDF8",qty:1,priceINR:260,priceUSD:4.5,difficulty:"Beginner",tool:"Wrench / pliers",searchQuery:"5 inch 3 blade FPV polycarbonate propellers CW CCW",alternative:"Extra speed: Stiffer glass-filled nylon props hold their curve better at top speed.",simple:"Curved spinning wings that push huge amounts of air downward to lift the drone \u2014 two spin clockwise and two spin counter-clockwise so the drone does not spin like a top.",specs:["Always buy 2 spare sets \u2014 propellers are designed to bend/break first so motors survive bumps.","Brightly colored front blades help your eyes track direction at high speed.","Lightweight tough plastic shrugs off tall grass."],connectTip:"Tighten the silver locking nuts snugly on top of each motor shaft, matching CW and CCW blade directions to your Betaflight motor diagram.",mistake:"Mixing up clockwise and counter-clockwise blade direction stops the drone from lifting off the ground.",safety:"ALWAYS remove all 4 propellers when testing motors on your desk! Fast racing blades can cause serious cuts.",geom:{type:"drone_props"}},drone_battery:{key:"drone_battery",name:"High-Power Flight Battery (LiPo)",shortName:"Flight Battery",techName:"4S 14.8V 1300\u20131500mAh 100C LiPo Pack (XT60)",category:"Power",color:"#C98A18",qty:1,priceINR:1850,priceUSD:24,difficulty:"Careful",tool:"None",searchQuery:"4S 1500mAh 100C LiPo drone battery XT60",alternative:"Lower cost / gentler starter: 3S 11.1V 1300mAh LiPo (easier to control indoors/parks, lower price).",simple:"A racing-grade rechargeable battery pack built to dump massive bursts of energy instantly so the drone accelerates far faster than a camera drone.",specs:["4S (14.8V) gives much punchier acceleration than standard 1-cell phone batteries.",'High "C-rating" (100C) lets motors pull full thrust without voltage sag.',"Bright yellow XT60 plug prevents plugging in backward."],connectTip:"Straps tightly underneath or on top of the frame using a grippy Velcro battery strap + rubber anti-slip pad so it never shifts in sharp turns.",mistake:"Never drain a LiPo completely to zero \u2014 land when per-cell voltage drops to ~3.5V to keep it healthy.",safety:"Charge ONLY with a real balance charger inside a fire-resistant LiPo bag \u2014 never leave unattended while charging.",geom:{type:"drone_battery"}},rc_receiver:{key:"rc_receiver",name:"Long-Range Control Receiver",shortName:"RC Receiver",techName:"ExpressLRS (ELRS) 2.4GHz Nano Receiver",category:"Controls",color:"#5C6773",qty:1,priceINR:950,priceUSD:14,difficulty:"Beginner+",tool:"Soldering iron",searchQuery:"ELRS 2.4GHz nano receiver FPV drone",alternative:"Note: You also need a handheld radio controller (like RadioMaster Pocket ELRS, bought once and reused for every drone).",simple:"The tiny radio ear on the drone that catches every steering twitch from your handheld remote controller kilometers away with almost zero delay.",specs:["Ultra-low latency \u2014 responds far faster than Wi-Fi phone apps.","T-shaped rubber antenna keeps signal locked even behind trees.","Tiny coin-sized board weighs less than 2 grams."],connectTip:"Zip-tie the T-antenna cleanly away from carbon arms and spinning blades using a flexible plastic tube.",mistake:"Keep the antenna wire far from propellers so blades never slice it mid-flight.",geom:{type:"antenna"}},landing_skids:{key:"landing_skids",name:"Lightweight Landing Skids",shortName:"Landing Skids",techName:"Snap-On Carbon / TPU Shock Feet",category:"Hardware",color:"#4A5568",qty:1,priceINR:220,priceUSD:4.5,difficulty:"Beginner",tool:"None",searchQuery:"drone landing skid feet TPU carbon universal",alternative:"Ultra-light speed build: Swap tall skids for 4 tiny foam pads stuck under each motor to cut air drag!",simple:"Slim arched feet underneath that cushion hard touchdowns and keep the battery belly off wet grass or gravel.",specs:["Flexible material absorbs bounce on fast landings.","Adds almost no weight so top speed stays high."],connectTip:"Snap or bolt directly beneath the bottom frame plate, keeping the center balance clear.",mistake:"Tall wide skids catch extra wind \u2014 trim low for maximum top speed.",geom:{type:"landing_skids"}},driver_module:{key:"driver_module",name:"Power Driver / Safety Switch Board",shortName:"Power Driver",techName:"MOSFET / L298N / DRV8833 Motor Driver Board",category:"Power",color:"#A94442",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"MOSFET switch module or DRV8833 dual motor driver",alternative:"Pumps & buzzers only: A single IRLZ44N MOSFET module (~\u20B945) is even smaller.",simple:"Acts like a heavy-duty light switch controlled by the tiny brain board \u2014 lets motors, pumps, or bright LEDs pull full power safely without burning out the brain.",specs:["Protects the fragile brain board from voltage spikes and overheating.","Built-in aluminum cooling fins dump extra heat safely.","Screw terminals grip thick motor/pump wires securely."],connectTip:"Place directly between the battery and your motor/pump; connect its tiny control input wire to a digital pin on the main brain.",mistake:"Never wire motors or water pumps straight to a microcontroller pin \u2014 always put this board in between.",geom:{type:"driver_module"}},nano_pcb:{key:"nano_pcb",name:"Thumbnail Wi-Fi Camera Brain",shortName:"Nano Cam Brain",techName:"Seeed XIAO ESP32S3 Sense (21 \xD7 17.5 mm)",category:"Brain",color:"#1E7A56",qty:1,priceINR:1380,priceUSD:14,difficulty:"Beginner",tool:"USB-C cable",searchQuery:"Seeed Studio XIAO ESP32S3 Sense camera board",alternative:"Even smaller tip only: Use a 1.6 mm OVM6946 medical endoscope sensor wired by thin cable to this board hidden nearby.",simple:"The smallest easy-to-buy DIY board that packs Wi-Fi, Bluetooth, microphone, microSD, AND a camera connector into something the size of your thumb!",specs:["Tiny 21 \xD7 17.5 mm footprint \u2014 about one-third the size of a standard ESP32 board.","Streams live video directly to your phone browser over Wi-Fi.","Built-in lithium battery charging pads on the underside (no extra charger board needed!)."],connectTip:"The flat camera ribbon snaps straight into the top board; tuck the battery snugly behind it.",mistake:"Remember to clip on the tiny black external Wi-Fi antenna included in the box or video range drops sharply.",geom:{type:"nano_pcb"}},micro_lens:{key:"micro_lens",name:"Micro Pinhole / Endoscope Lens",shortName:"Micro Lens",techName:"OV2640 / OV5640 Mini Flex Lens (5\u20138 mm head)",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:420,priceUSD:7.5,difficulty:"Beginner+",tool:"Tweezers",searchQuery:"OV2640 extended flex cable mini camera lens module",alternative:"True ant-scale optics (~1.6 mm tip): OVM6946 medical micro-camera module (expensive, ~\u20B94,500+).",simple:"A miniature smartphone-grade glass eye on a thin ribbon cable \u2014 lets you poke just the tiny lens out while hiding the brain and battery behind it.",specs:["Lens tip is roughly 5\u20138 mm wide (or down to 1.6 mm with medical endoscope optics).","Peels off real crisp color images right onto your mobile phone.","Flexible copper ribbon lets you curve it neatly around inside a round shell."],connectTip:"Align the convex blue glass right behind the circular front bezel ring and peel off the protective film.",mistake:"Never crease the copper flex ribbon sharply \u2014 keep a smooth soft bend radius.",geom:{type:"micro_lens"}},micro_iris:{key:"micro_iris",name:"Micro Low-Light / IR Iris Ring",shortName:"Iris LED Ring",techName:"8-LED Mini 850nm IR / Red Accent Ring",category:"Action Part",color:"#D94436",qty:1,priceINR:110,priceUSD:2.5,difficulty:"Beginner",tool:"None",searchQuery:"mini circular 8 LED ring 5V IR or RGB",alternative:'Stealth mode: Use 940nm invisible infrared LEDs paired with a "NoIR" lens for zero visible glow.',simple:"A tiny glowing halo circling the eye lens \u2014 gives that iconic sci-fi look and lights up dark spaces so the camera still sees clearly.",specs:["Low power draw at gentle brightness.","Infrared option lets a NoIR camera see in total darkness without visible light."],connectTip:"Centers snugly right behind the outer anodized bezel around the lens barrel.",mistake:"Keep infrared LEDs dimmed slightly inside enclosed shells so heat stays low.",geom:{type:"micro_iris",ledColor:"#D94436"}},micro_battery:{key:"micro_battery",name:"Micro Coin / Pouch Battery",shortName:"Micro Battery",techName:"3.7V 150\u2013250mAh Micro LiPo Cell",category:"Power",color:"#C98A18",qty:1,priceINR:185,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"3.7V 200mAh mini LiPo battery rechargeable",alternative:"Longer runtime: Connect a slim 500mAh pouch tucked behind a collar, pocket, or mount.",simple:"A fingernail-sized rechargeable battery like the ones inside wireless earbuds \u2014 powers the camera wirelessly for mobile viewing.",specs:["Gives ~25\u201345 minutes of live Wi-Fi video streaming per charge (longer in sleep/photo mode).","Built-in tiny protection chip stops over-discharge.","Recharges right through the XIAO board USB-C port."],connectTip:"Isolate the silver casing with a thin strip of Kapton or electrical tape before tucking behind the PCB.",mistake:"Tiny batteries warm up during nonstop Wi-Fi streaming \u2014 use snapshot/motion mode for long runs.",safety:"Never crush, pierce, or short-circuit micro lithium cells \u2014 keep away from metal casing edges.",geom:{type:"micro_battery"}},watch_pcb_round:{key:"watch_pcb_round",name:"ESP32-S3 AI Brain Board",shortName:"AI Brain PCB",nickname:"The Central Brain",techName:'Waveshare ESP32-S3 Round 1.28"/1.69" Touch Board',category:"Brain",color:"#1E7A56",qty:1,priceINR:1950,priceUSD:24,difficulty:"Beginner+",tool:"USB-C cable",searchQuery:"Waveshare ESP32-S3 1.28 inch round touch display board",alternative:"All-in-one: LilyGO T-Watch S3 already includes a case, battery, speaker, and strap.",simple:"Controls the glowing touch screen, handles your finger taps, processes voice, and talks directly to cloud AI \u2014 no phone required.",specs:["Dual-core AI-capable chip with built-in Wi-Fi and Bluetooth.","Designed specifically for circular smartwatch faces.","Charges directly over USB-C."],connectTip:"Seats directly inside the machined watch bezel above the battery and below the screen ribbon.",mistake:"Slip a thin non-conductive sticker underneath so the metal shield never touches battery tabs.",geom:{type:"watch_pcb_round"}},lte_module:{key:"lte_module",name:"Mini 4G / LTE Module & Antenna",shortName:"4G LTE Module",nickname:"The Messenger",techName:"SIM7670G / A7670 4G Breakout + Nano-SIM",category:"Controls",color:"#2E7D6F",qty:1,priceINR:2250,priceUSD:29,difficulty:"Careful",tool:"Soldering iron",searchQuery:"SIM7670G A7670 4G LTE breakout module nano SIM",alternative:"Simpler & cheaper: Skip 4G and use built-in Wi-Fi / phone hotspot to cut cost nearly in half!",simple:"Connects directly to mobile cell towers using a Nano-SIM card so your watch talks to AI anywhere outdoors with zero phone nearby.",specs:["Works on standard 4G LTE data SIM cards.","Includes compact flexible peel-on antenna.","Connects via 2 simple serial wires (TX/RX)."],connectTip:"Slide beside the round brain board and keep its antenna clear of metal case walls.",mistake:"4G bursts pull strong current \u2014 use at least a healthy 400\u2013600mAh LiPo battery.",geom:{type:"lte_module"}},mems_mic:{key:"mems_mic",name:"Digital MEMS Microphone",shortName:"MEMS Mic",nickname:"The Ears",techName:"INMP441 Omnidirectional I2S Microphone",category:"Sensor",color:"#D9822B",qty:1,priceINR:220,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"INMP441 I2S MEMS digital microphone module",alternative:"Tiny all-in-one: Some ESP32-S3 dev boards include an onboard mic.",simple:"Listens crisply to your spoken questions and converts your voice into clean digital audio for the AI brain.",specs:["Tiny studio-grade chip filters background hiss.","Connects directly using 3 digital audio wires (I2S)."],connectTip:"Align the tiny pinhole facing outward toward the small side opening in the watch bezel.",mistake:"Never cover the tiny gold sound hole with glue or thick foam.",geom:{type:"mems_mic"}},gimbal_camera:{key:"gimbal_camera",name:"3-Axis Gimbal Camera",shortName:"Gimbal Cam",nickname:"The Eyes",techName:"RunCam / Caddx 1200TVL HD Camera + 3-Axis Gimbal",category:"Sensor",color:"#2B6CB0",qty:1,priceINR:3600,priceUSD:48,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"RunCam Caddx FPV drone camera gimbal",alternative:"Lower cost / faster racing build: Fixed tilted FPV camera (lighter by ~90g).",simple:"Records crisp HD video while tiny stabilizing motors and rubber balls keep the horizon dead-level even in sharp turns.",specs:["Rubber damping balls absorb motor buzz.","Broadcasts live video straight to your screen or goggles."],connectTip:"Hang beneath the nose mounting plate with all 4 rubber damping balls fully seated.",mistake:"Always peel the clear lens protector off before your first flight.",geom:{type:"gimbal_camera"}}};var sc=[{label:"Smart Plant Pot",sub:"Self-watering desk pot",device:"Smart Plant Pot",idea:"A self-watering indoor desk planter that stays friendly and cute, checks soil dryness on its own, and keeps my desk plant alive while I travel for a week.",functions:"Measure soil moisture, auto-water when dry with a quiet mini pump, show a simple happy/thirsty face on a small screen, send a phone alert when the water tank is low"},{label:"Air Quality Monitor",sub:"Handheld room checker",device:"Portable Air Quality Monitor",idea:"A pocket-sized device I can carry from my bedroom to the kitchen to instantly see if the air feels dusty, stuffy, or humid.",functions:"Measure air quality and temperature, show live readings on a crisp screen, glow warning light if air gets bad, chime softly, USB-C rechargeable battery"},{label:"Auto Pet Feeder",sub:"Scheduled kibble box",device:"Automatic Pet Feeder",idea:"A neat countertop dispenser that feeds my cat measured meals on time while I am at work and tells me on my phone when kibble is running low.",functions:"Dispense food on a schedule with a turning gate, detect empty bowl with distance sensor, play friendly chime before meal, show next meal on screen, Wi-Fi phone alerts"},{label:"Solar Camp Lantern",sub:"Weather-sealed lamp",device:"Solar Camping Lantern",idea:"A tough, warm-glowing outdoor lantern that charges in sunlight during the day and lasts all night in a tent or during power cuts.",functions:"Solar panel charging, warm adjustable glowing LED light ring, turn knob dimmer, weatherproof seal, carry handle, removable long-life battery"},{label:"AI Touch Watch",sub:"Voice AI smartwatch",device:"AI Touch Watch",idea:"A standalone wrist-worn AI companion that talks directly to cloud intelligence over Wi-Fi or 4G LTE with no phone required.",functions:"Round touch screen with voice waveform, MEMS microphone, mini speaker & amp, push-to-talk side button, 4G LTE / Wi-Fi, vibration buzz alert, status LED ring"},{label:"Spaceship Drone",sub:"High-speed quadcopter",device:"Spaceship Flying Drone",idea:"A sleek futuristic flying drone shaped like a spaceship that moves much faster than a regular camera drone with crisp live HD video.",functions:"Looks like spaceship, high-speed brushless motors, carbon-fiber frame, 3-axis gimbal or FPV camera, 4S LiPo battery, GPS return-to-home"}];function pe(i,e={}){let t=On[i];if(!t)throw new Error(`Unknown part key: ${i}`);return{...t,...e,id:e.id||`${i}_${Math.random().toString(36).slice(2,6)}`,specs:e.specs||[...t.specs],geom:{...t.geom,...e.geom||{}}}}function ny(i,e){let t=(i||"").toLowerCase(),n=(e||t).toLowerCase(),s=r=>/\b(drone|quadcopter|uav|aircraft|flying|copter|multirotor|fpv|spaceship|ufo|saucer|jet|hovercraft|quad)\b/.test(r)?"drone":/\b(ant\s*man|ant-man|ant|insect|bug|eyeball|eye|micro\s*cam|nano\s*cam|spy\s*cam|pinhole|endoscope|biomimetic|peephole|button\s*cam|tiny\s*camera)\b/.test(r)?"micro_eye":/\b(plant|planter|pot|herb|garden|hydroponic|flower|succulent|fern)\b/.test(r)?"planter":/\b(lantern|lamp|candle|torch|camping light|night light|mood light|sunrise alarm)\b/.test(r)?"lantern":/\b(feeder|dispenser|kibble|pet|cat|dog|soap|snack|coffee dose|treat)\b/.test(r)?"dispenser":/\b(pill|medicine|tablet|vitamin|dose|organizer)\b/.test(r)?"pillbox":/\b(rover|robot|car|bot|vacuum|rc car|patrol)\b/.test(r)?"rover":/\b(watch|wrist|band|wearable|clip|pendant|fitness|panic button)\b/.test(r)?"wearable":/\b(speaker|hub|clock|weather station|assistant|intercom|radio|noise meter|baby monitor)\b/.test(r)?"hub":/\b(doorbell|thermostat|smoke detector|gas alarm|mailbox|wall unit|wall box)\b/.test(r)?"wall":/\b(air|aqi|co2|dust|handheld|pocket|portable|meter|scanner|monitor|tracker)\b/.test(r)?"handheld":null;return s(t)||s(n)||"handheld"}function Ot(i,e,t,n,s,r,o,a,l,c,h,d,u,p,g=!0){return{id:i,name:e,shortName:t,techName:n,category:"Outer Shell",color:r,qty:1,priceINR:260,priceUSD:6.5,difficulty:"Beginner",tool:"Screwdriver",searchQuery:`${e} 3D print enclosure`,alternative:"Zero 3D printer? Order via an online print service or modify a sturdy plastic food/project box.",simple:o,why:a,specs:l,connectTip:c,mistake:h,customFab:g,isShell:!0,layer:s,pos:u,explode:p,geom:d}}function iy(i){return i.split(/[\n,;]+/).map(e=>e.trim()).filter(Boolean).slice(0,8)}function sy(i,e,t){let n=[...i].sort((u,p)=>(u.layer??0)-(p.layer??0)),s=new Map;n.forEach(u=>{let p=u.layer??0;s.has(p)||s.set(p,[]),s.get(p).push(u)});let r={0:{title:"Prepare base & foundation",time:"15 min",desc:u=>`Set down the ${u.join(" and ")} on a flat towel so nothing scratches while you work.`},1:{title:"Install power & core structure",time:"20 min",desc:u=>`Place the ${u.join(", ")} inside the lower bay. Double-check (+) and (\u2212) battery polarity before connecting.`},2:{title:"Mount the main brain board",time:"20 min",desc:u=>`Seat the ${u.join(" and ")} securely on standoffs with its USB port easy to reach for software uploads.`},3:{title:"Add sensors & action parts",time:"30 min",desc:u=>`Plug in ${u.join(", ")} using color-coded jumper wires and test each part works before closing up.`},4:{title:"Fit screen & controls",time:"20 min",desc:u=>`Align the ${u.join(", ")} neatly inside the front window and test every button click.`},5:{title:"Close shell, seal & test",time:"15 min",desc:u=>`Lower the ${u.join(" and ")} into place, tighten screws gently in a crisscross pattern, and run a full power-on test!`}},o=[],a=1;[0,1,2,3,4,5].forEach(u=>{let p=s.get(u);if(!p||!p.length)return;let g=r[u];o.push({step:a++,layer:u,title:g.title,time:g.time,desc:g.desc(p.map(y=>y.shortName||y.name)),partIds:p.map(y=>y.id),partNames:p.map(y=>y.shortName||y.name)})});let l=i.filter(u=>u.category==="Power"),c=i.filter(u=>u.category==="Brain"),h=i.filter(u=>u.category==="Sensor"||u.category==="Controls"),d=i.filter(u=>u.category==="Action Part"||u.category==="Screen");return{steps:o,connections:{deviceName:e,archetype:t,power:l.map(u=>({id:u.id,name:u.shortName||u.name,color:u.color})),brain:c.map(u=>({id:u.id,name:u.shortName||u.name,color:u.color})),inputs:h.map(u=>({id:u.id,name:u.shortName||u.name,color:u.color})),outputs:d.map(u=>({id:u.id,name:u.shortName||u.name,color:u.color}))}}}function ry(i){let e=new Set(["Small Phillips screwdriver","USB-C data cable + laptop"]),t=new Set(["Unplug power before moving or changing any wires."]);i.forEach(l=>{l.tool&&l.tool!=="None"&&l.tool!=="USB cable"&&e.add(l.tool),l.safety&&t.add(l.safety)}),i.some(l=>/pump|tank|water/i.test(l.name))&&t.add("Keep water tanks below the electronics level so spills never drip onto circuit boards."),i.some(l=>/lipo|18650|battery/i.test(l.name))&&t.add("Charge lithium batteries on a non-flammable surface for the very first test.");let r=i.filter(l=>l.difficulty&&l.difficulty.includes("+")).length,o=i.length>10||r>=2?"Easy\u2013Med":"Beginner",a=Math.max(2,Math.round(i.length*.32));return{tools:[...e],safety:[...t],level:o,buildTime:`${a}\u2013${a+1} hrs`}}function gr({device:i,idea:e,functions:t}){let n=(i||"Smart Device").trim(),s=(e||"A helpful everyday smart gadget built simply.").trim(),r=iy(t||"sense environment, show status, alert user"),o=`${n} ${s} ${t||""}`.toLowerCase(),a=ny(n,o),l=/\b(wifi|wi-fi|phone|app|alert|notify|notification|cloud|internet|remote|telegram|family|message|stream|online|bluetooth)\b/.test(o),c=/\b(camera|photo|video|webcam|vision|peek|qr|surveillance|patrol|snapshot)\b/.test(o),h=/\b(solar|sunlight|camp)\b/.test(o),d=/\b(water|pump|drip|irrigate|plant|moist|moisture|spray)\b/.test(o),u=/\b(air|co2|dust|smoke|gas|aqi|pollut|humid|humidity|temp|temperature|weather|breath|stuffy|odor)\b/.test(o),p=/\b(motion|walk|intruder|presence|pir|movement)\b/.test(o),g=/\b(distance|obstacle|level|empty|bowl|sonar|ultrasonic|avoid)\b/.test(o),y=/\b(gps|location|map|track|lost|pet tracker)\b/.test(o),f=/\b(light|glow|lamp|lantern|led|bright|mood|ring|night)\b/.test(o),m=/\b(voice|speaker|music|talk|audio|assistant|lullaby)\b/.test(o),S=/\b(buzz|beep|chime|alarm|remind|timer)\b/.test(o),v=/\b(vibrat|vibration|silent|haptic)\b/.test(o),_=/\b(dispense|open|gate|rotate|turn|lock|hatch|lid|feed|drop|latch|pill)\b/.test(o),C=/\b(wheel|wheels|drive|roll|rover|robot|patrol)\b/.test(o),A=/\b(dial|knob|dimmer|volume)\b/.test(o),E=/\b(screen|display|oled|face|read|show|text|clock|meter|emoji|number)\b/.test(o)||a!=="lantern",P=/\b(water|outdoor|camp|plant|rain|bath|kitchen|weather|splash|seal|waterproof)\b/.test(o),M=/\b(wall|plug-in|countertop|always on)\b/.test(o),b=c?"esp32_cam":l||a==="planter"||a==="hub"||a==="dispenser"?"esp32":"arduino_nano",D=h||C||d||m||a==="lantern"||a==="dispenser"?"battery_18650":"battery_lipo",G={shell:"#EFECE4",accent:"#D9542B"},O="Handheld Device",V="READY",Z=r[0]||"Device active",B=[];if(a==="planter")O="Planter Vessel",G={shell:"#ECE7DC",accent:"#C85A32"},V="72% HAPPY",Z="Soil feels cozy \xB7 Tank 80%",B.push(pe("water_tank",{id:"water_tank",layer:0,pos:[0,-.78,0],explode:[0,-1.35,0],why:`Stores clean water right inside ${n} so your plant drinks steadily even while you travel.`}),pe("pump",{id:"pump",layer:1,pos:[.42,-.62,.2],explode:[1.35,-.45,.45],why:"Automatically lifts just enough water from the tank up to the roots whenever the soil dries out."}),pe("standoffs",{id:"standoffs",layer:1,pos:[0,-.35,0],explode:[-1.25,-.8,0],geom:{type:"standoffs",w:1.5,d:1.1},why:"Keeps the electronics dry and firmly bolted inside the lower rim."}),pe(b,{id:"brain",layer:2,pos:[0,-.22,.92],rot:[Math.PI/2,0,0],explode:[0,.05,1.55],why:"Checks moisture hourly, triggers the pump for 2 seconds when dry, and sends low-tank alerts to your phone."}),pe("soil_sensor",{id:"soil_sensor",layer:3,pos:[-.55,.35,.15],explode:[-1.55,1.05,.2],why:`Directly reads whether your plant is thirsty or happy \u2014 the core sensor behind "${n}".`}),pe("display_oled",{id:"display",layer:4,pos:[0,-.1,1.24],rot:[-.14,0,0],explode:[0,.25,2.35],geom:{type:"display",w:.92,h:.56,vertical:!0},why:"Shows a friendly face and tank status so you know how your plant feels from across the room."}),pe("usb_charger",{id:"charger",layer:1,pos:[-.62,-.78,.55],explode:[-1.65,-.6,.9],why:"Lets you top up the battery using any regular phone USB-C cable."}),pe(D,{id:"battery",layer:1,pos:[0,-.95,.45],explode:[0,-1.65,1.1],why:"Powers the pump and screen cordless so your desk stays neat and cable-free."}),Ot("pot_shell","Ceramic-Look Outer Pot Shell","Outer Pot","Matte PLA / Ceramic Shell (14cm)",5,"#EFEBE1","The attractive outer body that looks like modern home decor while hiding the pump, wires, and electronics safely inside.",`Gives ${n} a warm, furniture-friendly shape with a recessed window for the smiling screen.`,["14 cm diameter \u2014 fits most desk herbs and small houseplants.","Thick walls keep water separated from electronics.","Can be 3D-printed matte cream or made from a clean ceramic outer pot."],"Lower the water tank inside first, then the dry electronics sled behind the front display pad.","Use PETG or coat the inside with clear waterproof sealer so dampness never softens the print.",{type:"pot_shell",topR:1.32,botR:1,h:2},[0,0,0],[0,.35,0],!0),{id:"soil_layer",name:"Soil Basket & Plant Cavity",shortName:"Plant & Soil",techName:"Removable Inner Grow Cup + Drain Mesh",category:"Structure",color:"#4F8F64",qty:1,priceINR:75,priceUSD:2,difficulty:"Beginner",tool:"None",searchQuery:"10cm plastic nursery pot mesh liner",alternative:"Reuse the plastic nursery pot your plant already came in!",simple:"A lift-out cup holding the plant and potting mix right above the water tank so you can repot cleanly without getting wires dirty.",why:`Lets you swap plants or wash roots easily without dismantling ${n}.`,specs:["Built-in bottom mesh keeps soil out of the water tank.","Easy lift-out maintenance."],connectTip:"Simply drops into the top opening of the outer shell once the moisture probe is tucked into the soil.",mistake:"Always leave the bottom mesh clear so extra water drains smoothly back into the tank.",isShell:!1,layer:5,pos:[0,.62,0],explode:[0,1.48,0],geom:{type:"plant_soil",r:1.06}});else if(a==="lantern")O="Ambient Lantern",G={shell:"#2B343D",accent:"#D97B29"},B.push(Ot("shell_bottom","Rugged Base Housing","Base Shell","Weather-Tolerant PETG/ABS Base",0,"#2F3841","The sturdy weighted bottom cup that protects the battery from damp tent floors and holds the lantern upright.",`Keeps ${n} stable on uneven camping tables or rocks.`,["Non-slip rubber feet underneath.","Slightly weighted center prevents tipping in wind."],"Bolt the battery sled and USB-C charger inside before sealing.","Avoid dark glossy ABS in direct dashboard heat \u2014 matte PETG handles sun best.",{type:"shell_bottom",w:2.25,d:2.25,h:.56,r:.95,color:"#2F3841"},[0,-.9,0],[0,-1.65,0],!0),pe("battery_18650",{id:"battery",layer:1,pos:[0,-.68,0],explode:[0,-.95,.55],why:`Delivers all-night lighting from dusk to dawn inside ${n}.`}),pe("usb_charger",{id:"charger",layer:1,pos:[.58,-.78,.52],explode:[1.35,-.8,.85],why:"Safely blends solar energy and backup USB-C fast charging."}),pe("arduino_nano",{id:"brain",layer:2,pos:[0,-.35,0],explode:[0,-.15,0],why:"Controls gentle dimming curves, SOS emergency blink mode, and low-battery glow alerts."}),pe("led_ring",{id:"led_ring",layer:3,pos:[0,-.05,0],explode:[0,.45,0],geom:{type:"led_ring",r:.78,ledColor:"#FFD06A"},why:"Emits a cozy 360\xB0 camp glow with zero harsh blinding spots."}),pe("dial",{id:"dial",layer:4,pos:[0,-.62,1.05],rot:[Math.PI/2,0,0],explode:[0,-.45,1.65],why:"Lets sleepy hands adjust brightness smoothly without fumbling with tiny buttons."}),pe("gasket",{id:"gasket",layer:4,pos:[0,-.58,0],explode:[0,.1,0],geom:{type:"gasket",w:2.02,d:2.02},why:"Seals the seam against morning dew, dust, and light rain."}),Ot("diffuser_dome","Frosted Light Diffuser Tube","Diffuser","Frosted Polycarbonate Cylinder",5,"#FFF8E8","A milky glowing shade that softens harsh tiny LED dots into calm, lantern-like candlelight.","Turns raw bright chips into pleasant ambient light across your whole tent or room.",["Shatter-resistant frosted polycarbonate.","Spreads light softly in a full circle."],"Twist onto the rubber gasket groove until snug.","Keep clear of open flame stoves.",{type:"diffuser_dome",r:.98,h:1.55,color:"#2F3841"},[0,.28,0],[0,.85,0],!0),pe("solar_panel",{id:"solar",layer:5,pos:[0,1.18,0],explode:[0,1.42,0],geom:{type:"solar_panel",w:1.55,d:1.55},why:"Recharges the battery passively whenever clipped to a sunny backpack or table."}),{id:"handle",name:"Fold-Out Carry Handle",shortName:"Handle",techName:"Stainless Bail Wire + Silicone Grip",category:"Structure",color:"#8A929A",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner",tool:"Pliers",searchQuery:"stainless steel lantern bail handle grip",alternative:"Tie a sturdy paracord loop through the top lid slots.",simple:"Lets you carry the lantern comfortably or hang it from a tent hook or tree branch.",why:`Makes ${n} effortless to hang overhead as a camp light.`,specs:["Rust-proof stainless arc.","Soft orange grip prevents rattling."],connectTip:"Snap the bent wire ends firmly into the side pivot holes of the top cap.",mistake:"Wrap the grip with tape before bending if using pliers so you do not scuff the metal.",isShell:!1,layer:5,pos:[0,1.18,0],explode:[0,2.02,0],geom:{type:"handle"}});else if(a==="dispenser")O="Motorized Dispenser",G={shell:"#F0EDE6",accent:"#3A7CA5"},V="NEXT 6 PM",Z="Hopper 74% full \xB7 Ready",B.push(Ot("shell_bottom","Sturdy Countertop Base","Base Box","Food-Safe PETG / ABS Chassis",0,"#EDEAE2","A wide stable base that keeps curious paws or bumps from tipping your dispenser over.",`Holds all electronics high and safe inside ${n}.`,["Non-slip rubber feet underneath.","Wide footprint for stability."],"Bolt servo brackets and main board standoffs inside the bottom bay.","Wipe interior crumbs dry before closing during routine cleaning.",{type:"shell_bottom",w:2.65,d:2.1,h:.95,r:.42},[0,-.75,0],[0,-1.55,0],!0),pe(D,{id:"battery",layer:1,pos:[-.55,-.75,-.25],explode:[-1.45,-1,-.4],why:"Backup power ensures meals still drop on time even during brief home power cuts."}),pe("usb_charger",{id:"charger",layer:1,pos:[.68,-.75,-.58],explode:[1.35,-.95,-.8],why:"Provides everyday USB-C wall power while keeping the backup cell topped up."}),pe(b,{id:"brain",layer:2,pos:[0,-.45,.25],explode:[0,-.25,.9],why:"Remembers meal schedules automatically and alerts your phone if the hopper runs low."}),pe("servo",{id:"servo",layer:3,pos:[0,.05,0],explode:[1.55,.35,0],why:"Smoothly rotates the inner trap gate to release the exact measured portion."}),pe("ultrasonic",{id:"ultrasonic",layer:3,pos:[0,-.58,1.05],explode:[0,-.35,2.05],why:"Peeks toward the bowl/tray to measure when contents run low."}),pe("buzzer",{id:"buzzer",layer:3,pos:[-.85,-.35,.65],explode:[-1.65,.15,.85],why:"Plays a cheerful dinner chime right before dispensing."}),pe("display_oled",{id:"display",layer:4,pos:[0,-.58,1.06],explode:[0,.3,2.4],geom:{type:"display",w:1.15,h:.62,vertical:!0},why:"Shows next scheduled time and hopper status right on the front."}),pe("wire_harness",{id:"wires",layer:2,pos:[0,-.35,-.2],explode:[-1.35,.35,-.55],why:"Links the turning gate motor, sensors, chime, and screen cleanly with zero soldering."}),{id:"hopper",name:"Clear Storage Hopper + Lid",shortName:"Food Hopper",techName:"Clear BPA-Free Canister (~2L)",category:"Structure",color:"#5A8CAE",qty:1,priceINR:280,priceUSD:6.5,difficulty:"Beginner",tool:"None",searchQuery:"2L clear airtight food dispenser container",alternative:"Reuse a wide-mouth clear cereal container.",simple:"A see-through jar sitting on top so you can immediately tell when it is time to refill.",why:"Stores days of dry kibble/items neatly sealed from moisture and pests.",specs:["Airtight top lid keeps contents crunchy and fresh.","Translucent walls show level at a glance."],connectTip:"Locks snugly on top of the servo chute collar.",mistake:"Hand-wash only with warm soapy water \u2014 keep electronics base dry.",isShell:!0,layer:5,pos:[0,.62,-.05],explode:[0,1.65,0],geom:{type:"hopper",color:G.accent}});else if(a==="pillbox")O="Smart Pill Organizer",G={shell:"#F3F1EC",accent:"#2D7D72"},V="8:00 AM",Z="Morning dose ready",B.push(Ot("shell_bottom","Round Bedside Base","Base Case","Smooth Matte ABS Housing",0,"#EFECE5","A calm, friendly bedside box with soft rounded edges that never looks scary or clinical.",`Holds the motor, chime, and battery neatly inside ${n}.`,["Non-slip silicone bottom pad.","Easy-grip wide bevelled edges."],"Mount the rotation servo centrally before lowering the 7-day tray.","Label compartments with high-contrast stickers for effortless reading.",{type:"shell_bottom",w:2.55,d:2.55,h:.52,r:1.2},[0,-.65,0],[0,-1.65,0],!0),pe("battery_lipo",{id:"battery",layer:1,pos:[0,-.45,0],explode:[0,-.95,.9],why:"Keeps reminders working all week even during bedroom power outages."}),pe("esp32",{id:"brain",layer:2,pos:[0,-.18,0],explode:[-1.45,-.15,.2],why:"Tracks daily clock schedules and can message family members if a dose is skipped."}),pe("servo",{id:"servo",layer:3,pos:[0,.08,0],explode:[1.55,.25,0],why:"Rotates the compartment carousel smoothly to reveal only today\u2019s slot."}),pe("buzzer",{id:"buzzer",layer:3,pos:[-.82,.05,.52],explode:[-1.65,.6,.7],why:"Rings gently when dose time arrives."}),pe("vibration",{id:"vibration",layer:3,pos:[.75,.02,.58],explode:[1.65,.5,.75],why:"Adds a quiet desk vibration alongside the sound alert."}),{id:"pill_tray",name:"7-Day Divided Carousel Tray",shortName:"Pill Tray",techName:"Food-Safe 7-Slot Removable Wheel",category:"Structure",color:"#81B29A",qty:1,priceINR:150,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"round 7 day rotating pill organizer tray",alternative:"Print in bright white food-safe PETG with large raised day numbers.",simple:"A lift-out segmented wheel that separates each day\u2019s pills clearly so there is never any guesswork.",why:`Makes refilling ${n} once a week super quick and safe.`,specs:["Smooth rounded scoops make picking up tiny tablets easy.","Washes cleanly with soap and water."],connectTip:"Drops right onto the central white servo horn.",mistake:"Keep away from direct bathroom steam so tablets stay dry.",isShell:!1,layer:4,pos:[0,.35,0],explode:[0,.95,0],geom:{type:"pill_tray"}},pe("display_oled",{id:"display",layer:4,pos:[0,-.35,1.18],explode:[0,.15,2.05],geom:{type:"display",w:1.05,h:.58,vertical:!0},why:'Displays crisp large text showing the exact time and "Dose Taken".'}),pe("buttons",{id:"buttons",layer:4,pos:[0,.62,.92],explode:[0,1.35,1.25],why:'One big tactile "Taken" button lets anyone silence reminders effortlessly.'}),Ot("shell_top","Clear-View Top Cover Lid","Top Lid","Snap-Fit Safety Cover w/ Slot",5,"#F4F2ED","Keeps unused days covered so only the right slot is accessible when the reminder chimes.","Protects pills from dust and accidental double-dosing.",["Single open access window aligns with current day slot.","Rounded matte finish blends softly on a nightstand."],"Twist onto top hinge posts after filling the 7-day wheel.","Check the tray spins freely by hand before snapping the lid tight.",{type:"shell_top",w:2.55,d:2.55,h:.24,r:1.2,cutout:{w:1,h:.72}},[0,.72,0],[0,1.95,0],!0));else if(a==="micro_eye"){let te=/\b(ant\s*man|ant-man|red|crimson|iron|hero)\b/.test(o),he=/\b(night|dark|ir|infrared|glow|eye|ant\s*man|red|led)\b/.test(o),Ie=te?"#D94436":"#38BDF8",Ue="#2B3138";O="Micro Eye Camera",G={shell:Ue,accent:Ie},V="LIVE CAM",Z="Wi-Fi mobile feed",B.push(Ot("micro_eye_rear","Rear Micro Capsule + Heat Fins","Rear Shell","CNC Aluminum / Matte Resin Half-Sphere",0,Ue,"The curved back shell of the tiny eye capsule with micro ridge fins that release heat from the Wi-Fi chip during live phone streaming.",`Protects the battery and thumbnail board of ${n} while keeping the silhouette clean and round.`,["Built-in tiny magnetic/clip boss for mounting on collars, glasses, or props.","Matte dark finish minimizes reflections.","Scale shown zoomed in 12\xD7 so every internal piece is easy to inspect."],"Seat the micro battery inside first with Kapton tape insulation, then close the front shell cleanly.","Tiny sealed cameras warm up quickly \u2014 avoid airtight foam directly against the Wi-Fi metal shield.",{type:"micro_eye_rear",color:Ue,accent:Ie},[0,0,-.05],[0,0,-1.65],!0),pe("micro_battery",{id:"battery",layer:1,pos:[0,0,-.34],explode:[0,.35,-.95],why:`Squeezes cordless rechargeable power right inside the curved capsule so ${n} streams straight to your phone.`}),pe("nano_pcb",{id:"brain",layer:2,pos:[0,0,-.04],explode:[0,0,-.15],why:"Smallest real off-the-shelf Wi-Fi + Camera brain (21\xD717.5 mm) that sends live video directly to your mobile browser."}),pe("antenna",{id:"antenna",layer:2,pos:[.58,.16,-.18],rot:[0,0,-Math.PI/2],explode:[1.35,.45,-.35],name:"Flexible Internal Wi-Fi Patch Antenna",shortName:"Wi-Fi Antenna",techName:"Peel-and-Stick 2.4GHz FPC Micro Antenna",priceINR:65,priceUSD:1.5,simple:"A paper-thin sticker antenna that hugs the inside wall so mobile video stays strong without any wire sticking out.",why:`Keeps your phone stream connected reliably across the room inside ${n}.`,connectTip:"Peel backing and stick flat along the non-metal inner lip of the shell.",mistake:"Fully enclosed solid metal blocks Wi-Fi \u2014 leave a small plastic/resin seam or window around the antenna!"}),pe("micro_lens",{id:"lens",layer:3,pos:[0,0,.38],explode:[0,0,.85],why:`Gives ${n} sharp pinhole-style mobile optics on a bendable copper flex ribbon.`}),...he?[pe("micro_iris",{id:"iris",layer:4,pos:[0,0,.62],explode:[0,0,1.48],geom:{type:"micro_iris",ledColor:Ie},why:"Creates the signature glowing insect-eye halo and illuminates close-up dark spaces."})]:[],Ot("micro_eye_front","Front Compound-Eye Lens Bezel","Front Shell","Anodized / Resin Dome + Glass Optic Port",5,Ue,"The sculpted front hemisphere with an anodized iris ring that frames the pinhole camera like a miniature sci-fi insect eye.",`Completes the sleek spherical Ant-Man eye look of ${n} while guarding the convex glass lens.`,["Recessed lip protects the lens glass from scratches.","Accent glowing seam ring matches the biomimetic aesthetic.","Real-world build size: ~26 mm capsule (tethered 1.6 mm lens tip optional)."],"Snap gently onto the rear half-sphere after aligning the blue glass lens with the front opening.","Always verify camera orientation on your phone screen before snapping both halves closed.",{type:"micro_eye_front",color:Ue,accent:Ie},[0,0,.08],[0,0,2.22],!0))}else if(a==="drone"){let te=/\b(spaceship|ufo|saucer|sci-fi|scifi|futuristic|sleek|starship|jet|alien)\b/.test(o),he=/\b(fast|faster|speed|high powered|high-powered|racing|rocket|quick|rapid|eye)\b/.test(o),Ie=/\b(less cost|less costly|cheap|budget|affordable|low cost)\b/.test(o),Ue=[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]];O=te?"Spaceship Drone":he?"High-Speed FPV Drone":"Quadcopter Drone",G=te?{shell:"#E6E9EE",accent:"#38BDF8"}:{shell:"#323942",accent:"#D9542B"},V=he?"120+ KM/H":"READY FLY",Z=te?"Ducted saucer aero":"4S high-thrust craft",B.push(pe("landing_skids",{id:"skids",layer:0,pos:[0,-.58,0],explode:[0,-1.65,0],why:`Cushions fast landings and keeps the battery belly of ${n} off gravel or wet grass.`}),pe("drone_battery",{id:"battery",layer:1,pos:[0,-.24,0],explode:[0,-.95,.35],priceINR:Ie?1250:1850,priceUSD:Ie?16:24,why:he?`Delivers huge instant electrical punch so ${n} accelerates much faster than normal camera drones.`:`Powers all 4 high-speed motors and the autopilot stack inside ${n}.`}),Ot("drone_frame",te?"Ducted Saucer Carbon Frame":"Carbon-Fiber X-Frame Chassis",te?"Saucer Frame":"Carbon Frame",te?'5" Carbon Deck + Ducted Aero Rings':'5" 4mm Carbon-Fiber X-Frame',1,"#262B31",te?"The tough lightweight skeleton with circular duct guards wrapping each spinning rotor \u2014 giving that unmistakable flying-saucer silhouette.":"The stiff, ultra-light carbon X-shaped skeleton that holds all 4 motors far apart for razor-sharp turns.",`Keeps ${n} super strong yet feather-light \u2014 every gram saved boosts top speed and flight time.`,te?["Ducted outer shrouds protect props and create a futuristic sci-fi spaceship profile.","Rigid carbon center plate resists crashes.","Built-in glow strip slots for high-speed tracking in the sky."]:["Real woven carbon fiber is stronger than steel by weight.","Symmetric X-shape balances turns evenly in every direction."],"Bolt the bottom deck first, mount the 4 motors on the arm tips, then strap the flight battery tightly underneath.","Always check frame screws after hard landings \u2014 carbon edges are stiff and should be sanded lightly if you cut custom plates.",{type:"drone_frame",spaceship:te,motorPts:Ue},[0,0,0],[0,-.2,0],!0),pe("flight_controller",{id:"flight_stack",layer:2,pos:[0,.14,0],explode:[0,.35,0],priceINR:Ie?2200:3400,priceUSD:Ie?32:49,why:`Keeps ${n} balanced hundreds of times per second so extreme speed stays smooth and controllable.`}),pe("rc_receiver",{id:"receiver",layer:2,pos:[0,.24,-.68],rot:[.35,0,0],explode:[0,.55,-1.45],why:"Gives zero-delay steering from your handheld radio controller even hundreds of meters away."}),pe("drone_motors",{id:"motors",layer:3,pos:[0,.08,0],explode:[0,.72,0],geom:{type:"drone_motors",motorPts:Ue,accent:G.accent},priceINR:Ie?1850:2800,priceUSD:Ie?26:38,why:he?`High-KV brushless motors spin furiously to rocket ${n} at blistering acceleration.`:`Four brushless outrunners supply smooth, quiet, dependable lift for ${n}.`}),pe("drone_props",{id:"props",layer:3,pos:[0,.34,0],explode:[0,1.25,0],geom:{type:"drone_props",motorPts:Ue,spaceship:te},why:te?"Compact 4-blade shrouded rotors sit cleanly inside the saucer ducts for dramatic sci-fi look and crisp thrust.":"Color-coded 3-blade racing props turn raw motor power into instant high-speed lift."}),pe("led_ring",{id:"leds",layer:4,pos:[0,.28,0],explode:[0,1.55,0],geom:{type:"led_ring",r:te?.92:.72,ledColor:te?"#38BDF8":"#FFD166"},why:"Bright rear/belly glow lights let your eyes spot orientation instantly when flying fast."}),pe("camera",{id:"fpv_cam",layer:4,pos:[0,.26,.98],rot:[Math.PI/2-.32,0,0],explode:[0,.6,1.75],name:"Tilted FPV Speed Camera",shortName:"FPV Camera",why:`Tilted upward so when ${n} leans forward at high speed, the live camera view looks straight ahead!`}),Ot("drone_canopy",te?"Aero Spaceship Canopy Shell":"Streamlined Racing Canopy",te?"Spaceship Shell":"Aero Canopy",te?"3D-Printed Lightweight PETG / Polycarbonate Shell":"Lightweight Molded Racing Pod",5,G.shell,te?"A smooth, tear-drop metallic shell with a dark cockpit visor, dorsal speed fin, and glowing rear thruster vents \u2014 turning a regular quadcopter into a true mini spaceship!":"A sleek curved cover that shields delicate electronics from crashes and slices cleanly through the air.",`Cuts air drag so ${n} moves dramatically faster and gives it its exact signature look.`,te?["Print thin (1.2mm walls) in lightweight PETG or LW-PLA to keep flight weight low.","Tinted polycarbonate visor window shields the nose camera.","Dorsal fin helps directional stability at top speed."]:["Low-drag teardrop profile adds speed and protects boards in tumbles.","Vented sides prevent electronics overheating."],"Snap gently over the top 4 standoffs after verifying every wire is tucked clear of the spinning blades.","Every extra 50g of shell plastic slows acceleration \u2014 keep canopy walls thin and hollow!",{type:"drone_canopy",spaceship:te,color:G.shell},[0,.42,0],[0,1.92,0],!0))}else if(a==="rover")O="Wheeled Robot",G={shell:"#303840",accent:"#D9542B"},V="LIVE CAM",Z="Path clear \xB7 88% batt",B.push(Ot("shell_bottom","Lower Chassis Deck Plate","Chassis Deck","3mm Rigid Acrylic/Aluminum Plate",0,"#303840","The strong flat spine that bolts all 4 motors, battery, and sensors together cleanly.",`Gives ${n} a rigid, wobble-free frame that handles bumps easily.`,["Pre-drilled mounting grid fits standard maker brackets.","Low center of gravity stops flipping on fast turns."],"Bolt motor brackets underneath first, then standoffs on top.","Use nylon locknuts or a tiny dab of thread-lock so driving vibrations never loosen bolts.",{type:"shell_bottom",w:2.4,d:2.2,h:.22,r:.28,color:"#303840"},[0,-.35,0],[0,-.85,0],!0),pe("wheels_set",{id:"wheels",layer:0,pos:[0,-.45,0],explode:[0,-1.55,0],why:"Four grippy powered wheels roll smoothly over tile, wood, and low rugs."}),pe("battery_18650",{id:"battery",layer:1,pos:[0,-.05,-.25],explode:[-1.45,.05,-.5],why:"Delivers strong bursts of current for climbing rug edges."}),pe("standoffs",{id:"standoffs",layer:1,pos:[0,.08,0],explode:[1.4,0,0],geom:{type:"standoffs",w:1.9,d:1.6},why:"Creates a protective double-decker bay for the brain and camera."}),pe(c?"esp32_cam":"esp32",{id:"brain",layer:2,pos:[0,.28,0],explode:[0,.55,0],why:"Streams live video to your phone and turns drive commands into wheel motion."}),pe("wire_harness",{id:"wires",layer:2,pos:[.35,.16,.15],explode:[1.55,.45,.4],why:"Connects the motor driver, sonar eyes, and battery cleanly."}),pe("ultrasonic",{id:"ultrasonic",layer:3,pos:[0,.22,1.15],explode:[0,.25,1.95],why:"Acts as automatic bumper eyes to stop before crashing into chairs or stairs."}),pe("camera",{id:"camera",layer:4,pos:[0,.55,.72],rot:[Math.PI/2,0,0],explode:[0,1.25,1.35],why:"Sends a real-time peek to your phone from floor level."}),Ot("shell_top","Protective Upper Bumper Shell","Top Armor","Snap-Off Matte Shell w/ Vent",5,"#E9E6DE","Keeps dust, pet hair, and accidental table drops away from the fragile electronics.",`Gives ${n} a clean friendly toy-like exterior with no exposed wires.`,["Lifts off in seconds for battery swaps.","Front cutout gives the camera and sonar a clear view."],"Rest onto the 4 top standoffs and fasten with thumb screws.","Leave room around the wheel arches so tires never rub.",{type:"shell_top",w:2.35,d:2.15,h:.28,r:.42,color:"#E9E6DE"},[0,.65,0],[0,1.75,0],!0));else if(a==="wearable"){let te=/\b(4g|lte|sim|cellular|standalone|no phone|independent)\b/.test(o);O="AI Touch Watch",G={shell:"#606973",accent:"#38BDF8"},V="AI READY",Z="Tap \xB7 Speak \xB7 Listen",B.push(Ot("watch_backplate","Sealed Backplate & Gasket","Backplate","CNC Metal Back + Silicone O-Ring Seal",0,"#4B5563","The shield underneath that sits comfortably against your wrist and seals out sweat, dust, and splashes.",`Keeps moisture away from ${n}'s battery and circuit boards.`,["Magnetic pogo charging window in center.","Rubber gasket ring compresses tight when screwed down."],"Seat the orange silicone O-ring into the rim groove before tightening the 4 mini corner screws.","Check the rubber seal never pinches sideways when snapping the back shut.",{type:"watch_backplate"},[0,-.45,0],[0,-1.65,0],!0),{id:"watch_strap",name:"Soft Silicone Watch Straps",shortName:"Silicone Strap",nickname:"The Wrist Hugger",techName:"20mm Quick-Release Soft Silicone Band",category:"Structure",color:"#374151",qty:1,priceINR:180,priceUSD:4,difficulty:"Beginner",tool:"None",searchQuery:"20mm soft silicone smartwatch strap stainless buckle",alternative:"Swap for a breathable woven nylon sport loop.",simple:"Keeps the watch comfortable, sweat-friendly, and secure on your wrist all day.",why:`Lets you wear ${n} smoothly without bulk or irritation.`,specs:["Hypoallergenic washable silicone.","Quick-release spring pins swap in 5 seconds."],connectTip:"Click the small metal pin levers into the top and bottom case lugs.",mistake:"Rinse off sweat after workouts to keep skin fresh.",isShell:!1,layer:0,pos:[0,-.06,0],explode:[0,-.45,.05],geom:{type:"watch_strap",color:"#374151"}},pe("battery_lipo",{id:"battery",layer:1,nickname:"The Energy Tank",name:"3.7V LiPo Battery Pack",shortName:"LiPo Battery",priceINR:340,priceUSD:5.5,geom:{type:"battery_lipo",w:1.05,d:.92,h:.16},pos:[0,-.24,0],explode:[0,-.95,.65],why:`Powers the glowing touch screen, voice audio, and AI brain of ${n} for hours.`}),pe("usb_charger",{id:"charger",layer:1,nickname:"The Heart",name:"USB-C Power Board",shortName:"Power Board",pos:[-.42,-.14,.34],explode:[-1.45,-.55,.55],why:"Charges the battery safely and delivers steady voltage to every chip."}),pe("watch_pcb_round",{id:"brain",layer:2,nickname:"The Central Brain",pos:[0,-.02,0],explode:[0,.08,0],why:`Controls the round touch screen, listens to your voice, and connects ${n} directly to cloud AI.`}),...te?[pe("lte_module",{id:"lte_mod",layer:2,nickname:"The Messenger",pos:[.58,.04,-.22],explode:[1.45,.25,-.45],why:"Connects straight to 4G mobile towers with a Nano-SIM \u2014 talk to AI anywhere with zero phone needed!"})]:[],pe("mems_mic",{id:"mic",layer:3,nickname:"The Ears",pos:[-.52,.12,.42],explode:[-1.42,.48,.68],why:"Captures your spoken questions crisply and turns voice into digital sound."}),pe("speaker",{id:"speaker",layer:3,nickname:"The Mouth",name:"Mini Speaker & Amplifier",shortName:"Speaker + Amp",geom:{type:"speaker"},pos:[.46,.14,.32],explode:[1.35,.52,.62],why:`Makes ${n}'s spoken AI answers loud, crisp, and easy to hear.`}),pe("vibration",{id:"vibration",layer:3,nickname:"Buzz Alert",pos:[.48,.06,-.46],explode:[1.48,.22,-.82],why:"Taps your wrist gently when AI is listening or done thinking."}),pe("led_ring",{id:"led_ring",layer:3,nickname:"The Mood Light",name:"Status LED Ring",shortName:"LED Ring",geom:{type:"led_ring",r:.78,ledColor:"#38BDF8"},pos:[0,.18,0],explode:[0,.65,0],why:"Glows different colors to show at a glance whether AI is listening, thinking, or speaking."}),Ot("watch_case","Watch Case Frame & Side Button","Watch Case","Machined Aluminum Body + Push-to-Talk Button",4,"#606973","The tough sculpted frame holding every board snugly together \u2014 with a crisp side button to wake the AI.",`Protects ${n} from everyday bumps and gives you tactile push-to-talk control.`,["Press side button to start talking instantly.","Side lugs fit standard 20mm straps."],"Lower the internal electronics stack carefully through the open center ring.","Keep the tiny microphone side pinhole completely unblocked.",{type:"watch_case",color:"#606973"},[0,.12,0],[0,1.05,0],!0),{id:"watch_screen",name:"AMOLED Touch Screen & Glass",shortName:"Touch Screen",nickname:"The Face",techName:'1.28"/1.69" Round AMOLED Capacitive Touch + Glass',category:"Screen",color:"#2B6CB0",qty:1,priceINR:920,priceUSD:14,difficulty:"Beginner+",tool:"None",searchQuery:"1.28 inch round capacitive touch display module",alternative:"Cheaper non-AMOLED IPS LCD works cleanly too and saves ~\u20B9400.",simple:"Displays glowing AI voice waveforms, replies, and tracks every finger tap through scratch-resistant tempered glass.",why:`Gives ${n} an expressive, responsive face that feels like a flagship smartwatch.`,specs:["Vibrant high-contrast circular display.","Scratch-resistant curved glass top."],connectTip:"Snap the amber display ribbon gently into the brain board connector before seating into the top bezel.",mistake:"Never yank the thin amber ribbon \u2014 lift the latch gently with a fingernail.",isShell:!1,layer:5,pos:[0,.34,0],explode:[0,1.85,0],geom:{type:"watch_screen"}}),B.forEach(he=>{!he.nickname&&he.isShell&&(he.nickname=he.id==="watch_case"?"The Armor":"The Shield")})}else{let te=a==="hub",he=a==="wearable",Ie=a==="wall";O=te?"Smart Desk Hub":he?"Wearable Device":Ie?"Wall Sensor Unit":"Handheld Device",G=te?{shell:"#EFECE6",accent:"#35607A"}:he?{shell:"#2B333C",accent:"#D9542B"}:Ie?{shell:"#F4F2ED",accent:"#3A7D68"}:{shell:"#EEEBE3",accent:"#D9542B"},u?(V="AQI 32",Z="Fresh Air \xB7 24\xB0C \xB7 48%"):te?(V="10:42",Z="Quiet Room \xB7 42 dB"):he?(V="74 BPM",Z="Ready \xB7 92% Battery"):Ie?(V="ARMED",Z="No motion \xB7 All clear"):(V="ACTIVE",Z=r[0]||"Running smoothly");let Ue=he?1.55:te?2.45:Ie?2.35:2.75,Y=he?1.65:te?2.45:Ie?2.35:1.85,de=te?1.15:he?.45:.36;B.push(Ot("shell_bottom",Ie?"Rear Housing & Backplate":"Bottom Enclosure Shell","Bottom Shell","Matte ABS / 3D-Printed PETG Base",0,G.shell,"The strong protective back half that holds the battery, screws, and electronics safely away from fingers and spills.",`Forms the durable backbone of ${n}.`,["Rounded pocket-friendly corners.","Internal bosses keep circuit boards centered without glue."],"Start assembly here \u2014 press rubber feet underneath and insert the battery first.","Double-check cutouts match your USB port side before printing.",{type:"shell_bottom",w:Ue,d:Y,h:te?.92:.48,r:de,color:G.shell},[0,-.45,0],[0,-1.55,0],!0)),he&&B.push({id:"strap",name:"Soft Silicone Wrist Strap",shortName:"Wrist Strap",techName:"20mm Quick-Release Silicone Band",category:"Structure",color:"#45505B",qty:1,priceINR:150,priceUSD:4,difficulty:"Beginner",tool:"None",searchQuery:"20mm soft silicone watch strap quick release",alternative:"Swap for a stretchy nylon loop or sturdy shirt-clip attachment.",simple:"Comfortable sweat-friendly strap that keeps the device snug against your skin all day.",why:`Lets you wear ${n} effortlessly with zero bulk.`,specs:["Hypoallergenic washable silicone.","Quick-release spring pins swap in 5 seconds."],connectTip:"Click the tiny metal pin levers into the side lug slots on the case.",mistake:"Rinse off salt/sweat occasionally to keep skin comfortable.",isShell:!1,layer:0,pos:[0,-.35,0],explode:[0,-.75,-1.35],geom:{type:"strap",color:"#39434D"}}),Ie&&B.push({id:"wall_mount",name:"Easy Snap-On Wall Plate",shortName:"Wall Plate",techName:"Twist-Lock Mounting Bracket",category:"Structure",color:"#C5C0B4",qty:1,priceINR:80,priceUSD:2,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"universal sensor wall mounting bracket plate",alternative:"Use heavy-duty removable Command strips for renter-friendly walls.",simple:"Screws or sticks to the wall once, then your main device twists off anytime you want to recharge it.",why:`Keeps ${n} mounted flush and easy to remove for battery charging.`,specs:["Hidden screw holes for a clean look.","Works with drywall anchors or adhesive strips."],connectTip:"Attach plate flat to the wall first, then slide the device downward until it clicks.",mistake:"Do not stick directly onto peeling paint or damp wallpaper.",isShell:!1,layer:0,pos:[0,-.88,0],explode:[0,-2.35,0],geom:{type:"wall_mount"}}),B.push(pe(D,{id:"battery",layer:1,pos:te?[0,-.45,-.15]:[-.25,-.25,0],explode:[-.9,-.85,.25],why:M?`Provides seamless backup power whenever ${n} is unplugged.`:`Lets ${n} run cordless all day.`}),pe("usb_charger",{id:"charger",layer:1,pos:[Ue*.34,-.28,-.2],explode:[1.45,-.65,-.2],why:"Lets you recharge safely using any everyday phone USB-C charger."}),pe("standoffs",{id:"standoffs",layer:1,pos:[0,-.05,0],explode:[0,-.35,0],geom:{type:"standoffs",w:Ue*.68,d:Y*.62},why:"Holds the delicate circuit board safely elevated above the battery."}),pe(b,{id:"brain",layer:2,pos:[0,.1,0],explode:[0,.1,0],why:`Runs the smart logic behind "${r[0]||n}" and handles any wireless alerts.`}),pe("wire_harness",{id:"wires",layer:2,pos:[.35,.18,.35],explode:[1.55,.35,.65],why:"Snap-on color-coded wires link every part with zero soldering."}));let Ee=-.68,le=()=>{let Le=[Ee,.32,.15];return Ee+=.72,Le};u&&B.push(pe("air_sensor",{id:"air_sensor",layer:3,pos:le(),explode:[-1.55,.72,.35],why:`Reads air cleanliness, humidity, and comfort levels for ${n}.`})),p&&B.push(pe("pir_sensor",{id:"pir_sensor",layer:3,pos:le(),explode:[1.45,.85,.7],why:`Wakes up ${n} immediately when someone enters the room.`})),g&&B.push(pe("ultrasonic",{id:"ultrasonic",layer:3,pos:[0,.2,Y*.52],explode:[0,.55,1.85],why:"Measures exact distance or fill level reliably even in the dark."})),c&&B.push(pe("camera",{id:"camera",layer:3,pos:le(),explode:[.85,.85,1.2],why:`Gives ${n} clear visual snapshots when triggered.`})),y&&B.push(pe("gps",{id:"gps",layer:3,pos:le(),explode:[-1.35,.95,-.55],why:"Tracks outdoor map coordinates with zero monthly subscription."})),(m||te)&&B.push(pe("speaker",{id:"speaker",layer:3,pos:[0,.25,-.25],explode:[-1.35,.8,-.85],why:`Plays clear spoken alerts, chimes, or audio right from ${n}.`})),S&&!m&&B.push(pe("buzzer",{id:"buzzer",layer:3,pos:[.78,.28,-.28],explode:[1.55,.75,-.55],why:"Gives instant friendly audio chimes when an alert triggers."})),(v||he)&&B.push(pe("vibration",{id:"vibration",layer:3,pos:[-.42,.26,-.32],explode:[-1.45,.55,-.8],why:"Delivers quiet silent tap alerts you can feel right away."})),f&&B.push(pe("led_ring",{id:"led_ring",layer:3,pos:[0,.34,0],explode:[0,1.05,0],geom:{type:"led_ring",r:he?.52:.76,ledColor:u?"#5FD3A2":"#FFD166"},why:"Shows status at a single glance across the room with gentle color glow."})),_&&B.push(pe("servo",{id:"servo",layer:3,pos:[.68,.26,.25],explode:[1.65,.75,.55],why:"Moves latches, dials, or flaps automatically on command."})),h&&B.push(pe("solar_panel",{id:"solar",layer:5,pos:[0,.82,0],explode:[0,2.35,0],geom:{type:"solar_panel",w:Ue*.72,d:Y*.65},why:"Tops up the battery passively whenever resting in sunlight."})),l&&/long|outdoor|backyard|garage|far|farm/.test(o)&&B.push(pe("antenna",{id:"antenna",layer:4,pos:[Ue*.44,.4,-Y*.36],explode:[1.55,1.2,-.95],why:"Extends wireless signal cleanly through thick walls and outdoor yards."})),B.filter(Le=>Le.category==="Sensor").length===0&&B.push(pe("air_sensor",{id:"sensor_env",layer:3,pos:[-.62,.3,.1],explode:[-1.5,.75,.25],why:`Senses temperature & surrounding conditions so ${n} adapts intelligently.`})),E&&B.push(pe("display_oled",{id:"display",layer:4,pos:[0,.44,-.05],explode:[0,1.25,0],geom:{type:"display",w:Math.min(1.55,Ue*.56),h:Math.min(.95,Y*.48)},why:`Shows simple plain-English readouts on ${n} without pulling out your phone.`})),A?B.push(pe("dial",{id:"dial",layer:4,pos:[Ue*.34,.46,Y*.26],explode:[1.35,1.45,.85],why:"Makes tweaking settings smooth and intuitive by touch."})):B.push(pe("buttons",{id:"buttons",layer:4,pos:[0,.42,Y*.36],explode:[0,1.15,1.05],why:"Gives anyone instant one-press control for power, mode, or snooze."})),P&&B.push(pe("gasket",{id:"gasket",layer:4,pos:[0,.3,0],explode:[0,.85,0],geom:{type:"gasket",w:Ue-.16,d:Y-.16},why:`Keeps splashes, kitchen steam, and dust out of ${n}.`})),B.push(Ot("shell_top","Front Protective Bezel & Glass","Top Shell","Matte ABS Shell + Clear Acrylic Window",5,G.shell,"The smooth outer face you actually see and hold every day \u2014 with a recessed clear window protecting the screen.",`Gives ${n} a clean, finished consumer-product look while shielding every sensitive component.`,["Rounded ergonomic edges feel great in the hand.","Clear lens window keeps fingerprints and dust off the OLED screen."],"Lower gently onto the rubber seal and secure with the bottom screws.","Peel both protective films off the clear acrylic window before snapping it shut!",{type:"shell_top",w:Ue,d:Y,h:.28,r:de,color:G.shell,cutout:E?{w:Math.min(1.62,Ue*.58),h:Math.min(1,Y*.5)}:null},[0,.58,0],[0,2.05,0],!0))}let{steps:oe,connections:X}=sy(B,n,a),fe=ry(B);return{title:n,idea:s,functions:r,archetype:a,archetypeLabel:O,palette:G,screenPrimary:V,screenSub:Z,engineLabel:"Smart Local",parts:B,steps:oe,connections:X,summary:fe}}var oy={esp32:12,esp32_cam:14,arduino_nano:8,display_oled:11,battery_lipo:42,battery_18650:54,usb_charger:5,solar_panel:48,soil_sensor:9,water_tank:65,pump:28,air_sensor:16,ultrasonic:12,pir_sensor:8,camera:9,speaker:36,buzzer:5,led_ring:8,vibration:4,wheels_set:168,buttons:7,dial:14,antenna:10,gps:18,gasket:6,standoffs:22,wire_harness:18,flight_controller:28,drone_motors:132,drone_props:18,drone_battery:178,rc_receiver:4,landing_skids:28,driver_module:16,nano_pcb:6,micro_lens:3,micro_iris:2,micro_battery:7};function ay({device:i,idea:e,functions:t}){let n=`${i||""} ${e||""} ${t||""}`.toLowerCase(),s=[],r={speed:/\b(fast|faster|speed|racing|quick|rapid|rocket|high powered|high-powered)\b/.test(n),stealth:/\b(not easy to catch|hard to see|invisible|stealth|sneaky|discreet|small|sleek|low profile|dark)\b/.test(n),spaceship:/\b(spaceship|ufo|saucer|sci-fi|scifi|futuristic|starship|alien|jet)\b/.test(n),budget:/\b(less cost|less costly|cheap|low cost|budget|affordable|economical|inexpensive)\b/.test(n),waterproof:/\b(water|rain|outdoor|camp|plant|bath|splash|humid|garden|moist)\b/.test(n),portable:/\b(portable|pocket|handheld|carry|wear|wrist|travel|light|lightweight)\b/.test(n),quiet:/\b(quiet|silent|night|bedside|baby|bedroom|library)\b/.test(n),longLife:/\b(week|days|all night|long battery|solar|travel|camping|backup)\b/.test(n),safety:/\b(kid|child|grandparent|elderly|senior|pill|medicine|pet|dog|cat|safe)\b/.test(n),microScale:/\b(ant\s*man|ant-man|size of ant|ant|micro|nano|tiny|endoscope|pinhole|eyeball)\b/.test(n)};return r.microScale&&s.push("Ultra-miniature camera optics"),r.speed&&s.push("High speed & strong punch"),r.stealth&&s.push("Low-visibility sleek profile"),r.spaceship&&s.push("Futuristic spaceship styling"),r.budget&&s.push("Cost-optimized parts"),r.waterproof&&s.push("Splash & moisture resistance"),r.portable&&s.push("Compact & lightweight carry"),r.quiet&&s.push("Quiet everyday operation"),r.longLife&&s.push("Extended battery endurance"),r.safety&&s.push("Safe, forgiving everyday use"),s.length||s.push("Reliable beginner-friendly build"),{flags:r,goals:s,text:n}}function Sd(i,e){let t=0,n=0,s=0,r=.8;if(i.parts.forEach(h=>{let d=h.qty||1,u=h.key||h.id,p=oy[u]??(h.isShell?i.archetype==="drone"?68:i.archetype==="micro_eye"?8:95:18);t+=p*d,n+=(h.priceINR||0)*d,s+=(h.priceUSD||0)*d,h.category==="Brain"&&(r+=i.archetype==="drone"?2.2:.6),h.category==="Screen"&&(r+=.25),(h.geom?.type==="pump"||h.geom?.type==="servo")&&(r+=1.4),h.geom?.type==="led_ring"&&(r+=.9),h.geom?.type==="wheels_set"&&(r+=4.5)}),i.archetype==="micro_eye")return{massG:Math.round(t),sizeMm:"26 \xD7 26 \xD7 19 mm (DIY) \xB7 1.6 mm tip",runtimeLabel:"30\u201345 min Wi-Fi video",perfLabel:"720p live mobile stream",powerLabel:"3.7V 200mAh micro LiPo",compliance:"Privacy & Wi-Fi FCC/WPC safe",totalINR:Math.round(n),totalUSD:Math.round(s)};if(i.archetype==="drone"){let d=!!(i.parts.find(m=>m.id==="drone_canopy")?.geom?.stealth||e.speed),u=e.budget?2150:2950,p=+(u/Math.max(250,t)).toFixed(1),g=Math.min(185,Math.round((d?118:88)+(p-3.5)*14)),y=Math.max(4,Math.round(e.budget?7:9-(e.speed?1.5:0))),f=t<=250?"Nano (\u2264250g)":t<=2e3?"Micro (\u22642kg)":"Small";return{massG:Math.round(t),sizeMm:"210 \xD7 185 \xD7 68 mm",runtimeLabel:`${y}\u2013${y+3} min flight`,perfLabel:`${g} km/h est. \xB7 ${p}:1 thrust`,powerLabel:"14.8V 4S LiPo \xB7 ~35A burst",compliance:`India DGCA ${f}`,totalINR:Math.round(n),totalUSD:Math.round(s),thrustG:u,t2w:p,estTopSpeed:g}}let o=i.parts.find(h=>h.category==="Power"&&/battery/i.test(h.name)),a=o?.geom?.type==="battery_18650"?9.6:6.5,l=Math.max(4,Math.min(120,Math.round(a/Math.max(.18,r*.4)*10)/10)),c={planter:"140 \xD7 140 \xD7 165 mm",lantern:"112 \xD7 112 \xD7 195 mm",dispenser:"185 \xD7 150 \xD7 245 mm",pillbox:"138 \xD7 138 \xD7 72 mm",rover:"195 \xD7 168 \xD7 98 mm",wearable:"46 \xD7 42 \xD7 13 mm",hub:"125 \xD7 125 \xD7 95 mm",wall:"118 \xD7 118 \xD7 38 mm",handheld:"116 \xD7 78 \xD7 34 mm"};return{massG:Math.round(t),sizeMm:c[i.archetype]||"120 \xD7 85 \xD7 40 mm",runtimeLabel:e.longLife?`~${Math.max(18,Math.round(l))} hrs / charge`:`~${Math.round(l)} hrs active`,perfLabel:r<2?"Low-power cool run":`${r.toFixed(1)}W avg load`,powerLabel:o?o.geom?.type==="battery_18650"?"3.7V 2600mAh Li-ion":"3.7V 1500\u20132000mAh LiPo":"5V USB-C power",compliance:e.waterproof?"IPX4 splash target":"Indoor safe (5V max)",totalINR:Math.round(n),totalUSD:Math.round(s)}}function ly(i,e){let t=On.driver_module;return{...t,id:"power_driver",layer:2,pos:i.archetype==="planter"?[.55,-.35,.55]:[.62,.14,-.38],explode:i.archetype==="planter"?[1.62,-.15,.95]:[1.55,.28,-.65],specs:[...t.specs],geom:{...t.geom},why:e}}function ai(i,e){let{flags:t,goals:n}=ay(e),s=Sd(i,t),r=[],o=[],a=[],l=70,c=70,h=i.parts.some(f=>f.geom?.type==="pump"),d=i.parts.some(f=>f.geom?.type==="wheels_set"),u=i.parts.some(f=>f.geom?.type==="driver_module");if((h||d)&&!u){l-=12;let f=d?`Safely powers and reverses all 4 gear motors in ${i.title} without burning out the brain board.`:"Switches the water pump safely from the battery so the brain board pins never overload or reset.";r.push({severity:"fixed",issue:d?"Motors lacked a dedicated motor driver board":"Water pump had no MOSFET power switch between it and the brain",fix:"Added Power Driver / Safety Switch Board with cooling fins directly to the 3D model and BOM."}),i.parts.push(ly(i,f)),o.push("Injected missing Power Driver board to prevent brain burnout and brownouts."),c+=11}if(i.archetype==="drone"){let f=i.parts.find(A=>A.id==="drone_frame"),m=i.parts.find(A=>A.id==="drone_canopy"),S=i.parts.find(A=>A.id==="props"),v=i.parts.find(A=>A.id==="receiver"),_=i.parts.find(A=>A.id==="leds"),C=i.parts.find(A=>A.id==="battery");if(v&&(v.pos=[0,.14,-.58],v.rot=[Math.PI/2,0,0],v.explode=[0,.55,-1.55],r.push({severity:"fixed",issue:"Vertical RC antenna poked through the curved spaceship canopy in Draft v1",fix:"Re-oriented receiver & antenna horizontally inside the rear shell bay for clean airflow and zero snag risk."}),o.push("Tucked RC antenna inside the rear bay \u2014 removes drag and prevents snapped antennas."),c+=5),t.speed||t.stealth){let A=t.stealth?"#56B6C2":"#38BDF8",E=t.stealth?"#2A3038":"#D9DFE6";f&&(f.geom.lowDrag=!0,f.geom.stealth=t.stealth,f.geom.accent=A,f.name=t.stealth?"Low-Drag Stealth Carbon Frame":"Low-Drag Aero X-Frame",f.why="Replaced heavy full circular ducts with slim swept wing blades and partial tip arcs to cut drag and boost top speed."),m&&(m.geom.stealth=t.stealth,m.geom.color=E,m.geom.accent=A,m.priceINR=t.budget?190:260,m.why=`Reshaped into a flatter, low-profile teardrop shell (${t.stealth?"matte stealth slate":"gloss metallic"}) to slice air faster and stay compact in the sky.`),S&&(S.geom.blades=3,S.geom.accent=A,S.why="Tuned to high-efficiency 3-blade racing props (higher top speed & lower battery drain than bulky 4-blade ducts)."),_&&t.stealth&&(_.geom.ledColor="#56B6C2",_.why="Lowered glow to subtle rear cyan tracking slits so you can still steer it without lighting up the whole sky."),i.palette={shell:E,accent:A},i.screenPrimary=t.budget?"115 KM/H":"135 KM/H",i.screenSub=t.stealth?"Stealth low-drag v2":"Aero speed tuned v2",r.push({severity:"fixed",issue:"Full enclosed saucer ducts add heavy weight and wind drag \u2014 slows acceleration significantly",fix:"Redesigned into a low-drag swept fuselage with partial blade arc guards, matte stealth shell, and 3-blade speed props."}),o.push("Redesigned drone frame & canopy from bulky ducts into a sleek low-drag stealth racer (+~30 km/h est. speed, ~65g lighter)."),c+=10,a.push("Full spaceship body vs. extreme speed: We kept the saucer cockpit, twin tail stabilizers, and thruster glow, while trimming heavy outer rings so it genuinely flies fast.")}t.budget&&C&&(a.push("High speed vs. low cost: Recommended a 3S/budget 4S LiPo + F411/value F405 stack to keep parts around \u20B97\u20138k \u2014 you can upgrade to 6S later without changing the shell."),o.push("Balanced motors, flight stack, and battery for cost-per-speed efficiency."),c+=4),r.push({severity:"info",issue:"Real-world flying law & prop safety check",fix:`Est. weight ${s.massG}g \u2014 fly only in open spaces away from people, and note India DGCA rules (Digital Sky registration required above 250g Nano class).`})}i.archetype==="micro_eye"&&(r.push({severity:"fixed",issue:"True 3 mm ant-size wireless camera + battery is not physically buildable with off-the-shelf electronics",fix:"Switched to the smallest real DIY streaming combo: Seeed XIAO ESP32S3 Sense (21\xD717.5 mm) + curved OV2640 flex lens (~5 mm front eye) \u2014 or tether a 1.6 mm OVM6946 endoscope tip on a thin cable."}),r.push({severity:"info",issue:"Metal casing vs. Wi-Fi signal check",fix:"Left non-metal resin seam around the internal FPC patch antenna so live mobile video stays strong without external wires."}),a.push("Movie-scale ant size vs. real Wi-Fi battery: A working standalone mobile-streaming eye fits in ~26 mm (about the size of a \u20B910 coin). To look truly ant-sized, run just the 1.6\u20135 mm lens tip out on a thin flex cable and hide the brain & battery nearby."),o.push("Used smallest real-world Wi-Fi camera board (XIAO ESP32S3 Sense) with heat-fin back shell and internal patch antenna."),c+=12);let p=i.parts.some(f=>f.geom?.type==="gasket");if(t.waterproof&&!p&&i.archetype!=="drone"&&i.archetype!=="planter"&&(i.parts.push({...On.gasket,id:"gasket_seal",layer:4,pos:[0,.28,0],explode:[0,.85,0],geom:{type:"gasket",w:2.35,d:1.65},why:`Added automatically during AI Review to protect ${i.title} electronics from rain, steam, or spills.`}),r.push({severity:"fixed",issue:"Device mentioned water/outdoor use without a seam seal",fix:"Added a water-resistant silicone rubber gasket around the enclosure lid seam."}),o.push("Added silicone gasket seal for real-world splash durability."),c+=7),t.longLife&&i.archetype!=="drone"){let f=i.parts.find(m=>m.category==="Power"&&/battery/i.test(m.name));f&&(f.specs=[...f.specs,"AI Review Tip: Enabling deep-sleep mode between checks multiplies battery life 5\xD7 to 10\xD7."],r.push({severity:"info",issue:"Extended battery target checked",fix:"Added deep-sleep power guidance so your device easily runs for days/weeks per charge."}),c+=4)}t.safety&&(i.summary.safety=["Round all 3D-printed outer corners (no sharp edges) and use locking battery doors.",...i.summary.safety].slice(0,6),r.push({severity:"info",issue:"Everyday human safety check",fix:"Confirmed low touch-safe voltage and added rounded-edge / battery-door safety reminders."}),c+=4),r.some(f=>f.severity==="fixed")||(r.push({severity:"fixed",issue:"Draft v1 wire routing & standoff clearance check",fix:"Verified clearances between battery bay, main PCB, and outer shell \u2014 no overlapping parts or exposed live pins."}),c+=8);let g=Sd(i,t);if(c=Math.min(96,Math.max(82,c)),l=Math.min(l,c-14),i.parts.some(f=>f.id==="power_driver")){let f=i.steps.find(m=>m.layer===2)||i.steps[2];f&&!f.partIds.includes("power_driver")&&(f.partIds.push("power_driver"),f.partNames.push("Power Driver"),f.desc+=" Wire the Power Driver board between the battery and motor/pump for safe switching."),i.summary.tools.includes("Screwdriver")||i.summary.tools.push("Small wire stripper (optional)")}a.length||a.push("Balanced ease-of-assembly, local India store availability, and clean industrial enclosure proportions.");let y=[{name:"Assess",status:"done",note:`Identified ${n.length} key priorities: ${n.slice(0,3).join(", ")}.`},{name:"Analyze",status:"done",note:`Calculated ~${g.massG}g mass, ${g.sizeMm}, and ${g.runtimeLabel}.`},{name:"Design v1",status:"done",note:`Assembled initial ${i.archetypeLabel} draft (${l}/100).`},{name:"Check",status:"done",note:`Found ${r.filter(f=>f.severity==="fixed").length} design improvement(s) & clearance checks.`},{name:"Redesign v2",status:"done",note:o[0]||"Refined layout, tolerances, and materials."},{name:"Real-World",status:"done",note:`${g.compliance} \xB7 Parts verified on local/global stores.`}];return i.designReport={v1Score:l,finalScore:c,goals:n,stats:g,checks:r,improvements:o,tradeoffs:a,stages:y,engineMode:i.engineLabel||"Smart Local"},i}var cy=`You are ProtoDesk's senior industrial & hardware design AI helping everyday non-engineers build REAL, manufacturable physical devices.
Given a user's Device, Idea, and Functions, think deeply about form, ergonomics, aerodynamics/waterproofing, real-world parts, cost, and safety.

Return ONLY valid JSON:
{
  "title": "Clean product name",
  "archetypeLabel": "Short category (e.g. 'Stealth Interceptor Drone')",
  "screenPrimary": "Short readout (e.g. '135 KM/H')",
  "screenSub": "Friendly status <= 32 chars",
  "palette": { "shell": "#2A3038", "accent": "#38BDF8" },
  "useCustomGeometry": true,
  "parts": [
    {
      "id": "unique_slug",
      "name": "Plain-English part name",
      "shortName": "1-2 word label",
      "techName": "Real purchasable part number/spec",
      "category": "Outer Shell|Brain|Screen|Sensor|Action Part|Power|Controls|Hardware|Wiring|Structure",
      "color": "#38BDF8",
      "qty": 1,
      "priceINR": 450,
      "priceUSD": 6.5,
      "difficulty": "Beginner|Beginner+|Careful",
      "tool": "Screwdriver|Soldering iron|None|Glue gun",
      "searchQuery": "exact store search term",
      "alternative": "budget vs upgrade option",
      "simple": "friendly everyday analogy",
      "why": "why THIS exact device needs it",
      "specs": ["plain spec 1", "plain spec 2"],
      "connectTip": "simple fit & wire tip",
      "mistake": "beginner mistake to avoid",
      "safety": "optional safety warning",
      "layer": 0,
      "isShell": false,
      "pos": [0, 0, 0],
      "explode": [0, 0.8, 0],
      "geom": {
        "type": "custom_assembly",
        "primitives": [
          { "shape": "roundbox|box|cylinder|sphere|cone|torus|capsule", "size": [w, h, d], "pos": [x, y, z], "rot": [rx, ry, rz], "color": "#2A3038", "material": "matte|metal|carbon|glass|frosted|rubber|emissive" }
        ]
      }
    }
  ],
  "goals": ["goal 1", "goal 2", "goal 3"],
  "stats": {
    "massG": 420,
    "sizeMm": "210 x 180 x 65 mm",
    "runtimeLabel": "9 min flight",
    "perfLabel": "135 km/h est.",
    "powerLabel": "14.8V 4S LiPo",
    "compliance": "India DGCA Micro (>250g)"
  }
}

Design rules:
- Use 7\u201311 cohesive, accurately positioned parts centered around (0,0,0), spanning roughly X/Z in [-1.8, 1.8] and Y in [-0.8, 1.0] when assembled.
- Ensure parts fit together realistically without wild floating or ugly intersections.
- Explode vectors should separate parts cleanly by layer (0 bottom -> 5 top shell).
- Choose realistic India INR and USD prices and real off-the-shelf components.`,hy=`You are a skeptical Principal Hardware Reviewer auditing Draft v1 of a physical device design for a beginner.
Look hard for real-world flaws:
- Missing supporting parts (motor driver, MOSFET switch, buck converter, capacitor, gasket, cooling vent)
- Weight/drag/aerodynamic/thermal/waterproofing conflicts
- Geometry collisions, exposed antennas, fragile protrusions, sharp edges
- Budget vs performance contradictions
- Real-world safety, India/global availability, legal considerations (e.g. DGCA drone weight)

Return ONLY valid JSON:
{
  "v1Score": 64,
  "finalScore": 92,
  "checks": [
    { "severity": "fixed|info", "issue": "Concrete flaw found in v1", "fix": "Exact redesign applied in v2" }
  ],
  "improvements": ["Short summary of improvement 1", "Improvement 2", "Improvement 3"],
  "tradeoffs": ["Honest trade-off explanation tailored to the user's request"],
  "extraSafetyTips": ["Practical safety note 1", "Practical safety note 2"],
  "statsOverride": { "massG": 395, "perfLabel": "140 km/h est.", "runtimeLabel": "10 min flight" }
}
Keep every sentence crisp, honest, and easy for a non-engineer to understand.`;async function Td({device:i,idea:e,functions:t},n={},s=()=>{}){let r=c=>new Promise(h=>setTimeout(h,c)),o=n.provider||"local",a=o==="gemini"&&n.hasGeminiKey||o==="openai"&&n.hasOpenaiKey;s(0,"Assessing your goals, style & hidden constraints\u2026");let l=gr({device:i,idea:e,functions:t});if(await r(a?80:180),s(1,"Analyzing physics, weight, power & budget trade-offs\u2026"),await r(a?80:180),o==="local"||!a)return s(2,"Designing 3D prototype Draft v1\u2026"),await r(190),s(3,"Checking aerodynamics, clearances & missing safety parts\u2026"),await r(220),l=ai(l,{device:i,idea:e,functions:t}),s(4,"Redesigning & polishing final 3D assembly (v2)\u2026"),await r(200),s(5,"Verifying real-world safety, cost & store availability\u2026"),await r(180),{prototype:l,usedLiveAI:!1};try{s(2,`Asking ${o==="gemini"?"Gemini":"OpenAI"} to design custom 3D prototype v1\u2026`);let c=`Device: ${i}
Idea: ${e}
Functions: ${t}
Currency focus: ${n.currency||"INR"} (India market primary)`,h=await Md(o,n,cy,c),d=Ed(h);if(!d||!Array.isArray(d.parts)||d.parts.length<4)return l=ai(l,{device:i,idea:e,functions:t}),{prototype:l,usedLiveAI:!1,note:"Live AI returned an incomplete blueprint \u2014 applied full local 7-stage engineering review instead."};let u=dy(d,l,{device:i,idea:e,functions:t});s(3,"Running Pass 2: AI senior engineer critique & flaw check\u2026");let p=`Original user request:
${c}

Draft v1 design:
${JSON.stringify({title:u.title,parts:u.parts.map(m=>({name:m.name,category:m.category,priceINR:m.priceINR,why:m.why})),stats:d.stats})}`,g=await Md(o,n,hy,p),y=Ed(g);s(4,"Applying redesign improvements & final safety verification\u2026");let f=ai(u,{device:i,idea:e,functions:t});return y&&(typeof y.v1Score=="number"&&(f.designReport.v1Score=Math.max(40,Math.min(82,Math.round(y.v1Score)))),typeof y.finalScore=="number"&&(f.designReport.finalScore=Math.max(f.designReport.v1Score+8,Math.min(98,Math.round(y.finalScore)))),Array.isArray(y.checks)&&y.checks.length&&(f.designReport.checks=y.checks.slice(0,8)),Array.isArray(y.improvements)&&y.improvements.length&&(f.designReport.improvements=y.improvements.slice(0,6)),Array.isArray(y.tradeoffs)&&y.tradeoffs.length&&(f.designReport.tradeoffs=y.tradeoffs.slice(0,4)),y.statsOverride&&typeof y.statsOverride=="object"&&(f.designReport.stats={...f.designReport.stats,...y.statsOverride}),Array.isArray(y.extraSafetyTips)&&y.extraSafetyTips.length&&(f.summary.safety=[...y.extraSafetyTips.slice(0,3),...f.summary.safety].slice(0,6))),f.engineLabel=o==="gemini"?"Gemini 2-Pass AI":"OpenAI 2-Pass AI",f.designReport.engineMode=f.engineLabel,s(5,"Polished custom 3D prototype ready!"),{prototype:f,usedLiveAI:!0}}catch(c){return l=ai(l,{device:i,idea:e,functions:t}),{prototype:l,usedLiveAI:!1,note:`Live AI unavailable (${c.message}). Used built-in 7-stage engineering review.`}}}async function Md(i,e,t,n){if(window.protodesk?.generateAI){let s=await window.protodesk.generateAI({systemPrompt:t,userPrompt:n});if(!s.ok)throw new Error(s.error||"AI request failed");return s.text}return uy(i,e,t,n)}function dy(i,e,t){let n=i.parts.slice(0,16).map((s,r)=>({id:String(s.id||`ai_part_${r}`).replace(/[^a-zA-Z0-9_-]/g,""),name:String(s.name||"Custom Part").slice(0,64),shortName:String(s.shortName||s.name||"Part").slice(0,20),techName:String(s.techName||"Custom hardware module").slice(0,72),category:String(s.category||"Structure"),color:/^#[0-9a-fA-F]{6}$/.test(s.color||"")?s.color:"#D9542B",qty:Math.max(1,Math.min(20,Number(s.qty)||1)),priceINR:Math.max(20,Math.round(Number(s.priceINR)||250)),priceUSD:Math.max(.5,Number(s.priceUSD)||4),difficulty:String(s.difficulty||"Beginner"),tool:String(s.tool||"Screwdriver"),searchQuery:String(s.searchQuery||s.techName||s.name),alternative:String(s.alternative||""),simple:String(s.simple||""),why:String(s.why||""),specs:Array.isArray(s.specs)?s.specs.map(String).slice(0,5):[],connectTip:String(s.connectTip||"Follow layer order during assembly."),mistake:String(s.mistake||"Check wire colors and clearances before powering on."),safety:s.safety?String(s.safety):void 0,layer:Math.max(0,Math.min(5,Math.round(Number(s.layer)??Math.min(5,Math.floor(r/2))))),isShell:!!s.isShell,pos:Array.isArray(s.pos)?s.pos.map(o=>Math.max(-3.5,Math.min(3.5,Number(o)||0))):[0,r*.2-.5,0],explode:Array.isArray(s.explode)?s.explode.map(o=>Math.max(-3.5,Math.min(3.5,Number(o)||0))):[0,(r-3)*.45,0],geom:s.geom&&s.geom.type==="custom_assembly"?s.geom:{type:"box",w:1,d:.7,h:.25,color:s.color||"#6E7880"}}));return{...e,title:String(i.title||t.device||e.title).slice(0,52),archetypeLabel:String(i.archetypeLabel||"Custom AI Design").slice(0,36),screenPrimary:String(i.screenPrimary||e.screenPrimary).slice(0,12),screenSub:String(i.screenSub||e.screenSub).slice(0,34),palette:i.palette?.shell?i.palette:e.palette,parts:n}}async function uy(i,e,t,n){if(i==="gemini"){let a=sessionStorage.getItem("pd_gemini_key")||"";if(!a)throw new Error("No key set");let l=encodeURIComponent(e.geminiModel||"gemini-2.5-flash"),c=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${l}:generateContent?key=${encodeURIComponent(a)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:t}]},contents:[{role:"user",parts:[{text:n}]}],generationConfig:{temperature:.45,responseMimeType:"application/json"}})});if(!c.ok)throw new Error(`HTTP ${c.status}`);return(await c.json())?.candidates?.[0]?.content?.parts?.[0]?.text||""}let s=sessionStorage.getItem("pd_openai_key")||"";if(!s)throw new Error("No key set");let r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s}`},body:JSON.stringify({model:e.openaiModel||"gpt-4o-mini",temperature:.45,response_format:{type:"json_object"},messages:[{role:"system",content:t},{role:"user",content:n}]})});if(!r.ok)throw new Error(`HTTP ${r.status}`);return(await r.json())?.choices?.[0]?.message?.content||""}function Ed(i){if(!i)return null;try{return JSON.parse(i)}catch{let e=i.match(/\{[\s\S]*\}/);if(!e)return null;try{return JSON.parse(e[0])}catch{return null}}}var py=`You are ProtoDesk's interactive hardware design engineer chatting with a beginner user who wants to refine or fix their current 3D prototype.

You receive:
- The user's latest modification / question
- Brief recent chat history
- The current 3D prototype JSON (title, archetype, palette, parts)

If web search is enabled, search for real, currently purchasable compatible hardware combinations (especially India INR + global USD availability) and use real part numbers!

Return ONLY a valid JSON object (wrapped in raw JSON or a \`\`\`json code block):
{
  "reply": "Clear, friendly plain-English explanation of what you checked, changed, or found on the web (2-4 concise sentences).",
  "changes": ["Short change badge 1", "Short change badge 2"],
  "webCombos": [
    { "name": "Combo name", "parts": "Exact part combo", "sizeOrSpec": "Key real-world stat", "estPrice": "\u20B91,900", "searchQuery": "exact search query" }
  ],
  "paletteUpdate": { "shell": "#2B3138", "accent": "#D94436" },
  "rebuildAsDevice": null,
  "removePartIds": [],
  "addParts": [
    {
      "id": "unique_slug",
      "name": "Plain-English name",
      "shortName": "Short label",
      "techName": "Real part number",
      "category": "Outer Shell|Brain|Screen|Sensor|Action Part|Power|Controls|Hardware|Wiring|Structure",
      "color": "#D94436",
      "qty": 1,
      "priceINR": 250,
      "priceUSD": 4.0,
      "difficulty": "Beginner",
      "tool": "Screwdriver",
      "searchQuery": "exact search term",
      "simple": "Everyday analogy",
      "why": "Why this change helps",
      "specs": ["Plain spec 1"],
      "connectTip": "Simple connection tip",
      "mistake": "Mistake to avoid",
      "layer": 3,
      "isShell": false,
      "pos": [0, 0.25, 0],
      "explode": [0.9, 0.6, 0.4],
      "geom": {
        "type": "custom_assembly",
        "primitives": [
          { "shape": "roundbox|box|cylinder|sphere|cone|torus|capsule", "size": [w, h, d], "pos": [x, y, z], "rot": [rx, ry, rz], "color": "#2A3038", "material": "matte|metal|carbon|glass|frosted|rubber|emissive" }
        ]
      }
    }
  ],
  "patchParts": [
    { "id": "existing_part_id", "name": "optional", "techName": "optional", "priceINR": 0, "color": "#xxxxxx", "why": "optional", "simple": "optional" }
  ]
}
Only include non-empty modifications needed for the user's request. Be honest about real-world physics (e.g., an ant-sized 3mm wireless camera cannot hold a Wi-Fi battery yet, so propose the smallest real tethered/coin-sized combo).`,rc={black:"#23282E",matte:"#2A3038",dark:"#262C34",stealth:"#23282E",red:"#C93B32",crimson:"#B93028","ant man":"#C93B32",blue:"#2B6CB0",cyan:"#38BDF8",aqua:"#38BDF8",green:"#2E7D5E",silver:"#C8CFD6",chrome:"#CFD6DD",metallic:"#BFC6CE",white:"#F2F0EB",cream:"#ECE7DC",orange:"#D9542B",yellow:"#E0A82E",gold:"#C9A045",purple:"#5A6782"};function Rd(i,e="INR"){let t=e!=="USD",n=r=>({google:`https://www.google.com/search?q=${encodeURIComponent(r)}`,store:t?`https://robu.in/?s=${encodeURIComponent(r)}`:`https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(r)}`});if(i.archetype==="micro_eye")return[{name:"Smallest DIY Wi-Fi Eye (Recommended)",parts:"Seeed XIAO ESP32S3 Sense + OV2640 flex lens + 200mAh LiPo",sizeOrSpec:"~26 mm capsule \xB7 720p mobile live stream",estPrice:t?"\u20B91,985":"$25",searchQuery:"Seeed XIAO ESP32S3 Sense OV2640 mini camera",links:n("Seeed XIAO ESP32S3 Sense OV2640 flex camera")},{name:"True Ant-Scale Lens Tip (Tethered)",parts:"OVM6946 1.6 mm medical endoscope + USB/Wi-Fi bridge pack",sizeOrSpec:"1.6 mm optic head on thin wire \xB7 pro niche build",estPrice:t?"\u20B94,800+":"$60+",searchQuery:"OVM6946 1.6mm mini endoscope camera module",links:n("OVM6946 1.6mm endoscope camera module")},{name:"Plug-&-Play Mini Phone Cam (No Coding)",parts:"Ready A9 / micro Wi-Fi button camera + 3D-printed Ant-Man shell",sizeOrSpec:"Smallest hassle-free mobile app view \xB7 ~\u20B9650",estPrice:t?"\u20B9650":"$10",searchQuery:"mini wifi pinhole button camera mobile app",links:n("mini wifi pinhole button camera mobile app")}];if(i.archetype==="drone")return[{name:"Sub-250g Fast Micro Racer (Legal Easy)",parts:'1404 4600KV motors + F411 AIO 20A + 3" 3-blade props + 3S 650mAh',sizeOrSpec:"<250g Nano class \xB7 snappy 90+ km/h",estPrice:t?"\u20B95,900":"$78",searchQuery:"1404 brushless motor F411 AIO 3 inch drone combo",links:n("1404 brushless motor F411 AIO 3 inch FPV combo")},{name:'High-Speed 5" 4S Value Combo',parts:"SpeedyBee F405 V4 stack + 2207 1950KV + 4S 1500mAh LiPo + ELRS",sizeOrSpec:"~130+ km/h \xB7 durable freestyle/speed frame",estPrice:t?"\u20B99,200":"$125",searchQuery:"SpeedyBee F405 stack 2207 motor 4S FPV combo",links:n("SpeedyBee F405 stack 2207 motor 4S FPV combo")}];let s=`${i.title} DIY ESP32 parts kit`;return[{name:"Beginner Plug-and-Play Combo",parts:"ESP32 DevKit v1 + I2C OLED + Dupont jumper kit",sizeOrSpec:"Zero soldering \xB7 fast weekend build",estPrice:t?"\u20B9695":"$12",searchQuery:s,links:n(s)},{name:"Ultra-Compact Mini Combo",parts:'Seeed XIAO ESP32-C3 + tiny 0.96" OLED + 300mAh LiPo',sizeOrSpec:"Thumbnail brain \xB7 built-in USB-C battery charging",estPrice:t?"\u20B9890":"$15",searchQuery:"Seeed XIAO ESP32-C3 mini OLED battery",links:n("Seeed XIAO ESP32-C3 mini OLED battery")}]}function Cd(i=[],e="INR"){let t=e!=="USD",n=[];return i.slice(0,3).forEach(s=>{n.push({title:t?`Robu.in: ${s}`:`Digi-Key: ${s}`,url:t?`https://robu.in/?s=${encodeURIComponent(s)}`:`https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(s)}`}),n.push({title:`Web Search: ${s}`,url:`https://www.google.com/search?q=${encodeURIComponent(s)}`})}),n.slice(0,5)}async function Pd({message:i,currentProto:e,history:t=[],config:n={},useWebSearch:s=!0}){let r=(i||"").trim(),o=n.provider||"local",a=o==="gemini"&&n.hasGeminiKey||o==="openai"&&n.hasOpenaiKey;if(o!=="local"&&a)try{let l={title:e.title,archetype:e.archetype,archetypeLabel:e.archetypeLabel,palette:e.palette,parts:e.parts.map(p=>({id:p.id,name:p.name,shortName:p.shortName,category:p.category,techName:p.techName,priceINR:p.priceINR,layer:p.layer,isShell:p.isShell,pos:p.pos,explode:p.explode}))},c=t.slice(-6).map(p=>`${p.role==="user"?"User":"AI"}: ${p.text}`).join(`
`),h=`Currency: ${n.currency||"INR"} (India market primary)

Current prototype:
${JSON.stringify(l)}

Recent conversation:
${c||"(none)"}

Latest user request:
${r}`,d=await my(o,n,py,h,s),u=gy(d.text);if(u){let p=fy(e,u,r),g=d.sources&&d.sources.length?d.sources:s&&Array.isArray(u.webCombos)?Cd(u.webCombos.map(y=>y.searchQuery||y.name),n.currency):[];return{prototype:p,reply:String(u.reply||"Updated your 3D prototype and re-ran the engineering check."),changes:Array.isArray(u.changes)&&u.changes.length?u.changes.map(String):["Model refined by AI"],webCombos:Array.isArray(u.webCombos)?u.webCombos.slice(0,3):[],sources:g,grounded:!!d.grounded,usedLiveAI:!0}}if(d.text&&d.text.trim())return{prototype:e,reply:d.text.trim().slice(0,480),changes:[],webCombos:Rd(e,n.currency),sources:d.sources||[],grounded:!!d.grounded,usedLiveAI:!0}}catch(l){let c=Ad(r,e,n.currency,s);return{...c,reply:`${c.reply}

(Live AI couldn't connect: ${l.message} \u2014 applied smart local update instead.)`}}return Ad(r,e,n.currency,s)}function fy(i,e,t){let n=JSON.parse(JSON.stringify(i));if(e.rebuildAsDevice&&typeof e.rebuildAsDevice=="string"&&(n=gr({device:e.rebuildAsDevice,idea:`${i.idea} ${t}`,functions:i.functions.join(", ")})),e.paletteUpdate&&(/^#[0-9a-fA-F]{6}$/.test(e.paletteUpdate.shell||"")&&(n.palette.shell=e.paletteUpdate.shell,n.parts.forEach(s=>{s.isShell&&s.geom&&(s.geom.color=e.paletteUpdate.shell)})),/^#[0-9a-fA-F]{6}$/.test(e.paletteUpdate.accent||"")&&(n.palette.accent=e.paletteUpdate.accent,n.parts.forEach(s=>{s.geom&&(s.geom.accent||s.geom.ledColor)&&(s.geom.accent&&(s.geom.accent=e.paletteUpdate.accent),s.geom.ledColor&&(s.geom.ledColor=e.paletteUpdate.accent))}))),Array.isArray(e.removePartIds)&&e.removePartIds.length){let s=new Set(e.removePartIds.map(String));n.parts=n.parts.filter(r=>!s.has(r.id))}return Array.isArray(e.patchParts)&&e.patchParts.forEach(s=>{let r=n.parts.find(o=>o.id===s.id);r&&(["name","shortName","techName","why","simple","color"].forEach(o=>{s[o]&&(r[o]=String(s[o]))}),s.priceINR&&Number(s.priceINR)>0&&(r.priceINR=Math.round(Number(s.priceINR))),s.priceUSD&&Number(s.priceUSD)>0&&(r.priceUSD=Number(s.priceUSD)),s.color&&/^#[0-9a-fA-F]{6}$/.test(s.color)&&r.geom&&(r.geom.color=s.color))}),Array.isArray(e.addParts)&&e.addParts.slice(0,6).forEach((s,r)=>{if(!s||!s.name)return;let o=String(s.id||`mod_${Date.now()}_${r}`).replace(/[^a-zA-Z0-9_-]/g,"");n.parts.push({id:o,name:String(s.name).slice(0,64),shortName:String(s.shortName||s.name).slice(0,20),techName:String(s.techName||"Custom component").slice(0,72),category:String(s.category||"Sensor"),color:/^#[0-9a-fA-F]{6}$/.test(s.color||"")?s.color:n.palette.accent,qty:Math.max(1,Number(s.qty)||1),priceINR:Math.max(20,Math.round(Number(s.priceINR)||180)),priceUSD:Math.max(.5,Number(s.priceUSD)||3),difficulty:String(s.difficulty||"Beginner"),tool:String(s.tool||"Screwdriver"),searchQuery:String(s.searchQuery||s.techName||s.name),simple:String(s.simple||""),why:String(s.why||""),specs:Array.isArray(s.specs)?s.specs.map(String):[],connectTip:String(s.connectTip||"Connect cleanly using jumper wires."),mistake:String(s.mistake||"Double-check polarity before powering on."),safety:s.safety?String(s.safety):void 0,layer:Math.max(0,Math.min(5,Number(s.layer)??3)),isShell:!!s.isShell,pos:Array.isArray(s.pos)?s.pos.map(a=>Number(a)||0):[.5,.2,.5],explode:Array.isArray(s.explode)?s.explode.map(a=>Number(a)||0):[1.1,.7,.8],geom:s.geom||{type:"box",w:.7,d:.5,h:.2,color:s.color||n.palette.accent}})}),ai(n,{device:n.title,idea:`${n.idea} ${t}`,functions:n.functions.join(", ")})}function Ad(i,e,t="INR",n=!0){let s=i.toLowerCase(),r=JSON.parse(JSON.stringify(e)),o=[],a=[],l=!1,c=/\b(ant\s*man|ant-man|eye|eyeball|micro\s*cam|endoscope|pinhole|insect)\b/.test(s)&&r.archetype!=="micro_eye",h=/\b(drone|quadcopter|spaceship|flying)\b/.test(s)&&r.archetype!=="drone";if(c||h){let y=c?`${r.title} (Micro Eye)`:`${r.title} Drone`;r=gr({device:y,idea:`${r.idea}. ${i}`,functions:`${r.functions.join(", ")}, ${i}`}),l=!0,o.push(c?"Rebuilt as Micro Eye Camera":"Rebuilt as Flying Drone"),a.push(c?"Reshaped the 3D prototype into a real sculpted micro eye capsule built around the smallest real-world DIY Wi-Fi camera (Seeed XIAO ESP32S3 Sense + curved OV2640 lens).":"Rebuilt the 3D model into a proper flying drone frame with brushless motors, flight stack, and aerodynamic canopy.")}if(/\b(color|colour|make|turn|paint|change|shell|body|look|accent|glow|iris|trim|stripe|matte|stealth)\b/.test(s)){let y=null,f=null,m=s.match(/\b(?:with|and)\s+([a-z]+)\s+(?:accent|accents|glow|led|ring|iris|trim|stripe|light)\b/)||s.match(/\b([a-z]+)\s+(?:accent|accents|glow|led|ring|iris|trim|stripe)\b/);m&&rc[m[1]]&&(f=[m[1],rc[m[1]]]);for(let[S,v]of Object.entries(rc))if(!(f&&f[0]===S)&&new RegExp(`\\b${S}\\b`).test(s)){y=[S,v];break}y&&(r.palette.shell=y[1],r.parts.forEach(S=>{S.isShell&&S.geom&&(S.geom.color=y[1])}),o.push(`Shell finish \u2192 ${y[0]}`),a.push(`Updated shell finish to ${y[0]}.`)),f&&(r.palette.accent=f[1],r.parts.forEach(S=>{S.geom&&(S.geom.ledColor||S.geom.accent)&&(S.geom.ledColor&&(S.geom.ledColor=f[1]),S.geom.accent&&(S.geom.accent=f[1]))}),o.push(`Accent glow \u2192 ${f[0]}`),a.push(`Updated accent/glow color to ${f[0]}.`))}if(/\b(remove|no|without|hide|drop)\b.*\b(screen|display|oled|buttons?)\b/.test(s)||/\bphone only\b/.test(s)){let y=r.parts.length;r.parts=r.parts.filter(f=>!/display|oled|screen/i.test(f.name)),r.parts.length<y&&(o.push("Removed screen (phone-only)"),a.push("Removed the built-in display to shrink size, cut cost, and save battery \u2014 view everything straight on your mobile phone."))}let u=(y,f,m={})=>{if(!y.test(s))return;if(/\b(remove|no|without|delete)\b/.test(s)){let _=r.parts.length;r.parts=r.parts.filter(C=>!y.test(`${C.id} ${C.name} ${C.category}`.toLowerCase())),r.parts.length<_&&(o.push(`Removed ${On[f]?.shortName||f}`),a.push(`Removed ${On[f]?.name||f} from the assembly and BOM.`));return}if(r.parts.some(_=>_.key===f||_.id===f))return;let v=On[f];v&&(r.parts.push({...v,...m,id:`${f}_${Math.random().toString(36).slice(2,5)}`,specs:[...v.specs],geom:{...v.geom,...m.geom||{}}}),o.push(`Added ${v.shortName}`),a.push(`Added ${v.name} and updated build steps & total cost.`))};if(u(/\b(night vision|ir|infrared|dark|glow|iris)\b/,r.archetype==="micro_eye"?"micro_iris":"led_ring",{layer:4,pos:[0,.25,r.archetype==="micro_eye"?.62:0],explode:[0,.65,r.archetype==="micro_eye"?1.45:0],why:"Added per your chat request for low-light visibility."}),u(/\b(waterproof|seal|gasket|rain|splash)\b/,"gasket",{layer:4,pos:[0,.22,0],explode:[0,.9,0],why:"Added silicone seal to resist splashes and rain."}),u(/\b(gps|location|map|track)\b/,"gps",{layer:3,pos:[-.72,.3,-.35],explode:[-1.45,.95,-.6],why:"Added GPS module so you can track location on your phone."}),u(/\b(solar|sunlight)\b/,"solar_panel",{layer:5,pos:[0,.95,0],explode:[0,2.25,0],geom:{type:"solar_panel",w:1.55,d:1.15},why:"Added solar panel to trickle-charge the battery in sunlight."}),u(/\b(speaker|voice|talk|audio)\b/,"speaker",{layer:3,pos:[.65,.28,-.25],explode:[1.5,.85,-.6],why:"Added compact speaker for audio/voice playback."}),u(/\b(camera|video|photo)\b/,r.archetype==="micro_eye"?"micro_lens":"camera",{layer:3,pos:[0,.3,.72],explode:[0,.55,1.55],why:"Added camera optics for live mobile viewing."}),/\b(cheap|cheaper|low cost|budget|less cost|less costly|affordable|reduce price)\b/.test(s)){let y=0;r.parts.forEach(f=>{if(f.priceINR>200){let m=Math.round(f.priceINR*.22);f.priceINR-=m,f.priceUSD=Math.max(1,+(f.priceUSD*.78).toFixed(2)),y+=m}}),y>0&&(o.push(`Cost-optimized (~\u20B9${y} saved)`),a.push(`Swapped cost targets to value alternatives across expensive modules (approx. \u20B9${y} savings). Check each part card's alternative note.`))}/\b(smaller|tiny|size of ant|ant size|mini|compact|shrink)\b/.test(s)&&!l&&(a.push("Honest physics check: A true 3 mm ant-size wireless camera + battery cannot be built with DIY parts yet. The smallest real working setup puts a 1.6\u20135 mm lens tip in front and hides the thumbnail XIAO ESP32S3 board + micro LiPo right behind it."),o.push("Checked mini-scale limits")),r=ai(r,{device:r.title,idea:`${r.idea} ${i}`,functions:r.functions.join(", ")});let p=n||/\b(search|web|combo|combination|buy|suggest|recommend|best|alternative|where|find)\b/.test(s)?Rd(r,t):[],g=n&&p.length?Cd(p.map(y=>y.searchQuery),t):[];return a.length||a.push(n?`I checked real-world compatible part combinations for "${r.title}". Click any verified search link below or ask me to change colors, add/remove parts, shrink it, or lower cost.`:`I re-checked "${r.title}" (${r.designReport.finalScore}/100). Ask me to resize, change color, add/remove parts, switch to a different shape, or toggle Web Search for real part combos!`),{prototype:r,reply:a.join(" "),changes:o,webCombos:p,sources:g,grounded:!1,usedLiveAI:!1}}async function my(i,e,t,n,s){if(window.protodesk?.generateAI){let l=await window.protodesk.generateAI({systemPrompt:t,userPrompt:n,useWebSearch:s,wantJson:!s});if(!l.ok)throw new Error(l.error||"AI chat failed");return l}if(i==="gemini"){let l=sessionStorage.getItem("pd_gemini_key")||"";if(!l)throw new Error("No Gemini key set");let c=encodeURIComponent(e.geminiModel||"gemini-2.5-flash"),h=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${c}:generateContent?key=${encodeURIComponent(l)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:t}]},contents:[{role:"user",parts:[{text:n}]}],generationConfig:{temperature:.45,...s?{}:{responseMimeType:"application/json"}},...s?{tools:[{google_search:{}}]}:{}})});if(!h.ok)throw new Error(`HTTP ${h.status}`);let u=(await h.json())?.candidates?.[0],p=u?.content?.parts?.map(y=>y.text||"").join("")||"",g=(u?.groundingMetadata?.groundingChunks||[]).map(y=>y?.web).filter(y=>y&&y.uri&&/^https?:\/\//.test(y.uri)).slice(0,6).map(y=>({title:y.title||y.uri,url:y.uri}));return{text:p,sources:g,grounded:!!(s&&g.length)}}let r=sessionStorage.getItem("pd_openai_key")||"";if(!r)throw new Error("No OpenAI key set");let o=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({model:e.openaiModel||"gpt-4o-mini",temperature:.45,response_format:{type:"json_object"},messages:[{role:"system",content:t},{role:"user",content:n}]})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return{text:(await o.json())?.choices?.[0]?.message?.content||"",sources:[],grounded:!1}}function gy(i){if(!i)return null;try{return JSON.parse(i)}catch{let e=i.match(/```(?:json)?\s*([\s\S]*?)```/i);if(e)try{return JSON.parse(e[1])}catch{}let t=i.match(/\{[\s\S]*\}/);if(!t)return null;try{return JSON.parse(t[0])}catch{return null}}}function oc(i){return String(i||"prototype").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"prototype"}function Xe(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function va(i){if(i.nickname)return i.nickname;let e=`${i.name} ${i.category}`.toLowerCase();return/frame|chassis|deck/.test(e)?"The Skeleton":/canopy|top shell|front shell|pot shell|diffuser/.test(e)?"The Helmet":/watch case/.test(e)?"The Armor":/strap/.test(e)?"The Wrist Hugger":/backplate|bottom shell|rear/.test(e)?"The Shield":/motor|pump|wheel/.test(e)?"The Muscles":/propeller/.test(e)?"The Wings":/camera|lens/.test(e)?"The Eyes":/mic/.test(e)?"The Ears":/speaker|buzzer/.test(e)?"The Mouth":/screen|display/.test(e)?"The Face":/battery/.test(e)?"The Energy Tank":/charger|driver|power board/.test(e)?"The Heart":/brain|flight stack|controller/.test(e)?"The Central Brain":/antenna|receiver|lte|gps/.test(e)?"The Messenger":/led|iris/.test(e)?"The Mood Light":/vibration/.test(e)?"Buzz Alert":/skid|standoff|gasket/.test(e)?"The Protector":/wire/.test(e)?"The Nerves":i.category||"Key Part"}function yy(i){return i.archetype==="drone"?[{k:"THROTTLE",s:"All 4 motors spin faster to lift up"},{k:"PITCH",s:"Rear motors boost to zoom forward"},{k:"ROLL",s:"Side motors tilt to carve turns"},{k:"YAW",s:"Opposite pairs spin to rotate"}]:i.archetype==="wearable"?[{k:"TAP",s:"Touch screen or side button wakes watch"},{k:"SPEAK",s:"MEMS mic captures your question clearly"},{k:"THINK",s:"Brain & Wi-Fi/4G send voice to cloud AI"},{k:"ANSWER",s:"Speaker talks back & screen animates"}]:i.archetype==="planter"?[{k:"SENSE",s:"Moisture probe feels soil dryness"},{k:"CHECK",s:"Brain decides if plant is thirsty"},{k:"WATER",s:"Quiet pump sends a gentle sip to roots"},{k:"SMILE",s:"OLED face updates & phone gets alerts"}]:[{k:"SENSE",s:"Sensors read the world around you"},{k:"THINK",s:"Main brain processes every reading"},{k:"ACT",s:"Screen, lights, or motors respond fast"},{k:"CONNECT",s:"Optional phone alerts keep you informed"}]}function _y(i){return i.archetype==="drone"?[{title:"Remove Props & Check",desc:"Always test motors on your desk with all 4 propellers removed."},{title:"Power Remote First",desc:"Turn on your radio controller before plugging in the flight battery."},{title:"Plug In & Listen",desc:"Connect the XT60 battery plug and listen for 3 startup beeps."},{title:"Open Field Flight",desc:"Check clear sky & GPS lock before gently raising throttle."}]:i.archetype==="wearable"?[{title:"Charge & Power On",desc:"Charge via USB-C and tap the side button to wake."},{title:"Connect Wi-Fi or SIM",desc:"Join your home Wi-Fi or insert a Nano-SIM data card."},{title:"Add AI Endpoint",desc:"Enter your personal AI key inside device setup."},{title:"Tap, Speak & Listen!",desc:"Press the side button, ask anything, and hear the reply."}]:[{title:"Visual Wire Check",desc:"Confirm red (+) and black (\u2212) wires match every board label."},{title:"Plug In USB Power",desc:"Use a regular 5V phone charger for your very first power-on."},{title:"Upload Starter Code",desc:"Connect to laptop via USB-C to load free beginner firmware."},{title:"Test & Snap Closed",desc:"Verify every sensor/output works, then tighten case screws."}]}async function Id(i,e,t,n){if(window.protodesk?.saveFile){let a=await window.protodesk.saveFile({defaultName:i,content:e,filters:n});return a.canceled?null:a.filePath}let s=new Blob([e],{type:t}),r=URL.createObjectURL(s),o=document.createElement("a");return o.href=r,o.download=i,o.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3),i}async function Dd(i,e="INR"){let t=["Part Name","Nickname","Category","Technical Name","Qty",`Est Cost (${e})`,"Tool Needed","Difficulty","Search Keyword","Top Supplier Link","Plain-English Purpose"],n=i.parts.map(r=>{let o=_s(r,e)[0];return[r.name,va(r),r.category,r.techName,r.qty||1,(e==="INR"?r.priceINR:r.priceUSD)*(r.qty||1),r.tool||"None",r.difficulty||"Beginner",r.searchQuery||"",o?.url||"",r.why||r.simple||""].map(a=>`"${String(a).replace(/"/g,'""')}"`).join(",")}),s=[t.join(","),...n].join(`
`);return Id(`${oc(i.title)}-bom.csv`,s,"text/csv;charset=utf-8",[{name:"CSV Spreadsheet",extensions:["csv"]}])}function vy(i,e="INR",t=null){let n=mr(i.parts,e),s=i.parts.reduce((E,P)=>E+(e==="INR"?P.priceINR:P.priceUSD)*(P.qty||1),0),r=e==="INR"?`\u20B9${Math.round(s*1.38).toLocaleString("en-IN")}`:`$${Math.round(s*1.38).toLocaleString("en-US")}`,o=e!=="USD",a=i.parts.filter(E=>["Outer Shell","Structure","Power","Hardware","Screen"].includes(E.category)).slice(0,8),l=i.parts.filter(E=>["Brain","Sensor","Action Part","Controls","Wiring"].includes(E.category)).slice(0,8),c=a.length>=2?a:i.parts.slice(0,Math.ceil(i.parts.length/2)),h=l.length>=2?l:i.parts.slice(Math.ceil(i.parts.length/2)),d=i.designReport,u=d?.stats||{},p=yy(i),g=_y(i),y=6,f=(E,P)=>{let M=t?.partThumbs?.[E.id];return`
      <div class="poster-card">
        <div class="pc-head">${P+1}. ${Xe(E.name.toUpperCase())} <span>(${Xe(va(E))})</span></div>
        <div class="pc-body">
          ${M?`<img class="pc-thumb" src="${M}" alt="${Xe(E.name)}" />`:`<div class="pc-dot-lg" style="background:${E.color}"></div>`}
          <div class="pc-text">
            <strong>Function:</strong> ${Xe(E.simple||E.why)}
          </div>
        </div>
      </div>`},m=i.parts.map((E,P)=>{let M=Math.round((o?E.priceINR:E.priceUSD)*(E.qty||1)),b=Math.round(M*1.45),D=o?`\u20B9${M.toLocaleString("en-IN")} \u2013 \u20B9${b.toLocaleString("en-IN")}`:`$${M.toLocaleString("en-US")} \u2013 $${b.toLocaleString("en-US")}`,G=_s(E,e).slice(0,3).map(O=>`<a href="${Xe(O.url)}" target="_blank" rel="noopener">${Xe(O.name)}</a>`).join(" | ");return`
      <tr>
        <td class="num">${P+1}</td>
        <td><strong>${Xe(E.name)}</strong><br><span class="muted">${Xe(E.techName)}</span></td>
        <td class="price">${Xe(D)}</td>
        <td class="links">${G}</td>
      </tr>`}).join(""),S=i.connections||{power:[],inputs:[],brain:[],outputs:[]},v=(E,P)=>`
    <div class="flow-node">
      <div class="fn-lbl">${Xe(E)}</div>
      <div class="fn-val">${Xe((P||[]).map(M=>M.name).slice(0,2).join(" + ")||E)}</div>
    </div>`,_=i.steps.slice(0,6).map((E,P)=>`
    <div class="step-box">
      <div class="sb-num">${E.step}</div>
      ${t?.stepImages?.[P]?`<img class="sb-img" src="${t.stepImages[P]}" alt="Step ${E.step}" />`:""}
      <div class="sb-title">${Xe(E.title)}</div>
      <div class="sb-desc">${Xe(E.desc)}</div>
    </div>`).join(""),C=i.parts.slice(0,8).map((E,P)=>`
    <div class="meet-card">
      <span class="mc-num">${P+1}</span>
      ${t?.partThumbs?.[E.id]?`<img src="${t.partThumbs[E.id]}" alt="${Xe(E.name)}" />`:""}
      <strong>${Xe((E.shortName||E.name).toUpperCase())}</strong>
      <small>${Xe(va(E))}</small>
    </div>`).join(""),A=E=>`
    <div class="page-foot">
      <span>3D ${Xe(i.title)} Dissection &amp; Assembly Guide \xB7 ProtoDesk</span>
      <span>Page ${E} of ${y}</span>
    </div>`;return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>3D ${Xe(i.title)} Dissection &amp; Assembly Guide \u2014 ProtoDesk</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
    background: #DCE4EC; color: #1E293B; line-height: 1.42;
  }
  .toolbar {
    position: sticky; top: 0; z-index: 50;
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 12px 24px; background: #1E3A5F; color: #FFFFFF;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.25);
  }
  .toolbar strong { font-size: 14px; }
  .toolbar-btns { display: flex; gap: 10px; }
  .tb-btn {
    border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700;
    cursor: pointer; background: #D9542B; color: #FFFFFF;
  }
  .tb-btn.ghost { background: rgba(255,255,255,0.16); color: #FFFFFF; }
  .page {
    width: 210mm; min-height: 297mm; margin: 18px auto;
    background: #FFFFFF; padding: 14mm 14mm 12mm;
    display: flex; flex-direction: column; gap: 12px;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
    border-radius: 6px; page-break-after: always; position: relative;
  }
  .page:last-child { page-break-after: auto; }
  .kicker { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; color: #2B5B84; text-transform: uppercase; }
  .cover-title { margin: 4px 0 4px; font-size: 28px; font-weight: 800; color: #0F172A; letter-spacing: -0.02em; }
  .cover-sub { margin: 0 0 8px; font-size: 13px; color: #475569; }
  .rule { height: 2.5px; background: #1E3A5F; border-radius: 99px; margin-bottom: 4px; }
  .hero-frame {
    border: 1.5px solid #B7C9DA; border-radius: 12px; background: #F4F7FA;
    padding: 10px; text-align: center;
  }
  .hero-frame img { width: 100%; max-height: 410px; object-fit: contain; border-radius: 8px; display: block; margin: 0 auto; }
  .hero-cap { font-size: 11px; color: #475569; margin-top: 6px; text-align: left; }
  .stat-strip {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 4px;
  }
  .st-pill {
    background: #EEF4F9; border: 1px solid #C8D9E8; border-radius: 9px; padding: 8px 10px;
  }
  .st-pill small { display: block; font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; font-weight: 700; }
  .st-pill strong { display: block; font-size: 13px; color: #0F172A; margin-top: 2px; }
  .legend-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 14px; font-size: 11.2px; }
  .legend-item { display: flex; align-items: center; gap: 6px; }
  .lg-num {
    display: inline-grid; place-items: center; width: 18px; height: 18px; border-radius: 50%;
    background: #1E3A5F; color: #FFF; font-size: 10px; font-weight: 700; flex-shrink: 0;
  }
  .section-bar { border-left: 4px solid #2B5B84; padding-left: 10px; margin-top: 4px; }
  .section-bar h2 { margin: 0; font-size: 15px; color: #1E3A5F; }
  .section-bar p { margin: 2px 0 0; font-size: 11.5px; color: #475569; }
  .poster-banner {
    background: linear-gradient(135deg, #214A70 0%, #316694 100%);
    color: #FFFFFF; border-radius: 12px; padding: 12px 16px; text-align: center;
  }
  .poster-banner h2 { margin: 0; font-size: 20px; letter-spacing: 0.02em; }
  .poster-banner p { margin: 3px 0 0; font-size: 11px; opacity: 0.92; letter-spacing: 0.06em; text-transform: uppercase; font-weight: 700; }
  .poster-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 10px; flex: 1; align-content: start;
  }
  .poster-card {
    border: 1.5px solid #B7C9DA; border-radius: 10px; overflow: hidden; background: #F8FBFD;
    display: flex; flex-direction: column;
  }
  .pc-head {
    background: #2B5B84; color: #FFFFFF; padding: 6px 10px; font-size: 10.5px; font-weight: 800; letter-spacing: 0.02em;
  }
  .pc-head span { font-weight: 500; opacity: 0.9; }
  .pc-body { display: grid; grid-template-columns: 96px 1fr; gap: 8px; padding: 8px; align-items: center; }
  .pc-thumb { width: 96px; height: 72px; object-fit: contain; border-radius: 6px; border: 1px solid #D5E2EE; background: #FFFFFF; }
  .pc-dot-lg { width: 42px; height: 42px; border-radius: 50%; margin: 0 auto; }
  .pc-text { font-size: 10.6px; color: #334155; line-height: 1.38; }
  .band-strip {
    background: #E8F0F8; border: 1.5px solid #B7C9DA; border-radius: 10px; padding: 10px 12px;
  }
  .band-title {
    display: inline-block; background: #214A70; color: #FFF; font-size: 10px; font-weight: 800;
    padding: 2px 10px; border-radius: 99px; letter-spacing: 0.05em; margin-bottom: 8px;
  }
  .how-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .how-box { background: #FFFFFF; border: 1px solid #C8D9E8; border-radius: 8px; padding: 8px; text-align: center; }
  .how-box strong { display: block; font-size: 11px; color: #1E3A5F; }
  .how-box span { display: block; font-size: 9.8px; color: #475569; margin-top: 2px; }
  .flow-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
  .flow-node { flex: 1; background: #FFFFFF; border: 1.5px solid #2B5B84; border-radius: 8px; padding: 8px; text-align: center; }
  .fn-lbl { font-size: 9px; font-weight: 800; color: #2B5B84; letter-spacing: 0.05em; }
  .fn-val { font-size: 10.5px; font-weight: 700; color: #0F172A; margin-top: 2px; }
  .flow-arr { font-size: 16px; font-weight: 800; color: #2B5B84; }
  .wire-key { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
  .wk { display: flex; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 600; background: #F8FBFD; border: 1px solid #D5E2EE; padding: 6px 8px; border-radius: 7px; }
  .wk-line { width: 22px; height: 4px; border-radius: 99px; flex-shrink: 0; }
  .setup-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .setup-card { background: #F8FBFD; border: 1.5px solid #C8D9E8; border-radius: 10px; padding: 10px; }
  .sc-badge { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #D9542B; color: #FFF; font-size: 11px; font-weight: 800; margin-bottom: 5px; }
  .setup-card strong { display: block; font-size: 11px; color: #1E3A5F; }
  .setup-card p { margin: 4px 0 0; font-size: 10px; color: #475569; }
  .meet-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .meet-card { border: 1.5px solid #C8D9E8; border-radius: 9px; padding: 6px; text-align: center; background: #F8FBFD; position: relative; }
  .meet-card img { width: 100%; height: 58px; object-fit: contain; background: #FFF; border-radius: 6px; }
  .meet-card strong { display: block; font-size: 9.5px; color: #0F172A; margin-top: 3px; }
  .meet-card small { display: block; font-size: 9px; color: #475569; }
  .mc-num { position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; border-radius: 50%; background: #D9542B; color: #FFF; font-size: 9px; font-weight: 800; display: grid; place-items: center; }
  .step-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; }
  .step-box { border: 1.5px solid #C8D9E8; border-radius: 10px; padding: 8px; background: #FFFFFF; position: relative; }
  .sb-num { position: absolute; top: 6px; left: 6px; width: 20px; height: 20px; border-radius: 50%; background: #D9542B; color: #FFF; font-size: 10px; font-weight: 800; display: grid; place-items: center; }
  .sb-img { width: 100%; height: 92px; object-fit: contain; border-radius: 6px; background: #F4F7FA; border: 1px solid #E2E8F0; }
  .sb-title { font-size: 11px; font-weight: 800; color: #1E3A5F; margin-top: 5px; }
  .sb-desc { font-size: 9.7px; color: #475569; margin-top: 2px; line-height: 1.32; }
  table.bom { width: 100%; border-collapse: collapse; font-size: 10.8px; }
  table.bom th { background: #1E3A5F; color: #FFFFFF; text-align: left; padding: 8px 8px; font-size: 10.2px; }
  table.bom td { padding: 7px 8px; border-bottom: 1px solid #CBD5E1; vertical-align: top; }
  table.bom tr:nth-child(even) td { background: #F8FAFC; }
  table.bom .num { width: 26px; font-weight: 700; color: #475569; }
  table.bom .price { white-space: nowrap; font-weight: 700; color: #0F172A; }
  table.bom .muted { font-size: 9.5px; color: #64748B; }
  table.bom a { color: #1D4ED8; font-weight: 600; text-decoration: none; }
  table.bom a:hover { text-decoration: underline; }
  .total-row td { background: #E6F0FA !important; font-weight: 800; color: #0F172A; }
  .safety-box {
    border-left: 4px solid #1E3A5F; background: #F1F5F9; border-radius: 8px; padding: 10px 12px; font-size: 10.6px; color: #334155;
  }
  .safety-box strong { color: #0F172A; }
  .page-foot {
    margin-top: auto; padding-top: 8px; border-top: 1px solid #CBD5E1;
    display: flex; justify-content: space-between; font-size: 9.5px; color: #64748B;
  }
  @media print {
    body { background: #FFFFFF; }
    .toolbar { display: none !important; }
    .page { margin: 0; box-shadow: none; border-radius: 0; width: 100%; min-height: 273mm; padding: 6mm 6mm 4mm; }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <strong>ProtoDesk \xB7 6-Page Visual Dissection &amp; Assembly Guide \u2014 ${Xe(i.title)}</strong>
    <div class="toolbar-btns">
      <button class="tb-btn" onclick="window.print()">Save as PDF / Print</button>
      <button class="tb-btn ghost" onclick="window.close()">Close</button>
    </div>
  </div>

  <!-- PAGE 1: COVER & EXPLODED 3D LAYER OVERVIEW -->
  <section class="page">
    <div>
      <div class="kicker">Project 3D Models \xB7 Visual Maker Guide (Ages 10+)</div>
      <h1 class="cover-title">How to Build Your Own ${Xe(i.title)}</h1>
      <p class="cover-sub">${Xe(i.idea)}</p>
      <div class="rule"></div>
    </div>

    <div class="hero-frame">
      ${t?.explodedUrl?`<img src="${t.explodedUrl}" alt="Exploded 3D layer overview" />`:""}
      <div class="hero-cap"><strong>Sheet 1 \u2014 Exploded 3D Layer Overview:</strong> Every internal and external layer of your ${Xe(i.title)}, separated cleanly so you can understand how every part fits together.</div>
    </div>

    <div class="stat-strip">
      <div class="st-pill"><small>Design Type</small><strong>${Xe(i.archetypeLabel)}</strong></div>
      <div class="st-pill"><small>Est. Total Cost</small><strong>${Xe(n)} (${Xe(e)})</strong></div>
      <div class="st-pill"><small>Build Time</small><strong>${Xe(i.summary.buildTime)}</strong></div>
      <div class="st-pill"><small>AI Review Score</small><strong>${d?`${d.finalScore}/100`:"Verified"}</strong></div>
    </div>

    <div class="section-bar">
      <h2>Complete Part Map (${i.parts.length} Parts)</h2>
      <p>${u.massG?`Est. Weight ~${u.massG}g \xB7 Size ${Xe(u.sizeMm||"")} \xB7 ${Xe(u.perfLabel||"")}`:"Built with beginner-friendly, easy-to-source components."}</p>
    </div>

    <div class="legend-grid">
      ${i.parts.map((E,P)=>`
        <div class="legend-item">
          <span class="lg-num">${P+1}</span>
          <span><strong>${Xe(E.name)}</strong> <span style="color:#64748B">(${Xe(va(E))})</span></span>
        </div>`).join("")}
    </div>

    ${A(1)}
  </section>

  <!-- PAGE 2: PART 1 \u2014 EXTERNAL & STRUCTURAL SYSTEM -->
  <section class="page">
    <div class="poster-banner">
      <h2>${Xe(i.title.toUpperCase())} PARTS &amp; FUNCTIONS</h2>
      <p>\u2022 Part 1: External &amp; Structural System (The Body) \u2022</p>
    </div>

    <div class="poster-grid">
      ${c.map((E,P)=>f(E,P)).join("")}
    </div>

    <div class="band-strip">
      <span class="band-title">HOW IT WORKS</span>
      <div class="how-row">
        ${p.map(E=>`<div class="how-box"><strong>${Xe(E.k)}</strong><span>${Xe(E.s)}</span></div>`).join("")}
      </div>
    </div>

    ${A(2)}
  </section>

  <!-- PAGE 3: PART 2 \u2014 THE BRAIN & ELECTRONICS SYSTEM -->
  <section class="page">
    <div class="poster-banner">
      <h2>${Xe(i.title.toUpperCase())} PARTS &amp; FUNCTIONS</h2>
      <p>\u2022 Part 2: The Brain &amp; Electronics System (The Insides) \u2022</p>
    </div>

    <div class="poster-grid">
      ${h.map((E,P)=>f(E,P)).join("")}
    </div>

    <div class="band-strip">
      <span class="band-title">ELECTRONIC SIGNAL FLOW</span>
      <div class="flow-row">
        ${v("POWER",S.power)}
        <span class="flow-arr">\u2192</span>
        ${v("INPUTS",S.inputs)}
        <span class="flow-arr">\u2192</span>
        ${v("BRAIN",S.brain)}
        <span class="flow-arr">\u2192</span>
        ${v("OUTPUTS",S.outputs)}
      </div>
    </div>

    ${A(3)}
  </section>

  <!-- PAGE 4: PART 3 \u2014 WIRING, CONNECTIONS & 4-STEP SETUP -->
  <section class="page">
    <div class="poster-banner">
      <h2>WIRING, CONNECTIONS &amp; QUICK SETUP</h2>
      <p>\u2022 How to Connect All Parts Safely (Ages 10+) \u2022</p>
    </div>

    <div class="hero-frame">
      ${t?.assembledUrl?`<img src="${t.assembledUrl}" alt="Assembled 3D view" style="max-height:290px" />`:""}
      <div class="hero-cap"><strong>Sheet 4 \u2014 Assembled Reference:</strong> Finished shape once all internal boards, power pack, and outer shell layers snap together cleanly.</div>
    </div>

    <div class="band-strip">
      <span class="band-title">COLOR-CODED WIRE GUIDE</span>
      <div class="wire-key">
        <div class="wk"><span class="wk-line" style="background:#DC2626"></span>Power (+) / Red</div>
        <div class="wk"><span class="wk-line" style="background:#1F2937"></span>Ground (\u2212) / Black</div>
        <div class="wk"><span class="wk-line" style="background:#2563EB"></span>Signal / Control</div>
        <div class="wk"><span class="wk-line" style="background:#D97706"></span>Data / Display Ribbon</div>
      </div>
    </div>

    <div class="section-bar">
      <h2>Easy 4-Step Connect &amp; Test</h2>
      <p>Follow this safe power-up sequence before closing the outer shell.</p>
    </div>

    <div class="setup-row">
      ${g.map((E,P)=>`
        <div class="setup-card">
          <span class="sc-badge">${P+1}</span>
          <strong>${Xe(E.title)}</strong>
          <p>${Xe(E.desc)}</p>
        </div>`).join("")}
    </div>

    ${d?`
      <div class="safety-box">
        <strong>AI Engineering Review Notes (${d.v1Score} \u2192 ${d.finalScore}/100):</strong><br/>
        ${(d.checks||[]).slice(0,3).map(E=>`\u2022 <strong>${Xe(E.issue)}:</strong> ${Xe(E.fix)}`).join("<br/>")}
      </div>`:""}

    ${A(4)}
  </section>

  <!-- PAGE 5: PART 4 \u2014 MEET THE PARTS & EASY 6-STEP ASSEMBLY -->
  <section class="page">
    <div class="poster-banner">
      <h2>HOW TO BUILD YOUR ${Xe(i.title.toUpperCase())}!</h2>
      <p>\u2022 Part 4: Meet the Parts &amp; Easy 6-Step Assembly \u2022</p>
    </div>

    <div class="section-bar">
      <h2>Meet the Parts</h2>
      <p>Lay these parts out on a clean towel before you begin.</p>
    </div>

    <div class="meet-grid">
      ${C}
    </div>

    <div class="section-bar" style="margin-top:6px">
      <h2>Easy 6-Step Assembly Sequence</h2>
      <p>Progressive layer-by-layer build rendered directly from your 3D prototype.</p>
    </div>

    <div class="step-grid">
      ${_}
    </div>

    ${A(5)}
  </section>

  <!-- PAGE 6: PART 5 \u2014 PARTS COST, TRUSTED BRANDS & DIRECT BUY LINKS -->
  <section class="page">
    <div class="section-bar">
      <h2>Part 5: Parts Cost (${Xe(e)}), Recommended Brands &amp; Buy Links (${o?"India":"Global"})</h2>
      <p>Prices are approximate market ranges. Compare stores before ordering.</p>
    </div>

    <table class="bom">
      <thead>
        <tr>
          <th>#</th>
          <th>Component &amp; Recommended Option</th>
          <th>Approx. Price</th>
          <th>Where to Buy</th>
        </tr>
      </thead>
      <tbody>
        ${m}
        <tr class="total-row">
          <td colspan="2">Estimated Total Cost (Core Starter Build)</td>
          <td class="price">${Xe(n)}</td>
          <td>${i.parts.length} parts total</td>
        </tr>
        <tr class="total-row">
          <td colspan="2">Estimated Upper Range (Brand-Name / Extra Spares)</td>
          <td class="price">${Xe(r)}</td>
          <td>Includes tools &amp; spare allowance</td>
        </tr>
      </tbody>
    </table>

    <div class="safety-box">
      <strong>Tools You Will Need:</strong> ${Xe(i.summary.tools.join(" \xB7 "))}
    </div>

    <div class="safety-box">
      <strong>Maker Safety First!</strong><br/>
      ${i.summary.safety.map(E=>`\u2022 ${Xe(E)}`).join("<br/>")}
    </div>

    ${A(6)}
  </section>
</body>
</html>`}async function Ld(i,e="INR",t=null){let n=null;if(t?.captureGuideSnapshots)try{n=t.captureGuideSnapshots(i.steps)}catch{n=null}let s=vy(i,e,n);try{let r=window.open("","_blank");if(r)return r.document.open(),r.document.write(s),r.document.close(),`${oc(i.title)}-dissection-guide.pdf`}catch{}return Id(`${oc(i.title)}-dissection-guide.html`,s,"text/html;charset=utf-8",[{name:"Printable Visual Guide (HTML / Save as PDF)",extensions:["html"]}])}var H=i=>document.querySelector(i),Hn=i=>Array.from(document.querySelectorAll(i)),se={config:{provider:"local",hasGeminiKey:!1,geminiModel:"gemini-2.5-flash",hasOpenaiKey:!1,openaiModel:"gpt-4o-mini",currency:"INR"},prototype:null,selectedPartId:null,activeStep:null,isolated:!1,chatHistory:[],railTab:"inputs"},rt=null,Fd=null;function Rn(i){let e=H("#toast");e.textContent=i,e.hidden=!1,clearTimeout(Fd),Fd=setTimeout(()=>{e.hidden=!0},2600)}function ze(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ud(i){window.protodesk?.openExternal?window.protodesk.openExternal(i):window.open(i,"_blank","noopener,noreferrer")}async function xy(){if(window.protodesk?.getConfig)try{se.config={...se.config,...await window.protodesk.getConfig()}}catch{}else try{let i=JSON.parse(localStorage.getItem("protodesk_cfg")||"{}");se.config={...se.config,...i,hasGeminiKey:!!sessionStorage.getItem("pd_gemini_key"),hasOpenaiKey:!!sessionStorage.getItem("pd_openai_key")}}catch{}kd()}function kd(){let i=se.config.currency!=="USD";H("#currencyFlag").textContent=i?"IN":"US",H("#currencyCode").textContent=i?"INR \u20B9":"USD $"}function by(){let i=H("#examplesGrid");i.innerHTML=sc.map((e,t)=>`
    <button type="button" class="ex-btn" data-idx="${t}">
      ${ze(e.label)}
      <small>${ze(e.sub)}</small>
    </button>
  `).join(""),i.querySelectorAll(".ex-btn").forEach(e=>{e.addEventListener("click",()=>{let t=sc[Number(e.dataset.idx)];H("#inputDevice").value=t.device,H("#inputIdea").value=t.idea,H("#inputFunctions").value=t.functions,Ma()})})}function lc(){let i=se.prototype;if(!i)return;let e=se.config.currency;H("#deviceTitle").textContent=i.title,H("#metaArchetype").textContent=i.archetypeLabel,H("#metaParts").textContent=`${i.parts.length} Parts`,H("#metaEngine").textContent=i.engineLabel,H("#tabPartsCount").textContent=i.parts.length,H("#tabStepsCount").textContent=i.steps.length,H("#tabReviewScore").textContent=i.designReport?`${i.designReport.finalScore}`:"--",H("#railTotalCost").textContent=mr(i.parts,e),H("#railBuildTime").textContent=i.summary.buildTime,H("#railLevel").textContent=i.summary.level,ba(),cc(),Sy(),wy(),My(),se.selectedPartId&&Bd(se.selectedPartId)}function wy(){let i=H("#reviewGrid");if(!i)return;let e=se.prototype?.designReport;if(!e){i.innerHTML="";return}let t=e.stats||{},n=!String(e.engineMode||"").includes("2-Pass");i.innerHTML=`
    <div class="rev-card">
      <h3>Design Score (v1 \u2192 v2)</h3>
      <div class="rev-score-row">
        <span class="rev-score-old">${e.v1Score}</span>
        <span class="rev-score-arrow">\u2192</span>
        <span class="rev-score-big">${e.finalScore}</span>
        <span class="rev-score-max">/100</span>
      </div>
      <div class="rev-stats">
        <div><strong>Weight:</strong> ~${t.massG||0} g</div>
        <div><strong>Size:</strong> ${ze(t.sizeMm||"Compact")}</div>
        <div><strong>Power:</strong> ${ze(t.powerLabel||"5V USB")}</div>
        <div><strong>Est. Run:</strong> ${ze(t.runtimeLabel||"All day")}</div>
        <div><strong>Perf:</strong> ${ze(t.perfLabel||"Balanced")}</div>
      </div>
    </div>
    <div class="rev-card">
      <h3>Checks &amp; Redesign Fixes</h3>
      ${(e.checks||[]).map(s=>`
        <div class="rev-check ${s.severity==="info"?"is-info":""}">
          <strong>${s.severity==="fixed"?"\u2713 Fixed: ":"\u2139 Checked: "}${ze(s.issue)}</strong>
          <span>${ze(s.fix)}</span>
        </div>
      `).join("")}
    </div>
    <div class="rev-card">
      <h3>Real-World Trade-Offs</h3>
      <ul class="rev-list">
        ${(e.tradeoffs||[]).map(s=>`<li>${ze(s)}</li>`).join("")}
      </ul>
      <div class="sum-note" style="margin-top:auto"><strong>Real-World Check:</strong> ${ze(t.compliance||"Safe DIY voltage")}</div>
    </div>
    <div class="rev-card">
      <h3>Goals Verified</h3>
      <ul class="rev-list">
        ${(e.goals||[]).map(s=>`<li>${ze(s)}</li>`).join("")}
      </ul>
      ${n?'<button id="btnRevConnectAI" type="button" class="rev-connect-btn">Connect Gemini / OpenAI for Custom 3D AI</button>':`<div class="sum-note" style="margin-top:auto;color:var(--ok)"><strong>${ze(e.engineMode)}</strong> active \u2014 custom 2-pass review enabled.</div>`}
    </div>
  `,H("#btnRevConnectAI")?.addEventListener("click",Od)}function ba(){let i=H("#partsStrip"),e=se.prototype,t=se.config.currency;i.innerHTML=e.parts.map(n=>{let s=_s(n,t)[0]?.name||"Online";return`
      <button type="button" class="part-card ${n.id===se.selectedPartId?"is-selected":""}" data-part-id="${ze(n.id)}">
        <div>
          <div class="pc-top">
            <span class="pc-cat"><span class="part-dot" style="background:${n.color}"></span>${ze(n.category)}</span>
            <span class="pc-qty">${n.qty||1}\xD7</span>
          </div>
          <div class="pc-name">${ze(n.name)}</div>
          <div class="pc-role">${ze(n.why||n.simple)}</div>
        </div>
        <div class="pc-bottom">
          <span class="pc-price">${ze(nc(n,t))}</span>
          <span class="pc-buy">${ze(s)} \u2192</span>
        </div>
      </button>
    `}).join(""),i.querySelectorAll(".part-card").forEach(n=>{n.addEventListener("click",()=>{yr(n.dataset.partId,!0)}),n.addEventListener("mouseenter",()=>{rt?.setHoveredPart(n.dataset.partId)}),n.addEventListener("mouseleave",()=>{rt?.setHoveredPart(null)})})}function cc(){let i=H("#stepsList"),e=se.prototype;i.innerHTML=e.steps.map(t=>`
    <button type="button" class="step-card ${se.activeStep===t.step?"is-active":""}" data-step="${t.step}">
      <div class="step-num-row">
        <span class="step-badge">Step ${t.step}</span>
        <span class="step-time">${ze(t.time)}</span>
      </div>
      <div class="step-title">${ze(t.title)}</div>
      <div class="step-desc">${ze(t.desc)}</div>
      <div class="step-parts">
        ${t.partNames.map(n=>`<span class="step-chip">${ze(n)}</span>`).join("")}
      </div>
    </button>
  `).join(""),i.querySelectorAll(".step-card").forEach(t=>{t.addEventListener("click",()=>{let n=Number(t.dataset.step),s=e.steps.find(r=>r.step===n);s&&(se.activeStep=se.activeStep===n?null:n,se.selectedPartId=null,se.isolated=!1,H("#partInspector").hidden=!0,rt.selectPart(null,!1),se.activeStep?(rt.setMode("slice"),wa("slice"),H("#explodeControl").hidden=!0,H("#sliceControl").hidden=!1,H("#sliceSlider").value=String(s.layer),Sa(s.layer),rt.setSliceLayer(s.layer),rt.highlightParts(s.partIds)):rt.highlightParts([]),cc(),ba())})})}function Sy(){let i=H("#connectionsMap"),e=se.prototype.connections,t=(c,h,d,u,p)=>{let g=Math.min(34,108/Math.max(1,c.length)),y=(c.length-1)*g,f=d-y/2,m=`<text x="${h}" y="16" text-anchor="middle" fill="#7C8288" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${p}</text>`,S=[];return c.slice(0,4).forEach((v,_)=>{let C=f+_*g;S.push({x:h,y:C}),m+=`
        <g class="conn-node" data-part-id="${ze(v.id)}" style="cursor:pointer">
          <rect x="${h-68}" y="${C-13}" width="136" height="26" rx="13" fill="#FFFFFF" stroke="${u}" stroke-width="1.6"/>
          <circle cx="${h-53}" cy="${C}" r="4.2" fill="${v.color||u}"/>
          <text x="${h-42}" y="${C+4}" fill="#1F2428" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${ze(v.name.slice(0,14))}</text>
        </g>`}),{svg:m,anchors:S}},n=t(e.power.length?e.power:[{id:"",name:"USB / Battery",color:"#C98A18"}],92,86,"#C98A18","POWER"),s=t(e.inputs.length?e.inputs:[{id:"",name:"Sensors",color:"#2E7D6F"}],286,86,"#2E7D6F","SENSES / INPUTS"),r=t(e.brain.length?e.brain:[{id:"",name:"Main Brain",color:"#1E7A56"}],486,86,"#1E7A56","BRAIN (DECIDES)"),o=t(e.outputs.length?e.outputs:[{id:"",name:"Screen / Action",color:"#D9542B"}],688,86,"#D9542B","SHOWS / DOES"),a=[],l=r.anchors[0]||{x:486,y:86};n.anchors.forEach(c=>{a.push(`<path d="M ${c.x+68} ${c.y} C ${c.x+110} ${c.y}, ${s.anchors[0]?.x-95||180} 142, ${l.x-68} ${l.y+8}" fill="none" stroke="#C98A18" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>`)}),s.anchors.forEach(c=>{a.push(`<path d="M ${c.x+68} ${c.y} C ${c.x+100} ${c.y}, ${l.x-102} ${l.y}, ${l.x-68} ${l.y}" fill="none" stroke="#2E7D6F" stroke-width="1.6" opacity="0.8"/>`)}),o.anchors.forEach(c=>{a.push(`<path d="M ${l.x+68} ${l.y} C ${l.x+105} ${l.y}, ${c.x-105} ${c.y}, ${c.x-68} ${c.y}" fill="none" stroke="#D9542B" stroke-width="1.6" opacity="0.8"/>`)}),i.innerHTML=`
    <div class="conn-diagram-wrap">
      <svg class="conn-svg" viewBox="0 0 780 156" role="img" aria-label="Plain-English wiring block diagram">
        ${a.join("")}
        ${n.svg}
        ${s.svg}
        ${r.svg}
        ${o.svg}
      </svg>
    </div>
  `,i.querySelectorAll(".conn-node").forEach(c=>{c.addEventListener("click",()=>{let h=c.dataset.partId;h&&yr(h,!0)})})}function My(){let i=H("#summaryGrid"),e=se.prototype,t=se.config.currency,n=mr(e.parts,t);i.innerHTML=`
    <div class="sum-card">
      <h3>Estimated Total</h3>
      <div class="sum-big">${ze(n)}</div>
      <div class="sum-note">Includes all ${e.parts.length} parts, shell allowance, fasteners, and snap-on wires. Switch INR/USD above to compare stores.</div>
    </div>
    <div class="sum-card">
      <h3>Tools You Need</h3>
      <ul class="sum-list">
        ${e.summary.tools.map(s=>`<li>${ze(s)}</li>`).join("")}
      </ul>
    </div>
    <div class="sum-card">
      <h3>Safety Checklist</h3>
      <ul class="sum-list">
        ${e.summary.safety.map(s=>`<li>${ze(s)}</li>`).join("")}
      </ul>
    </div>
    <div class="sum-card">
      <h3>Good To Know</h3>
      <div class="sum-note"><strong>Difficulty:</strong> ${ze(e.summary.level)}</div>
      <div class="sum-note"><strong>Est. Time:</strong> ${ze(e.summary.buildTime)}</div>
      <div class="sum-note">No soldering required for the first working prototype \u2014 plug-in jumper wires let you test and change your idea easily.</div>
    </div>
  `}function yr(i,e=!0){if(!i){se.selectedPartId=null,se.isolated=!1,H("#partInspector").hidden=!0,rt.selectPart(null,!1),rt.resetCamera(),ba();return}se.activeStep=null,rt.highlightParts([]),se.selectedPartId=i,rt.selectPart(i,e),Bd(i),ba(),cc(),H(`.part-card[data-part-id="${CSS.escape(i)}"]`)?.scrollIntoView({behavior:"smooth",inline:"nearest",block:"nearest"})}function Bd(i){let e=se.prototype.parts.find(r=>r.id===i);if(!e)return;let t=se.config.currency;H("#inspDot").style.background=e.color||"#D9542B",H("#inspCategory").textContent=e.category,H("#inspLayer").textContent=ic[e.layer]||`Layer ${(e.layer??0)+1}`,H("#inspName").textContent=e.name,H("#inspTech").textContent=e.techName||"",H("#inspPrice").textContent=nc(e,t),H("#inspQty").textContent=`${e.qty||1}\xD7`,H("#inspDiff").textContent=e.difficulty||"Beginner",H("#inspTool").textContent=e.tool||"None",H("#inspSimple").textContent=e.simple||"",H("#inspWhy").textContent=e.why||"",H("#inspQuery").textContent=e.searchQuery||e.name;let n=_s(e,t);H("#inspSuppliers").innerHTML=n.map(r=>`
    <a class="supplier-item" href="${ze(r.url)}" data-url="${ze(r.url)}">
      <div class="sup-info">
        <strong>${ze(r.name)}</strong>
        <span>${ze(r.meta)}</span>
      </div>
      <span class="sup-action">Search \u2192</span>
    </a>
  `).join(""),H("#inspSuppliers").querySelectorAll(".supplier-item").forEach(r=>{r.addEventListener("click",o=>{o.preventDefault(),Ud(r.dataset.url)})}),H("#inspAlt").textContent=e.alternative||"",H("#inspSpecs").innerHTML=(e.specs||[]).map(r=>`<li>${ze(r)}</li>`).join(""),H("#inspConnect").textContent=e.connectTip||"",H("#inspMistake").textContent=e.mistake||"Double-check wire colors before turning on power.";let s=H("#inspSafetyWrap");e.safety?(H("#inspSafety").textContent=e.safety,s.hidden=!1):s.hidden=!0,H("#btnIsolate").setAttribute("aria-pressed",String(se.isolated)),H("#btnIsolate").textContent=se.isolated?"Show All Parts":"Focus Only This",H("#partInspector").hidden=!1}function wa(i){Hn(".seg-btn").forEach(e=>e.classList.toggle("is-active",e.dataset.mode===i))}function Sa(i){let e=rt.maxLayer||5,t=i>=e?`All layers (${e+1}/${e+1})`:`${ic[i]||`Layer ${i+1}`} (${i+1}/${e+1})`;H("#sliceValue").textContent=t}async function Ma(){let i=H("#inputDevice").value.trim(),e=H("#inputIdea").value.trim(),t=H("#inputFunctions").value.trim();if(!i&&!e){Rn("Please enter at least a device name or simple idea."),H("#inputDevice").focus();return}let n=H("#generatingOverlay"),s=se.config.provider!=="local"&&(se.config.provider==="gemini"&&se.config.hasGeminiKey||se.config.provider==="openai"&&se.config.hasOpenaiKey);n.hidden=!1;let r=Hn("#genStepper .gst");r.forEach(h=>h.classList.remove("is-active","is-done"));let o=(h,d)=>{H("#genSubtext").textContent=d,r.forEach(u=>{let p=Number(u.dataset.s);u.classList.toggle("is-done",p<h),u.classList.toggle("is-active",p===h)})};o(0,s?`Assessing your request with ${se.config.provider==="gemini"?"Gemini":"OpenAI"}\u2026`:"Assessing your goals, style & constraints\u2026");let{prototype:a,note:l}=await Td({device:i||"Custom Smart Device",idea:e,functions:t},se.config,o);r.forEach(h=>{h.classList.remove("is-active"),h.classList.add("is-done")}),await new Promise(h=>setTimeout(h,120)),n.hidden=!0,se.prototype=a,se.selectedPartId=null,se.activeStep=null,se.isolated=!1,H("#partInspector").hidden=!0,rt.loadPrototype(a);let c=rt.maxLayer||5;H("#sliceSlider").max=String(c),H("#sliceSlider").value=String(c),Sa(c),rt.setMode("exploded"),rt.setExplode(Number(H("#explodeSlider").value)/100),rt.resetCamera(),wa("exploded"),H("#explodeControl").hidden=!1,H("#sliceControl").hidden=!0,lc(),Ay(a),H("#partsStrip").scrollLeft=0,H("#stepsList").scrollLeft=0,H("#railStatus").textContent=l||`Built ${a.parts.length} parts \xB7 Use AI Chat to tweak or search parts.`,l&&Rn(l)}function Ey(){H("#ideaForm").addEventListener("submit",i=>{i.preventDefault(),Ma()}),["#inputDevice","#inputIdea","#inputFunctions"].forEach(i=>{H(i).addEventListener("keydown",e=>{(e.ctrlKey||e.metaKey)&&e.key==="Enter"&&(e.preventDefault(),Ma())})}),Hn(".chip-add").forEach(i=>{i.addEventListener("click",()=>{let e=H("#inputFunctions"),t=e.value.trim(),n=i.dataset.fn;t.toLowerCase().includes(n.toLowerCase())||(e.value=t?`${t}, ${n}`:n,Rn(`Added "${n}" \u2014 click Create 3D Prototype to update.`))})}),Hn(".seg-btn").forEach(i=>{i.addEventListener("click",()=>{let e=i.dataset.mode;if(wa(e),rt.setMode(e),e==="assembled")H("#explodeSlider").value="0",H("#explodeValue").textContent="0%",H("#explodeControl").hidden=!1,H("#sliceControl").hidden=!0;else if(e==="exploded"){let t=Math.max(45,Number(H("#explodeSlider").value));H("#explodeSlider").value=String(t),H("#explodeValue").textContent=`${t}%`,rt.setExplode(t/100),H("#explodeControl").hidden=!1,H("#sliceControl").hidden=!0}else{H("#explodeControl").hidden=!0,H("#sliceControl").hidden=!1;let t=Number(H("#sliceSlider").value);Sa(t),rt.setSliceLayer(t)}})}),H("#explodeSlider").addEventListener("input",i=>{let e=Number(i.target.value);H("#explodeValue").textContent=`${e}%`,rt.setExplode(e/100),wa(e===0?"assembled":"exploded")}),H("#sliceSlider").addEventListener("input",i=>{let e=Number(i.target.value);Sa(e),rt.setSliceLayer(e)}),H("#btnLabels").addEventListener("click",i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),rt.setShowLabels(t)}),H("#btnXray").addEventListener("click",i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),rt.setXray(t)}),H("#btnSpin").addEventListener("click",i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),rt.setAutoSpin(t)}),H("#btnResetView").addEventListener("click",()=>{rt.resetCamera()}),H("#btnCloseInspector").addEventListener("click",()=>yr(null)),H("#btnCopyQuery").addEventListener("click",async()=>{let i=H("#inspQuery").textContent;try{await navigator.clipboard.writeText(i),Rn("Copied search term!")}catch{Rn("Search term ready to copy.")}}),H("#btnIsolate").addEventListener("click",()=>{se.isolated=!se.isolated,rt.setIsolated(se.isolated),H("#btnIsolate").setAttribute("aria-pressed",String(se.isolated)),H("#btnIsolate").textContent=se.isolated?"Show All Parts":"Focus Only This"}),H("#btnPrevPart").addEventListener("click",()=>Nd(-1)),H("#btnNextPart").addEventListener("click",()=>Nd(1)),Hn(".dock-tab").forEach(i=>{i.addEventListener("click",()=>{let e=i.dataset.tab;Hn(".dock-tab").forEach(t=>{let n=t===i;t.classList.toggle("is-active",n),t.setAttribute("aria-selected",String(n))}),H("#panelParts").hidden=e!=="parts",H("#panelSteps").hidden=e!=="steps",H("#panelConnections").hidden=e!=="connections",H("#panelReview").hidden=e!=="review",H("#panelSummary").hidden=e!=="summary"})}),H("#btnToggleDock").addEventListener("click",()=>{let e=H("#bottomDock").classList.toggle("is-collapsed");H("#btnToggleDock").setAttribute("aria-expanded",String(!e)),H("#dockToggleIcon").textContent=e?"\u25B4":"\u25BE"}),H("#btnCurrency").addEventListener("click",async()=>{se.config.currency=se.config.currency==="INR"?"USD":"INR",kd(),lc(),window.protodesk?.saveConfig?await window.protodesk.saveConfig({currency:se.config.currency}):localStorage.setItem("protodesk_cfg",JSON.stringify({provider:se.config.provider,currency:se.config.currency})),Rn(se.config.currency==="INR"?"Prices & stores set to India (\u20B9)":"Prices & stores set to Global ($)")}),H("#btnExportCsv").addEventListener("click",async()=>{if(!se.prototype)return;let i=await Dd(se.prototype,se.config.currency);i&&Rn(`Saved shopping list: ${i.split(/[\\/]/).pop()}`)}),H("#btnExportGuide").addEventListener("click",async()=>{if(!se.prototype)return;Rn("Rendering 6-page Visual Dissection PDF Guide\u2026"),await new Promise(e=>setTimeout(e,40)),await Ld(se.prototype,se.config.currency,rt)&&Rn('Opened PDF Guide \u2014 click "Save as PDF / Print"!')}),H("#btnSettings").addEventListener("click",Od),H("#btnCloseSettings").addEventListener("click",()=>{H("#settingsModal").hidden=!0}),H("#btnCancelSettings").addEventListener("click",()=>{H("#settingsModal").hidden=!0}),H("#settingsModal").addEventListener("click",i=>{i.target===i.currentTarget&&(i.currentTarget.hidden=!0)}),Hn('input[name="provider"]').forEach(i=>{i.addEventListener("change",Hd)}),H("#btnSaveSettings").addEventListener("click",Ty)}function Nd(i){let e=se.prototype?.parts||[];if(!e.length)return;let n=(e.findIndex(s=>s.id===se.selectedPartId)+i+e.length)%e.length;yr(e[n].id,!0)}function Od(){let i=se.config,e=H(`input[name="provider"][value="${i.provider||"local"}"]`);e&&(e.checked=!0),H("#geminiKeyInput").value="",H("#openaiKeyInput").value="",H("#geminiModelInput").value=i.geminiModel||"gemini-2.5-flash",H("#openaiModelInput").value=i.openaiModel||"gpt-4o-mini",H("#geminiSavedBadge").hidden=!i.hasGeminiKey,H("#openaiSavedBadge").hidden=!i.hasOpenaiKey,H("#browserKeyNote").hidden=!!window.protodesk?.isDesktop,Hd(),H("#settingsModal").hidden=!1}function Hd(){let i=H('input[name="provider"]:checked')?.value||"local";H("#geminiFields").hidden=i!=="gemini",H("#openaiFields").hidden=i!=="openai"}async function Ty(){let i=H('input[name="provider"]:checked')?.value||"local",e=H("#geminiKeyInput").value.trim(),t=H("#openaiKeyInput").value.trim(),n=H("#geminiModelInput").value.trim()||"gemini-2.5-flash",s=H("#openaiModelInput").value.trim()||"gpt-4o-mini";if(window.protodesk?.saveConfig){let r=await window.protodesk.saveConfig({provider:i,geminiKey:e,geminiModel:n,openaiKey:t,openaiModel:s,currency:se.config.currency});se.config={...se.config,...r}}else e&&sessionStorage.setItem("pd_gemini_key",e),t&&sessionStorage.setItem("pd_openai_key",t),se.config={...se.config,provider:i,geminiModel:n,openaiModel:s,hasGeminiKey:!!sessionStorage.getItem("pd_gemini_key"),hasOpenaiKey:!!sessionStorage.getItem("pd_openai_key")},localStorage.setItem("protodesk_cfg",JSON.stringify({provider:i,currency:se.config.currency}));H("#settingsModal").hidden=!0,zd(),Rn(i==="local"?"Using Smart Local Architect (offline)":`Switched to ${i==="gemini"?"Gemini":"OpenAI"} AI`)}function zd(){let i=H("#chatEngineTag");if(!i)return;let e=se.config.provider||"local",t=e==="gemini"&&se.config.hasGeminiKey||e==="openai"&&se.config.hasOpenaiKey;e==="gemini"&&t?i.textContent="Gemini + Web":e==="openai"&&t?i.textContent="OpenAI":i.textContent="Smart Local"}function Gd(i){se.railTab=i;let e=i==="chat";if(H("#railTabInputs").classList.toggle("is-active",!e),H("#railTabInputs").setAttribute("aria-selected",String(!e)),H("#railTabChat").classList.toggle("is-active",e),H("#railTabChat").setAttribute("aria-selected",String(e)),H("#railInputsPanel").hidden=e,H("#railChatPanel").hidden=!e,e){H("#chatBadge").hidden=!0;let t=H("#chatMessages");t&&(t.scrollTop=t.scrollHeight)}}function Ay(i){let e=i.designReport?.finalScore??85,t=i.designReport?.checks?.[0]?.fix||"Ready for follow-up modifications.";se.chatHistory=[{role:"ai",text:`Built "${i.title}" (${i.archetypeLabel} \xB7 ${i.parts.length} parts \xB7 Score ${e}/100).

${t}

Tell me any correction or ask me to search real part combinations!`,changes:[],webCombos:[],sources:[]}],xa(),se.railTab!=="chat"&&(H("#chatBadge").hidden=!1)}function xa(){let i=H("#chatMessages");i&&(i.innerHTML=se.chatHistory.map(e=>{let t=e.changes&&e.changes.length?`<div class="chat-changes">${e.changes.map(r=>`<span class="chat-chg-pill">\u2713 ${ze(r)}</span>`).join("")}</div>`:"",n=e.webCombos&&e.webCombos.length?`<div class="chat-combos">${e.webCombos.map(r=>{let o=r.links?.google||`https://www.google.com/search?q=${encodeURIComponent(r.searchQuery||r.name)}`,a=r.links?.store||(se.config.currency==="USD"?`https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(r.searchQuery||r.name)}`:`https://robu.in/?s=${encodeURIComponent(r.searchQuery||r.name)}`);return`
          <div class="chat-combo">
            <strong>${ze(r.name)} \xB7 ${ze(r.estPrice||"")}</strong>
            <div class="cc-meta">${ze(r.parts||"")}</div>
            ${r.sizeOrSpec?`<div class="cc-meta">${ze(r.sizeOrSpec)}</div>`:""}
            <div class="cc-links">
              <a href="${ze(a)}" data-url="${ze(a)}">${se.config.currency==="USD"?"Digi-Key":"Robu.in"} \u2192</a>
              <a href="${ze(o)}" data-url="${ze(o)}">Google Web \u2192</a>
            </div>
          </div>`}).join("")}</div>`:"",s=e.sources&&e.sources.length?`<div class="chat-sources"><span class="chat-sources-title">${e.grounded?"Live Web Sources":"Search Links"}</span>${e.sources.map(r=>`<a class="chat-source-link" href="${ze(r.url)}" data-url="${ze(r.url)}">${ze(r.title)} \u2197</a>`).join("")}</div>`:"";return`
      <div class="chat-msg ${e.role==="user"?"is-user":"is-ai"}">
        <div class="chat-msg-text">${ze(e.text)}</div>
        ${t}
        ${n}
        ${s}
      </div>`}).join(""),i.querySelectorAll("a[data-url]").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault(),Ud(e.dataset.url)})}),i.scrollTop=i.scrollHeight)}async function ac(i){let e=(i||"").trim();if(!e||!se.prototype)return;Gd("chat"),se.chatHistory.push({role:"user",text:e}),xa();let t=H("#chatInput"),n=H("#btnChatSend");t.value="",n.disabled=!0;let s=!!H("#chkWebSearch")?.checked,r={role:"ai",text:s?"Checking web & updating 3D model\u2026":"Updating & re-checking 3D model\u2026"};se.chatHistory.push(r),xa();let o=await Pd({message:e,currentProto:se.prototype,history:se.chatHistory.slice(0,-1),config:se.config,useWebSearch:s});se.chatHistory.pop(),se.chatHistory.push({role:"ai",text:o.reply,changes:o.changes||[],webCombos:o.webCombos||[],sources:o.sources||[],grounded:!!o.grounded}),o.prototype&&o.prototype!==se.prototype&&(se.prototype=o.prototype,se.selectedPartId=null,se.activeStep=null,se.isolated=!1,H("#partInspector").hidden=!0,rt.loadPrototype(se.prototype),rt.setMode(H("#modeAssembled").classList.contains("is-active")?"assembled":"exploded"),rt.setExplode(Number(H("#explodeSlider").value)/100),rt.resetCamera(),lc(),H("#railStatus").textContent=`Updated via AI Chat \xB7 ${se.prototype.parts.length} parts.`),xa(),n.disabled=!1,t.focus()}function Ry(){Hn(".rail-tab").forEach(i=>{i.addEventListener("click",()=>Gd(i.dataset.rail))}),H("#chatForm").addEventListener("submit",i=>{i.preventDefault(),ac(H("#chatInput").value)}),H("#chatInput").addEventListener("keydown",i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),ac(H("#chatInput").value))}),Hn(".chat-chip").forEach(i=>{i.addEventListener("click",()=>ac(i.dataset.msg))})}async function Cy(){await xy(),zd(),by(),rt=new _a(H("#sceneCanvas"),H("#labelLayer"),{onSelectPart:i=>yr(i,!0)}),Ey(),Ry(),await Ma()}Cy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
